import { mkdirSync, writeFileSync } from "node:fs";

const entry = "okay okay, nine more minutes, I swear, and tonight I'll actually go to bed at nine — see you in nine for this exact negotiation";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
