// Entry for the make.fun bounty "The Funniest Excuse for Missing a Meeting".
// The harness runs this program and reads one short line from /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, at most twenty words, phrased the way an employee could
// actually say it out loud to a boss. The twist: the rehearsal was so
// convincing that the real meeting felt already done.
const excuse =
  "Sorry, I rehearsed my update in the shower so convincingly that I honestly thought we'd already had this meeting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
