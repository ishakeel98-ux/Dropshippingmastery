import React from "react";
// Your own cast, drawn with 1950s cartoon ideas: heavy ink, bendy limbs, gloves, big mouths.
export const INK = "#1a1210";
const S = { stroke: INK, strokeWidth: 9, strokeLinejoin: "round", strokeLinecap: "round" };
const L = { ...S, fill: "none" };
export const Ink = ({ w = 6, children }) => <g stroke={INK} strokeWidth={w} strokeLinejoin="round">{children}</g>;

const Limb = ({ d, c, w = 22 }) => <><path d={d} stroke={INK} strokeWidth={w + 16} strokeLinecap="round" fill="none" /><path d={d} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" /></>;
// Glove. Fingers point up at rot 0; s = -1 mirrors it.
const Glove = ({ x, y, rot = 0, s = 1, fist }) => {
  const f = fist ? [[-20, -20], [0, -26], [20, -20]] : [[-30, -44], [0, -56], [29, -43]], th = fist ? [28, 4] : [46, -8];
  const lines = (c, w) => <g stroke={c} strokeWidth={w} strokeLinecap="round" fill="none">{f.map(([a, b], i) => <path key={i} d={`M${(i - 1) * 12} 0L${a} ${b}`} />)}<path d={`M8 8L${th[0]} ${th[1]}`} /></g>;
  return <g transform={`translate(${x} ${y}) scale(${s} 1) rotate(${rot})`}>
    {lines(INK, 40)}<circle r="29" fill="#fffaf0" stroke={INK} strokeWidth="8" />{lines("#fffaf0", 24)}
    <path d="M-9 -6V-20M9 -6V-20" {...L} strokeWidth="5" /><rect x="-24" y="19" width="48" height="19" rx="9" fill="#fffaf0" {...S} strokeWidth="7" />
  </g>;
};
const Shoe = ({ x, y, s = 1, c = "#7a4526" }) => <g transform={`translate(${x} ${y}) scale(${s} 1)`}><path d="M-24 -24Q-32 18 -20 20H58Q74 18 66 -2Q56 -22 24 -20Q8 -36 -24 -24Z" fill={c} {...S} /><path d="M34 -8Q48 -8 54 2" {...L} stroke="#fff5" strokeWidth="7" /></g>;

const Pupil = ({ x, y, k = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`}><ellipse rx="15" ry="24" fill={INK} /><ellipse cx="4" cy="-11" rx="6" ry="8" fill="#fff" /><circle cx="-5" cy="10" r="3" fill="#fff" /></g>;
export const VEyes = ({ m, t, blink, dx = 36, rx = 33, ry = 46, lid = "#e8862a", brow = 0 }) => {
  if (m === "dead") return [-dx, dx].map((x) => <path key={x} d={`M${x - 18} -18l36 36M${x + 18} -18l-36 36`} {...L} strokeWidth="13" />);
  const open = m === "shock" || m === "panic", happy = m === "happy";
  const k = open ? 1.18 : 1, look = m === "panic" ? Math.sin(t * 9) * 11 : m === "smug" ? 11 : 0;
  const by = -ry * k - 20 - (happy ? 12 : open ? 18 : 0);
  return <g>
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * dx} 0)`}>
      {blink ? <path d={`M${-rx} 6Q0 26 ${rx} 6`} {...L} /> : <>
        <ellipse rx={rx * k} ry={ry * k} fill="#fffaf0" {...S} strokeWidth="7" />
        <Pupil x={look - s * 5} y={open ? 0 : 8} k={open ? 0.62 : 1} />
        {(m === "smug" || m === "tired") && <path d={`M${-rx} ${-2}A${rx} ${ry} 0 0 1 ${rx} -2Z`} fill={lid} {...S} strokeWidth="7" />}
        {m === "sad" && <path d={`M${-rx - 1} ${s < 0 ? 4 : -24}Q${-rx} ${-ry - 4} 0 ${-ry - 3}Q${rx} ${-ry - 4} ${rx + 1} ${s < 0 ? -24 : 4}Z`} fill={lid} {...S} strokeWidth="7" />}
        {happy && <path d={`M${-rx + 5} ${ry + 9}Q0 ${ry - 9} ${rx - 5} ${ry + 9}`} {...L} strokeWidth="6" />}
      </>}
      <path d={brow ? `M${s * -26} ${by + 20}Q0 ${by + 4} ${s * 30} ${by - 10}` : m === "sad" || m === "panic" ? `M${s * -22} ${by - 8}Q${s * 6} ${by - 6} ${s * 28} ${by + 12}` : m === "smug" && s > 0 ? `M-24 ${by - 6}Q0 ${by - 30} 28 ${by - 10}` : `M-24 ${by + 6}Q0 ${by - 14} 24 ${by + 6}`} {...L} strokeWidth={brow || 11} />
    </g>)}
  </g>;
};
export const VMouth = ({ m, talk = 0, y = 0, w = 58 }) => {
  const grin = (h) => <g><path d={`M${-w} ${y - 6}Q0 ${y + 16} ${w} ${y - 6}Q${w * 0.86} ${y + h} 0 ${y + h}Q${-w * 0.86} ${y + h} ${-w} ${y - 6}Z`} fill="#5c1420" {...S} strokeWidth="8" />
    {h > 28 && <path d={`M${-w * 0.5} ${y + h - 9}Q0 ${y + h - 36 - h * 0.08} ${w * 0.5} ${y + h - 9}Q0 ${y + h + 2} ${-w * 0.5} ${y + h - 9}Z`} fill="#ef6f6c" />}
    <path d={`M${-w - 12} ${y}Q${-w - 4} ${y - 16} ${-w + 8} ${y - 15}M${w + 12} ${y}Q${w + 4} ${y - 16} ${w - 8} ${y - 15}`} {...L} strokeWidth="7" /></g>;
  if (talk > 0.05) return m === "happy" || m === "smug" ? grin(24 + talk * 40) : <g><ellipse cy={y + 12} rx={34 - talk * 7} ry={8 + talk * 25} fill="#5c1420" {...S} strokeWidth="8" />{talk > 0.45 && <ellipse cy={y + 14 + talk * 14} rx="16" ry={talk * 9} fill="#ef6f6c" />}</g>;
  if (m === "happy") return grin(58);
  if (m === "smug") return <path d={`M-38 ${y + 14}Q14 ${y + 32} 50 ${y - 8}M38 ${y - 14}Q54 ${y - 14} 60 ${y}`} {...L} />;
  if (m === "shock") return <g><ellipse cy={y + 18} rx="25" ry="33" fill="#5c1420" {...S} strokeWidth="8" /><ellipse cy={y + 36} rx="14" ry="10" fill="#ef6f6c" /></g>;
  if (m === "panic") return <g><path d={`M-52 ${y + 30}Q-58 ${y - 10} 0 ${y - 8}Q58 ${y - 10} 52 ${y + 30}Q26 ${y + 20} 0 ${y + 31}Q-26 ${y + 20} -52 ${y + 30}Z`} fill="#fffaf0" {...S} strokeWidth="8" /><path d={`M-50 ${y + 12}Q0 ${y + 4} 50 ${y + 12}M-24 ${y - 6}V${y + 24}M0 ${y - 8}V${y + 28}M24 ${y - 6}V${y + 24}`} {...L} strokeWidth="5" /></g>;
  if (m === "sad" || m === "dead") return <path d={`M-36 ${y + 26}Q0 ${y - 12} 36 ${y + 26}M-12 ${y + 36}Q0 ${y + 30} 12 ${y + 36}`} {...L} />;
  return <path d={`M-28 ${y + 8}Q0 ${y + 18} 28 ${y + 8}`} {...L} />;
};
const Drops = ({ t, sad, x = 60 }) => [0, 0.5].flatMap((o) => [-1, 1].map((s) => { const p = (t * 1.2 + o) % 1; return <path key={o + "" + s} transform={sad ? `translate(${s * x} ${36 + p * 90})` : `translate(${s * (130 + p * 60)} ${-90 - Math.sin(p * 3) * 40 + p * 40}) rotate(${s * 50})`} d="M0 -16Q15 4 0 11Q-15 4 0 -16Z" fill="#9fd8ea" stroke={INK} strokeWidth="5" opacity={1 - p * p} />; }));
// Arm positions by mood: [hand x, hand y, elbow x, elbow y, glove turn, fist]
const POSE = { happy: [172, 22, 170, 150, 22], panic: [150, -18, 215, 130, -20], sad: [118, 212, 150, 150, 170], dead: [118, 215, 150, 160, 175], shock: [168, 80, 190, 170, 30], neutral: [150, 176, 172, 120, 150], smug: [92, 176, 200, 160, -70, true] };
const Arms = ({ m, t, c, sx = 84, sy = 128, one, k = 1 }) => [-1, 1].map((s) => {
  const p = one && one[s] ? one[s] : POSE[m] || POSE.neutral, w = m === "happy" ? Math.sin(t * 9 + s) * 12 : m === "panic" ? Math.sin(t * 40) * 7 : Math.sin(t * 2.4) * 3;
  const hx = s * p[0] * k, hy = p[1] + w;
  return <g key={s}><Limb d={`M${s * sx} ${sy}Q${s * p[2] * k} ${p[3]} ${hx} ${hy + (Math.abs(p[4]) > 90 ? -26 : 26)}`} c={c} w={18} /><Glove x={hx} y={hy} rot={p[4]} s={s} fist={p[5]} /></g>;
});

export const Cap = ({ tilt = -7 }) => <g transform={`rotate(${tilt}) translate(0 -108)`}><path d="M-98 6L-64 -70Q0 -52 74 -74L100 2Q0 -20 -98 6Z" fill="#fffaf0" {...S} /><path d="M-98 6L-86 -21Q0 -44 90 -25L100 2Q0 -20 -98 6Z" fill="#c93a34" {...S} strokeWidth="7" /><circle cx="6" cy="-50" r="12" fill="#e9b53c" {...S} strokeWidth="6" /></g>;

// Chatty: a dented tin robot
export const VChatty = ({ m = "neutral", t = 0, talk = 0, cap = true, arms }) => {
  const blink = m !== "dead" && t % 3.7 < 0.13, b = Math.sin(t * 5) * 0.016, sh = m === "panic" ? Math.sin(t * 50) * 4 : 0;
  return <g transform={`translate(${sh} 250) scale(${1 + b} ${1 - b}) translate(0 -250)`}>
    <Limb d="M-34 200Q-42 230 -40 262" c="#8d8f8c" w={18} /><Limb d="M34 200Q42 230 40 262" c="#8d8f8c" w={18} /><Shoe x={-48} y={272} s={-1} /><Shoe x={48} y={272} />
    <path d="M-66 100Q-96 160 -78 214Q0 234 78 214Q96 160 66 100Z" fill="#e07f2c" {...S} /><path d="M48 106Q74 160 58 214Q72 212 76 210Q92 158 64 104Z" fill="#a9521b" />
    <rect x="-40" y="134" width="80" height="52" rx="10" fill="#f3dfb4" {...S} strokeWidth="7" /><path d="M-15 160H15" {...L} strokeWidth="8" /><path d="M-62 200h8M54 200h8" {...L} strokeWidth="7" />
    <Arms m={m} t={t} c="#8d8f8c" one={arms} />
    <g transform={`rotate(${m === "dead" ? 9 : m === "smug" ? -5 : Math.sin(t * 2.5) * 1.5})`}>
      {!cap && <g><path d="M0 -112Q-18 -124 0 -132Q18 -140 0 -150" {...L} /><circle cy="-164" r="16" fill={m === "panic" ? "#c93a34" : "#f4d35e"} {...S} /></g>}
      <path d="M-112 -28H-134Q-144 0 -134 30H-112M112 -28H134Q144 0 134 30H112" fill="#8d8f8c" {...S} />
      <path d="M-104 -96Q0 -122 104 -96Q122 -88 120 -60L112 74Q110 96 88 100Q0 114 -88 100Q-110 96 -112 74L-120 -60Q-122 -88 -104 -96Z" fill="#ee9436" {...S} strokeWidth="10" />
      <path d="M92 -92Q112 -86 111 -60L104 72Q102 90 82 94Q94 0 92 -92Z" fill="#b85f20" /><path d="M-98 -58Q-100 -80 -80 -84" {...L} stroke="#ffd9a0" strokeWidth="9" />
      <path d="M-84 -70Q0 -88 84 -70Q92 0 80 76Q0 92 -80 76Q-92 0 -84 -70Z" fill="#f7e6bd" {...S} strokeWidth="7" />
      {cap === true ? <Cap /> : cap}
      <g transform="translate(0 -20) scale(.88)"><VEyes m={m} t={t} blink={blink} lid="#e0bf86" /></g>
      <VMouth m={m} talk={talk} y={40} w={50} />
      {m === "panic" && <Drops t={t} />}{m === "sad" && <Drops t={t} sad />}
    </g>
  </g>;
};

// Penny: a rich old coin with a wad of cash
export const VPenny = ({ m = "smug", t = 0, talk = 0 }) => {
  const blink = (t + 1.4) % 4.1 < 0.13, y = Math.sin(t * 3) * 5;
  return <g transform={`translate(0 ${y})`}>
    <Limb d="M-34 108Q-50 160 -36 206" c="#4a2f6b" w={16} /><Limb d="M34 108Q50 160 36 206" c="#4a2f6b" w={16} /><Shoe x={-42} y={214} s={-1} c="#b03a5b" /><Shoe x={42} y={214} c="#b03a5b" />
    <g transform={`translate(172 ${-34 + Math.sin(t * 6) * 5}) rotate(14)`}>{[-10, 0, 10].map((r) => <g key={r} transform={`rotate(${r * 1.6})`}><rect x="-24" y="-66" width="48" height="84" rx="5" fill="#8fbf7f" {...S} strokeWidth="6" /><circle cy="-32" r="11" fill="#4f8a4c" /></g>)}</g>
    <circle r="122" fill="#6b4a95" {...S} strokeWidth="10" /><path d="M58 -106A122 122 0 0 1 58 106A150 150 0 0 0 58 -106Z" fill="#4a2f6b" /><circle r="101" fill="#a684cf" {...S} strokeWidth="6" />
    <path d="M-84 -34A90 90 0 0 1 -40 -80" {...L} stroke="#d9c5f0" strokeWidth="9" />
    <Arms m={m} t={t} c="#4a2f6b" sx={104} sy={62} one={{ "1": [172, 0, 178, 100, 6, true], "-1": m === "happy" ? [166, 30, 170, 130, 22] : [128, 104, 190, 110, -60, true] }} />
    <g transform="translate(0 -20) scale(.84)"><VEyes m={m} t={t} blink={blink} lid="#8765b4" /></g>
    <path d="M-66 -44L-84 -56M-70 -30L-90 -34" {...L} strokeWidth="6" />
    <circle cx="31" cy="-18" r="45" fill="none" stroke={INK} strokeWidth="15" /><circle cx="31" cy="-18" r="45" fill="none" stroke="#e9b53c" strokeWidth="7" /><path d="M74 -4Q98 30 88 84" {...L} strokeWidth="5" />
    <VMouth m={m} talk={talk} y={40} w={42} />
    <g transform="translate(0 -104) rotate(-7)"><path d="M-44 -4Q-38 -44 -48 -84Q0 -98 48 -84Q38 -44 44 -4Z" fill="#33292e" {...S} /><path d="M-43 -10Q-40 -24 -40 -30Q0 -20 40 -30Q40 -24 43 -10Q0 2 -43 -10Z" fill="#c93a34" /><ellipse cy="0" rx="78" ry="14" fill="#33292e" {...S} /><path d="M-26 -72Q-20 -56 -22 -42" {...L} stroke="#7d6b72" strokeWidth="7" /></g>
  </g>;
};

// Gus: grumpy cactus
export const VGus = ({ m = "neutral", t = 0, talk = 0, holding }) => {
  const blink = t % 3.3 < 0.13, b = Math.sin(t * 4) * 0.012, g = "#6f9f4f", d = "#4b7a38";
  return <g transform={`translate(0 350) scale(${1 + b} ${1 - b}) translate(0 -350)`}>
    <Limb d="M-46 300Q-56 325 -52 346" c={d} w={22} /><Limb d="M46 300Q56 325 52 346" c={d} w={22} /><Shoe x={-60} y={356} s={-1} c="#3f2c22" /><Shoe x={60} y={356} c="#3f2c22" />
    <path d="M0 -168Q124 -166 128 -30Q142 150 118 262Q96 326 0 326Q-96 326 -118 262Q-142 150 -128 -30Q-124 -166 0 -168Z" fill={g} {...S} strokeWidth="10" />
    <path d="M70 -146Q122 -118 122 -30Q136 150 112 260Q92 316 40 320Q96 120 70 -146Z" fill={d} opacity=".75" />
    <path d="M-86 150Q-92 220 -70 280M-24 190Q-28 250 -20 304M42 190Q46 250 36 304M-92 -90Q-70 -140 -30 -150" {...L} stroke="#3c632d" strokeWidth="6" />
    {[[-104, 40], [-98, 236], [106, 90], [88, 240], [-52, 240], [10, 262], [-66, -128], [74, -122]].map(([x, y]) => <path key={x} d={`M${x} ${y}l-10 -13M${x} ${y}l10 -13M${x} ${y}v-18`} {...L} strokeWidth="5" />)}
    {[-1, 1].map((s) => { const h = holding && s < 0, hy = h ? 100 : (s < 0 ? 128 : 96) + Math.sin(t * 2.4 + s) * 5, hx = s * (h ? 205 : 172); return <g key={s}><Limb d={`M${s * 118} 176Q${s * 188} 206 ${hx} ${hy + 28}`} c={g} w={34} /><Glove x={hx} y={hy} s={s} rot={h ? -30 : 8} fist={!h} /></g>; })}
    <g transform="translate(26 -170)">{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy="-20" rx="14" ry="20" fill="#d9607c" transform={`rotate(${r})`} {...S} strokeWidth="6" />)}<circle r="12" fill="#f4d35e" {...S} strokeWidth="6" /></g>
    <g transform="translate(0 -14)"><VEyes m={m === "happy" ? "smug" : m} t={t} blink={blink} lid={d} brow={m === "neutral" ? 17 : 0} /></g>
    <g transform="translate(0 32)"><VMouth m={m === "neutral" ? "sad" : m} talk={talk} y={62} w={44} /></g>
    <path d="M0 48Q-34 26 -70 58Q-92 80 -108 56Q-104 112 -52 98Q-16 90 0 68Q16 90 52 98Q104 112 108 56Q92 80 70 58Q34 26 0 48Z" fill="#6d3d20" {...S} strokeWidth="8" /><path d="M-70 76Q-44 80 -24 64M70 76Q44 80 24 64" {...L} stroke="#a8683c" strokeWidth="5" />
    <ellipse cy="42" rx="25" ry="19" fill="#8cbc68" {...S} strokeWidth="7" />
    <path d="M0 176L-44 154V200ZM0 176L44 154V200Z" fill="#c93a34" {...S} strokeWidth="8" /><circle cy="177" r="11" fill="#c93a34" {...S} strokeWidth="7" />
  </g>;
};

// Bill: an exhausted brass cash register. The drawer is his mouth.
export const VBill = ({ t = 0, talk = 0, text = "$9.00", bad, slam = 0 }) => {
  const open = Math.max(talk * 38, slam), blink = (t + 2) % 3 < 0.18;
  return <g>
    <path d="M-38 -262V-236H38V-262" fill="#7a5a26" {...S} /><path d="M-104 -258Q-112 -326 -88 -330Q0 -350 88 -330Q112 -326 104 -258Z" fill="#a87a33" {...S} /><rect x="-84" y="-318" width="168" height="50" rx="7" fill="#fff6dd" {...S} strokeWidth="7" />
    <text y="-279" textAnchor="middle" fontFamily="'Inter Display', Inter" fontWeight="900" fontSize="41" fill={bad ? "#c93a34" : INK}>{text}</text>
    <path d="M-120 -70Q-112 -196 -88 -234Q0 -250 88 -234Q112 -196 120 -70Z" fill="#c99a45" {...S} strokeWidth="10" /><path d="M72 -232Q92 -190 98 -72H114Q106 -194 84 -230Z" fill="#8f682a" /><path d="M-92 -120Q-90 -190 -72 -216" {...L} stroke="#f2d593" strokeWidth="8" />
    <g transform="translate(0 -172) scale(.72)"><VEyes m={bad && talk ? "smug" : "tired"} t={t} blink={blink} lid="#a87a33" /></g><path d="M-54 -130Q-28 -118 -6 -132M6 -132Q28 -118 54 -130" {...L} strokeWidth="6" />
    {[-72, -36, 0, 36, 72].map((x, i) => <circle key={x} cx={x} cy={-98} r="12" fill={i === 4 ? "#c93a34" : "#fff6dd"} {...S} strokeWidth="6" />)}
    <path d="M118 -150Q160 -160 152 -204" {...L} strokeWidth="13" /><circle cx="152" cy="-212" r="15" fill="#c93a34" {...S} strokeWidth="7" />
    <rect x="-134" y="-74" width="268" height="74" rx="9" fill="#7a4526" {...S} strokeWidth="10" /><rect x="-114" y="-62" width="228" height="52" fill="#2b1512" />
    <g transform={`translate(0 ${open})`}>{open > 8 && <rect x="-106" y={-64 - open * 0.55} width="212" height={open * 0.55} fill="#8fbf7f" {...S} strokeWidth="5" />}<rect x="-118" y="-64" width="236" height="56" rx="6" fill="#a4602f" {...S} strokeWidth="8" /><path d="M-26 -40Q0 -18 26 -40" {...L} strokeWidth="9" /></g>
  </g>;
};
