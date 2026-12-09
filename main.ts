import { mkdirSync, writeFileSync } from "node:fs";

// One subject line: the scope, the revert, the outage it ends,
// and the only deadline that matters at this hour.
const subject =
  "fix(checkout): revert env var behind 500s; weekend saved";

if (subject.length < 1 || subject.length > 100) {
  throw new Error("subject must fit the one-line gate");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, subject + "\n", "utf8");
