# Rigel Tools — examples: transcription, video frames, OCR and PDF to Markdown via API and MCP

Ready-to-run examples for four pay-per-use tools on Apify. No subscription: you pay only for what is processed, failed files are free.

| Tool | What it does | Price |
|---|---|---|
| [Audio & Video Transcriber](https://apify.com/rigel-tools/audio-video-transcriber) | Text + SRT/VTT subtitles, 99 languages (Whisper large-v3) | $0.006 / audio minute |
| [Video Frame Extractor](https://apify.com/rigel-tools/video-frame-extractor) | Frames every N s, N frames, at scene changes or timestamps; contact sheet for vision models | $0.002 / frame |
| [Image to Text OCR](https://apify.com/rigel-tools/image-ocr) | Bulk OCR for photos, receipts, screenshots, multi-page TIFF; line boxes | $0.001 / image |
| [PDF to Markdown](https://apify.com/rigel-tools/document-to-markdown) | PDF, Word, PowerPoint, Excel, HTML → clean Markdown with tables; OCR for scans | $0.001 / page, $0.005 / scanned page |

Each run also has a $0.00005 start fee.

## 1. Get a token
Sign up at [apify.com](https://apify.com) (free plan includes monthly credit) and copy your API token from *Settings → API & Integrations*.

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

## 4. AI agents (MCP): Claude Desktop, Cursor, VS Code
Put [`mcp/mcp-config.json`](mcp/mcp-config.json) into your client's MCP settings. All four tools appear at once; sign in to Apify when asked (OAuth) or add an `Authorization: Bearer <token>` header. Then ask in plain words, for example:

- "Transcribe https://…/interview.mp3 and give me SRT subtitles."
- "Convert this PDF to Markdown and summarise the tables: https://…/report.pdf"
- "Read the totals from these receipt photos: …"
- "Take one frame per scene from this video and describe what happens: …"

## Questions and bugs
Open an issue here or on the Actor's Issues tab on Apify.

## License
Examples: MIT.
