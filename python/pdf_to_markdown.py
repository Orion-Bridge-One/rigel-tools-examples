"""Run rigel-tools/document-to-markdown on Apify. Usage: APIFY_TOKEN=... python pdf_to_markdown.py"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("rigel-tools/document-to-markdown").call(run_input={
    "documentUrls": [
        "https://raw.githubusercontent.com/jsvine/pdfplumber/stable/tests/pdfs/nics-background-checks-2015-11.pdf"
    ]
})
for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item["status"], item.get("pages"), item.get("markdown", item.get("error"))[:200])
