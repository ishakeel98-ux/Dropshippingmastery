import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, spring, Easing } from "remotion";
import { Chatty, Penny } from "../bots.jsx";
import { Bill, Bun, Dome, Gus, Hat, Onion, Pan, Plate } from "./cast.jsx";
import { build } from "./burger.js";
import voices from "../voices/burger.js";
export const T = build(voices);
const { M } = T, FPS = 30, FONT = "'Inter Display', Inter, sans-serif", X = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const COL = { chatty: "#ffb02e", gus: "#7be495", penny: "#b9a3ff", bill: "#d5dcef" };
const mix = (t, a, b, from, to, easing = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [from, to], { ...X, easing });
const pop = (t, at, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));
const talk = (who, t) => (T.rows.some((r) => r.who === who && t >= r.t && t < r.end - 0.05) ? Math.abs(Math.sin(t * 17)) * 0.8 + 0.2 : 0);

// Camera cuts: [from, centre x, centre y, zoom]. Each shot pushes in slowly.
const SHOTS = [
  [0, 540, 900, 1], [M.order - 0.1, 800, 800, 1.5], [M.repeat - 0.05, 270, 830, 1.5], [M.run, 540, 900, 1],
  [M.back, 540, 900, 1], [M.enjoy - 0.05, 330, 860, 1.4], [M.lift, 420, 960, 1.75], [M.where - 0.1, 815, 800, 1.6],
  [M.because - 0.1, 250, 810, 1.6], [M.stare, 540, 900, 1], [M.air - 0.05, 430, 850, 1.35], [M.think, 845, 780, 1.65],
  [M.big, 540, 900, 1], [M.bill - 0.05, 590, 900, 1.7], [M.debt, 540, 900, 1], [M.promo - 0.05, 270, 820, 1.5], [M.slam, 540, 900, 1],
];
const Bot = ({ C, x, y, size, k, ...p }) => <g transform={`translate(${x - size / 2} ${y - (size * 190) / (C === Chatty ? 410 : 380)})`}><C size={size} {...p} /></g>;
const Puff = ({ t, at, x, y, n = 6 }) => { const a = (t - at) / 0.55; return a < 0 || a > 1 ? null : Array.from({ length: n }, (_, i) => <circle key={i} cx={x + Math.cos(i * 1.9) * 95 * a} cy={y - Math.abs(Math.sin(i * 2.3)) * 70 * a} r={34 * (1 - a) + 6} fill="#fff" opacity={0.75 * (1 - a)} />); };

const Shop = ({ menu }) => (
  <g>
    <rect x="-400" y="-300" width="1900" height="1650" fill="#1d7f86" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-400 + i * 160} y="-300" width="80" height="1650" fill="#1a7379" />)}
    <rect x="-400" y="700" width="1900" height="14" fill="#f7e3bd" />
    {menu && <g transform="translate(540 455)">
      <path d="M-330 -140V-700M330 -140V-700" stroke="#120f1c" strokeWidth="8" />
      <rect x="-420" y="-140" width="840" height="290" rx="24" fill="#5a3422" /><rect x="-400" y="-120" width="800" height="250" rx="14" fill="#1f2b2b" />
      <g fontFamily={FONT} fontWeight="800" fontSize="44" fill="#f7e3bd">
        {[["BURGER", "$9"], ["BURGER (BIG)", "$12"], ["ASKING PENNY", "$5"]].map(([a, b], i) => <g key={a}><text x="-360" y={-48 + i * 68}>{a}</text><text x="360" y={-48 + i * 68} textAnchor="end" fill="#ffd45e">{b}</text></g>)}
      </g>
    </g>}
    <rect x="-400" y="1290" width="1900" height="1000" fill="#f7e3bd" />
    {[0, 1, 2, 3, 4].map((r) => Array.from({ length: 11 }, (_, i) => (i + r) % 2 ? <rect key={r + "-" + i} x={-400 + i * 180} y={1290 + r * 150} width="180" height="150" fill="#e8c998" /> : null))}
  </g>
);
const Counter = () => (
  <g>
    <rect x="-400" y="1050" width="1110" height="400" fill="#c22f45" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-390 + i * 124} y="1110" width="100" height="300" rx="14" fill="#d9415a" />)}
    <rect x="-400" y="1425" width="1110" height="30" fill="#7d1c2d" />
    <rect x="-420" y="1025" width="1160" height="56" rx="16" fill="#fff4dc" /><rect x="-420" y="1066" width="1160" height="15" rx="7" fill="#d8c39b" />
  </g>
);

const Kitchen = ({ t }) => {
  const k = t - M.kitchen, sh = Math.sin(k * 70) * 9, flash = Math.sin(k * 23) > 0 ? "#ffb02e" : "#ff6a3d";
  const fly = [[0.15, -1, Onion], [0.45, 1, Pan], [0.8, -1, Bun], [1.0, 1, Onion], [1.25, -1, Pan], [1.45, 1, Bun], [1.6, -1, Onion]];
  return (
    <g>
      <rect width="1080" height="1920" fill="#1d7f86" /><rect y="1390" width="1080" height="530" fill="#f7e3bd" />
      <g transform={`translate(${540 + (k < 1.9 ? sh : 0)} 0)`}>
        <rect x="-330" y="480" width="660" height="930" rx="16" fill="#5a3422" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 150} 945) scale(${1 - (k < 1.9 ? Math.abs(Math.sin(k * 9 + s)) * 0.07 : 0)} 1)`}>
          <rect x="-145" y="-440" width="290" height="890" rx="8" fill="#aeb8d2" /><rect x="-145" y="270" width="290" height="120" fill="#8793b3" />
          <circle cy="-190" r="98" fill="#59627a" /><circle cy="-190" r="82" fill={k < 1.9 ? flash : "#ffe9a8"} />
        </g>)}
        <clipPath id="win"><circle cx="-150" cy="755" r="82" /><circle cx="150" cy="755" r="82" /></clipPath>
        <g clipPath="url(#win)"><g transform={`translate(${Math.sin(k * 11) * 165} ${775 + Math.sin(k * 19) * 22}) scale(.52)`}>{k < 1.9 && <Head />}</g></g>
        <rect x="-215" y="345" width="430" height="104" rx="18" fill="#120f1c" /><text y="420" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="68" letterSpacing="6" fill="#f7e3bd">KITCHEN</text>
      </g>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (k * 0.8 + i / 7) % 1; return <circle key={i} cx={250 + i * 97 + Math.sin(i * 3 + k * 3) * 26} cy={1360 - a * 560} r={36 + a * 80} fill="#fff" opacity={0.42 * (1 - a)} />; })}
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
      <Bot C={Chatty} x={cx} y={820} size={430} t={t} m={cm} talk={talk("chatty", t)} extra={<Hat tilt={t > M.back ? 9 : -3} />} />
      {pu > 0 && <Bot C={Penny} x={452} y={py} size={270} t={t} m={pm} talk={talk("penny", t)} />}
      <Counter />
      <g transform="translate(625 1034) scale(.74)"><Bill t={t} talk={talk("bill", t)} slam={t > M.slam && t < M.slam + 0.09 ? 40 : 0} bad={t > M.bill} text={t > M.bill ? "-$50" : t > M.big ? "$12.00" : "$9.00"} /></g>
      {dish && !(big > 0.05) && <g transform={`translate(${dx} 1036)`}><Plate />
        {lift < 1 && <g transform={`translate(${lift * -60} ${-6 - lift * 520}) rotate(${lift * -35})`} opacity={1 - lift * 0.6}><Dome /></g>}
        {lift === 1 && t < M.where && [[-60, -46, 0.5], [40, -62, 0.8], [6, -28, 1.1]].map(([x, y, o], i) => { const a = t - M.lift - o; return a > 0 && a < 0.6 && <path key={i} transform={`translate(${x} ${y}) scale(${Math.sin((a / 0.6) * Math.PI) * 1.3})`} d="M0 -24L6 -6 24 0 6 6 0 24 -6 6 -24 0 -6 -6Z" fill="#ffd45e" />; })}
      </g>}
      <g transform={`translate(${gx + sniff * 0.4 - (t > M.think && t < M.large ? 18 : 0)} ${gy})`}>
        <Gus t={t} m={gm} talk={talk("gus", t)} holding={t > M.leave} />
        {t >= M.leave && <g transform="translate(-150 60)"><Plate s={1.9} /></g>}
      </g>
      {big > 0.05 && t < M.leave && <g transform={`translate(470 ${1010 - big * 30}) scale(${big})`}><Plate s={2.1} /></g>}
      {t > M.big && [0, 1, 2, 3, 4].map((i) => { const a = (t - M.big - i * 0.09) / 0.7; return a > 0 && a < 1 && <g key={i} transform={`translate(${800 - a * 340} ${830 - Math.sin(a * Math.PI) * 230 + a * 60}) rotate(${a * 400 + i * 50})`}><rect x="-36" y="-22" width="72" height="44" rx="7" fill="#7dffb0" /><circle r="12" fill="#1f9d5c" /></g>; })}
      <Puff t={t} at={M.run + 0.05} x={150} y={1010} /><Puff t={t} at={M.back + 0.3} x={250} y={1015} /><Puff t={t} at={M.penny} x={450} y={1010} n={8} />
      {drop && t < M.promo && [0, 1, 2].map((i) => { const a = (t - M.debt - i * 0.1) / 0.8; return a > 0 && a < 1 && <g key={i} transform={`translate(${215 + (i - 1) * 60} ${760 - a * 260})`} opacity={1 - a}><rect x="-34" y="-20" width="68" height="40" rx="7" fill="#7dffb0" /><path d="M-34 -20Q-60 -44 -76 -22M34 -20Q60 -44 76 -22" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" /></g>; })}
    </g>
  );
};

const Debt = ({ t }) => {
  const hit = t > M.debt, n = Math.round(mix(t, M.debt, M.debt + 0.55, 37, 87)), k = hit ? Math.max(0, 1 - (t - M.debt) / 0.9) : 0;
  return <div style={{ position: "absolute", top: 180, width: "100%", display: "flex", justifyContent: "center" }}>
    <div style={{ background: "#120f1c", border: `7px solid ${hit ? "#ff4d5e" : "#fff4dc"}`, borderRadius: 34, padding: "8px 36px 14px", color: "#fff", fontWeight: 900, fontSize: 58, letterSpacing: -1, wordSpacing: 8, transform: `translateX(${Math.sin(t * 80) * k * 12}px) scale(${1 + k * 0.4})`, transformOrigin: "50% 0" }}>CHATTY'S DEBT <span style={{ color: "#ff4d5e", fontVariantNumeric: "tabular-nums" }}>${n}</span></div>
  </div>;
};
const Caption = ({ t }) => {
  const r = T.rows.find((r) => t >= r.t - 0.03 && t < r.end + 0.22); if (!r) return null;
  const shown = r.at.filter((x) => x <= t + 0.03).length;
  return <div style={{ position: "absolute", left: 70, right: 130, top: 1290, height: 230, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ textAlign: "center", fontWeight: 900, fontSize: 84, lineHeight: 1.12, letterSpacing: -2, wordSpacing: 10, color: "#fff", WebkitTextStroke: "20px #120f1c", paintOrder: "stroke fill" }}>
      {r.text.split(" ").map((w, i) => <span key={i} style={{ color: i === shown - 1 ? COL[r.who] : "#fff", opacity: i < shown ? 1 : 0 }}>{w} </span>)}
    </div>
  </div>;
};

export const Burger = () => {
  const t = useCurrentFrame() / FPS;
  const i = SHOTS.reduce((a, s, j) => (t >= s[0] ? j : a), 0), [from, x, y, z0] = SHOTS[i], z = z0 * (1 + Math.min(0.09, (t - from) * (t > M.think && t < M.large ? 0.09 : 0.025)));
  const shake = t > M.debt && t < M.debt + 0.35 ? Math.sin(t * 95) * 14 : 0;
  return (
    <AbsoluteFill style={{ background: "#1d7f86", fontFamily: FONT }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {t >= M.kitchen && t < M.back ? <Kitchen t={t} /> : <g transform={`translate(${540 + shake} 900) scale(${z}) translate(${-x} ${-y})`}><Stage t={t} menu={z0 === 1} /></g>}
      </svg>
      <Debt t={t} /><Caption t={t} />
      <Audio src={staticFile("burger.wav")} />
    </AbsoluteFill>
  );
};
