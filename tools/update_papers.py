#!/usr/bin/env python3
"""
arXiv から研究者（members.js）の新着論文を探して papers.js に追記するスクリプト。
GitHub Actions から週1回実行される想定（手元で python3 tools/update_papers.py としても動きます）。

・members.js の「Name:」を arXiv で著者検索します。
・最近 LOOKBACK_DAYS 日以内に投稿された、astro-ph の論文だけを対象にします。
・papers.js にすでにある論文（arXiv ID が同じもの）は追加しません。
・tools/papers-exclude.txt に書いた arXiv ID は追加しません（同姓同名の別人の論文など）。
・papers.js の既存の内容は書き換えず、新しい論文を先頭に足すだけです。
"""
import re, sys, time, unicodedata, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MEMBERS = ROOT / "members.js"
PAPERS = ROOT / "papers.js"
EXCLUDE = ROOT / "tools" / "papers-exclude.txt"

LOOKBACK_DAYS = 21          # 何日前の投稿までさかのぼって探すか（週1回実行なら少し余裕をもたせる）
SKIP_MEMBERS = {            # 同姓同名が多く、自動検索すると別人ばかり拾う人（手で追加してください）
    "Jinwoo Lee",
}
ONLY_CATEGORIES = {         # この人はこの分野の論文だけを拾う（同姓同名対策）
    "Yinhao Wu": {"astro-ph.EP", "astro-ph.SR"},
}
API = "https://export.arxiv.org/api/query"
NS = {"a": "http://www.w3.org/2005/Atom", "arxiv": "http://arxiv.org/schemas/atom"}


def plain(s):
    """アクセント記号を外して小文字にする（Guimarães → guimaraes）"""
    s = unicodedata.normalize("NFKD", s)
    return "".join(c for c in s if not unicodedata.combining(c)).lower().replace("-", " ")


def member_names():
    out = []
    for line in MEMBERS.read_text(encoding="utf-8").splitlines():
        m = re.match(r"\s*Name\s*[:：]\s*(.+)$", line)
        if m and m.group(1).strip():
            out.append(m.group(1).strip())
    return out


def same_person(arxiv_name, member):
    """名と姓が一致すれば同じ人とみなす（ミドルネーム・アクセントの有無は無視）"""
    a, m = plain(arxiv_name).split(), plain(member).split()
    if len(a) < 2 or len(m) < 2:
        return False
    return a[0] == m[0] and a[-1] == m[-1]


def query(member):
    def ascii_(w):
        return "".join(c for c in unicodedata.normalize("NFKD", w) if not unicodedata.combining(c))
    first, last = ascii_(member.split()[0]), ascii_(member.split()[-1])
    q = f"au:{last}_{first}"
    url = API + "?" + urllib.parse.urlencode({
        "search_query": q, "sortBy": "submittedDate", "sortOrder": "descending", "max_results": 50})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                return ET.fromstring(r.read())
        except Exception as e:
            print(f"  retry {attempt+1} for {member}: {e}", file=sys.stderr)
            time.sleep(10)
    raise RuntimeError(f"arXiv API failed for {member}")


def format_authors(authors, members):
    """先頭3人 + …（4人目以降のメンバー）+ et al.。メンバーは members.js の表記に置き換える"""
    def canon(a):
        for m in members:
            if same_person(a, m):
                return m
        return a
    names = [canon(a) for a in authors]
    if len(names) <= 4:
        return ", ".join(names)
    head = names[:3]
    later = [(i, n) for i, n in enumerate(names) if i >= 3 and n in members]
    s = ", ".join(head)
    if later:
        s += ", …, " + ", ".join(n for _, n in later)
        if later[-1][0] == len(names) - 1:
            return s
    return s + ", et al."


def clean(s):
    return re.sub(r"\s+", " ", s).replace("`", "'").replace("${", "$ {").strip()


def main():
    members = member_names()
    text = PAPERS.read_text(encoding="utf-8")
    known = set(re.findall(r"(\d{4}\.\d{4,5})", text))
    exclude = set()
    if EXCLUDE.exists():
        exclude = set(re.findall(r"(\d{4}\.\d{4,5})", EXCLUDE.read_text(encoding="utf-8")))
    since = datetime.now(timezone.utc) - timedelta(days=LOOKBACK_DAYS)

    found = {}
    for m in members:
        if m in SKIP_MEMBERS:
            continue
        print("searching", m)
        root = query(m)
        for e in root.findall("a:entry", NS):
            aid = re.sub(r"v\d+$", "", e.find("a:id", NS).text.rsplit("/abs/", 1)[-1])
            pub = datetime.fromisoformat(e.find("a:published", NS).text.replace("Z", "+00:00"))
            if pub < since or aid in known or aid in exclude or aid in found:
                continue
            cat = e.find("arxiv:primary_category", NS).get("term")
            if not cat.startswith("astro-ph"):
                continue
            if m in ONLY_CATEGORIES and cat not in ONLY_CATEGORIES[m]:
                continue
            authors = [a.find("a:name", NS).text.strip() for a in e.findall("a:author", NS)]
            if not any(same_person(a, m) for a in authors):
                continue  # 検索には引っかかったが名前が一致しない（イニシャル違いの別人など）
            found[aid] = {
                "date": pub, "title": clean(e.find("a:title", NS).text),
                "authors": format_authors(authors, members),
            }
        time.sleep(3.5)  # arXiv API の利用ルール（3秒以上あける）

    if not found:
        print("no new papers")
        return
    blocks = []
    for aid, p in sorted(found.items(), key=lambda x: x[1]["date"], reverse=True):
        d = p["date"]
        blocks.append(
            f"日付: {d.year}/{d.month}/{d.day}\nタイトル: {p['title']}\n著者: {p['authors']}\n"
            f"雑誌: arXiv:{aid}\nURL: https://arxiv.org/abs/{aid}\n")
        print("added", aid, p["title"])
    marker = "window.PAPERS_TEXT = `\n"
    assert marker in text, "papers.js の形式が想定と違います"
    PAPERS.write_text(text.replace(marker, marker + "\n".join(blocks) + "\n", 1), encoding="utf-8")


if __name__ == "__main__":
    main()
