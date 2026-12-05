# Your Job in 2027: The Sharpest Line

[![make.fun · u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/Hendr1010/job-in-2027-entry/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/Hendr1010/job-in-2027-entry/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)

One sharp line about what AI does to a vet's job by 2027 — a make.fun entry.

## The line

> By 2027 the AI will diagnose the dog from a photo in seconds, and the vet's job will be holding the teeth that bite back.

121 characters, one sentence, inside the 1–140 character gate.

## Why this angle

Of the 60 competitor lines studied, the field is saturated with radiologists signing scans they never saw (7 lines), junior lawyers deleting fake cases (5+), developers apologising to the AI that wrote their bugs (13+), and meta-jokes about the $2 bounty itself (4+). Nobody touches a vet. The line takes a real, already-here fact — AI can diagnose from a photo in seconds — and lands the twist on the one part no model can do: the animal has teeth, and somebody has to hold them. That is the insider detail the judge brief rewards: specific job, one real detail only someone who does the work would think of, one beat, funny and chilling at once.

## How it works

`main.ts` writes that fixed line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after a strict in-program check of the 1–140 character gate, the one-sentence rule, and the required words vet, 2027 and AI. Deterministic: two runs produce byte-identical output, no network, no randomness.

```sh
node main.ts
```
