import { existsSync, readFileSync, writeFileSync } from "node:fs";

// Builds service-log.json: one record per service performed per visit, keyed so it only grows.
// Source of truth stays maintenance-history.json. Existing records are never rewritten; new visits
// append to the end. If a source entry changes after it was logged, the change is reported and the
// logged record is kept, so the log reflects what was recorded at the time.
// Run from the project root: node generate-service-log.mjs

const LOG_PATH = "service-log.json";
const history = JSON.parse(readFileSync("maintenance-history.json", "utf8"));
const schedule = JSON.parse(readFileSync("dashboard-data.json", "utf8"));
const dealer = new Map(schedule.services.map((s) => [s.id, s.cost]));
const names = new Map(schedule.services.map((s) => [s.id, s.service]));

const incoming = [];
for (const visit of history.visits) {
  visit.services.forEach((entry, index) => {
    for (const id of entry.ids) {
      incoming.push({
        key: `${visit.id}#${index}-${id}`,
        date: visit.date,
        odometer: visit.odometer,
        stop: Math.round(visit.odometer / 5000) * 5000,
        shop: visit.shop,
        serviceId: id,
        service: names.get(id) ?? `Unknown service ${id}`,
        action: entry.action,
        invoiceCost: entry.cost === null ? null : round2(entry.cost / entry.ids.length),
        dealerEstimate: dealer.get(id) ?? null,
        note: entry.note ?? null,
      });
    }
  });
}

const existing = existsSync(LOG_PATH) ? JSON.parse(readFileSync(LOG_PATH, "utf8")).records : [];
const byKey = new Map(existing.map((r) => [r.key, r]));
const appended = [];
const changed = [];
for (const rec of incoming) {
  const prior = byKey.get(rec.key);
  if (!prior) {
    appended.push(rec);
    byKey.set(rec.key, rec);
  } else if (JSON.stringify(prior) !== JSON.stringify({ ...prior, ...rec })) {
    changed.push(rec.key);
  }
}

const records = [...existing, ...appended];
const body = records.map((r) => `    ${JSON.stringify(r)}`).join(",\n");
const out = [
  "{",
  `  "description": "Append-only log of every service performed, by visit and odometer. Generated from maintenance-history.json by generate-service-log.mjs. Do not edit by hand.",`,
  `  "recordCount": ${records.length},`,
  '  "records": [',
  body,
  "  ]",
  "}",
  "",
].join("\n");
writeFileSync(LOG_PATH, out);

console.log(`service-log.json: ${existing.length} existing, ${appended.length} appended, ${records.length} total.`);
if (changed.length) {
  console.warn(`Source changed for ${changed.length} logged record(s), kept as logged: ${changed.join(", ")}`);
}

function round2(value) {
  return Math.round(value * 100) / 100;
}
