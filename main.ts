import { mkdirSync, writeFileSync } from "node:fs";

// The joke is assembled from its three beats so each clause can be
// edited on its own; the joined output is the single submitted line.
function entryLine(): string {
  const deadline = "The deadline moved three times this week,";
  const lunch = "and each time it took my lunch break with it";
  const sandwich = "— my sandwich now has its own calendar invite.";
  return [deadline, lunch, sandwich].join(" ");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine(), "utf8");
