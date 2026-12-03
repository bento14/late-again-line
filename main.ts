// Late Again: Funniest One-Line Excuse — make.fun entry.
//
// Writes one funny excuse for being late to work to /output/entry.txt.
// The rules are simple: one line, under 160 characters, no setup and
// no explanation bolted on afterwards. The laugh has to land in the
// words themselves, and it has to sound like something a person would
// actually say to their boss while stretching the truth.
//
// The premise is the whole game. The field will be full of alarms,
// traffic jams and dogs eating homework, so this line goes somewhere
// else entirely: a hearse. Deadpan politeness in the face of death
// is the joke — being too polite to overtake a funeral procession
// is both absurd and weirdly believable as an excuse.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — I got stuck behind a hearse and it felt rude to overtake.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, EXCUSE + "\n", "utf8");
