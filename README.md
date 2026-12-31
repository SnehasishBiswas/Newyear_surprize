# New Year Surprise 2027

A frontend-only Next.js App Router experience with Framer Motion animations, a live countdown, floating particles, interactive gift reveal, typewriter letter, and optional background music.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Personalize
Edit the `sender`, `recipient`, and `letter` constants near the top of `app/page.js`.

Optional music: add an audio file named `music.mp3` to the `public` folder. Music is started by the visitor using the music button; browsers generally block autoplay.

## Build
```bash
npm run build
npm start
```

Deploy to Vercel by importing the project folder/repository and using the default Next.js settings.
