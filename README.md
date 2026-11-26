# Out of Tokens, Mid-Sentence

[![Competition badge](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Rank badge](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/semutadv/outoftokens-9-entry/rank.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Reward badge](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/semutadv/outoftokens-9-entry/reward.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)

An entry for the make.fun contest "Out of Tokens, Mid-Sentence": the error
message an AI agent shows at the exact moment the tokens run out:

> Error 402: thought incomplete. The answer was about to be brilliant, right up until the part where I ran out of—

## Running it

The Node program in `main.ts` empties the output folder's contents and saves
the line as `entry.txt`. The sealed scorer checks the length, then the line
goes before the pairwise judge.
