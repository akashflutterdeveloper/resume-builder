RESUME BUILDER

RUN ON YOUR LAPTOP
1. Unzip the folder.
2. Double-click index.html (use Chrome or Edge). No installation needed.
   Optional local server: open a terminal in this folder, run
   python -m http.server 8000   then open http://localhost:8000

SAVE AS PDF
Click "Download PDF". In the print window set:
  Destination: Save as PDF
  Paper size : same as selected in the app (A4 or Letter)
  Margins    : Default
  Scale      : Default / 100
  Headers and footers: OFF
  Background graphics: ON (if the option is shown)
Then click Save.

DEPLOY ON NETLIFY (free plan)
1. Sign in at https://app.netlify.com
2. Open https://app.netlify.com/drop
3. Drag the unzipped "resume-builder" FOLDER onto the page.
   index.html must be directly inside that folder.
4. Open the https://....netlify.app address shown and test again.
To update: open your site > Deploys, and drag the folder there.

YOUR DATA
Saved only in the browser (localStorage). Nothing is sent to a server.
The laptop copy and the Netlify site have separate storage. To move your
details: "Backup data" on one, "Restore data" on the other.

FILES
index.html     page structure
style.css      app interface and print rules
templates.css  the 10 resume formats
app.js         application logic
netlify.toml   Netlify settings
