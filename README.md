# A Dog's One-Line Yelp Review

[![make.fun · u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/chepster4/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/chepster4/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

One short, funny Yelp review written by a dog about an everyday object: the
vacuum cleaner — reviewed as if it were a rival dog that just moved in.

## Entry

> ★☆☆☆☆ There's a new dog in the house. It eats everything off the floor, screams when I sniff it, and has never once wagged its tail back.

**Length: 137 characters** (gate: 1–200), one line, no trailing newline.

## Why this angle

- **Dog logic first:** the verdict is driven by food (it eats everything off
  the floor), smell/sniffing, and the tail wag — the dog's greeting test.
  No human priorities anywhere.
- **The punchline lands last:** "never once wagged its tail back" re-reads
  the whole review — the "new dog" was the vacuum all along, and the dog
  has been waiting politely for a wag that will never come.
- **Stars are part of the joke:** one star for a "dog" that never wags its
  tail back — the rating is the verdict on a failed fellow dog, not on an
  appliance.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (TypeScript runs natively). No dependencies, Node
stdlib only. Before writing, `main.ts` validates the entry in-program
(1–200 characters, single line, no leading/trailing whitespace) and throws
a clear error if it fails; it writes to `/output/entry.txt` only when the
entry passes.
