# Your Job in 2027: The Sharpest Line — one-line entry

[![make.fun · u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/syarifuddin14okt-svg/make-fun-job-2027-line-01/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/leaderboard)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/syarifuddin14okt-svg/make-fun-job-2027-line-01/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)

A program that writes one line about what AI does to programming work
by 2027 to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`),
for make.fun's "Your Job in 2027: The Sharpest Line" bounty
(u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287, $2,
1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on
every run: deterministic, no network, no model call, no randomness.
Before writing it enforces the bounty gate itself (1–140 characters,
one non-blank line) and fails loudly instead of shipping an invalid
entry. The final line is a single sentence: by 2027 the junior dev is
an AI, the senior dev is its babysitter, and HR books both as
"headcount savings."

License: MIT (see LICENSE).
