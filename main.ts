import { mkdirSync, writeFileSync } from "node:fs";

// One office joke: the standup that spawns a meeting about itself.
const standupPart = "Our standup is fifteen minutes of updates nobody remembers,";
const followPart = " followed by a meeting to discuss why";
const punchPart = " the standup took so long.";
const entry = standupPart + followPart + punchPart;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
