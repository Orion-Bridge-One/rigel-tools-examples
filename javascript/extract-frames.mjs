// Run rigel-tools/video-frame-extractor on Apify. Usage: APIFY_TOKEN=... node extract-frames.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('rigel-tools/video-frame-extractor').call({
  "videoUrls": [
    "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4"
  ],
  "mode": "count",
  "frameCount": 5
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item.timecode, item.imageUrl ?? item.error);
