(() => {
  const STEP = 5000;
  const CYCLE = 100000;
  const DAY = 24 * 60 * 60 * 1000;
  const YEAR_DAYS = 365.25;

  let els = {};
  let data = null;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }

  function initialize() {
    const schedule = window.TACOMA_DASHBOARD_DATA;
    const history = window.TACOMA_MAINTENANCE_HISTORY;
    els = {
      now: document.querySelector("#mhNow"),
      target: document.querySelector("#mhTarget"),
      targetValue: document.querySelector("#mhTargetValue"),
      milesPerYear: document.querySelector("#mhMilesPerYear"),
      costMode: document.querySelector("#mhCostMode"),
      kpis: document.querySelector("#mhKpis"),
      source: document.querySelector("#mhSource"),
      chart: document.querySelector("#mhChart"),
      lifecycle: document.querySelector("#mhLifecycleChart"),
      timeline: document.querySelector("#mhTimelineChart"),
      interval: document.querySelector("#mhIntervalChart"),
      serviceBody: document.querySelector("#mhServiceBody"),
      visitBody: document.querySelector("#mhVisitBody"),
      packageBody: document.querySelector("#mhPackageBody"),
      recommendations: document.querySelector("#mhRecommendations"),
      gaps: document.querySelector("#mhGaps"),
      missed: document.querySelector("#mhMissed"),
      offSchedule: document.querySelector("#mhOffSchedule"),
    };
    if (!schedule || !history || !els.kpis) return;

    data = prepare(schedule, history);
    els.now.value = data.latestOdometer;
    els.milesPerYear.value = Math.round(data.defaultMilesPerYear);
    els.target.value = 500000;

    const rerender = () => update();
    els.now.addEventListener("input", rerender);
    els.target.addEventListener("input", rerender);
    els.milesPerYear.addEventListener("input", rerender);
    els.costMode.addEventListener("change", rerender);
    update();
  }

  function state() {
    const now = clamp(Number(els.now.value) || 0, 0, 500000);
    const target = clamp(Number(els.target.value) || 500000, now + STEP, 500000);
    const mpy = Math.max(1000, Number(els.milesPerYear.value) || data.defaultMilesPerYear);
    return { now, target, mpy, costMode: els.costMode.value };
  }

  function update() {
    const st = state();
    els.targetValue.textContent = `${mileage(st.target)}`;
    const view = buildView(data, st);
    renderKpis(data, view, st);
    renderLifecycle(data, view, st);
    renderTimeline(data, view, st);
    renderIntervals(view);
    renderActualChart(data);
    renderServiceTable(view);
    renderVisitTable(data);
    renderPackageTable(data);
    renderSource(data);
    renderList(els.recommendations, data.history.openRecommendations.map(recommendationText), "No open recommendations.");
    renderList(els.gaps, data.history.dataGaps, "No data gaps recorded.");
    renderList(
      els.missed,
      data.audit.missed.map((m) => `${m.k}K: ${m.items.map((i) => `${i.name} (${i.severity})`).join("; ")}`),
      "No required items missed.",
    );
    renderList(
      els.offSchedule,
      data.audit.offSchedule.map((o) => `${fmtDate(o.date)} at ${mileage(o.odometer)}: ${o.name} (${o.action}), ${o.label}`),
      "All recorded work matches the schedule.",
    );
  }

  // ---------- static preparation (independent of live inputs) ----------

  function prepare(schedule, history) {
    const dealer = new Map(schedule.services.map((s) => [s.id, s.cost]));
    const names = new Map(schedule.services.map((s) => [s.id, s.service]));
    const reqPos = new Map();
    const anyPos = new Map();
    const intervalCost = new Map();
    const intervalByK = new Map();

    for (const interval of schedule.intervals) {
      const k = interval.intervalK;
      const pos = mod(k * 1000, CYCLE);
      intervalByK.set(k, interval);
      let required = 0;
      for (const item of interval.required) {
        addTo(reqPos, item.serviceId, pos);
        addTo(anyPos, item.serviceId, pos);
        required += dealer.get(item.serviceId) || 0;
      }
      let max = required;
      for (const item of interval.asNeeded) {
        addTo(anyPos, item.serviceId, pos);
        max += dealer.get(item.serviceId) || 0;
      }
      intervalCost.set(k, { required, max });
    }

    const visits = [...history.visits].sort((a, b) => a.date.localeCompare(b.date));
    const work = new Map();
    for (const visit of visits) {
      for (const entry of visit.services) {
        if (entry.action === "inspected") continue;
        for (const id of entry.ids) {
          if (!work.has(id)) work.set(id, []);
          work.get(id).push({
            date: parseDate(visit.date),
            odometer: visit.odometer,
            action: entry.action,
            share: entry.cost === null ? null : entry.cost / entry.ids.length,
          });
        }
      }
    }

    const classify = (serviceId, odometer) => {
      const interval = intervalByK.get(scheduleKFor(odometer));
      const required = interval && interval.required.find((item) => item.serviceId === serviceId);
      const asNeeded = interval && interval.asNeeded.find((item) => item.serviceId === serviceId);
      if (required) return { label: `Required (${required.severity})`, kind: "required" };
      if (asNeeded) return { label: `As-needed (${asNeeded.severity})`, kind: "asNeeded" };
      return { label: "Not scheduled at this interval", kind: "off" };
    };

    const latest = visits[visits.length - 1];
    const first = visits[0];
    const latestOdometer = latest.odometer;
    const years = (parseDate(latest.date) - parseDate(first.date)) / (YEAR_DAYS * DAY);

    // Audit: required items not recorded at passed intervals, and recorded work off-schedule.
    const workEvents = [];
    for (const visit of visits) {
      for (const entry of visit.services) {
        if (entry.action === "inspected") continue;
        for (const id of entry.ids) workEvents.push({ id, k: scheduleKFor(visit.odometer) });
      }
    }
    const lastK = scheduleKFor(latestOdometer);
    const missed = [];
    for (const interval of [...schedule.intervals].sort((a, b) => a.intervalK - b.intervalK)) {
      if (interval.intervalK > lastK) break;
      const items = interval.required
        .filter((item) => !workEvents.some((e) => e.k === interval.intervalK && e.id === item.serviceId))
        .map((item) => ({ name: names.get(item.serviceId), severity: item.severity }));
      if (items.length) missed.push({ k: interval.intervalK, items });
    }
    const offSchedule = [];
    for (const visit of visits) {
      for (const entry of visit.services) {
        if (entry.action === "inspected") continue;
        for (const id of entry.ids) {
          const c = classify(id, visit.odometer);
          if (c.kind === "off") {
            offSchedule.push({ date: parseDate(visit.date), odometer: visit.odometer, name: names.get(id), action: entry.action, label: c.label });
          }
        }
      }
    }
    const missedCount = missed.reduce((sum, m) => sum + m.items.length, 0);

    const cumPts = [{ odometer: first.odometer, cum: 0 }];
    let paidTotal = 0;
    for (const visit of visits) {
      paidTotal += visit.paid;
      cumPts.push({ odometer: visit.odometer, cum: paidTotal });
    }

    return {
      history,
      dealer,
      names,
      reqPos,
      anyPos,
      intervalCost,
      classify,
      visits,
      work,
      first,
      latest,
      latestOdometer,
      asOf: parseDate(latest.date),
      defaultMilesPerYear: (latest.odometer - first.odometer) / years,
      audit: { missed, missedCount, offSchedule },
      cumPts,
      paidTotal,
      totalVisits: visits.length,
      spanMiles: latestOdometer - first.odometer,
    };
  }

  // ---------- live view (depends on current mileage, target, miles/year, cost mode) ----------

  function buildView(d, st) {
    const rows = [...d.dealer.keys()].sort((a, b) => a - b).map((id) => {
      const work = d.work.get(id) || [];
      const last = work[work.length - 1] || null;
      const required = d.reqPos.has(id);
      const nextMileage = last
        ? nextDueAfter(d, id, last.odometer)
        : required
          ? nextDueAfter(d, id, st.now)
          : null;
      const remaining = nextMileage === null ? null : nextMileage - st.now;
      let status;
      if (!required) status = "As needed";
      else if (!last) status = "No record";
      else if (remaining === null) status = "No schedule";
      else if (remaining <= 0) status = "Overdue";
      else if (remaining <= 1000) status = "Due now";
      else if (remaining <= 5000) status = "Due soon";
      else status = "On schedule";

      const gaps = [];
      for (let i = 1; i < work.length; i++) {
        gaps.push({
          date: work[i].date,
          miles: work[i].odometer - work[i - 1].odometer,
          days: (work[i].date - work[i - 1].date) / DAY,
        });
      }
      const avgMiles = gaps.length ? gaps.reduce((s, g) => s + g.miles, 0) / gaps.length : null;
      const avgDays = gaps.length ? gaps.reduce((s, g) => s + g.days, 0) / gaps.length : null;

      return {
        id,
        name: d.names.get(id),
        required,
        work,
        last,
        gaps,
        avgMiles,
        avgDays,
        spacing: required ? scheduleSpacing(d.reqPos.get(id)) : null,
        nextMileage,
        estDate: nextMileage === null ? null : addMiles(d, st, nextMileage),
        milesSince: last ? Math.max(0, st.now - last.odometer) : null,
        count: work.length,
        status,
        avgActual: knownAverage(work),
        dealerCost: d.dealer.get(id),
      };
    });

    // Lifetime projection from current mileage to target, using the schedule's dealer costs.
    const projected = [];
    let cum = d.paidTotal;
    const startM = (Math.floor(st.now / STEP) + 1) * STEP;
    for (let m = startM; m <= st.target; m += STEP) {
      const c = d.intervalCost.get(scheduleKFor(m));
      cum += c ? (st.costMode === "max" ? c.max : c.required) : 0;
      projected.push({ odometer: m, cum, date: addMiles(d, st, m) });
    }
    const projectedFuture = cum - d.paidTotal;

    return { rows, projected, projectedFuture, projectedTotal: cum };
  }

  function nextDueAfter(d, id, fromMileage) {
    const positions = d.reqPos.get(id);
    if (!positions) return null;
    const base = Math.round(fromMileage / STEP) * STEP;
    for (let m = base + STEP; m <= base + CYCLE; m += STEP) {
      if (positions.has(mod(m, CYCLE))) return m;
    }
    return null;
  }

  function scheduleSpacing(positionSet) {
    const arr = [...positionSet].sort((a, b) => a - b);
    if (arr.length < 2) return CYCLE;
    let min = arr[0] + CYCLE - arr[arr.length - 1];
    for (let i = 1; i < arr.length; i++) min = Math.min(min, arr[i] - arr[i - 1]);
    return min;
  }

  function knownAverage(work) {
    const known = work.filter((w) => w.share !== null);
    return known.length ? known.reduce((sum, w) => sum + w.share, 0) / known.length : null;
  }

  function addMiles(d, st, odometer) {
    const deltaMiles = odometer - d.latestOdometer;
    return new Date(d.asOf.getTime() + (deltaMiles / st.mpy) * YEAR_DAYS * DAY);
  }

  // ---------- rendering ----------

  function renderKpis(d, view, st) {
    const cards = [
      ["Visits recorded", String(d.totalVisits)],
      ["Paid to date", money(d.paidTotal)],
      [`Projected cost to ${mileage(st.target)}`, money(view.projectedFuture)],
      ["Projected lifetime total", money(view.projectedTotal)],
      ["Required items missed", String(d.audit.missedCount)],
      ["Current mileage", mileage(st.now)],
    ];
    els.kpis.replaceChildren(
      ...cards.map(([label, value]) =>
        el("article", { class: "kpi-card" },
          el("span", { class: "kpi-label", text: label }),
          el("strong", { class: "kpi-value", text: value }),
        ),
      ),
    );
  }

  function renderLifecycle(d, view, st) {
    const traces = [
      {
        x: d.cumPts.map((p) => p.odometer),
        y: d.cumPts.map((p) => round2(p.cum)),
        name: "Actual paid (cumulative)",
        mode: "lines+markers",
        line: { color: "#2f6fb0" },
      },
      {
        x: [st.now, ...view.projected.map((p) => p.odometer)],
        y: [round2(d.paidTotal), ...view.projected.map((p) => round2(p.cum))],
        name: `Projected (${st.costMode === "max" ? "max possible" : "required only"})`,
        mode: "lines",
        line: { color: "#c9a227", dash: "dot" },
      },
    ];
    plot(els.lifecycle, traces, {
      xaxis: { title: "Odometer (mi)" },
      yaxis: { title: "Cumulative cost", tickprefix: "$" },
      shapes: [verticalShape(st.now, "x")],
      legend: { orientation: "h", y: 1.12 },
    });
  }

  function renderTimeline(d, view, st) {
    const active = view.rows.filter((r) => r.work.length || r.required);
    const labels = active.map((r) => r.name).reverse();
    const history = [];
    const next = [];
    for (const row of active) {
      for (const w of row.work) {
        history.push({ x: fmtDate(w.date), y: row.name, text: `${w.action} at ${mileage(w.odometer)}` });
      }
      if (row.estDate) {
        next.push({ x: fmtDate(row.estDate), y: row.name, text: `Next due at ${mileage(row.nextMileage)} (est. date)` });
      }
    }
    const traces = [
      {
        type: "scatter",
        mode: "markers",
        name: "Service performed",
        x: history.map((p) => p.x),
        y: history.map((p) => p.y),
        text: history.map((p) => p.text),
        hovertemplate: "%{y}<br>%{text}<br>%{x}<extra></extra>",
        marker: { color: "#2f6fb0", size: 10 },
      },
      {
        type: "scatter",
        mode: "markers",
        name: "Next due (schedule)",
        x: next.map((p) => p.x),
        y: next.map((p) => p.y),
        text: next.map((p) => p.text),
        hovertemplate: "%{y}<br>%{text}<br>%{x}<extra></extra>",
        marker: { color: "#c44", size: 12, symbol: "circle-open", line: { width: 2 } },
      },
    ];
    plot(els.timeline, traces, {
      height: Math.max(360, labels.length * 28 + 120),
      margin: { t: 30, r: 20, b: 50, l: 260 },
      xaxis: { type: "date", title: `Date (miles → dates at ${Math.round(st.mpy).toLocaleString("en-US")} mi/yr)` },
      yaxis: { type: "category", categoryorder: "array", categoryarray: labels },
      shapes: [verticalShape(fmtDate(d.asOf), "date")],
      legend: { orientation: "h", y: 1.08 },
    });
  }

  function renderIntervals(view) {
    const traces = view.rows
      .filter((r) => r.gaps.length)
      .map((r) => ({
        x: r.gaps.map((g) => fmtDate(g.date)),
        y: r.gaps.map((g) => g.miles),
        name: r.spacing ? `${r.name} (schedule ${Math.round(r.spacing).toLocaleString("en-US")} mi)` : r.name,
        mode: "lines+markers",
        hovertemplate: `${r.name}<br>%{y:,} mi since previous<br>%{x}<extra></extra>`,
      }));
    plot(els.interval, traces, {
      xaxis: { type: "date", title: "Date service done" },
      yaxis: { title: "Miles since previous service" },
      legend: { orientation: "h", y: -0.25 },
      margin: { t: 20, r: 20, b: 120, l: 60 },
    });
  }

  function renderActualChart(d) {
    const series = d.visits.map((visit) => {
      let actual = 0;
      let theoretical = 0;
      for (const entry of visit.services) {
        if (entry.cost === null) continue;
        actual += entry.cost;
        theoretical += entry.ids.reduce((sum, id) => sum + (d.dealer.get(id) || 0), 0);
      }
      return { label: `${visit.date}<br>${mileage(visit.odometer)}`, actual: round2(actual), theoretical: round2(theoretical) };
    });
    plot(els.chart, [
      { type: "bar", name: "Actual invoice value", x: series.map((s) => s.label), y: series.map((s) => s.actual), marker: { color: "#2f6fb0" } },
      { type: "bar", name: "Dealer estimate (schedule)", x: series.map((s) => s.label), y: series.map((s) => s.theoretical), marker: { color: "#c9a227" } },
    ], {
      barmode: "group",
      margin: { t: 20, r: 20, b: 80, l: 60 },
      yaxis: { title: "USD", tickprefix: "$" },
      legend: { orientation: "h", y: 1.12 },
    });
  }

  function renderServiceTable(view) {
    els.serviceBody.replaceChildren(
      ...view.rows.map((row) => el("tr", {},
        el("td", { text: `${row.id}. ${row.name}` }),
        el("td", { text: String(row.count) }),
        el("td", { text: row.last ? `${fmtDate(row.last.date)} @ ${mileage(row.last.odometer)}` : "—" }),
        el("td", { text: row.milesSince === null ? "—" : mileage(row.milesSince) }),
        el("td", { text: row.required && row.nextMileage !== null ? mileage(row.nextMileage) : "—" }),
        el("td", {}, el("span", { class: `status status-${slug(row.status)}`, text: row.status })),
        el("td", { text: row.avgActual === null ? "—" : money(row.avgActual) }),
        el("td", { text: row.dealerCost ? money(row.dealerCost) : "—" }),
        el("td", { text: varianceText(row.avgActual, row.dealerCost) }),
        el("td", { text: row.estDate ? fmtDate(row.estDate) : "—" }),
        el("td", { text: row.avgMiles === null ? "—" : `${Math.round(row.avgMiles).toLocaleString("en-US")} mi` }),
        el("td", { text: row.avgDays === null ? "—" : `${Math.round(row.avgDays)} days` }),
        el("td", { text: row.spacing ? `${Math.round(row.spacing).toLocaleString("en-US")} mi` : "—" }),
      )),
    );
  }

  function renderVisitTable(d) {
    const rows = [...d.visits].reverse().map((visit) => {
      const servicesText = visit.services
        .flatMap((entry) =>
          entry.ids.map((id) => `${d.names.get(id)} (${entry.action}, ${d.classify(id, visit.odometer).label})`),
        )
        .join("; ");
      return el("tr", {},
        el("td", { text: visit.date }),
        el("td", { text: mileage(visit.odometer) }),
        el("td", { text: visit.shop }),
        el("td", { text: servicesText || "—" }),
        el("td", { text: money(visit.paid) }),
        el("td", { text: money(visit.invoiceTotal) }),
        el("td", { text: visit.confidence }),
      );
    });
    els.visitBody.replaceChildren(...rows);
  }

  function renderPackageTable(d) {
    const rows = [];
    for (const visit of [...d.visits].reverse()) {
      for (const op of visit.packageItems || []) {
        const scheduled = op.scheduleItemId !== null;
        rows.push(el("tr", {},
          el("td", { text: visit.date }),
          el("td", { text: mileage(visit.odometer) }),
          el("td", { text: op.code }),
          el("td", { text: op.description }),
          el("td", { text: op.action }),
          el("td", { text: scheduled ? d.names.get(op.scheduleItemId) : "—" }),
          el("td", { text: scheduled ? d.classify(op.scheduleItemId, visit.odometer).label : "Not a schedule item" }),
        ));
      }
    }
    els.packageBody.replaceChildren(...rows);
  }

  function renderSource(d) {
    els.source.textContent =
      `${d.totalVisits} visits from ${mileage(d.first.odometer)} to ${mileage(d.latestOdometer)}, ` +
      `${d.first.date} to ${d.latest.date}. ${d.history.sourceNote}`;
  }

  function renderList(target, items, emptyText) {
    if (!items.length) {
      target.replaceChildren(el("li", { text: emptyText }));
      return;
    }
    target.replaceChildren(...items.map((item) => el("li", { text: item })));
  }

  function recommendationText(rec) {
    const estimate = rec.estimate === null ? "" : ` (~${money(rec.estimate)})`;
    return `${rec.description}${estimate}: recommended ${rec.recommendedOn} at ${mileage(rec.odometer)}. ${rec.estimateNote}`;
  }

  // ---------- helpers ----------

  function plot(target, traces, layout) {
    if (!target) return;
    if (typeof Plotly === "undefined") {
      target.textContent = "Charts need the Plotly CDN; the tables below still show all values.";
      return;
    }
    const base = {
      margin: { t: 20, r: 20, b: 60, l: 60 },
      paper_bgcolor: "rgba(0,0,0,0)",
      plot_bgcolor: "rgba(0,0,0,0)",
    };
    Plotly.react(target, traces, { ...base, ...layout }, { responsive: true, displaylogo: false });
  }

  function verticalShape(value, axis) {
    return {
      type: "line",
      xref: "x",
      yref: "paper",
      x0: value,
      x1: value,
      y0: 0,
      y1: 1,
      line: { dash: "dash", color: "#667085", width: 1 },
    };
  }

  function varianceText(actual, dealer) {
    if (actual === null || !dealer) return "—";
    const pct = (actual / dealer - 1) * 100;
    return `${pct >= 0 ? "+" : ""}${pct.toFixed(0)}%`;
  }

  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props || {})) {
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else node.setAttribute(key, value);
    }
    for (const child of children) {
      if (child === null || child === undefined) continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  function addTo(map, id, value) {
    if (!map.has(id)) map.set(id, new Set());
    map.get(id).add(value);
  }

  function parseDate(value) {
    return new Date(`${value}T00:00:00`);
  }

  function fmtDate(value) {
    const y = value.getFullYear();
    const m = String(value.getMonth() + 1).padStart(2, "0");
    const d = String(value.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  // Schedule interval (in thousands, 1-100) that a mileage is matched to, to the nearest 5K.
  function scheduleKFor(odometer) {
    const k = (Math.round(odometer / STEP) * STEP) / 1000;
    return mod(k - 1, 100) + 1;
  }

  function money(value) {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }

  function mileage(value) {
    return `${Math.round(value).toLocaleString("en-US")} mi`;
  }

  function mod(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function round2(value) {
    return Math.round(value * 100) / 100;
  }

  function slug(value) {
    return value.toLowerCase().replace(/\s+/g, "-");
  }
})();
