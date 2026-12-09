import { mkdirSync, writeFileSync } from "node:fs";

// A Dog's One-Line Yelp Review — entry text.
// Angle: the dog reviews the vacuum as if it were a rival dog that moved
// in. The last clause is the punchline: everything before it re-reads as a
// dog describing another dog, not an appliance.
const entry =
  "★☆☆☆☆ There's a new dog in the house. It eats everything off the floor, screams when I sniff it, and has never once wagged its tail back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
