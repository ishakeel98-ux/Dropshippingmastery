import ep01 from "./ep01.js";
import ep02 from "./ep02.js";
import vs01 from "./vs01.js";
import v1 from "../voices/ep01.js";
import v2 from "../voices/ep02.js";
import vv from "../voices/vs01.js";
export const episodes = [{ ...ep01, voices: v1 }, { ...ep02, voices: v2 }, { ...vs01, voices: vv }];
