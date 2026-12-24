import { script, START, EMOJI_COST } from "./episode01.js";

export const FPS = 30;
const isWord = (w) => /[\p{L}\p{N}]/u.test(w);
const isEmoji = (w) => /\p{Extended_Pictographic}/u.test(w);

export function build() {
  let t = 0.5;
  const bal = { chatty: 0, you: 0 };
  const rows = [], money = [], moods = [], pmoods = [], overlays = [], sfx = [], chapters = [[0, "The rule"]];
  let page = 0, pennyAt = null, walletAt = null, youWalletAt = null, countAt = [];
  let yourWords = 0;
  const pages = [{ page: 0, t: 0 }];
  const add = (time, wallet, amount, label) => {
    bal[wallet] += amount;
    money.push({ t: time, wallet, amount, label, bal: bal[wallet] });
  };
  const mood = (time, e) => {
    if (e.mood) moods.push({ t: time, m: e.mood });
    if (e.pmood) pmoods.push({ t: time, m: e.pmood });
  };
  for (const e of script) {
    if (e.k === "msg") {
      const words = e.text.split(" ");
      const n = words.length;
      if (e.who === "you") {
        const type = Math.min(1.5, Math.max(0.45, e.text.length * 0.042));
        const sent = t + type;
        rows.push({ page, who: "you", text: e.text, start: sent, reveal: sent, typeFrom: t, step: 0, end: sent });
        for (let i = 0; i < Math.floor(type / 0.075); i++) sfx.push({ t: t + i * 0.075, s: "key" });
        sfx.push({ t: sent, s: "send" });
        mood(sent + 0.15, e);
        const c = words.filter(isWord).length;
        if (youWalletAt === null) yourWords += c;
        else for (let i = 0; i < c; i++) { add(sent + 0.1 + i * 0.1, "you", -1); sfx.push({ t: sent + 0.1 + i * 0.1, s: "tick" }); }
        if (e.wallet) { walletAt = sent + 0.35; add(walletAt, "chatty", START, "START"); sfx.push({ t: walletAt, s: "gain" }); }
        t = sent + (e.hold ?? 0.75) + n * 0.13;
      } else {
        const think = e.think ?? 0.75;
        const reveal = t + think;
        const step = e.fast ? 0.17 : 0.2;
        const tab = e.tab === undefined ? "chatty" : e.tab;
        rows.push({ page, who: e.who, text: e.text, start: t, reveal, step, end: reveal + n * step });
        if (e.counting) countAt.push({ t, n: e.counting });
        sfx.push({ t: reveal, s: "recv" });
        mood(reveal, e);
        words.forEach((w, i) => {
          const at = reveal + i * step;
          const cost = isWord(w) ? 1 : isEmoji(w) && !e.free ? EMOJI_COST : 0;
          if (isWord(w)) sfx.push({ t: at, s: e.who, i: w.length });
          if (cost && tab) { add(at, tab, -cost); sfx.push({ t: at, s: "tick" }); }
        });
        t = reveal + n * step;
        if (e.pay) {
          t += 0.45; add(t, "chatty", e.pay, "CORRECT"); sfx.push({ t, s: "gain" });
        }
        t += e.hold ?? 1;
      }
    } else if (e.k === "money") {
      const amt = e.amount === "zero" ? -bal[e.wallet] : e.amount;
      add(t, e.wallet, amt, e.label);
      sfx.push({ t, s: amt > 0 ? "gain" : "loss" });
      mood(t, e); t += e.dur;
    } else if (e.k === "stamp") {
      overlays.push({ k: "stamp", t, dur: e.dur, text: e.text });
      sfx.push({ t, s: "buzz" }); mood(t, e); t += e.dur;
    } else if (e.k === "banner") {
      overlays.push({ ...e, t }); sfx.push({ t, s: "whoosh" }, { t: t + 0.45, s: "hit" });
      chapters.push([t, `${e.n[0] + e.n.slice(1).toLowerCase()}: ${e.title[0] + e.title.slice(1).toLowerCase()}`]);
      page++; pages.push({ page, t: t + 0.4 });
      moods.push({ t: t + 0.4, m: "neutral" }); t += e.dur;
    } else if (e.k === "join") {
      pennyAt = t; rows.push({ page, who: "sys", text: "Penny joined the chat", start: t, reveal: t, end: t });
      sfx.push({ t, s: "join" }); t += 1.5;
    } else if (e.k === "sys") {
      rows.push({ page, who: "sys", text: e.text, start: t, reveal: t, end: t }); sfx.push({ t, s: "leave" }); t += e.hold;
    } else if (e.k === "count") {
      mood(t, e);
      for (let n = e.from; n >= e.to; n--) { countAt.push({ t, n, typing: e.typing }); sfx.push({ t, s: "clock" }); t += 0.85; }
    } else if (e.k === "replay") {
      overlays.push({ ...e, t }); sfx.push({ t, s: "rewind" }, { t: t + 1.9, s: "hit" }); mood(t, e); t += e.dur;
    } else if (e.k === "reveal") {
      youWalletAt = t; overlays.push({ ...e, t, words: yourWords }); mood(t, e);
      sfx.push({ t, s: "hit" });
      const n = yourWords, d = 2.4;
      for (let i = 0; i < n; i++) add(t + 0.9 + (i / n) * d, "you", -1);
      for (let x = 0; x < d; x += 0.06) sfx.push({ t: t + 0.9 + x, s: "tick" });
      sfx.push({ t: t + 0.9 + d, s: "buzz" }); t += e.dur;
    } else if (e.k === "end") {
      overlays.push({ ...e, t }); sfx.push({ t, s: "whoosh" }, { t: t + 0.4, s: "gain" }); t += e.dur;
    }
  }
  return { fps: FPS, dur: t, frames: Math.ceil(t * FPS), rows, money, moods, pmoods, overlays, sfx, pages, pennyAt, walletAt, youWalletAt, countAt, chapters, final: { ...bal }, yourWords };
}
export const timeline = build();
