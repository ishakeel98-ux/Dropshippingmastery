# AI chat video template

Makes a finished chat comedy video from a script, with a live wallet, two original characters, music and sound effects.

1. Install Node, Python 3 with `numpy`, and the Inter font, then run `npm install`.
2. Edit the conversation in `src/episode01.js`. Word costs, wallet totals and timing update by themselves.
3. `npm run timeline -- -v` prints every line with the wallet balance, so you can check the jokes add up.
4. `npm run video` makes `out/episode-01.mp4`. `npm run thumbnail` makes the thumbnail.
5. `npm run studio` opens a live preview.

- `src/bots.jsx`: Chatty and Penny, with moods happy, smug, shock, panic, sad, dead and neutral
- `src/index.jsx`: screen layout and thumbnail
- `scripts/make_audio.py`: music and sound effects, generated from code

Remotion is free for individuals and small teams; check its license if you become a larger company.
