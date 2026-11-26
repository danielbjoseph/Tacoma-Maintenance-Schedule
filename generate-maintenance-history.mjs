import { readFileSync, writeFileSync } from "node:fs";

// Validates the curated maintenance history and writes a browser bundle.
// Run from the project root: node generate-maintenance-history.mjs

const history = JSON.parse(readFileSync("maintenance-history.json", "utf8"));
const itemList = JSON.parse(readFileSync("itemList.json", "utf8"));
const knownIds = new Set(Object.keys(itemList).map(Number));

const problems = [];
for (const visit of history.visits) {
  for (const entry of visit.services) {
    for (const id of entry.ids) {
      if (!knownIds.has(id)) problems.push(`${visit.id}: unknown service id ${id}`);
    }
    if (entry.cost !== null && typeof entry.cost !== "number") {
      problems.push(`${visit.id}: cost must be a number or null`);
    }
  }
}
for (let i = 1; i < history.visits.length; i++) {
  if (history.visits[i].date < history.visits[i - 1].date) {
    problems.push(`visits out of date order at ${history.visits[i].id}`);
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

writeFileSync(
  "maintenance-history.js",
  `window.TACOMA_MAINTENANCE_HISTORY = ${JSON.stringify(history, null, 2)};\n`,
);
console.log(`Wrote maintenance-history.js with ${history.visits.length} visits.`);
