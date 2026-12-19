## Maintenance notes

- **Make sure to run `git pull` before editing locally.**
  The weekly GitHub Actions job (every Monday) may have updated `papers.js` on GitHub.

- **When a new member joins:**
  Add a new block to `members.js` (copy an existing block and edit it; separate blocks with a blank line).
  - `区分` is the group: 教員 / 研究員 (or ポスドク) / 学生.
  - `Name:` should be written exactly as it appears on the person's papers (including any middle initial, e.g. `Taichi K. Watanabe`). This name is used for the arXiv search and for bolding.
  - Start `テーマ:` with 惑星形成 or 系外惑星 followed by `：` so that the topic filter buttons work.
  - The weekly job only looks back 14 days, so older papers by the new member are not added automatically. Add them to `papers.js` by hand, or temporarily increase `LOOKBACK_DAYS` in `tools/update_papers.py` and run the workflow manually from the Actions tab.

- **When a member leaves:**
  Remove their block from `members.js` and add their English name (as written in `Name:`) as one line in `former-members.js`.
  Their name will stay bold in the paper list, but they will no longer appear in the people list or be searched on arXiv.

- **When adding seminar information:**
  Add a new block to `seminars.js` (copy an existing block and edit it; separate blocks with a blank line).
  - Fields: `日付` (e.g. 2027/1/18), `時間`, `種類` (Planet seminar), `講演者`, `所属`, `タイトル`, `場所`, `担当`, and optionally `備考`, `スライド`, `アブストラクト`.
  - Blocks can be in any order. Once the date has passed, the seminar automatically moves to the past seminars page (`seminars.html`).
  - Do not use backquotes (`) or `${` in the text.

- **If a paper by someone else with the same name is added:**
  Delete that entry from `papers.js` and add its arXiv ID to `tools/papers-exclude.txt`.
  It will not be added again in future updates.

- **When the site goes public (end of the test version):**
  Search the HTML files for `TEST-VERSION`, remove the marked parts, and delete `robots.txt`.
