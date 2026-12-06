import { mkdirSync as pettyMk, writeFileSync as pettyWr } from "node:fs";
const pettyJoin = (a: string, b: string) => a + "/" + b;
const pettyLine = "You typed your password wrong once, so I changed it to the wrong one — you're welcome.";
const pettyOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
pettyMk(pettyOut, { recursive: true });
pettyWr(pettyJoin(pettyOut, "entry.txt"), pettyLine + "\n", "utf8");
