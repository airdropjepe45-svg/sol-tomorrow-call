import { mkdirSync, writeFileSync } from "node:fs";

// SOL Tomorrow: The Sharpest Call Wins
// One short Solana price call for tomorrow: forecast, thesis, invalidation.
// Call basis (4 Dec): SOL ~$64.4 after three straight lower daily closes
// (72.49, 70.55, 68.76) and a failed intraday bounce at $70.90; thin
// weekend liquidity favours continuation down. Invalidation: a daily
// close back above $69.05, the 7-day midpoint.
const call =
  "SOL closes tomorrow at $61–63: three straight lower closes (72.49 → 70.55 → 68.76) and today's failed bounce at $70.90 leave sellers in control into thin weekend liquidity. A daily close back above $69.05 (the 7-day midpoint) invalidates the call.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
