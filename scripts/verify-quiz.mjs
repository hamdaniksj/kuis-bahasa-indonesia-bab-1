import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");
const ids = [...source.matchAll(/\{ id: (\d+),/g)].map((match) => Number(match[1]));
const uniqueIds = new Set(ids);
const checks = {
  bankHas25Questions: ids.length === 25,
  idsAreUnique: uniqueIds.size === 25,
  sessionShufflesBank: source.includes("setQuestions(shuffle(QUESTION_BANK))"),
  sessionLabelIs25: source.includes("<b>25</b> misi per sesi"),
};
for (const [name, passed] of Object.entries(checks)) console.log(`${passed ? "PASS" : "FAIL"} ${name}`);
if (!Object.values(checks).every(Boolean)) process.exit(1);
