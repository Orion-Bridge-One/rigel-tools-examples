# Transcribe podcast episodes from an Apple Podcasts link

Give an Apple Podcasts link or an RSS feed, get the text of the latest episodes with SRT and VTT subtitles.
Built on the Apify Actor [`rigel-tools/audio-video-transcriber`](https://apify.com/rigel-tools/audio-video-transcriber) (Whisper large-v3, 99 languages).

## 1. Run it once
1. Open https://apify.com/rigel-tools/audio-video-transcriber and click **Try for free**.
2. Paste this input, with your own show link, and press **Start**:
```json
{"podcastLinks": ["https://feeds.npr.org/510289/podcast.xml"], "episodesPerPodcast": 1, "maxMinutesPerFile": 5}
```
`maxMinutesPerFile` keeps the first try cheap: 5 minutes cost about $0.03. Remove it for full episodes.

## 2. Pick episodes first
To list a show's episodes with dates, durations and audio links before you pay for transcripts, use [`rigel-tools/apple-podcasts-data`](https://apify.com/rigel-tools/apple-podcasts-data) ($0.0003 per episode), then pass the audio links you want as `mediaUrls`.

## Other recordings
`mediaUrls` takes direct links to mp3, m4a, wav, mp4, mov and similar files, and Dropbox or Google Drive share links. YouTube and social-media pages are not supported.

## Cost
$0.006 per audio minute + $0.00005 per run. A 60-minute episode is about $0.36.

## Limits
Speaker names are not detected. Transcribe only recordings you have the right to use.
