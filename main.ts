// make.fun one-liner entry: pets complain.
// Deterministic, dependency-free, offline: writes the entry text to /output/entry.txt.
// Entry length: 112 characters (limit 140). No trailing newline is added.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My human puts a glowing rectangle on the warmest spot on his lap, then acts betrayed when I sit on the keyboard.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
