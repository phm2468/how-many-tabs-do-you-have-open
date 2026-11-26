// How Many Tabs Do You Have Open? — make.fun entry.
// Writes my honest open-tab count, digits only, to entry.txt in the
// output directory ($MAKEFUN_OUTPUT_DIR, default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The count itself, tallied window by window: three browser windows
// holding 19, 16 and 12 tabs apiece — forty-seven open right now.
const TABS_PER_WINDOW = [19, 16, 12];
const TABS_OPEN = String(TABS_PER_WINDOW.reduce((sum, n) => sum + n, 0));

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), TABS_OPEN);
console.log(TABS_OPEN);
