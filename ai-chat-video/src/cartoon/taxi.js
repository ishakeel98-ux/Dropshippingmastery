// "Step on it" Short. Voice lengths set the timing.
export const id = "taxi";
export function build(voices = {}) {
  let t = 0; const rows = [], sfx = [], M = {}, quiet = [];
  const say = (key, who, text, after = 0.25) => {
    const vo = voices[`${who}|${text}`], words = text.split(" "), dur = vo ? vo.dur : words.length * 0.3;
    if (vo) sfx.push({ t, s: "say", file: vo.file, d: vo.dur });
    rows.push({ key, who, text, t, end: t + dur, at: words.map((_, i) => t + (vo ? vo.words[i] : i * 0.3)) });
    M[key] = t; t += dur; M[key + "End"] = t; t += after;
  };
  const mark = (k, d = 0) => { M[k] = t; t += d; };
  const fx = (s, o = 0, x = {}) => sfx.push({ t: Math.max(0, t + o), s, ...x });

  fx("engine", 0, { d: 0.7 }); fx("screech", 0.3); mark("arrive", 0.75);
  say("day", "chatty", "Day two! I know every road.", 0.15);
  say("order", "gus", "Airport. And step on it!", 0.1);
  fx("boing"); mark("hop", 0.5);
  say("ok", "chatty", "Step on it? Okay!", 0.1);
  mark("stomp"); [0.3, 0.65, 1.0, 1.35, 1.7].forEach((o) => fx("thud", o)); t += 1.95;
  say("did", "chatty", "I stepped on it.", 0.2);
  say("drive", "gus", "Drive!", 0.05);
  const tolls = []; const e0 = t;
  mark("go", 0.8);
  mark("p1"); fx("screech", -0.3); say("toll1", "penny", "Toll. Five dollars.", 0.05); fx("kaching"); tolls.push(t); mark("l1", 0.75);
  mark("p2"); fx("screech", -0.3); say("toll2", "penny", "Toll. Five dollars.", 0.05); fx("kaching"); tolls.push(t); mark("l2");
  t += 0.15; say("same", "gus", "Is that the same toll?", 0.2);
  say("popular", "chatty", "It's a popular toll.", 0.1);
  mark("fast"); for (let i = 0; i < 10; i++) { const o = 0.15 + i * 0.16; tolls.push(t + o); if (i % 2 === 0) fx("kaching", o); } t += 1.9;
  fx("engine", e0 - t, { d: t - e0 }); fx("screech", -0.15); mark("stop", 0.6);
  say("here", "chatty", "We're here!", 0.15);
  const q = t; say("start", "gus", "This is where we started.", 0.25);
  fx("plane"); mark("reveal", 0.75);
  say("already", "chatty", "You were already at the airport.", 0.15);
  mark("stare"); fx("cricket", 0.2); fx("cricket", 0.7); t += 1.15;
  say("why", "gus", "Why didn't you tell me?", 0.2);
  say("said", "chatty", "You said step on it.", 0.3); quiet.push([q, t]);
  fx("ding", -0.1); say("bill", "bill", "Twelve tolls. Sixty dollars, Chatty.", 0.1);
  fx("hit"); fx("loss", 0.1); mark("debt", 1.0); quiet.push([M.debt, t + 1.2]);
  say("stars", "chatty", "So, five stars?", 0.2);
  fx("slam"); fx("ding", 0.15); mark("rate", 1.3);
  return { id, dur: t, frames: Math.round(t * 30), rows, sfx, M, quiet, tolls, countAt: [], overlays: [{ k: "end", t }], music: { bpm: 132, set: 0 } };
}
