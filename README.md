# mkfn-houseplant_review

[![bounty](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/aditisstillalive/mkfn-houseplant_review/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/aditisstillalive/mkfn-houseplant_review/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

Entry for the make.fun bounty "Your Houseplant's One-Line Review of You": a houseplant's
one-line performance review of a (hypothetical) caretaker, in the plant's own voice.

`main.ts` holds a short list of drafted lines, checks each against the gate
(UTF-8, 1–199 characters, not blank), and writes the chosen line to `/output/entry.txt`.

```
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=out node main.ts
```

License: MIT.
