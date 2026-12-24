"""python3 scripts/make_voices.py <episode id>
Voices each bot line with ElevenLabs (key in ELEVENLABS_API_KEY). Lines already voiced are reused, so edits only cost what changed."""
import base64, hashlib, json, os, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
VOICES = {"chatty": "TX3LPaxmHKxFdv7VOQHJ", "penny": "pFZP5JQG7iQjIQuC4Bku", "gpt": "bIHbv24MWmeRgasZH58o", "claude": "JBFqnCBsd6RMkjVDRZzb", "gus": "nPczCjzI2devNBz1zQrb", "bill": "pqHfZKP75CvOlQylNhV4"}
MODEL, SET = "eleven_multilingual_v2", {"stability": 0.35, "similarity_boost": 0.8, "style": 0.45, "speed": 1.08}
ep = sys.argv[1]; path = f"voices/{ep}.json"
T = json.load(open(f"out/{ep}.json")); old = json.load(open(path)); os.makedirs(f"voices/{ep}", exist_ok=True)
rows = []
for r in T["rows"]:      # a line said twice is only voiced once
    if r["who"] != "sys" and not any((q["who"], q["text"]) == (r["who"], r["text"]) for q in rows): rows.append(r)
word = lambda w: re.search(r"[^\W_]", w)
def one(i):
    r = rows[i]; toks = r["text"].split(" "); spoken, at = "", []
    for w in toks:
        if word(w): at.append(len(spoken) + re.search(r"[^\W_]", w).start()); spoken += w + " "
        else: at.append(None)
    spoken = spoken.strip()
    if r["who"] == "you" or not spoken: return None
    key = r["who"] + "|" + r["text"]
    h = hashlib.sha1((key + VOICES[r["who"]] + MODEL + json.dumps(SET)).encode()).hexdigest()[:12]; f = f"voices/{ep}/{h}.mp3"
    if key in old and old[key]["file"] == f and os.path.exists(f): return key, old[key], 0
    body = {"text": spoken, "model_id": MODEL, "voice_settings": SET, "previous_text": rows[i - 1]["text"] if i else None}
    q = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICES[r['who']]}/with-timestamps?output_format=mp3_44100_128", json.dumps(body).encode(), {"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "content-type": "application/json"})
    try:
        res = urllib.request.urlopen(q, timeout=60); cost = int(res.headers.get("character-cost", 0)); d = json.load(res)
    except urllib.error.HTTPError as e: sys.exit(f"{r['text']}: {e.read()[:300]}")
    open(f, "wb").write(base64.b64decode(d["audio_base64"])); a = d["alignment"]; s = a["character_start_times_seconds"]
    times, prev = [], 0
    for x in at: prev = s[x] if x is not None else prev; times.append(round(prev, 3))
    return key, {"file": f, "words": times, "dur": a["character_end_times_seconds"][-1]}, cost
with ThreadPoolExecutor(2) as p: got = [x for x in p.map(one, range(len(rows))) if x]
data = json.dumps({k: v for k, v, _ in got}, indent=1, ensure_ascii=False)
open(path, "w").write(data); open(f"src/voices/{ep}.js", "w").write("export default " + data + ";\n")
print(ep, len(got), "lines, credits used:", sum(c for *_, c in got), "| longest", max(v["dur"] for _, v, _ in got))
