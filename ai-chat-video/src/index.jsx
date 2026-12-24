import React from "react";
import { registerRoot, Composition, Still, AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, spring, Easing } from "remotion";
import { build, FPS } from "./timeline.js";
import { episodes } from "./episodes/index.js";
import { BOTS } from "./bots.jsx";
import { Burger, T as burger } from "./cartoon/Burger.jsx";
import { Taxi, T as taxi } from "./cartoon/Taxi.jsx";
import { Cast, Faces } from "./cartoon/Cast.jsx";

// Set at the start of every render, before any child reads them
let T, EP;
const LINES = Object.fromEntries(episodes.map((e) => [e.id, build(e)]));

const FONT = "Inter, 'Noto Color Emoji', sans-serif";
const BIG = "'Inter Display', Inter, 'Noto Color Emoji', sans-serif";
const C = { bg: "#120f1c", panel: "#1c1829", line: "#322b47", you: "#3f7cff", chatty: "#ffb02e", penny: "#8d6bff", gpt: "#2fd6b0", claude: "#ff8a65", good: "#7dffb0", bad: "#ff4d5e", dim: "#9a91b5" };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const pop = (t, at, damping = 13) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));
const last = (arr, t, key = "t") => { let r = null; for (const x of arr) { if (x[key] <= t) r = x; else break; } return r; };
const usd = (n) => (n < 0 ? `-$${-n}` : `$${n}`);

const talkOf = (who, t) => {
  const r = T.rows.find((r) => r.who === who && t >= r.reveal && t < r.end && /[\p{L}\p{N}]/u.test(r.text));
  return r ? Math.abs(Math.sin(t * 17)) * 0.8 + 0.2 : 0;
};

const Dots = ({ t }) => (
  <div style={{ display: "flex", gap: 12, height: 56, alignItems: "center", padding: "0 4px" }}>
    {[0, 1, 2].map((i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 9, background: "#fff", opacity: 0.35 + 0.65 * Math.max(0, Math.sin(t * 8 - i * 0.9)), transform: `translateY(${-6 * Math.max(0, Math.sin(t * 8 - i * 0.9))}px)` }} />)}
  </div>
);

const Row = ({ r, t }) => {
  const p = pop(t, r.start, 18);
  const wrap = (inner, side) => (
    <div style={{ display: "grid", gridTemplateRows: `${Math.min(1, p)}fr`, flexShrink: 0 }}>
      <div style={{ minHeight: 0, overflow: p < 0.99 ? "hidden" : "visible" }}>
        <div style={{ paddingTop: 22, display: "flex", justifyContent: side, alignItems: "flex-end", gap: 18, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: side === "flex-end" ? "100% 100%" : side === "center" ? "50% 100%" : "0 100%", opacity: Math.min(1, p * 1.5) }}>{inner}</div>
      </div>
    </div>
  );
  if (r.who === "sys") return wrap(<div style={{ color: C.dim, fontSize: 32, fontWeight: 600, padding: "10px 28px", background: C.panel, borderRadius: 30 }}>{r.text}</div>, "center");
  const emojiOnly = !/[\p{L}\p{N}.]/u.test(r.text);
  const you = r.who === "you";
  const shown = you ? 1e9 : r.at.filter((x) => x <= t).length;
  const bubble = (
    <div style={{ maxWidth: 850, background: you ? C.you : C.panel, border: you ? "none" : `4px solid ${C[r.who]}`, borderRadius: 34, borderBottomRightRadius: you ? 8 : 34, borderBottomLeftRadius: you ? 34 : 8, padding: you ? "20px 34px" : "16px 30px", color: "#fff", fontSize: emojiOnly ? 84 : 46, lineHeight: emojiOnly ? 1.1 : 1.28, fontWeight: 600 }}>
      {t < r.reveal ? <Dots t={t} /> : r.text.split(" ").map((w, i) => <span key={i} style={{ opacity: i < shown ? 1 : 0 }}>{w}{" "}</span>)}
    </div>
  );
  if (you) return wrap(bubble, "flex-end");
  const Bot = BOTS[r.who];
  return wrap(<><div style={{ width: 84, height: 84, flexShrink: 0 }}><Bot head size={84} m="neutral" t={1} /></div><div>{EP.names && <div style={{ color: C[r.who], fontSize: 27, fontWeight: 800, margin: "0 0 6px 10px" }}>{EP.names[r.who]}</div>}<div style={{ display: "flex" }}>{bubble}</div></div></>, "flex-start");
};

const Hearts = ({ n, lost, since, size }) => (
  <div style={{ display: "flex", justifyContent: "center", gap: size * 0.14, padding: `${size * 0.22}px 0 ${size * 0.12}px` }}>
    {[0, 1, 2].map((i) => {
      const dying = i >= n && i < n + lost && since < 0.6;
      return <svg key={i} width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", transform: dying ? `scale(${1 + since}) rotate(${since * 30}deg)` : "none" }}>
        <path d="M50 90C10 60 4 40 8 26 14 6 40 6 50 26 60 6 86 6 92 26 96 40 90 60 50 90Z" fill={i < n ? C.bad : "#0000"} stroke={i < n ? C.bad : "#4a4262"} strokeWidth="7" strokeLinejoin="round" />
        {i < n && <ellipse cx="28" cy="32" rx="8" ry="11" fill="#ffa3ac" transform="rotate(30 28 32)" />}
        {dying && <path d="M50 26L40 46 58 56 48 88" stroke="#fff" strokeWidth="8" fill="none" opacity={1 - since / 0.6} />}
      </svg>;
    })}
  </div>
);

const Wallet = ({ who, name, t, compact }) => {
  const all = T.money.filter((m) => m.wallet === who);
  const cur = last(all, t);
  const bal = cur ? cur.bal : 0;
  const since = cur ? t - cur.t : 9;
  const hud = EP.hud, pct = hud === "percent";
  const col = pct ? (bal < 40 ? C.good : bal < 75 ? "#ffd45e" : C.bad) : bal > 10 ? C.good : bal > 5 ? "#ffd45e" : C.bad;
  const worse = cur && (pct ? cur.amount > 0 : cur.amount < 0);
  const shownPct = pct && cur ? interpolate(since, [0, 0.35], [bal - cur.amount, bal], clamp) : 0;
  const kick = Math.max(0, 1 - since / 0.22);
  const recent = all.filter((m) => t >= m.t && t - m.t < 0.9).slice(-3);
  return (
    <div style={{ position: "relative", flex: 1, background: C.panel, border: `4px solid ${kick > 0 && worse ? C.bad : C.line}`, borderRadius: 36, padding: "22px 0 18px", textAlign: "center", transform: `translate(${Math.sin(t * 90) * kick * 7}px, 0)` }}>
      <div style={{ color: C.dim, fontSize: compact ? 24 : 30, fontWeight: 800, letterSpacing: 3 }}>{name}</div>
      <div style={{ fontFamily: BIG, fontVariantNumeric: "tabular-nums", fontSize: compact ? 82 : 176, fontWeight: 900, lineHeight: 1.08, color: col, letterSpacing: -4, transform: `scale(${1 + kick * 0.09})` }}>{hud === "hearts" ? <Hearts n={cur ? bal : 0} lost={cur && cur.amount < 0 ? -cur.amount : 0} since={since} size={compact ? 74 : 132} /> : !cur ? "—" : pct ? `${Math.round(shownPct)}%` : usd(bal)}</div>
      {pct && <div style={{ height: 20, margin: "10px 26px 6px", borderRadius: 10, background: C.bg, overflow: "hidden" }}><div style={{ width: `${shownPct}%`, height: "100%", borderRadius: 10, background: col }} /></div>}
      {hud !== "hearts" && recent.filter((m) => m.amount).map((m) => {
        const a = (t - m.t) / 0.9, big = pct || Math.abs(m.amount) > 3 || m.label;
        return <div key={m.t} style={{ position: "absolute", right: compact ? 14 : 34, top: compact ? "calc(100% + 14px)" : 60, fontFamily: BIG, fontWeight: 900, fontSize: big ? 56 : 42, color: m.amount > 0 !== pct ? C.good : C.bad, opacity: 1 - a, transform: `translateY(${a * (compact ? 40 : -110)}px)`, whiteSpace: "nowrap", textShadow: "0 4px 0 #0008" }}>{m.amount > 0 ? "+" : "-"}{pct ? `${Math.abs(m.amount)}%` : `$${Math.abs(m.amount)}`}</div>;
      })}
    </div>
  );
};

const Input = ({ t }) => {
  const r = T.rows.find((r) => r.who === "you" && t >= r.typeFrom && t < r.start);
  const left = T.rows.some((r) => r.text === "You left the chat" && t >= r.start);
  const n = r ? Math.ceil(((t - r.typeFrom) / (r.start - r.typeFrom)) * r.text.length) : 0;
  return (
    <div style={{ height: 92, marginTop: 28, borderRadius: 46, border: `4px solid ${r ? C.you : C.line}`, background: C.panel, display: "flex", alignItems: "center", padding: "0 14px 0 38px", fontSize: 40, fontWeight: 600, color: r ? "#fff" : "#6f6789" }}>
      <div style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden" }}>{left ? "You can't reply to this chat" : r ? r.text.slice(0, n) : "Message"}{r && <span style={{ color: C.you }}>|</span>}</div>
      <div style={{ width: 64, height: 64, borderRadius: 40, background: r ? C.you : C.line, display: "grid", placeItems: "center" }}><svg width="32" height="32" viewBox="0 0 32 32"><path d="M16 27V6M6 15L16 5L26 15" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
    </div>
  );
};

const Countdown = ({ t }) => {
  const c = last(T.countAt, t);
  if (!c || t > c.until) return null;
  const p = pop(t, c.t, 10);
  return <div style={{ position: "absolute", top: 22, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ width: 176, height: 176, borderRadius: 100, background: C.bg, border: `10px solid ${c.n <= 3 ? C.bad : "#ffd45e"}`, display: "grid", placeItems: "center", fontFamily: BIG, fontWeight: 900, fontSize: 104, letterSpacing: -5, color: "#fff", transform: `scale(${1.25 - 0.25 * p})` }}>{c.n}</div>
  </div>;
};

const Banner = ({ o, t }) => {
  const a = t - o.t, inn = interpolate(a, [0, 0.4], [100, 0], { ...clamp, easing: Easing.out(Easing.cubic) }), out = interpolate(a, [o.dur - 0.35, o.dur], [0, -100], { ...clamp, easing: Easing.in(Easing.cubic) });
  return <AbsoluteFill style={{ background: EP.accent || C.chatty, transform: `translateX(${inn + out}%)`, justifyContent: "center", alignItems: "center", color: "#1c1202", fontFamily: BIG }}>
    <div style={{ fontSize: 58, fontWeight: 900, letterSpacing: 14 }}>{o.n}</div>
    <div style={{ fontSize: 210, fontWeight: 900, letterSpacing: -6, wordSpacing: 34, lineHeight: 1.05, transform: `scale(${1.5 - 0.5 * pop(t, o.t + 0.35)})` }}>{o.title}</div>
    <div style={{ fontSize: 52, fontWeight: 700, marginTop: 14, fontFamily: FONT }}>{o.sub}</div>
  </AbsoluteFill>;
};
const Stamp = ({ o, t }) => {
  const p = pop(t, o.t, 11), out = interpolate(t, [o.t + o.dur - 0.25, o.t + o.dur], [1, 0], clamp);
  return <AbsoluteFill style={{ background: `rgba(18,8,18,${0.72 * Math.min(1, p) * out})`, justifyContent: "center", alignItems: "center", opacity: out }}>
    <div style={{ fontFamily: BIG, fontWeight: 900, fontSize: o.text.length > 6 ? 210 : 330, letterSpacing: -6, wordSpacing: 30, whiteSpace: "nowrap", color: C.bad, border: `22px solid ${C.bad}`, borderRadius: 40, padding: "4px 70px 14px", background: "#1c0f18", transform: `rotate(-7deg) scale(${2.4 - 1.4 * p})` }}>{o.text}</div>
  </AbsoluteFill>;
};
const Replay = ({ o, t }) => {
  const a = t - o.t, op = interpolate(a, [0, 0.25, o.dur - 0.25, o.dur], [0, 1, 1, 0], clamp), hl = interpolate(a, [1.9, 2.3], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#0b0912f2", opacity: op, justifyContent: "center", alignItems: "center", fontFamily: FONT }}>
    <div style={{ color: C.dim, fontSize: 44, fontWeight: 800, letterSpacing: 8, marginBottom: 48 }}>◀◀ MESSAGE 1</div>
    <div style={{ background: C.you, borderRadius: 60, borderBottomRightRadius: 14, padding: "48px 76px", fontSize: 92, fontWeight: 700, color: "#fff", transform: `scale(${0.94 + a * 0.018})` }}>
      New rule. <span style={{ position: "relative", color: hl > 0.5 ? "#1c1202" : "#fff", padding: "0 12px" }}><span style={{ position: "absolute", inset: "2px 0", background: C.chatty, borderRadius: 16, transformOrigin: "left", transform: `scaleX(${hl})` }} /><span style={{ position: "relative" }}>Every word</span></span> costs $1.
    </div>
  </AbsoluteFill>;
};
const Reveal = ({ o, t }) => {
  const a = t - o.t, cur = last(T.money.filter((m) => m.wallet === "you"), t);
  const op = interpolate(a, [0, 0.2, o.dur - 0.3, o.dur], [0, 1, 1, 0], clamp), done = a > 3.3;
  return <AbsoluteFill style={{ background: "#0b0912f2", opacity: op, justifyContent: "center", alignItems: "center", fontFamily: BIG }}>
    <div style={{ color: "#fff", fontSize: 76, fontWeight: 900, letterSpacing: 6, transform: `scale(${pop(t, o.t)})` }}>YOUR WALLET</div>
    <div style={{ fontVariantNumeric: "tabular-nums", fontSize: 420, fontWeight: 900, letterSpacing: -18, lineHeight: 1.05, color: C.bad, transform: `translateX(${!done && a > 0.9 ? Math.sin(t * 80) * 6 : 0}px) scale(${done ? 1.12 - 0.12 * pop(t, o.t + 3.3, 9) : 1})` }}>{usd(cur ? cur.bal : 0)}</div>
    <div style={{ color: C.dim, fontSize: 50, fontWeight: 700, fontFamily: FONT, opacity: done ? 1 : 0 }}>You typed {o.words} words.</div>
  </AbsoluteFill>;
};
const End = ({ o, t }) => {
  const A = BOTS[EP.cast.a], B = BOTS[EP.cast.b];
  const a = t - o.t;
  return <AbsoluteFill style={{ background: C.bg, fontFamily: BIG, color: "#fff", opacity: interpolate(a, [0, 0.35], [0, 1], clamp) }}>
    <div style={{ position: "absolute", top: 90, width: "100%", textAlign: "center", fontSize: 108, fontWeight: 900, letterSpacing: -3, wordSpacing: 16 }}>{EP.endCard.a} <span style={{ color: EP.accent || C.chatty }}>{EP.endCard.b}</span></div>
    <div style={{ position: "absolute", top: 226, width: "100%", textAlign: "center", fontSize: 50, fontWeight: 600, color: C.dim, fontFamily: FONT }}>{EP.endCard.sub}</div>
    <div style={{ position: "absolute", left: 130, top: 400 }}><A m={EP.endCard.mood} t={t} size={480} /></div>
    <div style={{ position: "absolute", right: 150, top: 440 }}><B m={EP.endCard.pmood} t={t} size={410} /></div>
    <div style={{ position: "absolute", left: 660, top: 470, width: 600, height: 338, borderRadius: 30, border: `6px dashed ${C.line}`, display: "grid", placeItems: "center", color: C.dim, fontSize: 44, fontWeight: 800 }}>NEXT VIDEO</div>
  </AbsoluteFill>;
};
const OV = { banner: Banner, stamp: Stamp, replay: Replay, reveal: Reveal, end: End };

const Episode = ({ id }) => {
  EP = episodes.find((e) => e.id === id); T = LINES[id];
  const A = BOTS[EP.cast.a], B = BOTS[EP.cast.b];
  const t = useCurrentFrame() / FPS;
  const page = last(T.pages, t).page;
  const rows = T.rows.filter((r) => r.page === page && t >= r.start);
  const m = last(T.moods, t)?.m || "neutral", pm = last(T.pmoods, t)?.m || "neutral";
  const two = T.pennyAt !== null && t >= T.pennyAt, pp = pop(t, T.pennyAt), meters = Object.keys(EP.meters).filter((k, i) => i === 0 || EP.cast.together || (k === "you" ? t >= T.youWalletAt + 0.3 : T.money.some((m) => m.wallet === k && t >= m.t - 0.1)));
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: FONT }}>
      <Audio src={staticFile(`${id}.wav`)} />
      <div style={{ position: "absolute", left: 60, top: 56, width: 640, display: "flex", gap: 20 }}>
        {meters.map((k) => <Wallet key={k} who={k} name={EP.meters[k]} t={t} compact={meters.length > 1} />)}
      </div>
      <div style={{ position: "absolute", left: interpolate(pp, [0, 1], [160, 30]), top: interpolate(pp, [0, 1], [450, 530]) }}><A m={m} t={t} talk={talkOf(EP.cast.a, t)} size={interpolate(pp, [0, 1], [440, 370])} /></div>
      {two && <div style={{ position: "absolute", left: 415 - (1 - pp) * 900, top: 580 }}><B m={pm} t={t} talk={talkOf(EP.cast.b, t)} size={300} /></div>}
      <div style={{ position: "absolute", left: 770, right: 60, top: 0, bottom: 44, display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, minHeight: 0, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", maskImage: "linear-gradient(transparent, #000 110px)" }}>{rows.map((r) => <Row key={r.start} r={r} t={t} />)}</div>
        <Input t={t} /><Countdown t={t} />
      </div>
      {EP.note && <div style={{ position: "absolute", left: 60, bottom: 18, color: C.dim, fontSize: 24, fontWeight: 600 }}>{EP.note}</div>}
      {T.overlays.filter((o) => t >= o.t && t < o.t + o.dur).map((o) => { const O = OV[o.k]; return <O key={o.t} o={o} t={t} />; })}
    </AbsoluteFill>
  );
};

const Box = ({ x, y, bg, border, children, size = 84 }) => <div style={{ position: "absolute", ...x, top: y, background: bg, border: border ? `6px solid ${border}` : "none", color: "#fff", fontSize: size, letterSpacing: -2, wordSpacing: 12, padding: "12px 42px 20px", borderRadius: 44, whiteSpace: "nowrap" }}>{children}</div>;
const { chatty: Chatty, gpt: Gpt, claude: Claude } = BOTS;
const THUMBS = {
  ep01: () => <>
    <div style={{ position: "absolute", left: 20, top: 120 }}><Chatty m="panic" t={0.2} size={530} /></div>
    <Box x={{ right: 50 }} y={44} bg={C.you} size={92}>1 WORD = $1</Box>
    <div style={{ position: "absolute", right: 50, top: 210, fontSize: 330, lineHeight: 1, letterSpacing: -18, color: C.bad }}>-$20</div>
    <Box x={{ right: 50 }} y={560} bg={C.panel} border={C.chatty} size={76}>I'm so sorry!</Box>
  </>,
  ep02: () => <>
    <div style={{ position: "absolute", left: 20, top: 120 }}><Chatty m="panic" t={0.2} size={530} /></div>
    <Box x={{ right: 50 }} y={50} bg={C.you} size={88}>ONLY questions</Box>
    <Box x={{ right: 50 }} y={250} bg={C.panel} border={C.chatty} size={150}>Got it!</Box>
    <div style={{ position: "absolute", right: 70, top: 500 }}><Hearts n={1} lost={0} since={9} size={150} /></div>
  </>,
  vs01: () => <>
    <div style={{ position: "absolute", left: 10, top: 215 }}><Gpt m="panic" t={0.2} size={430} /></div>
    <div style={{ position: "absolute", right: 10, top: 215 }}><Claude m="panic" t={0.2} size={430} /></div>
    <div style={{ position: "absolute", top: 20, width: "100%", textAlign: "center", fontSize: 158, letterSpacing: -6, wordSpacing: 30, lineHeight: 1.1, color: "#fff" }}>DON'T BE <span style={{ color: C.bad }}>NICE</span></div>
    <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", fontSize: 150, letterSpacing: -7, color: C.bad }}>95%</div>
    <div style={{ position: "absolute", top: 520, width: "100%", textAlign: "center", fontSize: 58, color: "#fff" }}>ChatGPT<br />vs Claude</div>
  </>,
};
const Thumb = ({ id }) => { const X = THUMBS[id]; return <AbsoluteFill style={{ background: C.bg, fontFamily: BIG, fontWeight: 900 }}><X /></AbsoluteFill>; };

registerRoot(() => <>
  {episodes.map(({ id }) => <React.Fragment key={id}>
    <Composition id={id} component={Episode} defaultProps={{ id }} durationInFrames={LINES[id].frames} fps={FPS} width={1920} height={1080} />
    <Still id={`${id}-thumb`} component={Thumb} defaultProps={{ id }} width={1280} height={720} />
  </React.Fragment>)}
  <Still id="cast" component={Cast} width={1920} height={1080} />
  <Still id="faces" component={Faces} width={1920} height={1080} />
  <Composition id="taxi" component={Taxi} durationInFrames={taxi.frames} fps={FPS} width={1080} height={1920} />
  <Composition id="burger" component={Burger} durationInFrames={burger.frames} fps={FPS} width={1080} height={1920} />
</>);
