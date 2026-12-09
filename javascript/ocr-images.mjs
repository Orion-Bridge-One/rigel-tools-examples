// Run rigel-tools/image-ocr on Apify. Usage: APIFY_TOKEN=... node ocr-images.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('rigel-tools/image-ocr').call({
  "imageUrls": [
    "https://raw.githubusercontent.com/PaddlePaddle/PaddleOCR/release/2.7/doc/imgs_en/254.jpg"
  ]
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item.status, (item.text ?? item.error).slice(0, 200));
