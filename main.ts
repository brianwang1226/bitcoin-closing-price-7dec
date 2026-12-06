import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Bitcoin closing price on 7 December: price re-checked 2026-12-06 ~22:55 CST via CoinGecko ($45,914, +6.98% 24h; 24h low $42,139, high $47,107; 7d -23.33%, 7d low $41,334, high $61,243). Old 04:30 draft ($41,900 close) superseded: price moved well off $43,321 (+$2,593) and the $41,034 low held. Binance API geo-blocked from this VM, CoinGecko used instead.
const entry = "$45,800, down 23% in a week: Bitcoin bounced off $42,139, but $47,107 caps the rally and profit-taking drags it back; Dec 7 closes $45,800.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
