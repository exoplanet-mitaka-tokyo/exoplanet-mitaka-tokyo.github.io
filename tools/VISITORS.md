# ビジター欄を戻すときのメモ

2026-12-24 に、ビジター欄をいったん外しました（載せるかどうか検討中のため）。
惑星形成グループのサイト（https://planet-formation-mitaka.github.io/）には、同じスプレッドシートから読むビジター欄があり、そのまま動いています。
戻すときは、下の 1〜5 を行います。`tools/update_sheet.py` はビジターの読み込みにも対応したまま残してあるので、変更は不要です。

## 1. 自動更新でビジターも読む（`.github/workflows/update-sheet.yml`）

- `name:` を `Update seminars and visitors` に戻す（任意）。
- `env:` に次の1行を足す。
  ```yaml
          VISITORS_CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQNRqC6ZCLxSBECa7IUhcnWSf9U6C5FQtJZooCbdW0cSCErNcrfK2G8uqDQ2ZMVjALzwN8rArHPYvp0/pub?gid=2129153049&single=true&output=csv"   # visitors タブ（全体が公開される）
  ```
- `run:` を `python3 tools/update_sheet.py "$SEMINARS_CSV_URL" "$VISITORS_CSV_URL"` にする。
- `git diff --quiet` と `git add` の対象に `visitors.js` を足す（`seminars-sheet.js visitors.js`）。

## 2. 空のデータファイルを置く

リポジトリの一番上に `visitors.js` を作る（中身は1行）。
```js
window.VISITORS = [];
```
1 の変更後に Actions の画面から手動で1回実行すれば、中身が入る。

## 3. `index.html` に読み込みとメニューを足す

- `<script src="seminars-sheet.js"></script>` の次の行に:
  ```html
  <script src="visitors.js"></script>
  ```
- 上部メニューの `<a href="#members">…` の前に:
  ```html
      <a href="#visitors"><span lang="ja">ビジター</span><span lang="en">Visitors</span></a>
  ```

## 4. `index.html` にビジター欄を足す

「セミナー等」の `</div></section>` の後（`<section id="members">` の前のスタイルより前）に:

```html
<section id="visitors"><div class="w">
  <h2><svg class="hm" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.961 13.733A7.5 7.5 0 1 1 10.267 7.039A5.300 5.300 0 0 0 16.961 13.733Z"/><circle cx="15.3" cy="8.7" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span lang="ja">ビジター<small class="jt">（惑星形成グループと共通）</small></span><span lang="en">Visitors <small class="jt">(shared with the planet formation group)</small></span></h2>
  <table class="sem"><thead><tr>
    <th><span lang="ja">滞在期間</span><span lang="en">Dates</span></th>
    <th><span lang="ja">氏名</span><span lang="en">Name</span></th>
    <th><span lang="ja">受入担当</span><span lang="en">Host</span></th>
  </tr></thead><tbody id="vis"></tbody></table>
  <details id="vpast" hidden style="margin-top:16px"><summary style="cursor:pointer;color:var(--acc)"><span lang="ja">過去のビジター</span><span lang="en">Past visitors</span></summary><table class="sem"><tbody id="visp"></tbody></table></details>
</div></section>
```

（`.jt` のスタイルは `index.html` に残してあるので、追加は不要。）

## 5. `index.html` に表示の処理を足す

スクリプトの `/* members */` の行の直前に:

```js
/* visitors */
{
const vs=[...(window.VISITORS||[])].sort((a,b)=>a.arrival.localeCompare(b.arrival));
const end=v=>pd(v.departure||v.arrival);
const vrow=v=>`<tr><td class="d">${fmt(v.arrival)}${v.departure&&v.departure!==v.arrival?` –<br>${fmt(v.departure)}`:''}</td>
<td><div class="ti">${/^https?:/.test(v.url||'')?`<a href="${esc(v.url)}">${esc(v.name)}</a>`:esc(v.name)}${pd(v.arrival)<=today&&end(v)>=today?` <span class="kind"><span lang="ja">滞在中</span><span lang="en">Here now</span></span>`:''}</div><div style="color:var(--mut)">${esc(v.affiliation||'')}</div>${v.note?`<div class="host">${esc(v.note)}</div>`:''}</td><td>${esc(v.host||'')}</td></tr>`;
const now=vs.filter(v=>end(v)>=today),old=vs.filter(v=>end(v)<today).reverse();
$('vis').innerHTML=now.length?now.map(vrow).join(''):`<tr><td colspan="3"><span lang="ja">現在予定されているビジターはいません。</span><span lang="en">No visitors currently scheduled.</span></td></tr>`;
$('visp').innerHTML=old.map(vrow).join('');$('vpast').hidden=!old.length;
}
```

## 6. README

「Seminars and visitors from the shared spreadsheet」の節に、ビジターの説明（`visitors.js` も自動で書き換わること）を戻す。

## 補足

- ビジターのスプレッドシートのタブは、列 `arrival,departure,name,affiliation,host,url,note` で、全体が公開されている。
- 2026-12-23 の実装では、上記で表示と自動更新の両方を確認済み（仮のデータで「滞在中」「過去のビジター」の表示も確認）。
