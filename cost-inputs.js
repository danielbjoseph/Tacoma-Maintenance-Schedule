(() => {
  const STORAGE_KEY = "tacoma-lifecycle-cost-overrides-v3";
  const COSTS_CHANGED = "tacoma:costs-changed";

  const schedule = window.TACOMA_DASHBOARD_DATA;
  const history = window.TACOMA_MAINTENANCE_HISTORY;
  const root = document.querySelector("#costEvidence");
  if (!schedule || !history || !root) return;

  const services = [...schedule.services].sort((a, b) => a.id - b.id);
  const els = {
    compare: document.querySelector("#costCompareChart"),
    spread: document.querySelector("#costSpreadChart"),
    body: document.querySelector("#costEvidenceBody"),
    useAll: document.querySelector("#useAllAverages"),
    summary: document.querySelector("#costEvidenceSummary"),
    basis: document.querySelector("#priceBasis"),
    basisSummary: document.querySelector("#priceBasisSummary"),
  };

  const stats = buildStats();
  render();

  els.useAll.addEventListener("click", () => {
    const overrides = loadOverrides();
    for (const s of stats) {
      if (s.avg !== null) overrides[s.id] = Math.round(s.avg);
    }
    saveOverrides(overrides);
  });

  els.body.addEventListener("click", (event) => {
    const button = event.target.closest("[data-use-avg]");
    if (!button) return;
    const id = Number(button.dataset.useAvg);
    const stat = stats.find((s) => s.id === id);
    if (!stat || stat.avg === null) return;
    const overrides = loadOverrides();
    overrides[id] = Math.round(stat.avg);
    saveOverrides(overrides);
  });

  window.addEventListener(COSTS_CHANGED, render);

  if (els.basis) {
    els.basis.value = window.TacomaPrices.getBasis();
    els.basis.addEventListener("change", () => window.TacomaPrices.setBasis(els.basis.value));
  }

  // ---------- data ----------

  // Invoice value per visit for each service. Bundled lines with no separate price are excluded.
  function buildStats() {
    const observed = new Map(services.map((s) => [s.id, []]));
    const done = new Map(services.map((s) => [s.id, 0]));
    for (const visit of history.visits) {
      for (const entry of visit.services) {
        if (entry.action === "inspected") continue;
        for (const id of entry.ids) {
          if (!observed.has(id)) continue;
          done.set(id, done.get(id) + 1);
          if (entry.cost !== null) {
            observed.get(id).push({ date: visit.date, value: entry.cost / entry.ids.length });
          }
        }
      }
    }
    return services.map((s) => {
      const values = observed.get(s.id).map((o) => o.value);
      return {
        id: s.id,
        name: s.service,
        estimate: s.cost,
        done: done.get(s.id),
        values,
        points: observed.get(s.id),
        avg: values.length ? values.reduce((a, b) => a + b, 0) / values.length : null,
        min: values.length ? Math.min(...values) : null,
        max: values.length ? Math.max(...values) : null,
      };
    });
  }

  function current(stat) {
    return window.TacomaPrices.costFor(stat.id, stat.estimate);
  }

  // ---------- rendering ----------

  function render() {
    const withHistory = stats.filter((s) => s.values.length);
    const withAvg = stats.filter((s) => s.avg !== null);
    const overrideCount = Object.keys(loadOverrides()).length;
    els.useAll.disabled = withAvg.length === 0;
    els.summary.textContent =
      `${withHistory.length} of ${stats.length} services have a priced invoice line on record. ` +
      `${overrideCount} cost input${overrideCount === 1 ? " is" : "s are"} currently overridden in this browser.`;

    if (els.basisSummary) {
      const sources = stats.map((s) => window.TacomaPrices.sourceFor(s.id));
      const count = (kind) => sources.filter((x) => x === kind).length;
      els.basisSummary.textContent =
        `${count("observed")} services use invoice averages, ${count("estimate")} use the dealer estimate, ` +
        `${count("manual")} have a typed value.`;
    }

    renderCompare(stats);
    renderSpread(withHistory);
    renderTable(stats);
  }

  function renderCompare(list) {
    const labels = list.map((s) => s.name);
    plot(els.compare, [
      {
        type: "bar",
        orientation: "h",
        name: "Schedule estimate (JSON)",
        x: list.map((s) => s.estimate),
        y: labels,
        marker: { color: "#c9a227" },
      },
      {
        type: "bar",
        orientation: "h",
        name: "Historical average",
        x: list.map((s) => (s.avg === null ? null : round0(s.avg))),
        y: labels,
        marker: { color: "#2f6fb0" },
      },
      {
        type: "bar",
        orientation: "h",
        name: "Current input",
        x: list.map((s) => current(s)),
        y: labels,
        marker: { color: "#1f6f78" },
      },
    ], {
      barmode: "group",
      height: Math.max(420, list.length * 44 + 140),
      margin: { t: 30, r: 40, b: 60, l: 280 },
      xaxis: { title: "USD per service", tickprefix: "$" },
      yaxis: { type: "category", autorange: "reversed" },
      legend: { orientation: "h", y: 1.08 },
    });
  }

  function renderSpread(list) {
    const traces = list.map((s) => ({
      type: "box",
      orientation: "h",
      name: s.name,
      x: s.values,
      y: s.values.map(() => s.name),
      boxpoints: "all",
      jitter: 0.25,
      pointpos: 0,
      marker: { color: "#2f6fb0", size: 8 },
      line: { color: "#2f6fb0" },
      showlegend: false,
      hovertemplate: `${s.name}<br>Invoice %{x:$,.2f}<extra></extra>`,
    }));
    traces.push({
      type: "scatter",
      mode: "markers",
      name: "Current input",
      x: list.map((s) => current(s)),
      y: list.map((s) => s.name),
      marker: { color: "#1f6f78", symbol: "diamond", size: 13 },
      hovertemplate: "%{y}<br>Current input %{x:$,.0f}<extra></extra>",
    });
    traces.push({
      type: "scatter",
      mode: "markers",
      name: "Schedule estimate",
      x: list.map((s) => s.estimate),
      y: list.map((s) => s.name),
      marker: { color: "#c9a227", symbol: "circle-open", size: 13, line: { width: 2 } },
      hovertemplate: "%{y}<br>Schedule estimate %{x:$,.0f}<extra></extra>",
    });
    plot(els.spread, traces, {
      height: Math.max(420, list.length * 52 + 140),
      margin: { t: 30, r: 40, b: 60, l: 280 },
      xaxis: { title: "Invoice value per visit", tickprefix: "$" },
      yaxis: { type: "category", autorange: "reversed" },
      legend: { orientation: "h", y: 1.08 },
    });
  }

  function renderTable(list) {
    els.body.replaceChildren(
      ...list.map((s) => {
        const cell = (text) => {
          const td = document.createElement("td");
          td.textContent = text;
          return td;
        };
        const useCell = document.createElement("td");
        if (s.avg !== null) {
          const button = document.createElement("button");
          button.className = "secondary-button small-button";
          button.dataset.useAvg = String(s.id);
          button.textContent = `Use ${money(Math.round(s.avg))}`;
          useCell.append(button);
        }
        const row = document.createElement("tr");
        row.append(
          cell(s.name),
          cell(`${s.values.length} priced of ${s.done} done`),
          cell(money(s.estimate)),
          cell(current(s) === s.estimate ? "—" : money(current(s))),
          cell(s.avg === null ? "—" : money(s.avg)),
          cell(s.min === null ? "—" : `${money(s.min)} to ${money(s.max)}`),
          useCell,
        );
        return row;
      }),
    );
  }

  // ---------- helpers ----------

  function plot(target, traces, layout) {
    if (typeof Plotly === "undefined") {
      target.textContent = "Charts need the Plotly CDN; the table below still shows all values.";
      return;
    }
    Plotly.react(
      target,
      traces,
      { margin: { t: 20, r: 20, b: 60, l: 60 }, paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)", ...layout },
      { responsive: true, displaylogo: false },
    );
  }

  function loadOverrides() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveOverrides(overrides) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Storage unavailable (private window): the change still applies for this page view.
    }
    window.dispatchEvent(new Event(COSTS_CHANGED));
  }

  function money(value) {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }

  function round0(value) {
    return Math.round(value);
  }
})();
