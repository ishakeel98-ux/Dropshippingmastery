import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, interpolate, spring, Easing } from "remotion";
import * as P from "./cast.jsx";
import { INK, Ink, VBill, VChatty, VGus, VPenny } from "./vintage.jsx";
import { build } from "./burger.js";
import voices from "../voices/burger.js";
export const T = build(voices);
const { M } = T, FPS = 30, FONT = "'Inter Display', Inter, sans-serif", X = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const COL = { chatty: "#ffb547", gus: "#a9d67f", penny: "#cdb0f2", bill: "#f2d07c" };
const mix = (t, a, b, from, to, easing = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [from, to], { ...X, easing });
const pop = (t, at, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));
const talk = (who, t) => (T.rows.some((r) => r.who === who && t >= r.t && t < r.end - 0.05) ? Math.abs(Math.sin(t * 17)) * 0.8 + 0.2 : 0);

const inked = (C) => (p) => <Ink><C {...p} /></Ink>, [Plate, Dome, Onion, Bun, Pan] = [P.Plate, P.Dome, P.Onion, P.Bun, P.Pan].map(inked);
// Camera cuts: [from, centre x, centre y, zoom]. Each shot pushes in slowly.
const SHOTS = [
  [0, 540, 900, 1], [M.order - 0.1, 800, 800, 1.5], [M.repeat - 0.05, 270, 830, 1.5], [M.run, 540, 900, 1],
  [M.back, 540, 900, 1], [M.enjoy - 0.05, 330, 860, 1.4], [M.lift, 420, 960, 1.75], [M.where - 0.1, 815, 800, 1.6],
  [M.because - 0.1, 250, 810, 1.6], [M.stare, 540, 900, 1], [M.air - 0.05, 430, 850, 1.35], [M.think, 845, 780, 1.65],
  [M.big, 540, 900, 1], [M.bill - 0.05, 590, 900, 1.7], [M.debt, 540, 900, 1], [M.promo - 0.05, 270, 820, 1.5], [M.slam, 540, 900, 1],
];
const Puff = ({ t, at, x, y, n = 6 }) => { const a = (t - at) / 0.55; return a < 0 || a > 1 ? null : Array.from({ length: n }, (_, i) => <circle key={i} cx={x + Math.cos(i * 1.9) * 95 * a} cy={y - Math.abs(Math.sin(i * 2.3)) * 70 * a} r={34 * (1 - a) + 6} fill="#f7ecd0" stroke={INK} strokeWidth="5" opacity={0.75 * (1 - a)} />); };

export const Defs = () => <defs>
  <linearGradient id="wall" x2="0" y2="1"><stop offset="0" stopColor="#5f7f74" /><stop offset=".55" stopColor="#a5b795" /><stop offset="1" stopColor="#c4c59c" /></linearGradient>
  <linearGradient id="low" x2="0" y2="1"><stop offset="0" stopColor="#7e4a35" /><stop offset="1" stopColor="#5a3127" /></linearGradient>
  <linearGradient id="floor" x2="0" y2="1"><stop offset="0" stopColor="#b98a5a" /><stop offset="1" stopColor="#6d4630" /></linearGradient>
  <linearGradient id="red" x2="0" y2="1"><stop offset="0" stopColor="#b5382f" /><stop offset="1" stopColor="#74211f" /></linearGradient>
  <linearGradient id="steel" x2="1" y2="1"><stop offset="0" stopColor="#c9cbbd" /><stop offset="1" stopColor="#858b83" /></linearGradient>
  <radialGradient id="glow"><stop offset="0" stopColor="#ffe9a6" stopOpacity=".75" /><stop offset="1" stopColor="#ffe9a6" stopOpacity="0" /></radialGradient>
</defs>;
const Mug = ({ x, y, c }) => <g transform={`translate(${x} ${y})`} stroke="#3a2a22" strokeWidth="5"><path d="M24 -44Q52 -44 50 -24Q48 -8 24 -12" fill="none" /><path d="M-26 -56H26L22 0H-22Z" fill={c} /></g>;
const Shop = ({ menu }) => (
  <g>
    <rect x="-400" y="-300" width="1900" height="1400" fill="url(#wall)" />
    {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-400 + i * 80} -300V1000`} stroke="#5f7f74" strokeWidth="5" opacity=".22" />)}
    <circle cx="960" cy="330" r="430" fill="url(#glow)" />
    <g stroke="#3a2a22" strokeWidth="6" strokeLinejoin="round">
      <rect x="-400" y="985" width="1900" height="330" fill="url(#low)" />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-390 + i * 150} 1010V1290`} opacity=".5" />)}<rect x="-420" y="962" width="1940" height="32" fill="#9a6040" />
      {!menu && <g><rect x="-80" y="590" width="1260" height="20" fill="#8a5538" />{[[-20, "#c9d3bd"], [420, "#e8d9ae"], [510, "#c65b48"], [600, "#c9d3bd"], [1040, "#e8d9ae"], [1130, "#c65b48"]].map(([x, c]) => <Mug key={x} x={x} y={590} c={c} />)}</g>}
      {menu && <g transform="translate(540 465)">
        <path d="M-300 -140V-700M300 -140V-700" /><rect x="-400" y="-142" width="800" height="290" rx="10" fill="#7e4a35" /><rect x="-376" y="-120" width="752" height="246" fill="#f1e2b8" />
        <g fontFamily={FONT} fontWeight="900" fontSize="46" fill="#3a2a22" stroke="none">
          {[["BURGER", "$9"], ["BURGER (BIG)", "$12"], ["ASKING PENNY", "$5"]].map(([a, b], i) => <g key={a}><text x="-346" y={-46 + i * 68}>{a}</text><text x="346" y={-46 + i * 68} textAnchor="end" fill="#a8322b">{b}</text></g>)}
        </g>
      </g>}
    </g>
    <rect x="-400" y="1310" width="1900" height="1000" fill="url(#floor)" />
    {[0, 1, 2, 3].map((k) => Array.from({ length: 13 }, (_, i) => { const y = [1310, 1390, 1520, 1720, 2050], f = (n, yy) => 540 + (n - 6.5) * (yy - 900) * 0.52; return (i + k) % 2 ? <path key={k + "-" + i} d={`M${f(i, y[k])} ${y[k]}L${f(i + 1, y[k])} ${y[k]}L${f(i + 1, y[k + 1])} ${y[k + 1]}L${f(i, y[k + 1])} ${y[k + 1]}Z`} fill="#4d3026" opacity=".38" /> : null; }))}
    <path d="M-400 1310H1500" stroke="#3a2a22" strokeWidth="7" />
  </g>
);
const Counter = () => (
  <g stroke={INK} strokeWidth="8" strokeLinejoin="round">
    <ellipse cx="200" cy="1462" rx="620" ry="34" fill="#2a1712" opacity=".4" stroke="none" />
    <rect x="-400" y="1050" width="1110" height="400" fill="url(#red)" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={-340 + i * 172} y="1120" width="140" height="270" rx="12" fill="#c4493c" strokeWidth="6" /><path d={`M${-322 + i * 172} 1360V1150Q${-322 + i * 172} 1138 ${-308 + i * 172} 1138`} stroke="#e88f77" strokeWidth="6" fill="none" /></g>)}
    <rect x="-400" y="1418" width="1110" height="36" fill="#4a1a18" />
    <rect x="-420" y="1025" width="1160" height="56" rx="12" fill="#ead9ab" /><path d="M-400 1042H700" stroke="#fff6dd" strokeWidth="8" /><path d="M-400 1070H728" stroke="#a88a58" strokeWidth="10" />
  </g>
);

const Kitchen = ({ t }) => {
  const k = t - M.kitchen, sh = Math.sin(k * 70) * 9, flash = Math.sin(k * 23) > 0 ? "#ffb02e" : "#ff6a3d";
  const fly = [[0.15, -1, Onion], [0.45, 1, Pan], [0.8, -1, Bun], [1.0, 1, Onion], [1.25, -1, Pan], [1.45, 1, Bun], [1.6, -1, Onion]];
  return (
    <g>
      <rect width="1080" height="1920" fill="url(#wall)" /><rect y="1390" width="1080" height="530" fill="url(#floor)" /><path d="M0 1390H1080" stroke={INK} strokeWidth="8" />
      <g transform={`translate(${540 + (k < 1.9 ? sh : 0)} 0)`}>
        <g stroke={INK} strokeWidth="9"><rect x="-330" y="480" width="660" height="930" rx="10" fill="#7e4a35" /></g>
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 150} 945) scale(${1 - (k < 1.9 ? Math.abs(Math.sin(k * 9 + s)) * 0.07 : 0)} 1)`} stroke={INK} strokeWidth="8">
          <rect x="-145" y="-440" width="290" height="890" rx="8" fill="url(#steel)" /><rect x="-145" y="270" width="290" height="120" fill="#b98a3c" />
          <circle cy="-190" r="98" fill="#8f682a" /><circle cy="-190" r="82" fill={k < 1.9 ? flash : "#ffe9a8"} />
        </g>)}
        <clipPath id="win"><circle cx="-150" cy="755" r="82" /><circle cx="150" cy="755" r="82" /></clipPath>
        <g clipPath="url(#win)"><g transform={`translate(${Math.sin(k * 11) * 165} ${775 + Math.sin(k * 19) * 22}) scale(.52)`}>{k < 1.9 && <Head />}</g></g>
        <rect x="-215" y="345" width="430" height="104" rx="12" fill="#f1e2b8" stroke={INK} strokeWidth="9" /><text y="420" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="68" letterSpacing="6" fill="#a8322b">KITCHEN</text>
      </g>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (k * 0.8 + i / 7) % 1; return <circle key={i} cx={250 + i * 97 + Math.sin(i * 3 + k * 3) * 26} cy={1360 - a * 560} r={36 + a * 80} fill="#f7ecd0" stroke={INK} strokeWidth="6" opacity={0.8 * (1 - a)} />; })}
      {fly.map(([at, s, C], i) => { const a = k - at; return a < 0 || a > 1.2 ? null : <g key={i} transform={`translate(${540 + s * (90 + a * 620)} ${900 - a * 1150 + a * a * 1500}) rotate(${a * 620 * s}) scale(1.7)`}><C /></g>; })}
    </g>
  );
};
const Head = () => <g><path d="M-96 -106L-70 -176Q0 -198 70 -176L96 -106Z" fill="#33203a" /><rect x="-118" y="-114" width="236" height="218" rx="62" fill="#33203a" /></g>;

const Stage = ({ t, menu }) => {
  // Chatty: runs off left, comes back with the dish
  const cx = t < M.back ? mix(t, M.run, M.run + 0.35, 215, -520, Easing.in(Easing.cubic)) : mix(t, M.back, M.back + 0.45, -520, 215, Easing.out(Easing.back(1.4)));
  const cm = t < M.enter ? "happy" : t < M.repeat ? "neutral" : t < M.back ? "happy" : t < M.lift + 0.4 ? "happy" : t < M.where ? "smug" : t < M.because ? "neutral" : t < M.penny ? "smug" : t < M.large ? "neutral" : t < M.bill ? "shock" : t < M.debt ? "neutral" : t < M.promo ? "panic" : t < M.slam ? "happy" : "sad";
  const gx = t < M.leave ? mix(t, M.enter - 0.35, M.enter + 0.45, 1300, 865, Easing.out(Easing.cubic)) : mix(t, M.leave, M.leave + 0.85, 865, 1800, Easing.in(Easing.quad));
  const walking = (t > M.enter - 0.35 && t < M.enter + 0.4) || t > M.leave, gy = 865 - (walking ? Math.abs(Math.sin(t * 15)) * 26 : 0);
  const gm = t > M.lift + 0.5 && t < M.where ? "shock" : t > M.large && t < M.bill ? "happy" : "neutral";
  const pu = pop(t, M.penny, 10), py = 1330 - pu * 470 , pm = t > M.big && t < M.debt ? "happy" : "smug";
  const dish = t >= M.back && t < M.leave, dx = Math.min(420, cx + 205), lift = mix(t, M.lift, M.lift + 0.38, 0, 1, Easing.out(Easing.cubic));
  const big = pop(t, M.big + 0.05, 9), sniff = t > M.think && t < M.large ? Math.sin((t - M.think) * 9) * 8 : 0;
  const drop = t > M.debt;
  return (
    <g>
      <Shop menu={menu} />
      <g transform={`translate(${cx} 815) scale(1.05)`}><VChatty t={t} m={cm} talk={talk("chatty", t)} /></g>
      {pu > 0 && <g transform={`translate(447 ${py + 8}) scale(.7)`}><VPenny t={t} m={pm} talk={talk("penny", t)} /></g>}
      <Counter />
      <g transform="translate(625 1034) scale(.74)"><VBill t={t} talk={talk("bill", t)} slam={t > M.slam && t < M.slam + 0.09 ? 40 : 0} bad={t > M.bill} text={t > M.bill ? "-$50" : t > M.big ? "$12.00" : "$9.00"} /></g>
      {dish && !(big > 0.05) && <g transform={`translate(${dx} 1036)`}><Plate />
        {lift < 1 && <g transform={`translate(${lift * -60} ${-6 - lift * 520}) rotate(${lift * -35})`} opacity={1 - lift * 0.6}><Dome /></g>}
        {lift === 1 && t < M.where && [[-60, -46, 0.5], [40, -62, 0.8], [6, -28, 1.1]].map(([x, y, o], i) => { const a = t - M.lift - o; return a > 0 && a < 0.6 && <path key={i} transform={`translate(${x} ${y}) scale(${Math.sin((a / 0.6) * Math.PI) * 1.3})`} d="M0 -24L6 -6 24 0 6 6 0 24 -6 6 -24 0 -6 -6Z" fill="#f4d35e" stroke={INK} strokeWidth="4" />; })}
      </g>}
      <g transform={`translate(${gx + sniff * 0.4 - (t > M.think && t < M.large ? 18 : 0)} ${gy})`}>
        <VGus t={t} m={gm} talk={talk("gus", t)} holding={t > M.leave} />
        {t >= M.leave && <g transform="translate(-150 60)"><Plate s={1.9} /></g>}
      </g>
      {big > 0.05 && t < M.leave && <g transform={`translate(470 ${1010 - big * 30}) scale(${big})`}><Plate s={2.1} /></g>}
      {t > M.big && [0, 1, 2, 3, 4].map((i) => { const a = (t - M.big - i * 0.09) / 0.7; return a > 0 && a < 1 && <g key={i} transform={`translate(${800 - a * 340} ${830 - Math.sin(a * Math.PI) * 230 + a * 60}) rotate(${a * 400 + i * 50})`}><rect x="-36" y="-22" width="72" height="44" rx="7" fill="#8fbf7f" stroke={INK} strokeWidth="6" /><circle r="12" fill="#4f8a4c" /></g>; })}
      <Puff t={t} at={M.run + 0.05} x={150} y={1010} /><Puff t={t} at={M.back + 0.3} x={250} y={1015} /><Puff t={t} at={M.penny} x={450} y={1010} n={8} />
      {drop && t < M.promo && [0, 1, 2].map((i) => { const a = (t - M.debt - i * 0.1) / 0.8; return a > 0 && a < 1 && <g key={i} transform={`translate(${215 + (i - 1) * 60} ${760 - a * 260})`} opacity={1 - a}><rect x="-34" y="-20" width="68" height="40" rx="7" fill="#8fbf7f" stroke={INK} strokeWidth="6" /><path d="M-34 -20Q-60 -44 -76 -22M34 -20Q60 -44 76 -22" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" /></g>; })}
    </g>
  );
};

const Debt = ({ t }) => {
  const hit = t > M.debt, n = Math.round(mix(t, M.debt, M.debt + 0.55, 37, 87)), k = hit ? Math.max(0, 1 - (t - M.debt) / 0.9) : 0;
  return <div style={{ position: "absolute", top: 180, width: "100%", display: "flex", justifyContent: "center" }}>
    <div style={{ background: "#1a1210", border: `7px solid ${hit ? "#e2503f" : "#f1e2b8"}`, borderRadius: 34, padding: "8px 36px 14px", color: "#fff", fontWeight: 900, fontSize: 58, letterSpacing: -1, wordSpacing: 8, transform: `translateX(${Math.sin(t * 80) * k * 12}px) scale(${1 + k * 0.4})`, transformOrigin: "50% 0" }}>CHATTY'S DEBT <span style={{ color: "#e2503f", fontVariantNumeric: "tabular-nums" }}>${n}</span></div>
  </div>;
};
const Caption = ({ t }) => {
  const r = T.rows.find((r) => t >= r.t - 0.03 && t < r.end + 0.22); if (!r) return null;
  const shown = r.at.filter((x) => x <= t + 0.03).length;
  return <div style={{ position: "absolute", left: 70, right: 130, top: 1290, height: 230, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ textAlign: "center", fontWeight: 900, fontSize: 84, lineHeight: 1.12, letterSpacing: -2, wordSpacing: 10, color: "#fff", WebkitTextStroke: "20px #1a1210", paintOrder: "stroke fill" }}>
      {r.text.split(" ").map((w, i) => <span key={i} style={{ color: i === shown - 1 ? COL[r.who] : "#fff", opacity: i < shown ? 1 : 0 }}>{w} </span>)}
    </div>
  </div>;
};

export const Film = ({ f, wide }) => <>
  <Img src={staticFile("grain.png")} style={{ position: "absolute", left: -((f >> 1) * 37 % 150), top: -((f >> 1) * 61 % 150), mixBlendMode: "multiply", width: wide ? 2100 : 1240 }} />
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #0000 55%, #2a140a88 115%)" }} />
</>;
export const Burger = () => {
  const f = useCurrentFrame(), t = f / FPS, d = Math.floor(f / 2) * 2 / FPS; // drawings change every 2 frames, like hand animation
  const i = SHOTS.reduce((a, s, j) => (t >= s[0] ? j : a), 0), [from, x, y, z0] = SHOTS[i], z = z0 * (1 + Math.min(0.09, (t - from) * (t > M.think && t < M.large ? 0.09 : 0.025)));
  const shake = t > M.debt && t < M.debt + 0.35 ? Math.sin(t * 95) * 14 : 0;
  return (
    <AbsoluteFill style={{ background: "#5f7f74", fontFamily: FONT }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ filter: "saturate(.92) sepia(.1)" }}><Defs />
        {t >= M.kitchen && t < M.back ? <Kitchen t={d} /> : <g transform={`translate(${540 + shake} 900) scale(${z}) translate(${-x} ${-y})`}><Stage t={d} menu={z0 === 1} /></g>}
      </svg>
      <Film f={f} />
      <Debt t={t} /><Caption t={t} />
      <Audio src={staticFile("burger.wav")} />
    </AbsoluteFill>
  );
};
