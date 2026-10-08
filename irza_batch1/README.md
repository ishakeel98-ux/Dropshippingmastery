# Muslim Irza Fairy Land – Batch 1 Image Generator

Generates the 50 scene images for Batch 1 from `prompts_batch1_50_scenes.json` with Google's official Gemini API image models:

- Song 1, The Salah Express: 20 scenes
- Song 2, Bismillah Bubbles: 12 scenes
- Song 3, Count the Stars, Say Tasbih: 18 scenes

The script uses the API directly. It never opens or automates the Flow website.

## 1. Get an API key and turn on billing

1. Go to [Google AI Studio](https://aistudio.google.com/apikey) and create an API key.
2. Turn on billing for that key's Google Cloud project. The image models need a paid tier.
3. **API usage is billed separately from your Flow credits.** Flow credits are not used here, and API charges don't come out of Flow.

## 2. Install

```bash
pip install -r requirements.txt
```

Set the key in your terminal. Never paste it into the script:

```bash
# macOS / Linux
export GEMINI_API_KEY="your-key-here"

# Windows PowerShell
$env:GEMINI_API_KEY="your-key-here"
```

Put `prompts_batch1_50_scenes.json` in this folder, next to `generate_images.py`.

## 3. Test first

```bash
python generate_images.py --only s1_01 s2_01 s3_01 --dry-run
```

This lists what would be generated and makes no API calls. Then run it for real:

```bash
python generate_images.py --only s1_01 s2_01 s3_01
```

Check the three images in `output/song1/`, `output/song2/` and `output/song3/`. If you don't like one, delete it and run the command again.

## 4. Generate one song at a time

```bash
python generate_images.py --song 1 --chain
python generate_images.py --song 2 --chain
python generate_images.py --song 3 --chain
```

`--chain` sends the song's first image (for example `song1_img01.png`) as a reference image with every later scene of that song. It also adds the sentence *"Keep the exact same characters, outfits and colors as the reference image."* This keeps the characters consistent from scene to scene. The prompt text itself is never changed.

## Options

| Option | What it does |
|---|---|
| `--song 1` / `2` / `3` | Only that song |
| `--only s1_01 s2_05` | Only those scene ids |
| `--dry-run` | List what would run. No API calls. |
| `--chain` | Use the song's first image as a character reference |

## Good to know

- **Safe to stop and re-run.** Images that already exist are skipped. To redo an image, delete its file.
- **Retries:** each scene is tried up to 3 times, waiting longer after each failure. The script also waits 3 seconds between requests.
- **Safety filters:** if a prompt is blocked, it is logged as `failed` and the script moves on. Nothing is changed to get around the filter.
- **Log:** `output/log.csv` has `id, status (ok / failed / skipped), error` for the last run.
- **Model:** `MODEL` at the top of `generate_images.py` is `gemini-3-pro-image-preview`. At startup the script checks Google's live model list. If that name is gone, it switches to an available fallback (`gemini-3-pro-image`, `gemini-3.1-flash-image`, …) and tells you which one it used.
- Images are 16:9 PNGs saved to `output/<filename>` from the JSON.
