import React from "react";
import { Eyes, Mouth } from "../bots.jsx";
const INK = "#15121f";

export const Hat = ({ tilt = 0 }) => (
  <g transform={`rotate(${tilt}) translate(0 -112)`}>
    <path d="M-96 8L-70 -62Q0 -84 70 -62L96 8Q0 -14 -96 8Z" fill="#fff" />
    <path d="M-96 8L-88 -14Q0 -38 88 -14L96 8Q0 -14 -96 8Z" fill="#e8384f" />
    <circle cy="-46" r="15" fill="#ffb02e" />
  </g>
);

// Gus: grumpy cactus. Origin = between the eyes.
export const Gus = ({ m = "neutral", t = 0, talk = 0, holding }) => {
  const blink = t % 3.3 < 0.12, brow = m === "shock" ? -26 : 0, a = m === "neutral" ? 11 : 0;
  const rib = "#2f8f4e", body = "#46b866";
  return (
    <g style={{ "--face": body }} transform={`rotate(${Math.sin(t * 2) * 1.2} 0 300)`}>
      <path d="M-52 300V352H-86M52 300V352H86" stroke="#6b4a2f" strokeWidth="30" strokeLinecap="round" fill="none" />
      <path d={holding ? "M-105 150H-185V95" : "M-105 170H-168V70"} stroke={rib} strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M105 130H168V20" stroke={rib} strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="-125" y="-165" width="250" height="490" rx="125" fill={body} />
      <path d="M-62 -128V300M0 -150V-90M0 170V315M62 -128V300" stroke={rib} strokeWidth="7" strokeLinecap="round" opacity=".55" />
      {[[-98, 40], [-96, 200], [96, 60], [98, 220], [-34, 230], [34, 270], [-100, 120], [30, -118], [-40, -112]].map(([x, y]) => <path key={x + "," + y} d={`M${x} ${y}l-9 -11M${x} ${y}l9 -11M${x} ${y}v-15`} stroke="#e9ffd8" strokeWidth="4" strokeLinecap="round" />)}
      <g transform="translate(20 -168)">{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy="-20" rx="13" ry="20" fill="#ff5c9a" transform={`rotate(${r})`} />)}<circle r="11" fill="#ffd45e" /></g>
      <Eyes m={m} blink={blink} t={t} dx={47} />
      <path d={`M-86 ${-46 + brow - a}L-20 ${-38 + brow + a}M86 ${-46 + brow - a}L20 ${-38 + brow + a}`} stroke={INK} strokeWidth="15" strokeLinecap="round" />
      <Mouth m={m === "neutral" ? "sad" : m} talk={talk} y={98} c={INK} />
      <path d="M0 56Q-30 38 -62 66Q-84 84 -98 66Q-86 108 -44 98Q-14 90 0 74Q14 90 44 98Q86 108 98 66Q84 84 62 66Q30 38 0 56Z" fill="#6b3f22" />
      <path d="M-30 150L0 164L-30 180ZM30 150L0 164L30 180Z" fill="#e8384f" stroke="#e8384f" strokeWidth="10" strokeLinejoin="round" />
    </g>
  );
};

// Bill: tired cash register. His drawer is his mouth. Origin = centre of the base.
export const Bill = ({ t = 0, talk = 0, text = "$9.00", bad, slam = 0 }) => {
  const open = Math.max(talk * 34, slam), blink = (t + 2) % 3 < 0.16;
  return (
    <g style={{ "--face": "#b9c3d9" }}>
      <rect x="-50" y="-262" width="100" height="40" fill="#79839c" />
      <rect x="-98" y="-322" width="196" height="76" rx="16" fill="#3b4256" /><rect x="-86" y="-311" width="172" height="54" rx="9" fill="#0f1a16" />
      <text y="-269" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="43" fill={bad ? "#ff4d5e" : "#7dffb0"}>{text}</text>
      <path d="M-112 -78L-88 -232Q-85 -240 -76 -240H76Q85 -240 88 -232L112 -78Z" fill="#b9c3d9" stroke="#b9c3d9" strokeWidth="14" strokeLinejoin="round" />
      <g transform="translate(0 -182)"><Eyes m="smug" blink={blink} t={t} dx={44} /></g>
      <path d="M-70 -146Q-44 -134 -20 -146M20 -146Q44 -134 70 -146" stroke="#8791ab" strokeWidth="6" fill="none" strokeLinecap="round" />
      {[-60, -20, 20, 60].map((x, i) => <rect key={x} x={x - 14} y={-114} width="28" height="19" rx="6" fill={["#e8384f", "#fff", "#fff", "#7dffb0"][i]} />)}
      <rect x="-124" y="-72" width="248" height="72" rx="12" fill="#79839c" />
      <rect x="-110" y="-62" width="220" height="54" rx="6" fill={INK} />
      <g transform={`translate(0 ${open})`}><rect x="-114" y="-64" width="228" height="56" rx="9" fill="#98a3bd" /><rect x="-26" y="-43" width="52" height="13" rx="6" fill="#59627a" />{open > 8 && <rect x="-104" y={-64 - open * .5} width="208" height={open * .5} fill="#1f9d5c" />}</g>
    </g>
  );
};

export const Plate = ({ s = 1 }) => <g transform={`scale(${s})`}><ellipse cy="9" rx="128" ry="25" fill="#c5cbe0" /><ellipse rx="128" ry="25" fill="#fff" /><ellipse cy="1" rx="84" ry="14" fill="#e4e8f5" /></g>;
export const Dome = () => <g><path d="M-108 0A108 104 0 0 1 108 0Z" fill="#aeb8d2" /><path d="M-108 0A108 104 0 0 1 -20 -102Q-72 -52 -62 0Z" fill="#d5dcef" /><path d="M58 -72Q80 -52 84 -24" stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none" /><rect x="-118" y="-9" width="236" height="18" rx="9" fill="#8793b3" /><circle cy="-113" r="15" fill="#8793b3" /></g>;
export const Onion = () => <g><path d="M0 -52Q12 -34 34 -22Q56 6 30 32Q0 48 -30 32Q-56 6 -34 -22Q-12 -34 0 -52Z" fill="#b56bd1" /><path d="M0 -48Q-24 -6 -8 38M0 -48Q24 -6 8 38" stroke="#e2b5f2" strokeWidth="5" fill="none" /></g>;
export const Bun = () => <g><path d="M-52 0Q-50 -46 0 -46Q50 -46 52 0Z" fill="#e59a3c" />{[-24, 0, 24].map((x) => <ellipse key={x} cx={x} cy={-26 - (x ? 0 : 8)} rx="5" ry="3" fill="#fff0cf" />)}</g>;
export const Pan = () => <g><rect x="40" y="-7" width="86" height="15" rx="7" fill="#3a3350" /><ellipse rx="54" ry="22" fill="#5a5274" /><ellipse cy="-3" rx="42" ry="14" fill="#2d2740" /></g>;
