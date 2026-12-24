/* =====================================================================
   サイトの内容はすべてこのファイルで管理します（index.html は触らなくてOK）
   All site content lives in this file.

   ■ セミナーを追加・変更する：seminars.js を編集（書き方はファイル冒頭）
   ■ メンバーを追加・変更する：members.js を編集（書き方はファイル冒頭）
   ■ 研究成果（論文）を追加・変更する：papers.js を編集（書き方はファイル冒頭）
   ■ 最後に updated の日付を書き換える
   ===================================================================== */

window.SITE = {
updated: "2026-12-14",

/* ---------------- セミナー / Seminars ----------------
   各回の情報は seminars.js に書きます。ここは種類の説明だけ（seminars.js の「種類」は name か keys に一致させる） */
/* セミナーの種類：タブを押すと desc が予定表の上に表示されます（when は任意） */
series: [
  { id:"planet", keys:["planet","Planet seminar","惑星セミナー"], name_ja:"惑星セミナー", name_en:"Planet seminar",
    desc_ja:"科学研究部惑星グループ主催のセミナー", desc_en:"Seminar series hosted by the planet group of the NAOJ Division of Science",
    when_ja:"月曜 13:00〜", when_en:"Mondays 13:00–",
    org_ja:"DoS惑星グループ", org_en:"DoS Planet Group" },
  { id:"jc", keys:["jc","Journal club","ジャーナルクラブ"], name_ja:"Journal club", name_en:"Journal club",
    desc_ja:"", desc_en:"",
    when_ja:"木曜 12:00〜", when_en:"Thursdays 12:00–",
    org_ja:"DoS惑星グループ", org_en:"DoS Planet Group" },
  { id:"zemi", keys:["zemi","系外惑星ゼミ","ゼミ","Exoplanet Zemi","Exoplanet seminar"], name_ja:"系外惑星ゼミ", name_en:"Exoplanet seminar",
    desc_ja:"", desc_en:"",
    when_ja:"月曜 10:00〜", when_en:"Mondays 10:00–",
    org_ja:"有志", org_en:"Volunteers" },
  { id:"ir", keys:["ir","赤外ゼミ","Infrared seminar"], name_ja:"赤外ゼミ", name_en:"Infrared seminar",
    desc_ja:"", desc_en:"",
    when_ja:"火曜 15:30〜", when_en:"Tuesdays 15:30–",
    org_ja:"ABC", org_en:"ABC" }
],

/* ---------------- メンバー / Members ----------------
   メンバー本人の情報は members.js に書きます。
   ここは区分・所属の表示名だけ（members.js の「区分」「所属」はここの keys のどれかに一致させる）
   所属の name は上の絞り込みボタンと各メンバーのカードに表示されます（short があればカードは short） */
groups: [
  { id:"staff",   name_ja:"教員", name_en:"Faculty", keys:["教員","スタッフ","staff","faculty"] },
  { id:"postdoc", name_ja:"研究員", name_en:"Postdoctoral Researchers", keys:["ポスドク","研究員","PD","特任研究員","postdoc","postdocs"] },
  { id:"student", name_ja:"大学院生",     name_en:"Graduate Students", keys:["学生","大学院生","student"] }
],
affiliations: [
  { id:"abc",  name_ja:"アストロバイオロジーセンター (ABC)", name_en:"Astrobiology Center (ABC)", short_ja:"ABC", short_en:"ABC", keys:["ABC","アストロバイオロジーセンター","Astrobiology Center"] },
  { id:"naoj", name_ja:"国立天文台科学研究部", name_en:"NAOJ Division of Science (NAOJ DoS)", short_ja:"国立天文台科学研究部", short_en:"NAOJ DoS", keys:["NAOJ DoS","DoS","科学研究部","NAOJ","国立天文台"] }
],

/* ---------------- リンク・連絡先 / Links & contact ---------------- */
links: [
  { name_ja:"惑星形成研究 in 三鷹", name_en:"Planet Formation Research in Mitaka", url:"https://planet-formation-mitaka.github.io/" },
  { name_ja:"国立天文台 科学研究部", name_en:"NAOJ Division of Science", url:"https://sci.nao.ac.jp/main/" },
  { name_ja:"アストロバイオロジーセンター", name_en:"Astrobiology Center", url:"https://www.abc-nins.jp/" },
  { name_ja:"国立天文台 天文シミュレーションプロジェクト", name_en:"NAOJ Center for Computational Astrophysics", url:"https://www.cfca.nao.ac.jp/" },
  { name_ja:"国立天文台", name_en:"National Astronomical Observatory of Japan", url:"https://www.nao.ac.jp/" }
],
contact: {
  address_ja:"〒181-8588 東京都三鷹市大沢2-21-1 国立天文台 三鷹キャンパス",
  address_en:"National Astronomical Observatory of Japan, 2-21-1 Osawa, Mitaka, Tokyo 181-8588, Japan"
}
};
