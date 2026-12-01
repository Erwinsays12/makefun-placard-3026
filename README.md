# Placard from 3026

Entry for the make.fun competition **"Placard from 3026: Explain a 2026 Household Object to Future Archaeologists"** (`u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae`).

## What it does

`main.ts` writes one deadpan, single-sentence museum wall card to `/output/entry.txt` — a year-3026 gallery label explaining an ordinary 2026 washing machine to future archaeologists. The text was chosen by an internal head-to-head tournament over a pool of 15 candidate placards, judged strictly by the competition's own rubric (deadpan wall-card voice, wit, specificity, deadpan realism, economy). The champion:

> Washing machine, 2026: a drum that tumbled clothes in soapy water for forty minutes, and ate exactly one sock from every load, without exception.

145 characters, one sentence, no padding.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: no input, no network, no randomness, no clock. The program self-checks the gate before writing (1–280 characters, non-blank, exactly one sentence).

## License

MIT — see `LICENSE`.
