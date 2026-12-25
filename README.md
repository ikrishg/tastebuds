<div align="center">
<div><img src="https://github.com/ikrishg/tastebuds/raw/main/public/apple-touch-icon.png" alt="Tastebuds logo" width="96" height="96"></div>
<h1>Tastebuds</h1>
<p>One line AI-generated description of your recent music taste 💄</p>
<div><img src="https://github.com/ikrishg/tastebuds/raw/main/public/cover.png" alt="Tastebuds cover image" width="600"></div>
</div>

## What it does

1. Log in with your [Last.fm](https://www.last.fm) account.
1. Tastebuds fetches your top songs, artists and albums for the last 7 days, month, 6 months or all time.
1. It writes a vibe of a few words with a rating out of 10, and makes a card you can download or share.
1. Enter a friend's username to get a compatibility score out of 100.

**The vibe needs Chrome on desktop.** It is written by Gemini Nano, the AI built into Chrome, so your listening data isn't sent to an AI company. In other browsers you still get your songs, artists and the friend score.

The address is [tastebuds.krishg.com](https://tastebuds.krishg.com).

## Technologies

SolidJS and SolidStart, TypeScript, Bun and plain CSS. Share cards are drawn on the server with satori and resvg.

## How to run this locally

1. Clone the repository: `git clone https://github.com/ikrishg/tastebuds.git`
1. Go to the project directory: `cd tastebuds`
1. Install: `bun install`
1. Create a [Last.fm API account](https://www.last.fm/api/account/create) with the callback URL `http://localhost:3000/callback`
1. Put your API key in `src/config.ts`, and run `cp .env.example .env` and put your shared secret in `.env`
1. Run `bun run dev`

More detail, including deployment, is in [docs/setup.md](docs/setup.md).

## Why did I make this?

Roughly 3 months ago, I started building tastebuds. However I was unaware of what Spotify had been plotting under the hood. They made it such that no more can indie developers use their API in any meaningful way. I had still built this for their API. However, I felt discontent, because you couldn't use my project. I renamed that project to [`spotbuds`](https://github.com/ikrishg/spotbuds) and set out to build tastebuds once again!

I also wanted to check out SolidJs and if it was truly much different from React, so I built this in Solid, even though it doesn't need a much of reactivity anyway. Every component of spotbuds has been rewritten apart from the prompt and the styles. They have simply been tweaked and improved on.
