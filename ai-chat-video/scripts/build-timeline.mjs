import fs from "fs";
import { timeline as T } from "../src/timeline.js";
fs.mkdirSync("out", { recursive: true });
fs.writeFileSync("out/timeline.json", JSON.stringify(T));
const m = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
console.log("length", m(T.dur), "| your words", T.yourWords, "| final", T.final);
console.log(T.chapters.map(([t, n]) => `${m(t)} ${n}`).join("\n"));
if (process.argv.includes("-v"))
  for (const r of T.rows) {
    const b = T.money.filter((x) => x.wallet === "chatty" && x.t <= r.end + 0.6).at(-1);
    console.log(m(r.start), r.who.padEnd(6), r.text.slice(0, 60).padEnd(62), b ? "$" + b.bal : "");
  }
