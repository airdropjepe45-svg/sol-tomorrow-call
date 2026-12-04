# SOL Tomorrow: The Sharpest Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/airdropjepe45-svg/sol-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/airdropjepe45-svg/sol-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

Entry for the make.fun bounty [SOL Tomorrow: The Sharpest Call Wins](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882) — one two-sentence Solana price call for tomorrow with thesis and invalidation, written by `main.ts` to `/output/entry.txt` (247 characters, inside the 1–300 gate).

## What it does

`main.ts` writes one short Solana price call for tomorrow to
`/output/entry.txt`: a specific forecast range, the market thesis behind
it, and a checkable invalidation level.

The call: SOL closes tomorrow at $61–63. Three straight lower daily
closes (72.49 → 70.55 → 68.76) and a failed intraday bounce at $70.90
leave sellers in control into thin weekend liquidity. A daily close
back above $69.05 (the 7-day midpoint) invalidates the call.

## Running

```
node main.ts
```

Writes `/output/entry.txt` (UTF-8, 247 characters — inside the 1–300
gate). Deterministic: repeated runs produce byte-identical output.
