// One Word Monday — make.fun entry
// Writes exactly one word summing up Monday to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const word = "Mondazed";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
console.log(word);
