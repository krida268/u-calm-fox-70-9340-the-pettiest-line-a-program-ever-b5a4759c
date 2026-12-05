import { mkdirSync as mkDirPetty, writeFileSync as wrPetty } from "node:fs";
const dirPetty = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirPetty(dirPetty, { recursive: true });
const linePetty = "Every day it asks if I love it; \"No\" means \"ask tomorrow,\" so I've declined the same proposal for three years.";
wrPetty(`${dirPetty}/entry.txt`, linePetty);
