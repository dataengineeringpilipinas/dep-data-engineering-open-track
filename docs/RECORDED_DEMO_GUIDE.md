# Recorded Demo Guide

Can't present live at Demo Day, or want to show a polished version of your project? Record a demo of up to **15 minutes** ahead of time, post it on **your own YouTube channel**, and we'll embed it on the [cohort website](https://dataengineeringpilipinas.github.io/dep-data-engineering-open-track/#demos) next to the other recorded demos.

A recording is optional. You can present live, record, or do both. The video stays on your channel, so you keep it and can link to it from your CV or LinkedIn.

---

## What to cover

Aim for 10 to 15 minutes:

1. **The problem** (1–2 min): the question you set out to answer and why it matters.
2. **The data** (2 min): your sources, how often they update, and any licensing or permission limits.
3. **The pipeline** (3–4 min): your architecture from ingestion to dashboard. A diagram helps.
4. **Live walkthrough** (3–4 min): your deployed dashboard and what it shows.
5. **What you learned** (1–2 min): one thing that broke, how you fixed it, and what you'd do differently.
6. **What's next** (1 min): where you'd take the project from here.

End with your repo and dashboard links on screen.

## Recording tips

- Record at 1080p, in a quiet room with a decent microphone. Clear audio matters more than video.
- Do one practice run first and stay under 15 minutes.
- Close notifications, chat apps and unrelated browser tabs.
- Turn on YouTube's automatic captions and correct project names and Filipino terms.

## Before you upload: check for secrets

Your demo is public. Watch it back in full before you upload.

- **Never show** `.env` files, API keys, tokens, passwords or database connection strings, even for a second. If one appears, cut that part and **rotate the key anyway**.
- Don't show private messages, email inboxes or personal data about other people.
- Use only music and images you have the rights to.

## Uploading to YouTube

- **Title:** `DEP Open Track Cohort [N] Demo: [Your name], [Project name]`
- **Description:** a 1–2 sentence summary, plus your repo link and live dashboard link.
- **Visibility:** Public or Unlisted. Private videos can't be shown on the site.
- **Audience:** "No, it's not made for kids."
- **Embedding:** under **Show more → License**, keep **Allow embedding** checked. Without it the video won't play on the site.

## Send us the link

Comment the YouTube link on your **M6 milestone issue** (or your latest milestone issue if you haven't reached M6) before the cut-off announced for each Demo Day. A volunteer adds it to the site.

To replace your video later, post the new link on the same issue.

---

## For volunteers: adding a video

Add an entry to [`docs/data/demo-videos.json`](data/demo-videos.json) and open a PR:

```json
{
  "name": "Builder Name",
  "project": "Project title",
  "cohort": "2026-A",
  "youtubeUrl": "https://youtu.be/VIDEO_ID",
  "summary": "One or two sentences about the project.",
  "repoUrl": "https://github.com/builder/repo",
  "liveUrl": "https://builder.github.io/repo/"
}
```

`name`, `project` and `youtubeUrl` are required. `guideUrl` is optional and shows a "Read the guide" link; use it for how-to videos rather than builder demos. Any normal YouTube video link works (`youtube.com/watch?v=…`, `youtu.be/…`, `/shorts/…`, `/live/…`); channels, playlists and other sites are rejected. CI checks every link in the file. Before merging, open the video and check that it's the builder's own upload and shows no secrets.
