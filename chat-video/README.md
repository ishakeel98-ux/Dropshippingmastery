# Chat video maker
One script file in, a finished widescreen video and a vertical Short out. Music and effects are original. AI logos (`logos/`, from the MIT-licensed lobehub icons) are trademarks of their owners, used only to identify each AI.

    node render.js scripts/first-ai-to-say-2026.json wide
    node render.js scripts/first-ai-to-say-2026.json short

Needs Node with Playwright, Python with numpy, ffmpeg, and the Inter and Noto Color Emoji fonts. Videos land in `out/`.

Script fields: `rule` (banner), `trigger` (forbidden word), `players`, and `messages`. Each message has `from`, `text`,
`type` (seconds typing), `hold` (seconds on screen), `mood` (idle, happy, smug, worry, dead), `everyone` (mood for all),
`rule: true` (reveals the banner) and `out: true` (elimination; the text must contain the trigger).
