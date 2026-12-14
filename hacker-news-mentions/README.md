# Hacker News mentions of your product in 2 minutes

Get every Hacker News story and comment that mentions your product, a competitor or a technology, as clean JSON. Schedule it and you get only the new ones.
Built on the Apify Actor [`rigel-tools/hacker-news-monitor`](https://apify.com/rigel-tools/hacker-news-monitor), which uses the official HN Search (Algolia) and Firebase APIs. No login, no page scraping.

## 1. Run it once (2 minutes)
1. Open https://apify.com/rigel-tools/hacker-news-monitor and click **Try for free**.
2. Paste this input and press **Start**:
```json
{"queries": ["postgres", "\"vector database\""], "searchIn": "both", "sinceHours": 24, "watchName": "my-brand", "maxItems": 200}
```
Put your own product name and competitors in `queries`. Quotes make an exact phrase.

## 2. What you get
One row per story or comment (real row from a test run on 14.12.2026, author hidden):
```json
{"type": "story", "title": "Show HN: LionSQL, SQL Server and PostgreSQL compatible single binary server", "url": "https://lionsql.com/", "hnUrl": "https://news.ycombinator.com/item?id=50889315", "points": 1, "numComments": 0, "createdAt": "2026-12-14T13:04:46Z", "matchedQuery": "postgres", "source": "search"}
```
Comments come with `storyTitle` and `storyId`, so you see which thread they are in.

## 3. Make it hourly
- **Apify schedule:** Actor page → *Schedules* → every hour, same input. Thanks to `watchName`, each run returns only items it has not returned before (our second test run right after the first returned 0 rows).
- **Slack / email:** Apify *Integrations* → Slack or email on run success.
- **AI agents (MCP):** `https://mcp.apify.com?tools=rigel-tools/hacker-news-monitor`, or the open-source [rigel-tools-mcp](https://github.com/Orion-Bridge-One/rigel-tools-mcp).

## Cost
$0.0002 per item + $0.00005 per run. Our test: 54 items = about $0.011. An hourly watch that finds nothing new costs only the run start.

Not affiliated with Y Combinator or Algolia.
