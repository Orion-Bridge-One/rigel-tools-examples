"""Run rigel-tools/video-frame-extractor on Apify. Usage: APIFY_TOKEN=... python extract_frames.py"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("rigel-tools/video-frame-extractor").call(run_input={
    "videoUrls": [
        "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4"
    ],
    "mode": "count",
    "frameCount": 5
})
for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item.get("timecode"), item.get("imageUrl") or item.get("error"))
