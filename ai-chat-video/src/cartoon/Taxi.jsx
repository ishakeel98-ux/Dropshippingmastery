import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, Easing } from "remotion";
import { INK, VBill, VChatty, VGus, VPenny } from "./vintage.jsx";
import { Caption, Debt, Film, FONT, FPS, mix, pop, talkIn } from "./kit.jsx";
import { build } from "./taxi.js";
import voices from "../voices/taxi.js";
export const T = build(voices);
const { M } = T, talk = talkIn(T.rows), G = 1240, LAP = 2600; // G = road level under the car, LAP = length of one loop of the city
const O = { stroke: INK, strokeWidth: 8, strokeLinejoin: "round", strokeLinecap: "round" };

const driving = (t) => t >= M.go && t < M.stop;
// How far the city has scrolled. The car brakes at the toll booth, then goes round again.
const scroll = (t) => {
  if (t < M.toll1End) return mix(t, M.go, M.p1, 0, LAP);
  if (t < M.toll2End) return mix(t, M.l1, M.p2, LAP, LAP * 2);
  if (t < M.fast) return LAP * 2 + mix(t, M.l2, M.l2 + 0.5, 0, 200, Easing.in(Easing.quad)) + Math.max(0, t - M.l2 - 0.5) * 1000;
  return scroll(M.fast - 0.001) + (t - M.fast) * 5200;
};

const TaxiCap = () => <g transform="rotate(-6) translate(0 -104)" {...O}><path d="M-100 -12Q-108 -70 0 -76Q108 -70 100 -12Z" fill="#e5b13a" /><path d="M-92 -26H92V4H-92Z" fill="#fff6dd" strokeWidth="6" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-90 + i * 15} y={i % 2 ? -24 : -11} width="15" height="13" fill={INK} stroke="none" />)}<path d="M-96 2Q0 -10 96 2Q88 30 0 24Q-88 30 -96 2Z" fill="#33292e" /><circle cy="-44" r="13" fill="#c93a34" strokeWidth="6" /></g>;
const Wheel = ({ x, a }) => <g transform={`translate(${x} -72) rotate(${a})`} {...O}><circle r="72" fill="#33292e" /><circle r="47" fill="#f1e2b8" /><circle r="26" fill="#a9ada0" />{[0, 90, 180, 270].map((r) => <path key={r} d="M0 -26V-44" transform={`rotate(${r})`} strokeWidth="6" />)}</g>;

const Car = ({ t, x, y = G, roll = 0, tilt = 0, chatty = true, gus = true, cm, gm, meter }) => {
  const b = driving(t) ? Math.sin(t * 34) * 5 : Math.sin(t * 22) * 1.5;
  return <g transform={`translate(${x} ${y})`}>
    <ellipse cy="4" rx="420" ry="24" fill="#1c0f0a" opacity=".4" />
    <g transform={`translate(0 ${b}) rotate(${tilt})`}>
      <path d="M-262 -200V-292Q-262 -312 -240 -312H200V-200Z" fill="#6b2a25" {...O} /><path d="M-60 -200V-318Q-60 -332 -46 -332H-24V-200Z" fill="#8c3a31" {...O} />
      {gus && <g transform="translate(-160 -352) scale(.62)"><VGus t={t} m={gm} talk={talk("gus", t)} /></g>}
      {chatty && <g transform="translate(66 -352) scale(.78)"><VChatty t={t} m={cm} talk={talk("chatty", t)} cap={<TaxiCap />} arms={cm === "happy" && !driving(t) ? undefined : { 1: [116, 104, 200, 176, -8, true], "-1": [-62, 128, 40, 206, 14, true] }} /></g>}
      <path d="M196 -214L236 -372" stroke={INK} strokeWidth="20" strokeLinecap="round" /><path d="M196 -214L236 -372" stroke="#c9cbbd" strokeWidth="9" strokeLinecap="round" />
      <path d="M148 -196L166 -262" {...O} strokeWidth="11" /><ellipse cx="163" cy="-268" rx="15" ry="44" transform="rotate(14 163 -268)" fill="none" {...O} strokeWidth="13" />
      <g transform="translate(-328 -214) scale(.56)"><VBill t={t} talk={talk("bill", t)} text={meter} bad={t > M.bill} /></g>
      <path d="M-424 -92Q-436 -196 -372 -214Q-300 -226 -262 -214L206 -214Q340 -212 392 -186Q430 -166 424 -92Q420 -64 390 -62H-394Q-420 -64 -424 -92Z" fill="#e5b13a" {...O} strokeWidth="10" />
      <path d="M-420 -96Q-300 -84 420 -96Q418 -68 390 -66H-394Q-416 -68 -420 -96Z" fill="#b07d22" /><path d="M-360 -196Q-300 -206 -270 -198M220 -198Q330 -196 372 -174" stroke="#f9dc8b" strokeWidth="8" strokeLinecap="round" fill="none" />
      <g>{Array.from({ length: 30 }, (_, i) => <rect key={i} x={-300 + i * 19} y={i % 2 ? -152 : -138} width="19" height="14" fill={INK} />)}<path d="M-300 -152H270V-124H-300Z" fill="none" {...O} strokeWidth="5" /></g>
      <path d="M-52 -212V-68M140 -212V-68" {...O} strokeWidth="6" fill="none" /><path d="M96 -178H124" {...O} strokeWidth="12" />
      <text x="44" y="-92" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="36" letterSpacing="4" fill={INK}>TAXI</text>
      <circle cx="402" cy="-158" r="24" fill="#fff0b8" {...O} /><rect x="352" y="-100" width="92" height="28" rx="13" fill="#c9cbbd" {...O} /><rect x="-446" y="-100" width="92" height="28" rx="13" fill="#c9cbbd" {...O} />
      <path d="M-346 -62A92 92 0 0 1 -164 -62ZM164 -62A92 92 0 0 1 346 -62Z" fill="#4b2b18" {...O} />
    </g>
    <Wheel x={-255} a={roll} /><Wheel x={255} a={roll} />
  </g>;
};

const TaxiDefs = () => <defs>
  <linearGradient id="sky" x2="0" y2="1"><stop offset="0" stopColor="#7fa39b" /><stop offset=".6" stopColor="#e3d5a4" /><stop offset="1" stopColor="#ecc38b" /></linearGradient>
  <linearGradient id="road" x2="0" y2="1"><stop offset="0" stopColor="#7d756b" /><stop offset="1" stopColor="#453c38" /></linearGradient>
  <linearGradient id="hall" x2="0" y2="1"><stop offset="0" stopColor="#d8c08d" /><stop offset="1" stopColor="#b48a5c" /></linearGradient>
  <linearGradient id="pane" x2="1" y2="1"><stop offset="0" stopColor="#b9cfc0" /><stop offset="1" stopColor="#6f938c" /></linearGradient>
</defs>;
const Road = ({ s = 0 }) => <g>
  <rect x="-500" y="1130" width="2100" height="1200" fill="url(#road)" /><rect x="-500" y="1060" width="2100" height="74" fill="#c9b78c" {...O} /><path d="M-500 1112H1600" stroke="#9a855d" strokeWidth="9" />
  {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${((i * 200 - s) % 2400 + 2400) % 2400 - 500} 1062l-16 46`} stroke="#8a7650" strokeWidth="5" />)}
  {Array.from({ length: 8 }, (_, i) => { const x = ((i * 330 - s * 1.15) % 2640 + 2640) % 2640 - 620; return <path key={i} d={`M${x} 1560h170l-22 34h-170Z`} fill="#f1e2b8" opacity=".8" />; })}
</g>;
const Cloud = ({ x, y, k = 1 }) => <path transform={`translate(${x} ${y}) scale(${k})`} d="M-120 30Q-150 -20 -90 -30Q-70 -84 -10 -62Q40 -96 74 -44Q140 -44 124 30Z" fill="#f7ecd0" opacity=".85" />;
const Plane = () => <g {...O}><path d="M-40 -14L-96 -92H-62L30 -16Z" fill="#a9ada0" /><path d="M-190 -26L-226 -92H-190L-140 -30Z" fill="#c93a34" /><path d="M-200 -24Q-60 -44 130 -34Q190 -28 196 0Q180 26 110 28H-120Q-190 20 -200 -24Z" fill="#fffaf0" /><path d="M-190 -2H194" stroke="#c93a34" strokeWidth="10" /><path d="M-20 6L-90 92H-52L58 8Z" fill="#c9cbbd" />{[-100, -60, -20, 20, 60, 100].map((x) => <circle key={x} cx={x} cy="-16" r="8" fill="#6f938c" strokeWidth="5" />)}<path d="M146 -26Q170 -24 178 -10H150Z" fill="#6f938c" strokeWidth="5" /></g>;

// The kerb where Gus is picked up. The big sign sits above the frame until the reveal.
const Terminal = ({ t }) => <g>
  <rect x="-500" y="-700" width="2100" height="1800" fill="url(#sky)" /><Cloud x={120} y={-190} k={1.3} /><Cloud x={960} y={-330} k={1.1} />
  {t > M.reveal && <g transform={`translate(${mix(t, M.reveal, M.reveal + 2.4, -350, 1650, Easing.linear)} ${mix(t, M.reveal, M.reveal + 2.4, -60, -330, Easing.linear)}) rotate(-8) scale(1.1)`}><Plane /></g>}
  <g {...O}>
    <rect x="-450" y="250" width="1980" height="816" fill="url(#hall)" /><rect x="-480" y="232" width="2040" height="42" fill="#8a5538" />
    {[-330, -90, 150, 390, 630, 870, 1110, 1350].map((x) => <g key={x}><rect x={x} y="350" width="200" height="600" fill="url(#pane)" /><path d={`M${x} 640h200M${x + 100} 350v600`} strokeWidth="5" /><path d={`M${x + 24} 560L${x + 80} 390`} stroke="#e7f0df" strokeWidth="10" opacity=".7" /></g>)}
    <path d="M200 236V170M880 236V170" strokeWidth="14" /><rect x="130" y="10" width="820" height="172" rx="16" fill="#a8322b" strokeWidth="11" /><rect x="150" y="30" width="780" height="132" rx="8" fill="none" stroke="#f1e2b8" strokeWidth="6" />
    <text x="540" y="142" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="128" letterSpacing="14" fill="#fff6dd" stroke="none">AIRPORT</text>
    <g transform="translate(905 1062)"><path d="M-70 -20V-190M-70 -20H70" strokeWidth="11" fill="none" /><rect x="-56" y="-92" width="124" height="68" rx="9" fill="#7a4526" /><rect x="-44" y="-150" width="98" height="56" rx="9" fill="#6f938c" /><circle cx="-46" cy="-6" r="13" fill="#33292e" /><circle cx="52" cy="-6" r="13" fill="#33292e" /></g>
  </g>
</g>;

const wrap = (x, p) => ((x % p) + p) % p;
const HOUSES = [["#a65c48", 330, 260], ["#7f9a86", 470, 300], ["#d0a758", 280, 240], ["#8a6a86", 420, 280], ["#b98a5a", 360, 220], ["#6f8c93", 520, 300], ["#c4764f", 300, 260], ["#93a57c", 400, 220]];
const City = ({ t }) => {
  const s = scroll(t), P = HOUSES.reduce((a, h) => a + h[2], 0), fast = driving(t) && Math.abs(scroll(t + 0.03) - s) > 25;
  let hx = 0; const bx = wrap(870 - s + 1000, LAP) - 1000, ex = wrap(2100 - s + 1000, LAP) - 1000;
  const penny = T.rows.some((r) => r.who === "penny" && t >= r.t && t < r.end) ? "smug" : "happy";
  return <g>
    <rect x="-500" y="-700" width="2100" height="1800" fill="url(#sky)" /><Cloud x={wrap(300 - s * 0.05, 1700) - 300} y={330} k={1.2} /><Cloud x={wrap(1100 - s * 0.05, 1700) - 300} y={210} />
    {HOUSES.map(([c, h, w], i) => { const at = hx; hx += w; return [0, 1].map((n) => { const x = wrap(at - s * 0.5, P) - 500 + n * P; return x > 1500 ? null : <g key={i + "-" + n} {...O} transform={`translate(${x} 1062)`}><rect y={-h} width={w - 14} height={h} fill={c} /><rect x="-8" y={-h - 14} width={w + 2} height="24" fill="#5a3427" />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((q) => r * 100 + 90 < h && <rect key={r + "" + q} x={24 + q * (w - 50) / 3} y={-h + 34 + r * 100} width={(w - 110) / 3} height="54" fill={(i + r + q) % 3 ? "#5c4a44" : "#f4d991"} strokeWidth="6" />))}</g>; }); })}
    {ex < 1500 && <g transform={`translate(${ex} 1062)`} {...O}><path d="M-90 0V-250M90 0V-250" strokeWidth="16" /><rect x="-170" y="-430" width="340" height="190" rx="12" fill="#f1e2b8" /><circle cx="-88" cy="-335" r="58" fill="#d9607c" /><circle cx="-88" cy="-335" r="20" fill="#f1e2b8" /><text x="68" y="-310" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="66" fill={INK} stroke="none">EAT</text></g>}
    <Road s={s} />
    {bx < 1500 && <g transform={`translate(${bx} 1075)`} {...O}>
      <rect x="-150" y="-440" width="300" height="440" fill="#4b2b2a" /><g transform="translate(0 -290) scale(.78)" stroke="none"><VPenny t={t} m={penny} talk={talk("penny", t)} /></g>
      <rect x="-158" y="-165" width="316" height="170" fill="#a8322b" /><rect x="-176" y="-184" width="352" height="30" fill="#f1e2b8" /><path d="M-150 -440V-170M150 -440V-170" strokeWidth="18" />
      <path d="M-190 -440L-160 -530H160L190 -440Z" fill="#fffaf0" />{[-1, 0, 1].map((i) => <path key={i} d={`M${i * 116 - 30} -440L${i * 98 - 26} -530H${i * 98 + 26}L${i * 116 + 30} -440Z`} fill="#c93a34" strokeWidth="5" />)}
      <text y="-58" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="76" fill="#fff6dd" stroke="none">TOLL $5</text>
    </g>}
    {fast && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${wrap(i * 377 - t * 5200, 1900) - 300} ${470 + (i * 173) % 700}h${170 + (i * 61) % 150}`} stroke="#fff6dd" strokeWidth="9" strokeLinecap="round" opacity=".75" />)}
  </g>;
};

const Stage = ({ t }) => {
  const city = driving(t);
  const x = t < M.day ? mix(t, 0, M.day - 0.1, -700, 540, Easing.out(Easing.cubic)) : t >= M.stop && t < M.here ? mix(t, M.stop, M.stop + 0.42, -500, 540, Easing.out(Easing.back(1.1))) : 540;
  const cx = city ? 480 + (t < M.go + 0.3 ? mix(t, M.go, M.go + 0.3, 60, 0) : 0) : x;
  const brake = Math.max(0, ...[M.day - 0.25, M.p1 - 0.05, M.p2 - 0.05, M.stop + 0.35].map((a) => (t > a - 0.2 && t < a + 0.35 ? Math.sin(((t - a + 0.2) / 0.55) * Math.PI) : 0)));
  const out = t >= M.stomp && t < M.drive, gin = t >= M.hop + 0.4, k = mix(t, M.hop, M.hop + 0.4, 0, 1, Easing.linear);
  const cm = t < M.order ? "happy" : t < M.ok ? "neutral" : t < M.stomp ? "happy" : t < M.go ? "shock" : t < M.p1 ? "happy" : t < M.same ? "happy" : t < M.popular ? "neutral" : t < M.fast ? "smug" : t < M.start ? "happy" : t < M.already ? "neutral" : t < M.stare ? "smug" : t < M.said ? "neutral" : t < M.bill ? "smug" : t < M.debt ? "neutral" : t < M.stars ? "panic" : t < M.rate ? "happy" : "sad";
  const gm = t > M.stomp + 0.4 && t < M.did ? "shock" : t > M.go && t < M.p1 - 0.2 ? "panic" : t > M.l1 && t < M.p2 - 0.2 ? "panic" : t > M.fast && t < M.stop + 0.6 ? "panic" : t > M.reveal && t < M.why ? "shock" : "neutral";
  const paid = T.tolls.filter((a) => a <= t).length;
  const st = t - M.stomp - 0.12, hop = out && t < M.did ? Math.abs(Math.sin((st / 0.35) * Math.PI)) * 95 : 0;
  return <g>
    {city ? <City t={t} /> : <><Terminal t={t} /><Road /></>}
    {!city && !gin && <g transform={`translate(${380} ${868 - Math.sin(k * Math.PI) * 190}) scale(.62)`}><VGus t={t} m={gm} talk={talk("gus", t)} /></g>}
    <Car t={t} x={cx} roll={city ? scroll(t) * 0.8 : x * 0.8} tilt={brake * 4} chatty={!out} gus={gin} cm={cm} gm={gm} meter={t > M.bill ? "$60" : `$${paid * 5}`} />
    {out && <g>
      <g transform={`translate(745 1352) scale(1 ${1 - (hop < 20 ? 0.25 : 0)})`} {...O}><path d="M-170 -22L-60 -44L60 -20L170 -42L186 18L64 40L-60 14L-186 36Z" fill="#f1e2b8" /><path d="M-60 -44V14M60 -20L64 40" strokeWidth="5" /><path d="M-140 14Q-80 -20 -20 2T150 -8" stroke="#c93a34" strokeWidth="7" fill="none" strokeDasharray="16 14" /></g>
      <g transform={`translate(745 ${1066 - hop})`}><VChatty t={t} m={t < M.did ? (hop < 40 ? "panic" : "happy") : "happy"} talk={talk("chatty", t)} cap={<TaxiCap />} /></g>
      {t < M.did && hop < 35 && [-1, 1].map((s) => <g key={s}>{[0, 1, 2].map((i) => <path key={i} d={`M${745 + s * (190 + i * 14)} ${1330 - i * 34}l${s * 46} ${-10 - i * 14}`} stroke="#fff6dd" strokeWidth="11" strokeLinecap="round" />)}</g>)}
    </g>}
    {city && T.tolls.map((a, i) => { const p = (t - a + 0.1) / 0.7; return p > 0 && p < 1 && <g key={i} transform={`translate(${560 + p * 290} ${800 - Math.sin(p * Math.PI) * 210}) rotate(${p * 420 + i * 40})`} {...O} strokeWidth="6"><rect x="-38" y="-23" width="76" height="46" rx="6" fill="#8fbf7f" /><circle r="12" fill="#4f8a4c" /></g>; })}
    {brake > 0 && [0, 1, 2, 3].map((i) => <circle key={i} cx={cx - 330 - i * 46} cy={G - 14 - brake * 26 * (i % 2 + 0.5)} r={brake * (40 - i * 6)} fill="#f7ecd0" {...O} strokeWidth="5" opacity=".85" />)}
  </g>;
};

// [from, centre x, centre y, zoom]
const SHOTS = [
  [0, 540, 1010, 1.2], [M.order - 0.05, 400, 890, 1.7], [M.hop, 540, 1010, 1.2], [M.ok - 0.05, 600, 900, 1.75], [M.stomp, 610, 1080, 1.22],
  [M.did - 0.05, 735, 1080, 1.55], [M.drive - 0.05, 400, 890, 1.8], [M.go, 540, 940, 1], [M.same - 0.05, 350, 890, 1.75], [M.popular - 0.05, 545, 890, 1.75], [M.fast, 540, 940, 1],
  [M.stop, 540, 1010, 1.2], [M.here - 0.05, 600, 900, 1.6], [M.start - 0.05, 400, 890, 1.7], [M.reveal, 540, 700, 0.85],
  [M.stare, 470, 910, 1.55], [M.why - 0.05, 390, 890, 1.8], [M.said - 0.05, 605, 890, 1.8], [M.bill - 0.05, 235, 960, 2.1], [M.debt, 540, 1010, 1.2], [M.stars - 0.05, 600, 900, 1.65], [M.rate, 540, 1010, 1.2],
];
const Rating = ({ t }) => { const p = pop(t, M.rate + 0.05, 9); return p > 0 && <div style={{ position: "absolute", top: 335, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${p}) rotate(-4deg)` }}>
  <div style={{ background: "#f1e2b8", border: `10px solid ${INK}`, borderRadius: 30, padding: "16px 40px 22px", textAlign: "center", fontWeight: 900, color: INK }}>
    <div style={{ fontSize: 50 }}>GUS RATED YOU</div>
    <svg width="560" height="112" viewBox="0 0 560 112">{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${60 + i * 110} 60)`} d="M0 -46L14 -15 47 -13 21 9 30 42 0 23 -30 42 -21 9 -47 -13 -14 -15Z" fill={i ? "#cdbb8a" : "#e5a92f"} {...O} />)}</svg>
  </div></div>; };

export const Taxi = () => {
  const f = useCurrentFrame(), t = f / FPS, d = Math.floor(f / 2) * 2 / FPS;
  const i = SHOTS.reduce((a, s, j) => (t >= s[0] ? j : a), 0); let [from, x, y, z] = SHOTS[i];
  if (from === M.reveal) { const e = [mix(t, from, from + 0.7, 1010, y), mix(t, from, from + 0.7, 1.2, z)]; y = e[0]; z = e[1]; } else z *= 1 + Math.min(0.08, (t - from) * 0.025);
  const near = (a, n) => (t > a && t < a + 0.35 ? Math.sin(t * 95) * n : 0), st = t > M.stomp && t < M.did && (t - M.stomp - 0.12) % 0.35 < 0.07 ? 12 : 0;
  return <AbsoluteFill style={{ background: "#7fa39b", fontFamily: FONT }}>
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ filter: "saturate(.92) sepia(.1)" }}><TaxiDefs />
      <g transform={`translate(${540 + near(M.debt, 14) + near(M.rate, 10)} ${900 + st}) scale(${z}) translate(${-x} ${-y})`}><Stage t={d} /></g></svg>
    <Film f={f} /><Debt t={t} at={M.debt} from={87} to={147} /><Rating t={t} /><Caption t={t} rows={T.rows} />
    <Audio src={staticFile("taxi.wav")} />
  </AbsoluteFill>;
};
