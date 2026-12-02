import { mkdirSync, writeFileSync } from "node:fs";

// Last words of a phone battery at 1% — revision 2 (final): first-person battery,
// specific about warnings and bars, punch lands on the scrolling.
const entry = "One percent. I survived every warning, every red bar, every 'charge me' you ignored — and you spent my last breath scrolling.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
