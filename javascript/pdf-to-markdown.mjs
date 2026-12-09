// Run rigel-tools/document-to-markdown on Apify. Usage: APIFY_TOKEN=... node pdf-to-markdown.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('rigel-tools/document-to-markdown').call({
  "documentUrls": [
    "https://raw.githubusercontent.com/jsvine/pdfplumber/stable/tests/pdfs/nics-background-checks-2015-11.pdf"
  ]
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item.status, item.pages, (item.markdown ?? item.error).slice(0, 200));
