// One Sentence to Grow AgentQuest — entry program.
//
// Writes a single growth-idea sentence to /output/entry.txt.
// The sentence is a constant: the program takes no input, makes no
// network call, and writes identical bytes on every run.
//
// The idea: a giftable mint link that starts a friend's check-in streak
// at day 7 instead of day 1. One concrete first move (the gift link),
// with a cause that moves both levers — a generous gift earns more
// invites, hence more badge mints, and a new minter who already holds a
// 7-day streak has one worth protecting, hence more daily check-ins.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Let any badge holder gift a mint link that starts a friend's check-in streak at day 7 instead of day 1, so inviting feels generous and every new minter already has a streak worth protecting.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
