# AI chat video template

Makes a finished chat comedy video from a script, with voices, original characters, a live wallet / lives / percent meter, music and sound effects.

Needs Node, Python 3 with `numpy`, `ffmpeg` and the Inter font. Run `npm install` once.

## Make a new episode
1. Copy a file in `src/episodes/`, change its `id`, and write the conversation. Add it to `src/episodes/index.js`, with a voices file `src/voices/<id>.js` containing `export default {};` and `voices/<id>.json` containing `{}`.
2. `node scripts/build-timeline.mjs <id> -v` prints every line with the score, so you can check the jokes add up.
3. Optional voices: `python3 scripts/make_voices.py <id>` uses ElevenLabs and spends credits. The key comes from `ELEVENLABS_API_KEY`. Lines already voiced are reused. Without it, characters use robot sounds.
4. Add a thumbnail in `THUMBS` in `src/index.jsx`.
5. `npm run video -- <id>` makes `out/<id>.mp4` and `out/<id>-thumbnail.png`. Set `BROWSER` to use an already installed Chrome.

`npm run studio` opens a live preview. Upload titles and descriptions are in `upload-text/`.

Remotion is free for individuals and small teams; check its license if you become a larger company.

## Cartoon Shorts
`src/cartoon/` holds the vertical cartoons. `burger.js` is the script and timing, `Burger.jsx` the scene and camera, `cast.jsx` the extra characters and props. Build order: `build-timeline.mjs burger`, `make_voices.py burger`, `build-timeline.mjs burger` again, `make_audio.py burger`, then `npx remotion render src/index.jsx burger out/burger.mp4`.

The cartoon uses a vintage look: `vintage.jsx` holds the inked characters (moods: happy, smug, shock, panic, sad, dead, neutral), `Cast.jsx` the character sheets (`cast` and `faces` stills). Run `python3 scripts/make_grain.py` once to create the paper texture.

Cartoon Shorts: `burger` and `taxi`. Each has a script (`src/cartoon/<id>.js`) and a scene (`<Id>.jsx`); captions, debt counter and film look are shared in `kit.jsx`. Next debt starts at $147.
