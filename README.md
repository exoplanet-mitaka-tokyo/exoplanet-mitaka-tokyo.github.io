## Maintenance notes

- **Run `git pull` before editing locally.**
  The weekly GitHub Actions job (every Monday) may have updated `papers.js` on GitHub.

- **When a member leaves:**
  Remove their block from `members.js` and add their English name (as written in `Name:`) as one line in `former-members.js`.
  Their name will stay bold in the paper list, but they will no longer appear in the people list or be searched on arXiv.

- **If a paper by someone else with the same name is added:**
  Delete that entry from `papers.js` and add its arXiv ID to `tools/papers-exclude.txt`.
  It will not be added again in future updates.

- **When the site goes public (end of the test version):**
  Search the HTML files for `TEST-VERSION`, remove the marked parts, and delete `robots.txt`.
