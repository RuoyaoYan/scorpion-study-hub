# Scorpion Venom Feasibility Study: team hub

A static page on GitHub Pages. Interview tracking data is stored in a Google Sheet through a small Apps Script backend, so all three of us see and edit the same data.

## One-time backend setup (owner)

1. Create a new Google Sheet, e.g. "Scorpion study data".
2. In the sheet, open **Extensions → Apps Script**. Delete the sample code, paste in `apps-script/Code.gs`, and change `TEAM_KEY` to a team passcode.
3. **Deploy → New deployment → Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click Deploy and allow access when Google asks.
4. Copy the Web app URL (it ends with `/exec`), paste it into `index.html` in place of `PASTE_APPS_SCRIPT_URL_HERE`, then commit and push.

When you change `Code.gs` later, use **Deploy → Manage deployments → Edit → New version** so that the URL stays the same.

## Using it

Open the GitHub Pages link and enter the team passcode once. The browser remembers it. Changes are saved to the sheet straight away. Other people's changes appear within about 15 seconds.

The page itself is public, but data only loads after someone enters the correct passcode.
