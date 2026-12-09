"""Run rigel-tools/image-ocr on Apify. Usage: APIFY_TOKEN=... python ocr_images.py"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("rigel-tools/image-ocr").call(run_input={
    "imageUrls": [
        "https://raw.githubusercontent.com/PaddlePaddle/PaddleOCR/release/2.7/doc/imgs_en/254.jpg"
    ]
})
for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item["status"], item.get("text", item.get("error"))[:200])
