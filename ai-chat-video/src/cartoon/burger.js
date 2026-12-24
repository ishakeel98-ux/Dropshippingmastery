// "No onions" Short. Voice lengths set the timing, so the picture always follows the speech.
export const id = "burger";
export function build(voices = {}) {
  let t = 0; const rows = [], sfx = [], M = {}, quiet = [];
  const say = (key, who, text, after = 0.3) => {
    const vo = voices[`${who}|${text}`], words = text.split(" ");
    const dur = vo ? vo.dur : words.length * 0.3;
    if (vo) sfx.push({ t, s: "say", file: vo.file, d: vo.dur });
    rows.push({ key, who, text, t, end: t + dur, at: words.map((_, i) => t + (vo ? vo.words[i] : i * 0.3)) });
    M[key] = t; t += dur; M[key + "End"] = t; t += after;
  };
  const mark = (k, d = 0) => { M[k] = t; t += d; };
  const fx = (s, o = 0) => sfx.push({ t: Math.max(0, t + o), s });

  t = 0.25; fx("ding", -0.2);
  say("day", "chatty", "Day one! I have read every burger.", 0);
  mark("enter", 0.65); [0, 0.2, 0.4].forEach((o) => fx("step", o - 0.6));
  say("order", "gus", "One burger. No onions.", 0.25);
  say("repeat", "chatty", "One burger! No onions!", 0.1);
  fx("whoosh"); mark("run", 0.45);
  mark("kitchen"); [0.05, 0.4, 0.75, 1.05, 1.35, 1.6].forEach((o, i) => fx(i % 2 ? "clang" : "thud", o)); fx("boing", 0.6); fx("boing", 1.45); fx("ding", 2.0); t += 2.3;
  fx("whoosh", -0.1); mark("back", 0.55); fx("clang", -0.05); t += 0.1;
  say("enjoy", "chatty", "Enjoy!", 0.15);
  const q = t; fx("lift"); mark("lift", 0.4); fx("ding", 0.25); fx("cricket", 0.7); fx("cricket", 1.25); t += 1.9;
  say("where", "gus", "Where's the burger?", 0.3);
  say("because", "chatty", "It had onions in it.", 0.1);
  mark("stare"); fx("cricket", 0.35); t += 1.15; quiet.push([q, t]);
  fx("boing"); mark("penny", 0.4);
  say("air", "penny", "Onion-free air. Twelve dollars.", 0.2);
  mark("think", 1.3); quiet.push([M.think, t]);
  say("large", "gus", "Do you have a large?", 0.05);
  fx("kaching"); mark("big", 1.3); [0, 0.2, 0.4, 0.6].forEach((o) => fx("step", o)); mark("leave", 0.85);
  say("bill", "bill", "He took the plate, Chatty. That's fifty dollars.", 0.1);
  fx("hit"); fx("loss", 0.1); mark("debt", 1.0); quiet.push([M.debt, t + 1]);
  say("promo", "chatty", "So, I'm promoted?", 0.35);
  fx("slam"); mark("slam", 0.9);
  const dur = t;
  return { id, dur, frames: Math.round(dur * 30), rows, sfx, M, quiet, countAt: [], overlays: [{ k: "end", t: dur }], music: { bpm: 122, set: 2 } };
}
