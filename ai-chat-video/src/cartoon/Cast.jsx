import React from "react";
import { AbsoluteFill } from "remotion";
import { Film } from "./Burger.jsx";
import { INK, VBill, VChatty, VGus, VPenny } from "./vintage.jsx";
const F = "'Inter Display', Inter, sans-serif";
const Name = ({ x, n, d }) => <g fontFamily={F} textAnchor="middle" fill={INK}><text x={x} y="960" fontWeight="900" fontSize="66">{n}</text><text x={x} y="1010" fontWeight="700" fontSize="31" opacity=".8">{d}</text></g>;
const Sheet = ({ children }) => <AbsoluteFill style={{ background: "#ead9ab" }}><svg width="1920" height="1080" viewBox="0 0 1920 1080">{children}</svg><div style={{ position: "absolute", inset: 0, overflow: "hidden" }}><Film f={0} wide /></div></AbsoluteFill>;
export const Cast = () => <Sheet>
  {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * Math.PI, b = a + Math.PI / 16; return <path key={i} d={`M960 620L${960 + 1700 * Math.cos(a)} ${620 + 1700 * Math.sin(a)}L${960 + 1700 * Math.cos(b)} ${620 + 1700 * Math.sin(b)}Z`} fill="#8fae9a" opacity=".55" />; })}
  {[262, 745, 1225, 1690].map((x) => <ellipse key={x} cx={x} cy="868" rx="170" ry="20" fill="#2a1712" opacity=".35" />)}
  <g transform="translate(262 545) scale(1.08)"><VChatty m="happy" t={0.6} /></g>
  <g transform="translate(745 614) scale(1.08)"><VPenny m="smug" t={0.6} /></g>
  <g transform="translate(1225 462) scale(1.08)"><VGus t={0.6} /></g>
  <g transform="translate(1690 862) scale(1.1)"><VBill t={0.4} talk={0.5} /></g>
  <Name x={262} n="CHATTY" d="Says yes to everything" /><Name x={745} n="PENNY" d="Charges for everything" /><Name x={1225} n="GUS" d="Angry customer" /><Name x={1690} n="BILL" d="Tired boss" />
</Sheet>;
export const Faces = () => <Sheet>
  {["happy", "smug", "shock", "panic", "sad", "dead"].map((m, i) => <g key={m}><g transform={`translate(${200 + i * 304} 320) scale(.7)`}><VChatty m={m} t={0.6} /></g><g transform={`translate(${200 + i * 304} 790) scale(.7)`}><VPenny m={m} t={0.6} /></g></g>)}
</Sheet>;
