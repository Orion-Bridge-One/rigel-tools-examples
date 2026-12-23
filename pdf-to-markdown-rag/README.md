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
Tables become Markdown tables. A header that sits on several levels becomes one name per column, for example `Results / Accuracy`, so a number keeps its full label when the table is cut into chunks.

Real outputs are in [`examples.md`](examples.md).

We measured it on 40 public US government reports from the [ICDAR 2013 table set](https://github.com/camelot-dev/camelot/tree/master/tests/files/tabula/icdar2013-dataset), on the first run, before any fix made for those files: it found 75 of 80 tables and kept 94% of the links between neighbouring numbers. It also drew 3 tables on 54 pages that have none. So check important numbers against the PDF.

## Cost
$0.001 per page, $0.005 per page that needs OCR, $0.00005 per run. A 117-page file costs about $0.12.

## Limits
The file must be at a public link. Password-protected PDFs are not supported. Complex layouts, such as forms and multi-column papers, can need a manual check. Tables without ruling lines are recognised only when they have columns of numbers. Tables on scanned pages come out as text, and pages turned sideways are not supported.
