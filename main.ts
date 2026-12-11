import { mkdirSync, writeFileSync } from "node:fs";

const line =
  '"It works on my machine" means my laptop runs on uncommitted config, a UTC+9 timezone, and a database named final_v2_REAL.';

if (line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
