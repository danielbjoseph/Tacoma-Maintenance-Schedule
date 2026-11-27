#!/usr/bin/env node
// Maintenance intake: drop scans into inbox/, extract them with the Claude API, review, then accept.
//
//   node ingest/ingest.mjs                  process every file in inbox/ into staging/
//   node ingest/ingest.mjs --list           show staged visits and their problems
//   node ingest/ingest.mjs --accept <stem>  append a staged visit to maintenance-history.json
//   node ingest/ingest.mjs --accept <stem> --force   accept even with validation errors
//
// Needs ANTHROPIC_API_KEY in the environment for the processing step. Optional: ANTHROPIC_MODEL.
// Set TACOMA_ROOT to point at a different project folder (used for testing).

import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = resolve(process.env.TACOMA_ROOT || join(dirname(fileURLToPath(import.meta.url)), ".."));
const PATHS = {
  history: join(ROOT, "maintenance-history.json"),
  items: join(ROOT, "itemList.json"),
  inbox: join(ROOT, "inbox"),
  staging: join(ROOT, "staging"),
  processed: join(ROOT, "processed"),
};
const SUPPORTED = { ".pdf": "application/pdf", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };
const ACTIONS = new Set(["serviced", "replaced", "inspected", "repaired", "adjusted"]);

for (const dir of [PATHS.inbox, PATHS.staging, PATHS.processed]) mkdirSync(dir, { recursive: true });

const args = process.argv.slice(2);
const main = async () => {
  if (args.includes("--list")) return list();
  const acceptIndex = args.indexOf("--accept");
  if (acceptIndex !== -1) return accept(args[acceptIndex + 1], args.includes("--force"));
  return processInbox();
};
main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});

// ---------- processing: inbox -> staging ----------

async function processInbox() {
  const files = readdirSync(PATHS.inbox).filter((f) => SUPPORTED[extname(f).toLowerCase()]);
  const zips = readdirSync(PATHS.inbox).filter((f) => extname(f).toLowerCase() === ".zip");
  if (zips.length) console.log(`Skipping ${zips.length} zip(s); unzip them into inbox/ first: ${zips.join(", ")}`);
  if (!files.length) return console.log("inbox/ is empty. Drop a scan (PDF, PNG or JPG) and run this again.");

  const history = readJson(PATHS.history);
  const items = readJson(PATHS.items);
  for (const file of files) {
    const stem = safeStem(file);
    const stagePath = join(PATHS.staging, `${stem}.json`);
    if (existsSync(stagePath)) {
      console.log(`${file}: already staged as ${stem}, skipping`);
      continue;
    }
    console.log(`${file}: extracting...`);
    const candidate = await extract(join(PATHS.inbox, file), items);
    candidate.sources = [file];
    candidate.id ||= candidate.date;
    const { errors, warnings } = validate(candidate, history, items);
    writeFileSync(stagePath, JSON.stringify({ source: file, createdAt: new Date().toISOString(), candidate, errors, warnings }, null, 2) + "\n");
    renameSync(join(PATHS.inbox, file), join(PATHS.processed, file));
    console.log(`  staged as staging/${stem}.json  (${errors.length} error(s), ${warnings.length} warning(s))`);
  }
  console.log("Review with: node ingest/ingest.mjs --list");
}

// ---------- review ----------

function list() {
  const staged = readdirSync(PATHS.staging).filter((f) => f.endsWith(".json"));
  if (!staged.length) return console.log("Nothing staged.");
  const history = readJson(PATHS.history);
  const items = readJson(PATHS.items);
  for (const file of staged) {
    const stage = readJson(join(PATHS.staging, file));
    const { errors, warnings } = validate(stage.candidate, history, items);
    const c = stage.candidate;
    console.log(`\n${file.replace(/\.json$/, "")}  ${c.date}  ${c.odometer} mi  ${c.shop}  $${c.invoiceTotal}  [${c.confidence}]`);
    for (const e of errors) console.log(`  ERROR   ${e}`);
    for (const w of warnings) console.log(`  warning ${w}`);
    if (c.notes) console.log(`  notes: ${c.notes}`);
  }
}

// ---------- accept: staging -> history ----------

function accept(stem, force) {
  if (!stem) throw new Error("Give the staged name, e.g. --accept 20MAY26");
  const stagePath = join(PATHS.staging, `${stem.replace(/\.json$/, "")}.json`);
  if (!existsSync(stagePath)) throw new Error(`No staged visit at ${stagePath}. Run --list.`);
  const stage = readJson(stagePath);
  const history = readJson(PATHS.history);
  const items = readJson(PATHS.items);
  const { errors, warnings } = validate(stage.candidate, history, items);
  if (errors.length && !force) {
    throw new Error(`Not accepted, ${errors.length} error(s): ${errors.join("; ")}. Fix the staged file or use --force.`);
  }
  history.visits.push(stage.candidate);
  history.visits.sort((a, b) => a.date.localeCompare(b.date));
  writeFileSync(PATHS.history, JSON.stringify(history, null, 2) + "\n");
  execFileSync(process.execPath, [join(ROOT, "generate-maintenance-history.mjs")], { cwd: ROOT, stdio: "inherit" });
  execFileSync(process.execPath, [join(ROOT, "generate-service-log.mjs")], { cwd: ROOT, stdio: "inherit" });
  unlinkSync(stagePath);
  console.log(`Accepted ${stage.candidate.id} (${stage.candidate.odometer} mi). ${history.visits.length} visits in history.`);
  for (const w of warnings) console.log(`  warning kept on record: ${w}`);
}

// ---------- validation ----------

function validate(c, history, items) {
  const errors = [];
  const warnings = [];
  const known = new Set(Object.keys(items).map(Number));

  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.date || "")) errors.push("date must be YYYY-MM-DD");
  if (!Number.isInteger(c.odometer) || c.odometer <= 0 || c.odometer > 500000) {
    errors.push("odometer must be a whole number of miles");
  }
  if (history.visits.some((v) => v.id === c.id)) errors.push(`visit id ${c.id} already exists`);
  if (c.invoice && history.visits.some((v) => v.invoice === c.invoice && v.shop === c.shop)) {
    errors.push(`invoice ${c.invoice} at ${c.shop} is already recorded`);
  }

  const prev = [...history.visits].filter((v) => v.date < c.date).pop();
  if (prev && Number.isInteger(c.odometer) && c.odometer < prev.odometer) {
    warnings.push(`odometer ${c.odometer} is below the previous visit (${prev.odometer} on ${prev.date})`);
  }

  let serviceSum = 0;
  for (const entry of c.services || []) {
    if (!ACTIONS.has(entry.action)) warnings.push(`unusual action "${entry.action}"`);
    for (const id of entry.ids || []) {
      if (!known.has(id)) errors.push(`service id ${id} is not in itemList.json`);
    }
    if (entry.cost !== null && typeof entry.cost !== "number") errors.push(`cost for "${entry.note}" must be a number or null`);
    if (typeof entry.cost === "number") serviceSum += entry.cost;
  }
  const otherSum = (c.other || []).reduce((s, o) => s + (typeof o.cost === "number" ? o.cost : 0), 0);
  if (typeof c.invoiceTotal === "number") {
    if (Math.abs(serviceSum + otherSum - c.invoiceTotal) > 0.05) {
      warnings.push(`service lines + other total ${(serviceSum + otherSum).toFixed(2)}, invoice total is ${c.invoiceTotal.toFixed(2)}`);
    }
  } else {
    errors.push("invoiceTotal is missing");
  }
  if (typeof c.paid === "number" && typeof c.invoiceTotal === "number" && c.paid > c.invoiceTotal + 0.05) {
    errors.push("paid is more than the invoice total");
  }
  if (c.confidence === "low") warnings.push("extraction confidence is low; check the scan");
  return { errors, warnings };
}

// ---------- Claude API extraction ----------

async function extract(filePath, items) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("Set ANTHROPIC_API_KEY in your environment to process the inbox.");
  const media = SUPPORTED[extname(filePath).toLowerCase()];
  const data = readFileSync(filePath).toString("base64");
  const fileBlock = media === "application/pdf"
    ? { type: "document", source: { type: "base64", media_type: media, data } }
    : { type: "image", source: { type: "base64", media_type: media, data } };

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
      max_tokens: 4000,
      system: extractionPrompt(items),
      messages: [{
        role: "user",
        content: [fileBlock, { type: "text", text: "Extract the visit record from this document. Return only the JSON object." }],
      }],
    }),
  });
  if (!res.ok) throw new Error(`Claude API returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const body = await res.json();
  const text = body.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  try {
    return JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, "").trim());
  } catch {
    throw new Error(`Could not parse the model's reply as JSON. Reply began: ${text.slice(0, 200)}`);
  }
}

function extractionPrompt(items) {
  const list = Object.entries(items).map(([id, item]) => `${id}: ${item.service}`).join("\n");
  return `You extract maintenance visit records from scanned service invoices for a 2022 Toyota Tacoma.
Return ONLY one JSON object. No prose, no code fences.

Schema:
{
  "id": "YYYY-MM-DD, same as date",
  "date": "YYYY-MM-DD, invoice date as printed",
  "odometer": integer miles in,
  "shop": "shop name and city",
  "invoice": "invoice number as printed",
  "invoiceTotal": number, total charged before Toyota Care or warranty coverage (USD),
  "paid": number, amount the owner paid out of pocket (0 if covered by Toyota Care or warranty),
  "paidNote": "short note on coverage",
  "services": [
    {
      "ids": [service ids from the list below],
      "action": "serviced" | "replaced" | "inspected" | "repaired" | "adjusted",
      "cost": number, the invoice price for these services, or null if bundled into another line with no separate price,
      "note": "short description as printed"
    }
  ],
  "other": [ { "description": string, "cost": number } ],
  "confidence": "high" | "medium" | "low",
  "sources": [],
  "notes": "anything unclear, illegible, inconsistent, or worth a human check"
}

Rules:
- Use only the service ids in this list. If a line item matches no id, put it in "other" with its price.
- Tax, shop supplies, fees and discounts go in "other", never in service costs.
- Service costs plus "other" should add up to invoiceTotal. If they don't, say so in notes and lower confidence.
- Do not guess odometer, date or cost values. Use null and explain in notes.
- Lower confidence for blurry scans, handwriting, or fields that conflict with each other.

Service ids:
${list}`;
}

// ---------- helpers ----------

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function safeStem(file) {
  return basename(file, extname(file)).replace(/[^A-Za-z0-9._-]+/g, "_");
}
