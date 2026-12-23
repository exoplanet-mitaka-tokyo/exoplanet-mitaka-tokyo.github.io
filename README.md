## Editors and access

### Adding a new editor
1. The new editor creates a GitHub account (if they don't have one) and sends their **GitHub username** to an owner of the organization.
2. An owner invites them: organization page → **People** → **Invite member**, then gives them **Write** access to this repository.
3. The new editor accepts the invitation (sent by email / shown on GitHub).
4. The new editor sets up their own SSH key on their GitHub account (see "First-time setup" below).
   SSH keys are registered by each person on their own account. Never send your private key to anyone.

### When someone leaves the institute
- **An editor (member) leaves:** an owner removes them from the organization (**People** → select the person → **Remove from organization**).
- **An owner leaves:** first promote a successor to owner (**People** → select the person → **Change role** → **Owner**), then remove the leaving owner. Owners cannot change their own role, so the successor must be promoted before the leaving owner is removed.
- Keep **at least two owners** at all times, so that the site never becomes unmanageable.
- If the leaving person registered the ADS/SciX API key used for the weekly update, the successor should create their own key on SciX and overwrite the `ADS_API_TOKEN` secret (organization **Settings** → **Secrets and variables** → **Actions**).

## Seminars and visitors from the shared spreadsheet

Planet seminars from 2027 onward and the visitor list are read from a Google Spreadsheet shared with the planet formation group (https://planet-formation-mitaka.github.io/).

- A GitHub Actions job (**Update seminars and visitors**, every 6 hours) reads the published CSV and rewrites `seminars-sheet.js` and `visitors.js`. Do not edit these two files by hand.
- Seminars up to 2026 are in `seminars.js` (written by hand). Do not add 2027-or-later planet seminars to `seminars.js`, or they will be shown twice.
- Do not change the column names or their order in the spreadsheet; the updates of both sites will stop. Discuss with the planet formation group first.
- If the job finds an unreadable date or something that looks like an online-meeting link (e.g. Zoom), it stops without changing anything. The error is shown in the Actions tab.

## How to edit the site with git

### First-time setup (once per computer)
1. Create an SSH key (if you don't have one), in Terminal:
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```
   Press Enter to accept the default location. You may set a passphrase.
2. Copy the public key and add it to GitHub (**Settings** → **SSH and GPG keys** → **New SSH key**):
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   Only the file ending in `.pub` is shared. Keep the other file (the private key) to yourself.
3. Download (clone) the repository:
   ```bash
   git clone git@github.com:exoplanet-mitaka-tokyo/exoplanet-mitaka-tokyo.github.io.git
   cd exoplanet-mitaka-tokyo.github.io
   ```

### Every time you edit
```bash
cd exoplanet-mitaka-tokyo.github.io
git pull                      # 1. get the latest version (always do this first)
# 2. edit files (e.g. members.js, seminars.js) with a text editor
git status                    # 3. check which files you changed
git add members.js            # 4. select the files to upload
git commit -m "Add new member"   # 5. record the change with a short message
git push                      # 6. upload to GitHub
```
The website is updated automatically about a minute after `git push`.
You can check the progress in the **Actions** tab.

### If `git push` is rejected
This usually means someone else (or the weekly update job) changed the repository after your last `git pull`. Run:
```bash
git pull
git push
```
If git reports a "conflict", contact an owner rather than trying to fix it alone.

## Maintenance notes

- **When a new member joins:**
  Add a new block to `members.js` (copy an existing block and edit it; separate blocks with a blank line).
  - `区分` is the group: 教員 / 研究員 (or ポスドク) / 学生.
  - `Name:` should be written exactly as it appears on the person's papers (including any middle initial, e.g. `John H. Livingston`). This name is used for the arXiv search and for bolding.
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


