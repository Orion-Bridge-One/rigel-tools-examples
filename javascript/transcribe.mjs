// Run rigel-tools/audio-video-transcriber on Apify. Usage: APIFY_TOKEN=... node transcribe.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('rigel-tools/audio-video-transcriber').call({
  "mediaUrls": [
    "https://raw.githubusercontent.com/openai/whisper/main/tests/jfk.flac"
  ],
  "outputFormats": [
    "text",
    "srt"
  ]
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item.status, item.text ?? item.error);
