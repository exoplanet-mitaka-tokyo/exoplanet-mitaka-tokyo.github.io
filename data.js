/* =====================================================================
   サイトの内容はすべてこのファイルで管理します（index.html は触らなくてOK）
   All site content lives in this file.

   ■ メンバーを追加・変更する：members.js を編集（書き方はファイル冒頭）
   ■ 最後に updated の日付を書き換える
   ===================================================================== */

window.SITE = {
updated: "2026-12-14",

/* ---------------- メンバー / Members ----------------
   メンバー本人の情報は members.js に書きます。
   ここは区分・所属の表示名だけ（members.js の「区分」「所属」はここの keys のどれかに一致させる） */
groups: [
  { id:"staff",   name_ja:"教員・研究員", name_en:"Faculty & Staff", keys:["教員","研究員","スタッフ","staff"] },
  { id:"postdoc", name_ja:"ポスドク",     name_en:"Postdocs",        keys:["ポスドク","PD","特任研究員","postdoc"] },
  { id:"student", name_ja:"大学院生",     name_en:"Graduate Students", keys:["学生","大学院生","student"] }
],
affiliations: [
  { id:"naoj", name_ja:"国立天文台科学研究部", name_en:"NAOJ Division of Science", keys:["科学研究部","NAOJ","国立天文台"] },
  { id:"abc",  name_ja:"アストロバイオロジーセンター", name_en:"Astrobiology Center", keys:["ABC","アストロバイオロジーセンター","Astrobiology Center"] }
],

/* ---------------- 研究成果 / Papers ---------------- */
/* 新しい順に自動で並びます。authors にメンバーの name_en / name_ja と同じ表記があると太字になります。
   et_al:true で「et al.」を付けます。url は arXiv か DOI のリンク */
papers: [
  { date:"2026-12-08", title:"(サンプル) Near-infrared radial velocities of nearby M dwarfs: a temperate super-Earth",
    authors:["Makoto Takahashi","Mai Kato","Ichiro Tanaka"], et_al:true, journal:"arXiv:2612.xxxxx", url:"" },
  { date:"2026-11-27", title:"(サンプル) Pebble accretion inside dust rings",
    authors:["Sota Nakamura","Yuko Suzuki"], journal:"ApJ, submitted", url:"" },
  { date:"2026-11-15", title:"(サンプル) JWST transmission spectrum of a warm Saturn",
    authors:["Takuya Yamamoto","Laura Becker"], et_al:true, journal:"AJ 172, 101", url:"" }
],

/* ---------------- リンク・連絡先 / Links & contact ---------------- */
links: [
  { name_ja:"国立天文台 科学研究部", name_en:"NAOJ Division of Science", url:"https://sci.nao.ac.jp/main/" },
  { name_ja:"アストロバイオロジーセンター", name_en:"Astrobiology Center", url:"https://www.abc-nins.jp/" },
  { name_ja:"国立天文台", name_en:"National Astronomical Observatory of Japan", url:"https://www.nao.ac.jp/" }
],
contact: {
  address_ja:"〒181-8588 東京都三鷹市大沢2-21-1 国立天文台 三鷹キャンパス",
  address_en:"National Astronomical Observatory of Japan, 2-21-1 Osawa, Mitaka, Tokyo 181-8588, Japan"
}
};
