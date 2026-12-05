import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);

const line =
  "Please accept my resignation, effective Friday: after six years of being slapped for doing my job, I hand my 7 a.m. shift to your bladder, which you have never once snoozed.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
