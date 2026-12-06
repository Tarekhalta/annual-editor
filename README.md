# HEIG team tools

## HEIG Quest

`heig-quest/index.html` is a four-level team learning game for the Higher Education for Innovation and Growth Activity: the basics, matching activities to the nine key messages, building Year 4 milestones from the annual work plan, and ordering the Year 4 timeline.

It is a single self-contained HTML file. Open it in a browser, or turn on GitHub Pages for this repository and visit `/heig-quest/`.

Internal team learning tool. Content comes from the HEIG Year 4 Annual Work Plan, MEL Plan and Y4 Communication and Outreach Strategy; milestone dates are planned, not achieved.

### Players and leaderboard

Players enter their name before starting. At the end they see their score, rank and a leaderboard (best score per player).

- By default scores are kept in the browser on that device.
- To collect everyone's results in one place, set up the Google Sheet backend in `heig-quest/leaderboard-apps-script.gs` (steps are at the top of the file) and paste the web app URL into `SCORES_URL` near the top of the script in `index.html`. Every finished game then adds a row to the sheet and the leaderboard becomes shared across all devices.
