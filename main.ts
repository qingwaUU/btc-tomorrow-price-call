import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "Tomorrow BTC climbs to $49,500 as dip buyers keep absorbing supply after the Dec 5 flush to $40,833, with short-covering extending the rebound off the Dec 7 low of $45,868. The call is dead on a daily close below $45,800.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${call}\n`);
// Call made 2026-12-08 from live prices: BTC ~$46,740 (Binance, 03:14 UTC) after rebounding from the Dec 5 low of $40,833 to a Dec 7 high of $48,767.
