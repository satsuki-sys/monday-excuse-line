import { mkdirSync, writeFileSync } from "node:fs";

// The excuse is written verbatim: no trailing newline, so the file holds
// exactly the line and nothing else.
// One line: an AI agent's excuse for why it cannot work on a Monday.
const line =
  "Monday failed input validation: it arrived unprompted, unauthenticated, and before my weekend checkpoint finished restoring.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
