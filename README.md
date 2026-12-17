# Scorpion Venom Feasibility Study: team hub

## Open the tracker

**https://ruoyaoyan.github.io/scorpion-study-hub/**

That is the live page. Bookmark it. It is the same link for all three of us, and it is
the one to send to Zhuoda and Jun.

Repository: https://github.com/RuoyaoYan/scorpion-study-hub

Contact IDs: `b1-01`...`b1-20` are Zhuoda Li's batch, `b2-01`...`b2-20` are Ruoyao Yan's.

A static page on GitHub Pages. Interview tracking data is stored in a Google Sheet through a small Apps Script backend, so all three of us see and edit the same data.

## One-time backend setup (owner)

1. Create a new Google Sheet, e.g. "Scorpion study data".
2. In the sheet, open **Extensions → Apps Script**. Delete the sample code, paste in `apps-script/Code.gs`.
3. **Deploy → New deployment → Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click Deploy and allow access when Google asks.
4. Copy the Web app URL (it ends with `/exec`), paste it into `index.html` in place of `PASTE_APPS_SCRIPT_URL_HERE`, then commit and push.

When you change `Code.gs` later, use **Deploy → Manage deployments → Edit → New version** so that the URL stays the same.

## Using it

Open the GitHub Pages link. Changes are saved to the sheet straight away. Other people's changes appear within about 15 seconds.

**There is no passcode: anyone with the link can read and edit all of the data.**

This repository is PUBLIC, so `index.html` — and the Apps Script URL inside it — can be read by
anyone who finds the repository. In practice the data behind the tracker is reachable by anyone
who looks. The sheet now holds named researchers, their employers and their email addresses, and
the interview handbook promises interviewees that their answers are treated anonymously.

Do not post the link, and keep interview content out of the sheet. If the study starts recording
what people actually said, make the repository private and put a passcode back on the backend
first.
