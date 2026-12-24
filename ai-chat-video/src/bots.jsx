import React from "react";

// Original characters, drawn as SVG. t = seconds, talk = 0..1 mouth opening.
const INK = "#15121f";
const Eye = ({ x, y, r = 25, look = 0, lid = 0, blink }) => (
  <g transform={`translate(${x} ${y}) scale(1 ${blink ? 0.08 : 1})`}>
    <circle r={r} fill="#fff" />
    <circle cx={look * 8} cy={3} r={r * 0.5} fill={INK} />
    <circle cx={look * 8 + 5} cy={-3} r={r * 0.17} fill="#fff" />
    {lid ? <rect x={-r - 3} y={-r - 4} width={r * 2 + 6} height={(r * 2 + 4) * lid} fill="var(--face)" /> : null}
  </g>
);
const X = ({ x, y }) => <path d={`M${x - 17} ${y - 17}l34 34M${x + 17} ${y - 17}l-34 34`} stroke="#fff" strokeWidth="10" strokeLinecap="round" />;

export const Mouth = ({ m, talk, y = 0, c = "#fff" }) => {
  if (talk > 0.05) return <ellipse cx="0" cy={y} rx={22 - talk * 4} ry={5 + talk * 17} fill={c} />;
  const s = { fill: "none", stroke: c, strokeWidth: 9, strokeLinecap: "round" };
  if (m === "happy") return <path d={`M-32 ${y - 7}Q0 ${y + 32} 32 ${y - 7}Z`} fill={c} />;
  if (m === "smug") return <path d={`M-24 ${y + 4}Q8 ${y + 17} 30 ${y - 11}`} {...s} />;
  if (m === "shock") return <ellipse cx="0" cy={y + 3} rx="12" ry="16" fill={c} />;
  if (m === "panic") return <path d={`M-34 ${y + 6}l11 -12 11 12 11 -12 11 12 11 -12 13 12`} {...s} strokeWidth={8} strokeLinejoin="round" />;
  if (m === "sad" || m === "dead") return <path d={`M-26 ${y + 12}Q0 ${y - 14} 26 ${y + 12}`} {...s} />;
  return <path d={`M-22 ${y}h44`} {...s} />;
};
export const Eyes = ({ m, blink, t, dx = 47, y = 0 }) => {
  if (m === "dead") return <><X x={-dx} y={y} /><X x={dx} y={y} /></>;
  if (m === "happy") return [-dx, dx].map((x) => <path key={x} d={`M${x - 22} ${y + 9}Q${x} ${y - 28} ${x + 22} ${y + 9}`} fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" />);
  const p = { shock: { r: 31 }, panic: { r: 30, look: Math.sin(t * 9) }, smug: { lid: 0.42, look: 0.7 }, sad: { lid: 0.22 }, neutral: {} }[m] || {};
  return <><Eye x={-dx} y={y} {...p} blink={blink} /><Eye x={dx} y={y} {...p} blink={blink} /></>;
};
const Tears = ({ t }) => [-50, 50].map((x) => [0, 0.5].map((o) => {
  const p = (t * 1.3 + o) % 1;
  return <ellipse key={x + "" + o} cx={x} cy={38 + p * 95} rx="7" ry="11" fill="#6fd0ff" opacity={1 - p} />;
}));
const Sweat = ({ t }) => [0, 0.5].map((o) => {
  const p = (t * 1.1 + o) % 1;
  return <ellipse key={o} cx={o ? 118 : -118} cy={-55 + p * 75} rx="8" ry="13" fill="#6fd0ff" opacity={1 - p} />;
});

export const Chatty = ({ m = "neutral", t = 0, talk = 0, size = 400, head = false, extra }) => {
  const blink = m !== "dead" && t % 3.7 < 0.12;
  const bob = head ? 0 : Math.sin(t * 2.4) * 5;
  const shake = m === "panic" ? Math.sin(t * 55) * 4 : 0;
  const tilt = m === "dead" ? 9 : m === "smug" ? -4 : 0;
  const arm = m === "panic" ? 58 + Math.sin(t * 16) * 10 : m === "happy" ? 36 + Math.sin(t * 8) * 12 : m === "sad" || m === "dead" ? -48 : -22;
  return (
    <svg viewBox={head ? "-140 -165 280 280" : "-205 -190 410 440"} width={size} height={head ? size : size * (440 / 410)} style={{ "--face": "#272138", overflow: "visible" }}>
      <g transform={`translate(${shake} ${bob})`}>
        {!head && <g>
          <g transform={`rotate(${arm} -78 135)`}><rect x="-140" y="122" width="70" height="25" rx="12" fill="#d97a12" /><circle cx="-146" cy="134" r="21" fill="#ffb02e" /></g>
          <g transform={`rotate(${-arm} 78 135)`}><rect x="70" y="122" width="70" height="25" rx="12" fill="#d97a12" /><circle cx="146" cy="134" r="21" fill="#ffb02e" /></g>
          <rect x="-52" y="205" width="34" height="38" rx="12" fill="#d97a12" /><rect x="18" y="205" width="34" height="38" rx="12" fill="#d97a12" />
          <rect x="-80" y="95" width="160" height="122" rx="38" fill="#f59a1c" />
          <rect x="-46" y="128" width="92" height="54" rx="14" fill="#272138" />
          <text x="0" y="168" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="36" fill={m === "dead" ? "#ff4d5e" : "#7dffb0"}>{m === "dead" ? "$0" : "$$"}</text>
        </g>}
        <g transform={`rotate(${tilt})`}>
          <path d="M0 -112V-146" stroke="#d97a12" strokeWidth="10" />
          <circle cx="0" cy="-150" r="15" fill={m === "dead" ? "#5c546f" : m === "panic" ? "#ff4d5e" : "#fff1b8"} />
          <rect x="-134" y="-32" width="24" height="62" rx="11" fill="#d97a12" /><rect x="110" y="-32" width="24" height="62" rx="11" fill="#d97a12" />
          <rect x="-118" y="-114" width="236" height="218" rx="62" fill="#ffb02e" />
          {extra}
          <path d="M-80 -92Q0 -108 80 -92" stroke="#ffd685" strokeWidth="9" fill="none" strokeLinecap="round" />
          <rect x="-94" y="-74" width="188" height="152" rx="42" fill="#272138" />
          <g transform="translate(0 -17)"><Eyes m={m} blink={blink} t={t} /></g>
          <Mouth m={m} talk={talk} y={44} />
          {m === "sad" && <Tears t={t} />}{m === "panic" && <Sweat t={t} />}
        </g>
      </g>
    </svg>
  );
};

export const Penny = ({ m = "neutral", t = 0, talk = 0, size = 300, head = false }) => {
  const blink = (t + 1.4) % 4.1 < 0.12;
  const bob = head ? 0 : Math.sin(t * 2 + 1) * 6;
  return (
    <svg viewBox={head ? "-140 -155 280 280" : "-190 -190 380 430"} width={size} height={head ? size : size * (430 / 380)} style={{ "--face": "#8d6bff", overflow: "visible" }}>
      <g transform={`translate(0 ${bob}) rotate(${m === "smug" ? 4 : 0})`}>
        {!head && <g>
          <path d="M-88 70Q-150 110 -122 150" stroke="#6243d6" strokeWidth="22" fill="none" strokeLinecap="round" />
          <path d={`M88 70Q165 80 ${150 + Math.sin(t * 3) * 6} 15`} stroke="#6243d6" strokeWidth="22" fill="none" strokeLinecap="round" />
          <g transform={`translate(${152 + Math.sin(t * 3) * 6} -8) rotate(12)`}><rect x="-36" y="-26" width="72" height="46" rx="7" fill="#7dffb0" /><circle r="13" cy="-3" fill="#1f9d5c" /></g>
          <path d="M-36 110V212M36 110V212" stroke="#6243d6" strokeWidth="24" strokeLinecap="round" />
          <ellipse cx="-44" cy="220" rx="32" ry="15" fill="#ff5c9a" /><ellipse cx="44" cy="220" rx="32" ry="15" fill="#ff5c9a" />
        </g>}
        <circle r="122" fill="#6243d6" /><circle r="106" fill="#8d6bff" />
        <circle r="106" fill="none" stroke="#b9a3ff" strokeWidth="5" strokeDasharray="4 17" />
        <g transform="translate(0 -14)"><Eyes m={m} blink={blink} t={t} dx={42} /></g>
        <circle cx="42" cy="-14" r="37" fill="none" stroke="#ffd45e" strokeWidth="7" /><path d="M76 2Q98 45 86 92" stroke="#ffd45e" strokeWidth="4" fill="none" />
        <Mouth m={m} talk={talk} y={48} />
        <g transform="translate(0 -112)"><rect x="-68" y="-6" width="136" height="16" rx="8" fill={INK} stroke="#4a4262" strokeWidth="3" /><rect x="-44" y="-66" width="88" height="64" rx="8" fill={INK} stroke="#4a4262" strokeWidth="3" /><rect x="-44" y="-24" width="88" height="14" fill="#ff5c9a" /></g>
      </g>
    </svg>
  );
};

// ChatGPT parody: tall mint robot with a headset
export const Gpt = ({ m = "neutral", t = 0, talk = 0, size = 400, head = false }) => {
  const blink = m !== "dead" && t % 3.9 < 0.12, bob = head ? 0 : Math.sin(t * 2.2) * 5, shake = m === "panic" ? Math.sin(t * 55) * 4 : 0;
  const arm = m === "panic" ? 58 + Math.sin(t * 16) * 10 : m === "happy" ? 34 + Math.sin(t * 8) * 12 : m === "sad" || m === "dead" ? -48 : -22;
  return (
    <svg viewBox={head ? "-140 -150 280 280" : "-205 -190 410 440"} width={size} height={head ? size : size * (440 / 410)} style={{ "--face": "#123a3a", overflow: "visible" }}>
      <g transform={`translate(${shake} ${bob})`}>
        {!head && <g>
          <g transform={`rotate(${arm} -66 135)`}><rect x="-138" y="123" width="76" height="24" rx="12" fill="#1a9c80" /><circle cx="-144" cy="135" r="20" fill="#2fd6b0" /></g>
          <g transform={`rotate(${-arm} 66 135)`}><rect x="62" y="123" width="76" height="24" rx="12" fill="#1a9c80" /><circle cx="144" cy="135" r="20" fill="#2fd6b0" /></g>
          <rect x="-46" y="205" width="32" height="38" rx="10" fill="#1a9c80" /><rect x="14" y="205" width="32" height="38" rx="10" fill="#1a9c80" />
          <path d="M-70 100H70L58 216H-58Z" fill="#26bd9b" strokeLinejoin="round" stroke="#26bd9b" strokeWidth="16" />
          <path d="M-14 100H14L9 124H-9Z" fill="#ff5c9a" /><path d="M-9 124H9L18 178 0 198-18 178Z" fill="#ff5c9a" />
        </g>}
        <g transform={`rotate(${m === "dead" ? 9 : m === "smug" ? -4 : 0})`}>
          <path d="M-118 -10A118 118 0 0 1 118 -10" fill="none" stroke="#e8fff9" strokeWidth="13" />
          <rect x="-104" y="-108" width="208" height="212" rx="96" fill="#2fd6b0" />
          <rect x="-84" y="-66" width="168" height="136" rx="60" fill="#123a3a" />
          <rect x="-134" y="-40" width="36" height="70" rx="18" fill="#e8fff9" /><rect x="98" y="-40" width="36" height="70" rx="18" fill="#e8fff9" />
          <path d="M-116 30Q-110 88 -50 90" fill="none" stroke="#e8fff9" strokeWidth="8" /><circle cx="-46" cy="90" r="11" fill="#e8fff9" />
          <g transform="translate(0 -14)"><Eyes m={m} blink={blink} t={t} dx={40} /></g>
          <Mouth m={m} talk={talk} y={40} />
          {m === "sad" && <Tears t={t} />}{m === "panic" && <Sweat t={t} />}
        </g>
      </g>
    </svg>
  );
};

// Claude parody: soft coral blob with round glasses and a scarf
export const Claude = ({ m = "neutral", t = 0, talk = 0, size = 300, head = false }) => {
  const blink = m !== "dead" && (t + 1.7) % 4.3 < 0.12, sq = head ? 0 : Math.sin(t * 2.3 + 1) * 0.018, shake = m === "panic" ? Math.sin(t * 52) * 4 : 0;
  const up = m === "panic" ? -95 : m === "happy" ? -50 + Math.sin(t * 8) * 14 : 25;
  return (
    <svg viewBox={head ? "-150 -150 300 300" : "-190 -190 380 430"} width={size} height={head ? size : size * (430 / 380)} style={{ "--face": "#ff8a65", overflow: "visible" }}>
      <g transform={`translate(${shake} 225) scale(${1 + sq} ${1 - sq}) translate(0 -225)`}>
        <path d={`M-112 95Q-160 ${95 + up * 0.4} -158 ${95 + up}M112 95Q160 ${95 + up * 0.4} 158 ${95 + up}`} stroke="#e56a45" strokeWidth="26" fill="none" strokeLinecap="round" />
        <path d="M-125 205V0A125 128 0 0 1 125 0V205Q125 228 100 228H-100Q-125 228 -125 205Z" fill="#ff8a65" />
        <path d="M-75 -78Q-40 -108 10 -108" stroke="#ffc2ad" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M-126 88H126V124Q0 146 -126 124Z" fill="#5b6cff" /><path d="M44 126L88 120 94 196 54 200Z" fill="#4a59e0" />
        <g transform="translate(0 -20)">
          <Eyes m={m} blink={blink} t={t} dx={50} />
          <g fill="none" stroke="#3a1c18" strokeWidth="8"><circle cx="-50" r="42" /><circle cx="50" r="42" /><path d="M-9 -4Q0 -11 9 -4M-92 -4L-122 -14M92 -4L122 -14" /></g>
        </g>
        <Mouth m={m} talk={talk} y={52} c="#3a1c18" />
        {m === "sad" && <Tears t={t} />}{m === "panic" && <Sweat t={t} />}
      </g>
    </svg>
  );
};
export const BOTS = { chatty: Chatty, penny: Penny, gpt: Gpt, claude: Claude };
