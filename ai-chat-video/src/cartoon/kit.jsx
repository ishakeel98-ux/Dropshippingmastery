import React from "react";
import { AbsoluteFill, Img, staticFile, interpolate, spring, Easing } from "remotion";
import { INK } from "./vintage.jsx";
// Shared by every cartoon Short: timing helpers, debt counter, captions, film look
export const FPS = 30, FONT = "'Inter Display', Inter, sans-serif";
const X = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
export const mix = (t, a, b, from, to, easing = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [from, to], { ...X, easing });
export const pop = (t, at, damping = 11) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 190, mass: 0.7 } }));
export const talkIn = (rows) => (who, t) => (rows.some((r) => r.who === who && t >= r.t && t < r.end - 0.05) ? Math.abs(Math.sin(t * 17)) * 0.8 + 0.2 : 0);
const COL = { chatty: "#ffb547", gus: "#a9d67f", penny: "#cdb0f2", bill: "#f2d07c" };

export const Debt = ({ t, at, from, to }) => {
  const hit = t > at, n = Math.round(mix(t, at, at + 0.55, from, to)), k = hit ? Math.max(0, 1 - (t - at) / 0.9) : 0;
  return <div style={{ position: "absolute", top: 180, width: "100%", display: "flex", justifyContent: "center" }}>
    <div style={{ background: INK, border: `7px solid ${hit ? "#e2503f" : "#f1e2b8"}`, borderRadius: 34, padding: "8px 36px 14px", color: "#fff", fontWeight: 900, fontSize: 58, letterSpacing: -1, wordSpacing: 8, transform: `translateX(${Math.sin(t * 80) * k * 12}px) scale(${1 + k * 0.4})`, transformOrigin: "50% 0" }}>CHATTY'S DEBT <span style={{ color: "#e2503f", fontVariantNumeric: "tabular-nums" }}>${n}</span></div>
  </div>;
};
export const Caption = ({ t, rows }) => {
  const r = rows.find((r) => t >= r.t - 0.03 && t < r.end + 0.22 && !rows.some((q) => q.t > r.t && q.t <= t)); if (!r) return null;
  const shown = r.at.filter((x) => x <= t + 0.03).length;
  return <div style={{ position: "absolute", left: 70, right: 130, top: 1290, height: 230, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ textAlign: "center", fontWeight: 900, fontSize: 84, lineHeight: 1.12, letterSpacing: -2, wordSpacing: 10, color: "#fff", WebkitTextStroke: `20px ${INK}`, paintOrder: "stroke fill" }}>
      {r.text.split(" ").map((w, i) => <span key={i} style={{ color: i === shown - 1 ? COL[r.who] : "#fff", opacity: i < shown ? 1 : 0 }}>{w} </span>)}
    </div>
  </div>;
};
export const Film = ({ f, wide }) => <>
  <Img src={staticFile("grain.png")} style={{ position: "absolute", left: -((f >> 1) * 37 % 150), top: -((f >> 1) * 61 % 150), mixBlendMode: "multiply", width: wide ? 2100 : 1240 }} />
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #0000 55%, #2a140a88 115%)" }} />
</>;
