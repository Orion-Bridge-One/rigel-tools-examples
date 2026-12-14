# Bad App Store reviews in 2 minutes

Get every new 1–2★ review of your iOS app (any country) as clean JSON, then send it to Slack, a sheet or an LLM.
Built on the Apify Actor [`rigel-tools/app-store-data`](https://apify.com/rigel-tools/app-store-data), which reads Apple's own public review feeds (no login, no scraping of HTML).

## 1. Run it once (2 minutes)
1. Open https://apify.com/rigel-tools/app-store-data and click **Try for free**.
2. Paste this input and press **Start**:
```json
{"apps": ["1232780281"], "countries": ["us", "gb"], "maxRating": 2, "reviewsSince": "2026-11-01", "maxReviewsPerAppPerCountry": 200}
```
Replace `1232780281` with your app id (the number after `id` in your App Store link).

## 2. What you get
One row per review — see [`sample-output.json`](sample-output.json) (real rows from a public app, author names removed):
```json
{"type": "review", "country": "us", "rating": 1, "title": "Crashes after last update", "text": "unusable.", "appVersion": "1.7.356", "date": "2026-11-28T08:15:38-07:00"}
```
`appVersion` shows which release made people angry. A free summary row per app and country gives the 1–5★ histogram.

## 3. Make it daily
- **n8n:** import [`n8n-workflow.json`](n8n-workflow.json) — schedule → Apify → only new reviews → Slack + Google Sheets.
- **Apify schedule:** Actor page → *Schedules* → daily, with `reviewsSince` set to yesterday.
- **AI agents (MCP):** `https://mcp.apify.com?tools=rigel-tools/app-store-data`, or the open-source [rigel-tools-mcp](https://github.com/Orion-Bridge-One/rigel-tools-mcp).

## Cost
$0.0002 per review + $0.00005 per run. 200 bad reviews ≈ $0.04. Summary rows and failed lookups are free. Apify pay-per-event pricing applies.

## Limits
Apple publishes at most 500 most-recent reviews per app, country and sort order; the feed can lag 1–2 days.
