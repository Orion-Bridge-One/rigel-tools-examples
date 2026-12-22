# PDF to Markdown for RAG and LLMs

Turn PDF, Word, PowerPoint, Excel and HTML files into clean Markdown: headings, lists and tables kept, running headers and page numbers removed, OCR for scanned pages.
Built on the Apify Actor [`rigel-tools/document-to-markdown`](https://apify.com/rigel-tools/document-to-markdown).

## 1. Run it once
1. Open https://apify.com/rigel-tools/document-to-markdown and click **Try for free**.
2. Paste this input, with a link to your own file, and press **Start**:
```json
{"documentUrls": ["https://arxiv.org/pdf/1706.03762"], "extractTables": true, "splitByPage": true}
```
`splitByPage` keeps the page number with each part, so an answer can cite its page.

## 2. From Python
```python
from apify_client import ApifyClient

client = ApifyClient("<YOUR_APIFY_TOKEN>")
run = client.actor("rigel-tools/document-to-markdown").call(
    run_input={"documentUrls": ["https://arxiv.org/pdf/1706.03762"], "splitByPage": True}
)
for row in client.dataset(run.default_dataset_id).iterate_items():
    print(row)
```
A ready script is in [`python/pdf_to_markdown.py`](../python/pdf_to_markdown.py), and a Node.js one in [`javascript/pdf-to-markdown.mjs`](../javascript/pdf-to-markdown.mjs).

## What to expect
In our test, a 117-page PDF gave 35,299 words of Markdown with 13 tables kept as tables. No page needed OCR.

## Cost
$0.001 per page, $0.005 per page that needs OCR, $0.00005 per run. That 117-page file costs about $0.12.

## Limits
The file must be at a public link. Password-protected PDFs are not supported. Complex layouts, such as forms and multi-column papers, can need a manual check.
