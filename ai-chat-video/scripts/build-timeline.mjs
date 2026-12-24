// node scripts/build-timeline.mjs <episode id> [-v]
import fs from "fs";
import { build } from "../src/timeline.js";
import { episodes } from "../src/episodes/index.js";
const want = process.argv.slice(2).filter((a) => a[0] !== "-");
fs.mkdirSync("out", { recursive: true });
const m = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
import * as burger from "../src/cartoon/burger.js";
if (!want.length || want.includes("burger")) {
  const v = fs.existsSync("voices/burger.json") ? JSON.parse(fs.readFileSync("voices/burger.json")) : {}, T = burger.build(v);
  fs.writeFileSync("out/burger.json", JSON.stringify(T)); console.log("burger length", T.dur.toFixed(1), "s");
}
for (const ep of episodes.filter((e) => !want.length || want.includes(e.id))) {
  const T = build(ep);
  fs.writeFileSync(`out/${ep.id}.json`, JSON.stringify(T));
  console.log(`\n${ep.id} length ${m(T.dur)} | final`, T.final);
  console.log(T.chapters.map(([t, n]) => `${m(t)} ${n}`).join("\n"));
  if (process.argv.includes("-v")) for (const r of T.rows) {
    const b = Object.keys(ep.meters).map((k) => T.money.filter((x) => x.wallet === k && x.t <= r.end + 0.6).at(-1)?.bal ?? "-").join(" / ");
    console.log(m(r.start), r.who.padEnd(6), r.text.slice(0, 56).padEnd(58), b);
  }
}
