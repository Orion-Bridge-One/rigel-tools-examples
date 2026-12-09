"""Run rigel-tools/audio-video-transcriber on Apify. Usage: APIFY_TOKEN=... python transcribe.py"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("rigel-tools/audio-video-transcriber").call(run_input={
    "mediaUrls": [
        "https://raw.githubusercontent.com/openai/whisper/main/tests/jfk.flac"
    ],
    "outputFormats": [
        "text",
        "srt"
    ]
})
for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item["status"], item.get("text", item.get("error")))
