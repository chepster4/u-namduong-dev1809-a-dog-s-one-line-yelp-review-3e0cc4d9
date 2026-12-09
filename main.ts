import { mkdirSync, writeFileSync } from "node:fs";

// A Dog's One-Line Yelp Review — entry text.
// Angle: the dog reviews the vacuum as if it were a rival dog that moved
// in. The last clause is the punchline: everything before it re-reads as a
// dog describing another dog, not an appliance.
const entry =
  "★☆☆☆☆ There's a new dog in the house. It eats everything off the floor, screams when I sniff it, and has never once wagged its tail back.";

// Validation gate — the competition requires a single line of 1–200
// characters. Reject anything that breaks the format before writing, so a
// bad entry can never reach /output/entry.txt.
function validateEntry(text: string): void {
  const length = [...text].length; // code points, not UTF-16 units
  if (length === 0 || text.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace-only.");
  }
  if (length < 1 || length > 200) {
    throw new Error(
      `Entry must be 1–200 characters, got ${length}.`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line (no newline characters).");
  }
  if (text !== text.trim()) {
    throw new Error(
      "Entry must not have leading or trailing whitespace.",
    );
  }
}

validateEntry(entry);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
