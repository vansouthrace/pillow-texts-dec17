import { mkdirSync, writeFileSync } from "node:fs";

const entry = "You left at seven and my whole personality is still dented from where your head was.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
