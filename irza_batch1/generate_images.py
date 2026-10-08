#!/usr/bin/env python3
"""Muslim Irza Fairy Land - Batch 1 image generator (Gemini API).

Reads prompts_batch1_50_scenes.json and saves one 16:9 image per scene to
output/<filename>. Prompts are sent exactly as written in the JSON.
"""

import argparse
import csv
import io
import json
import os
import sys
import time
from pathlib import Path

MODEL = "gemini-3-pro-image-preview"
# Used only if MODEL is not offered by the API any more (checked at startup).
FALLBACK_MODELS = ["gemini-3-pro-image", "gemini-3.1-flash-image", "gemini-3.1-flash-image-preview"]

ASPECT_RATIO = "16:9"
MAX_ATTEMPTS = 3
WAIT_BETWEEN_REQUESTS = 3  # seconds
CHAIN_SENTENCE = "Keep the exact same characters, outfits and colors as the reference image."

HERE = Path(__file__).resolve().parent
PROMPTS_FILE = HERE / "prompts_batch1_50_scenes.json"
OUTPUT_DIR = HERE / "output"
LOG_FILE = OUTPUT_DIR / "log.csv"


class BlockedError(Exception):
    """The request was refused by a safety filter. Never retried."""


def load_scenes():
    if not PROMPTS_FILE.exists():
        sys.exit(f"Missing {PROMPTS_FILE.name} - put it next to generate_images.py.")
    with open(PROMPTS_FILE, encoding="utf-8") as f:
        scenes = json.load(f)
    for s in scenes:
        for key in ("id", "song", "scene", "filename", "prompt"):
            if key not in s:
                sys.exit(f"Scene {s.get('id', '?')} is missing '{key}'.")
    return scenes


def select_scenes(scenes, args):
    if args.only:
        wanted = set(args.only)
        unknown = wanted - {s["id"] for s in scenes}
        if unknown:
            sys.exit(f"Unknown id(s): {', '.join(sorted(unknown))}")
        scenes = [s for s in scenes if s["id"] in wanted]
    if args.song:
        scenes = [s for s in scenes if int(s["song"]) == args.song]
    return scenes


def resolve_model(client, wanted):
    """Return `wanted` if the API offers it, else the first available fallback."""
    try:
        available = {m.name.removeprefix("models/") for m in client.models.list()}
    except Exception as e:  # listing failed - just try the configured name
        print(f"Could not list models ({type(e).__name__}); using {wanted}.")
        return wanted
    if wanted in available:
        return wanted
    for name in FALLBACK_MODELS:
        if name in available:
            print(f"Model {wanted} is not available; using {name} instead.")
            return name
    image_models = sorted(n for n in available if "image" in n)
    sys.exit(f"Model {wanted} not available. Image models on your key: {', '.join(image_models) or 'none'}. "
             "Set MODEL at the top of generate_images.py.")


def generate_one(client, types, model, prompt, reference_png=None):
    """Request one image; return PNG bytes. Raises BlockedError on safety blocks."""
    if reference_png is not None:
        contents = [
            types.Part.from_bytes(data=reference_png, mime_type="image/png"),
            CHAIN_SENTENCE,
            prompt,
        ]
    else:
        contents = prompt

    response = client.models.generate_content(
        model=model,
        contents=contents,
        config=types.GenerateContentConfig(
            response_modalities=["IMAGE"],
            image_config=types.ImageConfig(aspect_ratio=ASPECT_RATIO),
        ),
    )

    feedback = response.prompt_feedback
    if feedback and feedback.block_reason:
        raise BlockedError(f"prompt blocked: {feedback.block_reason}")

    for cand in response.candidates or []:
        for part in (cand.content.parts if cand.content else None) or []:
            if part.inline_data and part.inline_data.data:
                return part.inline_data.data

    reasons = {str(c.finish_reason) for c in response.candidates or [] if c.finish_reason}
    if any(r in reason for reason in reasons
           for r in ("SAFETY", "PROHIBITED", "BLOCKLIST", "IMAGE_OTHER", "RECITATION")):
        raise BlockedError(f"blocked by filter: {', '.join(sorted(reasons))}")
    raise RuntimeError(f"no image in response (finish_reason: {', '.join(sorted(reasons)) or 'none'})")


def save_png(data, path):
    from PIL import Image

    path.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(io.BytesIO(data)) as img:
        img.save(path, format="PNG")


def write_log(rows):
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    with open(LOG_FILE, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["id", "status", "error"])
        writer.writerows(rows)


def main():
    parser = argparse.ArgumentParser(description="Generate Batch 1 scene images with the Gemini API.")
    parser.add_argument("--song", type=int, choices=[1, 2, 3], help="only this song")
    parser.add_argument("--only", nargs="+", metavar="ID", help="only these scene ids, e.g. s1_01 s2_05")
    parser.add_argument("--dry-run", action="store_true", help="list what would run, no API calls")
    parser.add_argument("--chain", action="store_true",
                        help="use each song's first image as a reference for its later scenes")
    args = parser.parse_args()

    all_scenes = load_scenes()
    scenes = select_scenes(all_scenes, args)
    if not scenes:
        sys.exit("No scenes match those options.")

    # First scene of each song (in JSON order) is the chain anchor.
    first_of_song = {}
    for s in all_scenes:
        first_of_song.setdefault(int(s["song"]), s)

    if args.dry_run:
        print(f"DRY RUN - model {MODEL}, aspect {ASPECT_RATIO}, chain {'on' if args.chain else 'off'}")
        for s in scenes:
            out = OUTPUT_DIR / s["filename"]
            action = "skip (exists)" if out.exists() else "generate"
            ref = ""
            if args.chain and s["id"] != first_of_song[int(s["song"])]["id"]:
                ref = f"  [ref: {first_of_song[int(s['song'])]['filename']}]"
            print(f"  {s['id']:7} {action:14} -> output/{s['filename']}  ({len(s['prompt'])} chars){ref}")
        todo = sum(not (OUTPUT_DIR / s["filename"]).exists() for s in scenes)
        print(f"{len(scenes)} selected, {todo} to generate, {len(scenes) - todo} already exist.")
        return

    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        sys.exit("GEMINI_API_KEY is not set.")

    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)
    model = resolve_model(client, MODEL)
    print(f"Model: {model}  |  aspect {ASPECT_RATIO}  |  chain {'on' if args.chain else 'off'}")

    log_rows, counts = [], {"ok": 0, "skipped": 0, "failed": 0}
    made_request = False

    for i, s in enumerate(scenes, 1):
        out = OUTPUT_DIR / s["filename"]
        label = f"[{i}/{len(scenes)}] {s['id']}"

        if out.exists():
            print(f"{label} skipped (exists)")
            log_rows.append([s["id"], "skipped", ""])
            counts["skipped"] += 1
            continue

        reference = None
        anchor = first_of_song[int(s["song"])]
        if args.chain and s["id"] != anchor["id"]:
            anchor_path = OUTPUT_DIR / anchor["filename"]
            if anchor_path.exists():
                reference = anchor_path.read_bytes()
            else:
                print(f"{label} note: reference {anchor['id']} not generated yet, running without it")

        error = ""
        for attempt in range(1, MAX_ATTEMPTS + 1):
            if made_request:
                time.sleep(WAIT_BETWEEN_REQUESTS)
            made_request = True
            try:
                data = generate_one(client, types, model, s["prompt"], reference)
                save_png(data, out)
                error = ""
                break
            except BlockedError as e:
                error = str(e)
                break  # do not retry or alter blocked prompts
            except Exception as e:
                error = f"{type(e).__name__}: {e}".replace(api_key, "***")
                if attempt < MAX_ATTEMPTS:
                    wait = 10 * attempt
                    print(f"{label} attempt {attempt} failed ({error[:120]}); retrying in {wait}s")
                    time.sleep(wait)

        if error:
            print(f"{label} FAILED: {error[:200]}")
            log_rows.append([s["id"], "failed", error])
            counts["failed"] += 1
        else:
            print(f"{label} ok -> output/{s['filename']}")
            log_rows.append([s["id"], "ok", ""])
            counts["ok"] += 1
        write_log(log_rows)  # keep log current if the run is interrupted

    write_log(log_rows)
    print(f"\nSummary: ok {counts['ok']}, skipped {counts['skipped']}, failed {counts['failed']}")
    print(f"Log: {LOG_FILE.relative_to(HERE)}")


if __name__ == "__main__":
    main()
