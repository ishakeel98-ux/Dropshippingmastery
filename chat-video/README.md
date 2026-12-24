# Chat video maker
One script file in, a finished widescreen video and a vertical Short out. Music and effects are original. AI logos (`logos/`, from the MIT-licensed lobehub icons) are trademarks of their owners, used only to identify each AI.

    node render.js scripts/first-ai-to-say-2027.json wide
    node render.js scripts/first-ai-to-say-2027.json short

Needs Node with Playwright, Python with numpy, ffmpeg, and the Inter and Noto Color Emoji fonts. Videos land in `out/`.

Script fields: `title` (chat name), `history` (sidebar chats), `trigger` (forbidden word), `players`, and `messages`. Each message has `from` (a player id, `you` or `sys`), `text`,
`type` (seconds typing), `hold` (seconds on screen), `mood` (idle, happy, smug, worry, dead), `everyone` (mood for all),
`out: true` (elimination; the text must contain the trigger).

Players have `color` (glow and name), `bubble` and `ink` (message background and text). The camera zooms to each message by itself;
a `hold` of 1 or more also pulls it back out.

## One-on-one look (`solo.html`)
Scripts with `"template": "solo.html"` use a black screen with neon outline bubbles and a still camera. Their `steps` run in order: `me` (you send), `c` (AI message, `by` for another AI, `panic` red, `big` for a rare punch-in), `draft` (typed but not sent), `dots` (your typing indicator and timer on/off), `sys`, `scene` (a cartoon from `scenes.js`: bakery, math, drink, drive, speech) and `end`.
