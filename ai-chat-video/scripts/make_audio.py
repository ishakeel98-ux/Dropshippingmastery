"""Builds the whole soundtrack from code: no samples, so nothing to license."""
import json, subprocess, sys, wave, numpy as np
SR = 44100
EP = sys.argv[1]; T = json.load(open(f"out/{EP}.json"))
N = int((T["dur"] + 0.5) * SR)
fx, music = np.zeros(N), np.zeros(N)
rng = np.random.default_rng(7)

def tt(d): return np.arange(int(d * SR)) / SR
def tone(f, d, k=8.0, shape="sin"):
    t = tt(d); f = f(t) if callable(f) else np.full_like(t, f)
    ph = 2 * np.pi * np.cumsum(f) / SR
    w = {"sin": np.sin(ph), "sq": np.tanh(3 * np.sin(ph)), "tri": 2 / np.pi * np.arcsin(np.sin(ph))}[shape]
    return w * np.exp(-k * t) * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.01)
def lp(x, n): return np.convolve(x, np.ones(n) / n, "same")
def noise(d, k, n=1): return lp(rng.normal(0, 1, int(d * SR)), n) * np.exp(-k * tt(d))
def put(buf, x, at, g):
    i = int(at * SR); x = x[: max(0, N - i)]; buf[i:i + len(x)] += x * g
def seq(*parts):
    L = max(int(o * SR) + len(x) for o, x in parts); out = np.zeros(L)
    for o, x in parts: out[int(o * SR):int(o * SR) + len(x)] += x
    return out
def whoosh(d, up=True):
    t = tt(d); w = lp(rng.normal(0, 1, len(t)), 14); return w * np.sin(np.pi * t / d) ** 2

S = {
  "send": (seq((0, tone(lambda t: 420 + 2600 * t, .12, 14))), .30),
  "recv": (tone(lambda t: 620 - 900 * t, .12, 16), .22),
  "tick": (seq((0, tone(1500, .06, 60, "sq")), (.025, tone(1130, .07, 50, "sq"))), .10),
  "gain": (seq(*[(i * .07, tone(f, .4, 9, "tri")) for i, f in enumerate([784, 988, 1175, 1568])]), .24),
  "loss": (seq(*[(i * .09, tone(f, .3, 8, "sq")) for i, f in enumerate([587, 466, 370, 233])]), .17),
  "buzz": (seq((0, tone(98, .55, 3, "sq") + .7 * tone(104, .55, 3, "sq")), (0, noise(.2, 25, 6))), .22),
  "whoosh": (whoosh(.55), .8),
  "hit": (seq((0, tone(lambda t: 45 + 130 * np.exp(-28 * t), .6, 7)), (0, noise(.12, 40, 4))), .55),
  "join": (seq((0, tone(523, .3, 9, "tri")), (.12, tone(784, .4, 8, "tri"))), .26),
  "leave": (seq((0, tone(523, .3, 9, "tri")), (.14, tone(349, .5, 7, "tri"))), .26),
  "clock": (seq((0, tone(1900, .05, 70)), (.42, tone(1400, .05, 70))), .24),
  "ding": (seq((0, tone(2093, .7, 6)), (0, .4 * tone(4186, .5, 9))), .16),
  "step": (tone(lambda t: 120 + 160 * np.exp(-40 * t), .12, 28), .30),
  "thud": (seq((0, tone(lambda t: 60 + 120 * np.exp(-30 * t), .35, 11)), (0, noise(.1, 40, 5))), .42),
  "clang": (sum(tone(f, .6, k) for f, k in ((830, 8), (1370, 10), (2210, 12), (3110, 16))), .09),
  "boing": (tone(lambda t: 190 + 260 * t + 70 * np.sin(2 * np.pi * 13 * t), .5, 5, "tri"), .26),
  "lift": (tone(lambda t: 500 + 1500 * t, .4, 3), .14),
  "cricket": (seq(*[(i * .055, tone(4300, .04, 30)) for i in range(4)]), .10),
  "kaching": (seq((0, noise(.05, 50)), (.08, tone(1568, .7, 6)), (.08, tone(2349, .7, 7)), (.14, tone(3136, .6, 8))), .13),
  "slam": (seq((0, tone(lambda t: 90 + 200 * np.exp(-40 * t), .3, 14)), (0, noise(.09, 45, 3)), (.05, .5 * tone(2093, .8, 5))), .40),
  "screech": (tone(lambda t: 1500 + 260 * np.sin(2 * np.pi * 27 * t) - 500 * t, .42, 4, "sq") + .8 * noise(.42, 6, 2), .10),
  "plane": (whoosh(2.4) + .25 * tone(lambda t: 330 - 60 * t, 2.4, .6, "tri"), .55),
  "rewind": (seq((0, whoosh(.8)), (0, .12 * tone(lambda t: 300 + 1500 * np.abs(np.sin(t * 16)), .8, 1))), .5),
}
spoken = []
for e in T["sfx"]:
    s = e["s"]
    if s == "key": put(fx, noise(.03, 160, 2), e["t"], .06 + .03 * rng.random())
    elif s == "say":
        x = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", e["file"], "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, "<f4").astype(float)
        loud = np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)); put(fx, x, e["t"], .17 / loud); spoken.append((e["t"], e["t"] + e["d"]))
    elif s == "engine":
        t = tt(e["d"]); x = lp(np.sin(2 * np.pi * 62 * t) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 13 * t))), 40) * np.minimum(1, np.minimum(t, e["d"] - t) / .08); put(fx, x, e["t"], .16)
    elif s == "voice":           # robot babble: a couple of syllables per word
        base = e["f"]
        for j in range(min(2, 1 + e["i"] // 5)):
            f = base * 2 ** (rng.integers(-3, 5) / 12); g = rng.uniform(.8, 1.25)
            v = tone(lambda t, f=f, g=g: f * (1 + (g - 1) * t / .085) * (1 + .03 * np.sin(2 * np.pi * 34 * t)), .085, 9, "sq")
            put(fx, lp(v, 9), e["t"] + j * .085, .17)
    else: x, g = S[s]; put(fx, x, e["t"], g)

# Music: soft sneaky groove, 104 bpm, two alternating sections; drops out for the big moments
beat = 60 / T["music"]["bpm"]
chords = [
  ([[45, 60, 64], [41, 60, 65], [43, 59, 62], [40, 59, 64]], [[38, 57, 65], [45, 60, 64], [41, 57, 60], [40, 56, 62]]),   # sneaky
  ([[38, 57, 65], [38, 58, 64], [43, 58, 62], [45, 57, 61]], [[34, 58, 62], [36, 55, 64], [38, 57, 65], [45, 57, 61]]),   # quiz show
  ([[36, 60, 64], [45, 60, 64], [41, 57, 65], [43, 59, 65]], [[41, 60, 65], [40, 59, 64], [38, 57, 65], [43, 59, 62]]),   # playful
][T["music"]["set"]]
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
end = [o for o in T["overlays"] if o["k"] == "end"][0]["t"]
kick, hat, snap = tone(lambda t: 48 + 90 * np.exp(-35 * t), .25, 14), noise(.04, 110, 1) , noise(.12, 38, 3)
bar = 0
while bar * 4 * beat < T["dur"]:
    b0 = bar * 4 * beat; root, a, b = chords[(bar // 8) % 2][bar % 4]
    for i, n in ((0, root), (1.5, root), (2.5, root + 7), (3.5, root + 5)): put(music, tone(hz(n), .34, 6, "tri"), b0 + i * beat, .42)
    for i in (.5, 1.5, 2.5, 3.5):
        for n in (a, b): put(music, tone(hz(n + 12), .16, 16, "tri"), b0 + i * beat, .11)
    for i in (0, 2): put(music, kick, b0 + i * beat, .5)
    for i in (1, 3): put(music, snap, b0 + i * beat, .20)
    for i in range(8): put(music, hat, b0 + i * beat / 2, .05 if i % 2 else .03)
    if bar % 4 == 3:
        for i, n in enumerate((76, 74, 72)): put(music, tone(hz(n), .2, 9, "sq"), b0 + (2.5 + i * .5) * beat, .045)
    bar += 1
g = np.ones(N)
def duck(a, b, lvl):
    i, j = int(max(0, a) * SR), int(min(b, T["dur"]) * SR); g[i:j] = np.minimum(g[i:j], lvl)
for o in T["overlays"]:
    if o["k"] in ("stamp", "replay", "reveal"): duck(o["t"], o["t"] + o["dur"] - .2, 0)
c = T["countAt"]
if c: duck(c[0]["t"] - .7, c[-1]["t"] + .85, 0)
for r in T["rows"]:
    if r["text"] == "You left the chat": duck(r["start"], end, 0)
for a, b in T["quiet"]: duck(a, b, 0)
for a, b in spoken: duck(a - .1, b + .15, .45)
k = int(.08 * SR); cs = np.cumsum(np.concatenate([np.full(k, g[0]), g])); g = (cs[k:] - cs[:-k]) / k
music *= g[:N]
fade = np.minimum(1, np.maximum(0, (T["dur"] - np.arange(N) / SR) / 2)); music *= fade
mix = np.tanh((fx * 1.25 + music * .42) * 1.3)
mix *= .89 / np.abs(mix).max()
with wave.open(f"public/{EP}.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
print("audio ok", round(N / SR, 1), "s")
