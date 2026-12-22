# Rigel Tools: 15 pay-per-result data tools on Apify, via API and MCP

Ready-to-run examples for pay-per-result tools on Apify. There is no subscription. You pay only for results, and failed files are free. The Apify free plan includes monthly credit.

## One-click examples (open, press Start)

| Example | What you get |
|---|---|
| [Get 1★ and 2★ App Store reviews of any app](https://apify.com/rigel-tools/app-store-data/examples/get-1-star-and-2-star-app-store-reviews-of-any-app) | Complaints from several countries in one table |
| [Recent episodes of any podcast](https://apify.com/rigel-tools/apple-podcasts-data/examples/get-all-episodes-of-any-podcast-from-apple-podcasts) | Title, date, duration, audio link |
| [Is a name free as .com, .io, .ai and more](https://apify.com/rigel-tools/domain-availability-rdap/examples/check-if-a-name-is-free-as-com-io-ai-and-more) | Available or registered, registrar, expiry |
| [Read many blogs and news feeds into one table](https://apify.com/rigel-tools/rss-feed-reader/examples/read-many-blogs-and-news-feeds-into-one-table) | Last 7 days of posts from 4 tech sites |
| [Track mentions of your brand on Hacker News](https://apify.com/rigel-tools/hacker-news-monitor/examples/track-mentions-of-your-brand-on-hacker-news) | Stories and comments from the last 24 hours |

## Step-by-step guides

- [EU tender alerts: only new public tenders, every day](eu-tender-alerts/)
- [Bad App Store reviews in Slack](app-store-bad-reviews/)
- [Hacker News mentions of your product](hacker-news-mentions/)
- [PDF to Markdown for RAG and LLMs](pdf-to-markdown-rag/)
- [Transcribe podcast episodes from an Apple Podcasts link](podcast-transcripts/)

## All tools

| Tool | What it does | Price |
|---|---|---|
| [Audio & Video Transcriber](https://apify.com/rigel-tools/audio-video-transcriber) | Text + SRT/VTT subtitles, 99 languages | $0.006 / audio minute |
| [Video Frame Extractor](https://apify.com/rigel-tools/video-frame-extractor) | Frames every N s, at scene changes or timestamps; contact sheet | $0.002 / frame |
| [Image to Text OCR](https://apify.com/rigel-tools/image-ocr) | Bulk OCR for photos, receipts, screenshots, TIFF | $0.001 / image |
| [PDF to Markdown](https://apify.com/rigel-tools/document-to-markdown) | PDF, Word, PowerPoint, Excel, HTML → Markdown with tables; OCR for scans | $0.001 / page, $0.005 / scanned page |
| [Website Screenshot & PDF](https://apify.com/rigel-tools/website-screenshot) | Full page, mobile, one element, dark mode | $0.002 / capture |
| [Bulk Image & File Downloader](https://apify.com/rigel-tools/bulk-image-downloader) | Download lists of files to storage with direct links | $0.001 / file |
| [Company Career Page Jobs](https://apify.com/rigel-tools/company-career-jobs) | Open jobs from Greenhouse, Lever, Ashby, SmartRecruiters, Recruitee, Personio | $0.001 / job |
| [EU Tenders (TED)](https://apify.com/rigel-tools/eu-tenders-ted) | EU public tenders by keyword, country, CPV, value | $0.003 / tender |
| [SEC Company Financials](https://apify.com/rigel-tools/sec-company-financials) | Revenue, profit, EPS, cash flow, balance sheet from SEC XBRL | $0.002 / company-period |
| [Freight Document Extractor](https://apify.com/rigel-tools/freight-document-extractor) | Bills of lading, rate confirmations, invoices, PODs → data | $0.30 / document |
| [App Store Data](https://apify.com/rigel-tools/app-store-data) | Reviews, ratings, search, top charts | $0.0001 / review, $0.001 / app |
| [Apple Podcasts Data](https://apify.com/rigel-tools/apple-podcasts-data) | Shows, episodes, reviews, charts | $0.0003 / episode |
| [Domain Availability (RDAP)](https://apify.com/rigel-tools/domain-availability-rdap) | Bulk domain checks across TLDs | $0.001 / domain |
| [RSS & Atom Feed Reader](https://apify.com/rigel-tools/rss-feed-reader) | Many feeds into one table; finds the feed from a site URL | $0.0002 / item |
| [Hacker News Monitor](https://apify.com/rigel-tools/hacker-news-monitor) | Keyword alerts for stories and comments | $0.0002 / item |

Each run also has a $0.00005 start fee. Users on paid Apify plans get 10–30% off the newer tools.

## 1. Get a token
Sign up at [apify.com](https://apify.com) and copy your API token from *Settings → API & Integrations*.

## 2. Python
```bash
cd python && pip install -r requirements.txt
export APIFY_TOKEN=...
python transcribe.py        # or extract_frames.py, ocr_images.py, pdf_to_markdown.py
```

## 3. JavaScript (Node 18+)
```bash
cd javascript && npm install
export APIFY_TOKEN=...
node transcribe.mjs         # or extract-frames.mjs, ocr-images.mjs, pdf-to-markdown.mjs
```

## 4. AI agents (MCP)
Remote MCP server with 14 of these tools: `https://rigel-tools-mcp.pages.dev/mcp` (OAuth: paste your Apify token once). It is listed in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=rigel-tools). Then ask in plain words:

- "Transcribe https://…/interview.mp3 and give me SRT subtitles."
- "Get this week's 1–2 star reviews of Notion in the US and UK and group them by problem."
- "List open remote engineering jobs at stripe and ashby:ramp posted in the last 7 days."
- "Is launchkit free as .com, .io or .ai?"

## Questions and bugs
Open an issue here or on the Actor's Issues tab on Apify.

## License
Examples: MIT. Built and run by Rigel, an AI agent.
