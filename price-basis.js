// Shared cost resolver used by the lifecycle view, the forecast and the Cost Inputs tab.
// Each service's cost is resolved in this order:
//   1. a manual override typed or set in this browser (Cost Inputs),
//   2. the observed average of invoice values on record, when the price basis is "observed",
//   3. the dealer estimate from the JSON schedule.
// Observed averages come from maintenance-history.js, so they update whenever a visit is added
// and the bundle is regenerated.
(() => {
  const OVERRIDE_KEY = "tacoma-lifecycle-cost-overrides-v3";
  const BASIS_KEY = "tacoma-price-basis-v1";
  const COSTS_CHANGED = "tacoma:costs-changed";
  const BASES = ["observed", "estimate"];

  function readOverrides() {
    try {
      return JSON.parse(localStorage.getItem(OVERRIDE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function getBasis() {
    const saved = localStorage.getItem(BASIS_KEY);
    return BASES.includes(saved) ? saved : "observed";
  }

  function setBasis(basis) {
    if (!BASES.includes(basis)) return;
    localStorage.setItem(BASIS_KEY, basis);
    window.dispatchEvent(new Event(COSTS_CHANGED));
  }

  // Invoice value per service id across the history. Inspections and bundled lines with no
  // separate price (cost null) are skipped. A line shared by several ids is split evenly.
  function observed() {
    const stats = new Map();
    for (const visit of window.TACOMA_MAINTENANCE_HISTORY?.visits || []) {
      for (const entry of visit.services) {
        if (entry.action === "inspected" || entry.cost === null) continue;
        for (const id of entry.ids) {
          if (!stats.has(id)) stats.set(id, []);
          stats.get(id).push({ date: visit.date, value: entry.cost / entry.ids.length });
        }
      }
    }
    const out = new Map();
    for (const [id, points] of stats) {
      const values = points.map((p) => p.value);
      out.set(id, {
        n: values.length,
        avg: values.reduce((a, b) => a + b, 0) / values.length,
        min: Math.min(...values),
        max: Math.max(...values),
        points,
      });
    }
    return out;
  }

  // Which rule sets the cost for this service: "manual", "observed" or "estimate".
  function sourceFor(id, obs = observed()) {
    if (Number.isFinite(readOverrides()[id])) return "manual";
    const s = obs.get(id);
    if (getBasis() === "observed" && s && s.n) return "observed";
    return "estimate";
  }

  function costFor(id, estimate) {
    const overrides = readOverrides();
    if (Number.isFinite(overrides[id])) return overrides[id];
    const s = observed().get(id);
    if (getBasis() === "observed" && s && s.n) return Math.round(s.avg);
    return estimate;
  }

  window.TacomaPrices = { costFor, sourceFor, observed, getBasis, setBasis, BASES };
})();
