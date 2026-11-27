# Maintenance intake

Drop a new service scan in, get a reviewed visit record in the history.

## Weekly use

1. Put the scan (PDF, PNG or JPG) in `inbox/`. Unzip first if it came as a zip.
2. Run `node ingest/ingest.mjs`. The Claude API reads the scan and writes a candidate visit to `staging/`. The scan moves to `processed/`.
3. Run `node ingest/ingest.mjs --list`. Each candidate shows date, mileage, shop, total, confidence, and any errors or warnings.
4. If it looks right, run `node ingest/ingest.mjs --accept <name>`. That appends the visit to `maintenance-history.json`, then regenerates `maintenance-history.js` (what the dashboard reads) and `service-log.json`.
5. Reload the dashboard.

Errors block acceptance: a duplicate visit or invoice, an unknown service ID, or a malformed date or mileage. Warnings are shown and kept on the record, e.g. when the line items don't add up to the invoice total.

## Setup

- Set `ANTHROPIC_API_KEY` in your environment. Optional: `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`).
- Node 18 or newer (for built-in `fetch`).

## Files

- `ingest/ingest.mjs`: the intake script.
- `maintenance-history.json`: the record. Source of truth. Edit by hand if needed.
- `service-log.json`: append-only log, one record per service per visit. Generated.
- `inbox/`, `staging/`, `processed/`: working folders. Git-ignored, since they hold personal scans and extractions.

## Notes

- Scans go to the Claude API for extraction. Only the scan and the prompt are sent.
- Staged files are plain JSON: you can open one and fix a field before accepting.
- Accepted visits are never edited by the script. Corrections go in `maintenance-history.json` directly, then run the generators.
