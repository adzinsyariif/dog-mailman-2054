import { mkdirSync, writeFileSync } from "node:fs";

// Winning candidate (see candidates.txt, #6), revised: a star rating up front
// so the line reads as a review at a glance, numerals tightened.
const entry =
  "★★☆☆☆ Smells of paper, rain, and 40 other dogs' yards; 6 years of barking, zero bones, only bills my human sighs at — yet if he ever skips my house, I will wait at the gate all day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
