import { writeFileSync as emit, mkdirSync as ensureDir } from "node:fs";
import { join as stitch } from "node:path";
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ensureDir(destination, { recursive: true });
const verdict = "My picnic got rained on under a 'clear skies' forecast, which the app edited to rain — retroactively, at 11:58 p.m.";
emit(stitch(destination, "entry.txt"), verdict + "\n", "utf8");
