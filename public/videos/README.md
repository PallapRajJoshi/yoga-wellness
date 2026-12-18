# Videos

## Hero video
Place your hero background video here as `hero-mountains.mp4`.

- Keep it short (8 to 15 seconds), seamless loop, no audio.
- 1920×1080, H.264 MP4, ideally under 4 MB.
- Until a file is added, the site shows the poster image instead.

The optional sample class video for the Online Studio page goes here as `sample-class.mp4`.

## Home page "Watch" clips
`reel-*.mp4` with a matching `reel-*.jpg` poster frame. They are listed in `src/data/reels.ts`.

- Vertical (9:16), silent, H.264, roughly 1 to 4 MB each.
- To add one, compress it, for example:
  `ffmpeg -i in.mp4 -an -c:v libx264 -preset slower -crf 30 -pix_fmt yuv420p -movflags +faststart -vf "scale=576:1024" reel-name.mp4`
- Grab a poster frame: `ffmpeg -ss 3 -i in.mp4 -frames:v 1 reel-name.jpg`
- Only use footage of people who agreed in writing to appear on the website, and music you
  have the right to use. These clips have no audio track for that reason.
