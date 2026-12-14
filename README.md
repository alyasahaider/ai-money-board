# AI Money Board

A free, one-page board of **open money for people building with AI**: hackathons, bounties, grants, funded fellowships, creator and ambassador programmes, paid user research and competitions. It's for developers first, plus indie hackers, founders, creators and students.

- Every entry is **free to enter** and was **checked on its official page** (the date is on each card).
- The headline **"$X in open prizes and grants"** adds up only cash amounts stated in **US dollars** (USDC counts as dollars). Prize pools are counted in full. Grants count once, at their largest single award. Rupee, euro, CAD and pound amounts, credits, hardware, stipends and salaries, investments, open-ended bug bounties and paid studies are listed but **not** added. Each entry's counted amount is in its `cash_usd` field.
- Looking for cloud or AI credits? Those live on [startupcredits.fyi](https://startupcredits.fyi), not here.

No build step, no framework, no API keys. It's just `index.html`, `assets/` and `data/opportunities.json`.

## Put it online for free (GitHub Pages, about 5 minutes)

1. Make a free account at [github.com](https://github.com) if you don't have one.
2. Click **+ → New repository**. Name it `ai-money-board`, set it to **Public**, and click **Create repository**.
3. Upload the files:
   - **Easiest:** on the new repo page, click **uploading an existing file** and drag in **everything in this folder**, including the hidden `.github` folder and `.nojekyll`. (On a Mac, press Cmd+Shift+. in Finder to show hidden files.) Then click **Commit changes**.
   - **Or with git:**
     ```bash
     cd ai-money-board
     git remote add origin https://github.com/alyasahaider/ai-money-board.git
     git push -u origin main
     ```
4. In the repo, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait about a minute. Your site is live at `https://alyasahaider.github.io/ai-money-board/`.
6. Open `assets/app.js` and edit the two lines at the top:
   - `repo:` set to `alyasahaider/ai-money-board`. The Submit button opens a new issue with the submission form, and the sponsor button opens a new issue titled "[Sponsor] Book a sponsor spot".
7. Turn on the weekly job: go to **Settings → Actions → General → Workflow permissions**, choose **Read and write permissions** and save. Then open **Actions → Weekly refresh → Run workflow** once to test it.

Optional: you can use a custom domain under Settings → Pages → Custom domain. A domain costs money; GitHub Pages hosting is free.

## Preview on your own computer

Opening `index.html` by double-clicking won't load the data, because browsers block that. Run a tiny local server instead:

```bash
cd ai-money-board
python3 -m http.server 8000
# then open http://localhost:8000
```

## Add or edit an opportunity

Edit `data/opportunities.json`. Each entry looks like this:

```json
{
  "id": "twilio-voice-ai",
  "title": "Twilio Voice AI Hackathon",
  "organiser": "Twilio",
  "category": "hackathon",
  "payout": "$30,000 in cash",
  "cash_usd": 30000,
  "deadline": "2027-01-25",
  "deadline_note": "Jan 25, 2027, 5:00pm PST",
  "eligibility": "Above the age of majority; all countries except standard exceptions.",
  "fee": "Free to enter",
  "who": ["developer"],
  "format": "online",
  "city": null,
  "tags": ["voice", "agents"],
  "url": "https://twilio.devpost.com/",
  "source": "Devpost",
  "opened": "2026-12-01",
  "added": "2026-12-14",
  "verified": "2026-12-14",
  "rolling": false
}
```

- `category` must be one of: `hackathon`, `bounty`, `grant`, `fellowship`, `creator`, `research` or `competition`.
- `who` can include `developer`, `founder`, `creator` and `student`. `format` is `online`, `in-person` or `hybrid`.
- `payout` is copied **exactly** as the official page states it.
- `cash_usd` is the number added to the headline total. Use `null` unless the page states a US-dollar cash amount (see the rule above).
- `deadline` uses `YYYY-MM-DD`. Use `null` with `"rolling": true` for programmes that are always open.
- "New this week" uses `opened` (the organiser's own opening date) only. If `opened` is empty the entry is never flagged new. `added` is when it was put on this board and is not used for the flag.

People can also suggest entries through **Issues → New issue → Submit an opportunity**. That form is in `.github/ISSUE_TEMPLATE/`.

## Sponsor spots

There are 8 slots above the list. Fill one by editing `sponsors` in `assets/app.js`:

```js
sponsors: [{ name: "Acme AI", line: "$50K agent bounty", url: "https://acme.ai" }, null, null, null, null, null, null, null]
```

Each `null` shows "Open: book this spot". Sponsors never change the order of the list.

## The weekly job

`.github/workflows/weekly-refresh.yml` runs every Monday at 02:30 UTC (08:00 IST). You can also run it by hand. It runs `scripts/refresh.mjs`, which:

1. Marks any entry whose deadline has passed as `"status": "expired"`. The page hides those; the entry stays in the file so you have a history.
2. Checks every open link. A link that loads (status 200, after redirects) is OK. A 404, a 5xx error or a dead site is marked `link_ok: false`, and the card shows "link check failed". A 401, 403 or 429 means the site blocks robots; it's reported but not marked broken.
3. Pulls currently open AI-theme hackathons from Devpost's public JSON (no key needed) into `data/suggested.json`. **These are not published automatically.** Check each official page, then copy the good ones into `opportunities.json`.

The results show up in the run's summary on the Actions tab. To run it on your own computer:

```bash
node scripts/refresh.mjs                       # expire + link check
node scripts/refresh.mjs --suggest             # also collect Devpost suggestions
TODAY=2027-01-01 node scripts/refresh.mjs --no-links   # test expiry for a future date
```

Other public feeds that worked without a key during setup are listed below. You could add them to the script later:
- Superteam Earn: `https://earn.superteam.fun/api/listings/?take=100`
- Unstop: `https://unstop.com/api/public/opportunity/search-result?opportunity=hackathons&oppstatus=open&per_page=15&searchTerm=ai`

## Files

```
index.html                     the page
assets/style.css               dark, mobile-first styles
assets/app.js                  filters, search, sort, countdowns, sponsor slots, CSV download
data/opportunities.json        the listings
data/suggested.json            unreviewed suggestions from the weekly job
scripts/refresh.mjs            weekly expiry, link check and suggestions (Node 18+, no packages)
.github/workflows/weekly-refresh.yml
.github/ISSUE_TEMPLATE/submit-opportunity.yml
research/                      source notes from the first round of checks (safe to delete)
```

Not affiliated with any organiser listed. Always read the official rules before you apply.
