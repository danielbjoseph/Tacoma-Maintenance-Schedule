(() => {
  const STEP = 5000;
  const CYCLE = 100000;
  const MAX_MILES = 500000;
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
      now: q("#mhNow"),
      milesPerYear: q("#mhMilesPerYear"),
      horizon: q("#mhHorizon"),
      horizonValue: q("#mhHorizonValue"),
      costMode: q("#mhCostMode"),
      doneKpis: q("#mhDoneKpis"),
      comingKpis: q("#mhComingKpis"),
      costKpis: q("#mhCostKpis"),
      source: q("#mhSource"),
      timeline: q("#mhTimelineChart"),
      mileageTimeline: q("#mhMileageTimelineChart"),
      visitCards: q("#mhVisitCards"),
      lookahead: q("#mhLookaheadChart"),
      statusCards: q("#mhStatusCards"),
      asNeeded: q("#mhAsNeeded"),
      stops: q("#mhStops"),
      compare: q("#mhCompareChart"),
      cum: q("#mhCumChart"),
      byVisit: q("#mhChart"),
      mix: q("#mhMixChart"),
      serviceGrid: q("#mhServiceGrid"),
      costBody: q("#mhCostBody"),
      interval: q("#mhIntervalChart"),
      packageBody: q("#mhPackageBody"),
      recommendations: q("#mhRecommendations"),
      gaps: q("#mhGaps"),
      missed: q("#mhMissed"),
      offSchedule: q("#mhOffSchedule"),
      nvKpis: q("#nvKpis"),
      nvHeading: q("#nvHeading"),
      nvSub: q("#nvSub"),
      nvBody: q("#nvBody"),
      nvChart: q("#nvChart"),
    };
    if (!schedule || !history || !els.doneKpis) return;

    data = prepare(schedule, history);
    data.schedule = schedule;
    els.now.value = Math.round(data.latestOdometer).toLocaleString("en-US");
    els.milesPerYear.value = Math.round(data.defaultMilesPerYear);

    // Comma-format the mileage as it is typed; the formatter runs before the rerender listener below.
    els.now.addEventListener("input", () => {
      const digits = els.now.value.replace(/\D/g, "").slice(0, 6);
      els.now.value = digits ? Number(digits).toLocaleString("en-US") : "";
    });
    els.now.addEventListener("blur", () => {
      els.now.value = readNow().toLocaleString("en-US");
    });

    const rerender = () => update();
    for (const input of [els.now, els.horizon, els.milesPerYear, els.costMode]) {
      input.addEventListener("input", rerender);
      input.addEventListener("change", rerender);
    }
    initSubtabs();
    window.addEventListener("tacoma:costs-changed", update);
    update();
  }

  function q(selector) {
    return document.querySelector(selector);
  }

  function initSubtabs() {
    const buttons = document.querySelectorAll("[data-subtab]");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const name = button.dataset.subtab;
        buttons.forEach((b) => b.classList.toggle("active", b === button));
        document
          .querySelectorAll("[data-subpanel]")
          .forEach((panel) => panel.classList.toggle("active", panel.dataset.subpanel === name));
        // Plotly charts sized while hidden need a resize once their panel is shown.
        window.dispatchEvent(new Event("resize"));
      });
    });
  }

  // Reads the comma-formatted mileage field as a number, clamped to the schedule range.
  function readNow() {
    return clamp(Number(els.now.value.replace(/\D/g, "")) || 0, 0, MAX_MILES);
  }

  function state() {
    const now = readNow();
    const horizon = clamp(Number(els.horizon.value) || 25000, STEP, 50000);
    const mpy = Math.max(1000, Number(els.milesPerYear.value) || data.defaultMilesPerYear);
    return { now, horizon, mpy, costMode: els.costMode.value };
  }

  function update() {
    // Dealer estimates follow the Cost Inputs overrides, so every view uses the same costs.
    data.dealer = effectiveDealer(data.schedule);
    const st = state();
    els.horizonValue.textContent = `${mileage(st.now)} to ${mileage(st.now + st.horizon)}`;
    const view = buildView(data, st);
    renderDone(data, st, view);
    renderComing(data, st, view);
    renderNextVisit(data, st, view);
    renderCost(data, st, view);
    renderAudit(data);
  }

  // ---------- static preparation (independent of live inputs) ----------

  function prepare(schedule, history) {
    const dealer = new Map(schedule.services.map((s) => [s.id, s.cost]));
    const names = new Map(schedule.services.map((s) => [s.id, s.service]));
    const reqPos = new Map();
    const intervalByK = new Map();

    for (const interval of schedule.intervals) {
      intervalByK.set(interval.intervalK, interval);
      const pos = mod(interval.intervalK * 1000, CYCLE);
      for (const item of interval.required) addTo(reqPos, item.serviceId, pos);
    }

    const visits = [...history.visits].sort((a, b) => a.date.localeCompare(b.date));
    const events = [];
    for (const visit of visits) {
      for (const entry of visit.services) {
        if (entry.action === "inspected") continue;
        for (const id of entry.ids) {
          events.push({
            id,
            date: parseDate(visit.date),
            odometer: visit.odometer,
            action: entry.action,
            share: entry.cost === null ? null : entry.cost / entry.ids.length,
            k: scheduleKFor(visit.odometer),
            stop: snapToStep(visit.odometer),
            visitDate: visit.date,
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
    const years = (parseDate(latest.date) - parseDate(first.date)) / (YEAR_DAYS * DAY);

    // Audit: required items not recorded at passed intervals, and recorded work off-schedule.
    const lastK = scheduleKFor(latest.odometer);
    const missed = [];
    for (const interval of [...schedule.intervals].sort((a, b) => a.intervalK - b.intervalK)) {
      if (interval.intervalK > lastK) break;
      const items = interval.required
        .filter((item) => !events.some((e) => e.k === interval.intervalK && e.id === item.serviceId))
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

    return {
      history,
      dealer,
      names,
      reqPos,
      intervalByK,
      classify,
      visits,
      events,
      first,
      latest,
      latestOdometer: latest.odometer,
      asOf: parseDate(latest.date),
      defaultMilesPerYear: (latest.odometer - first.odometer) / years,
      audit: { missed, missedCount, offSchedule },
      totalVisits: visits.length,
    };
  }

  // ---------- live view (depends on current mileage, horizon, miles/year, cost basis) ----------

  function buildView(d, st) {
    const done = d.events.filter((e) => e.odometer <= st.now);
    const doneVisits = d.visits.filter((v) => v.odometer <= st.now);
    const upto = Math.floor(st.now / STEP) * STEP;

    const rows = [...d.dealer.keys()].sort((a, b) => a - b).map((id) => buildRow(d, st, id, done));

    // Upcoming stops inside the look-ahead window.
    const stops = [];
    const from = (Math.floor(st.now / STEP) + 1) * STEP;
    for (let m = from; m <= Math.min(MAX_MILES, st.now + st.horizon); m += STEP) {
      const iv = d.intervalByK.get(scheduleKFor(m));
      if (!iv) continue;
      const req = iv.required.map((i) => costItem(d, i.serviceId, i.severity));
      const opt = iv.asNeeded.map((i) => costItem(d, i.serviceId, i.severity));
      if (!req.length && !opt.length) continue;
      const reqCost = sum(req.map((c) => c.cost));
      const optCost = sum(opt.map((c) => c.cost));
      stops.push({
        odometer: m,
        date: addMiles(d, st, m),
        req,
        opt,
        reqCost,
        optCost,
        cost: st.costMode === "max" ? reqCost + optCost : reqCost,
      });
    }

    // Projected spend to date: what the schedule says should have been spent up to current mileage.
    const projPerId = new Map();
    const projCum = [{ odometer: 0, cum: 0 }];
    let projTotal = 0;
    for (let m = STEP; m <= upto; m += STEP) {
      const iv = d.intervalByK.get(scheduleKFor(m));
      if (iv) {
        const items = st.costMode === "max" ? [...iv.required, ...iv.asNeeded] : iv.required;
        for (const item of items) {
          const c = d.dealer.get(item.serviceId) || 0;
          projTotal += c;
          projPerId.set(item.serviceId, (projPerId.get(item.serviceId) || 0) + c);
        }
      }
      projCum.push({ odometer: m, cum: projTotal });
    }

    // Actual spend to date: invoice value of work on record, attributed to services.
    const actPerId = new Map();
    const actCum = [{ odometer: d.first.odometer, cum: 0 }];
    let actTotal = 0;
    let paid = 0;
    for (const visit of doneVisits) {
      paid += visit.paid;
      for (const entry of visit.services) {
        if (entry.cost === null) continue;
        actTotal += entry.cost;
        for (const id of entry.ids) {
          actPerId.set(id, (actPerId.get(id) || 0) + entry.cost / entry.ids.length);
        }
      }
      actCum.push({ odometer: snapToStep(visit.odometer), cum: actTotal });
    }

    return {
      rows,
      stops,
      done,
      doneVisits,
      paid,
      projPerId,
      projCum,
      projTotal,
      actPerId,
      actCum,
      actTotal,
    };
  }

  function costItem(d, id, severity) {
    return { id, name: d.names.get(id), severity, cost: d.dealer.get(id) || 0 };
  }

  function buildRow(d, st, id, done) {
    const work = done.filter((e) => e.id === id);
    const last = work[work.length - 1] || null;
    const required = d.reqPos.has(id);
    const nextMileage = last
      ? nextDueAfter(d, id, last.stop)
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
    const avgMiles = gaps.length ? sum(gaps.map((g) => g.miles)) / gaps.length : null;
    const avgDays = gaps.length ? sum(gaps.map((g) => g.days)) / gaps.length : null;
    const known = work.filter((w) => w.share !== null);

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
      remaining,
      estDate: nextMileage === null ? null : addMiles(d, st, nextMileage),
      milesSince: last ? Math.max(0, st.now - last.stop) : null,
      count: work.length,
      status,
      avgActual: known.length ? sum(known.map((w) => w.share)) / known.length : null,
      dealerCost: d.dealer.get(id),
    };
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

  function addMiles(d, st, odometer) {
    const deltaMiles = odometer - d.latestOdometer;
    return new Date(d.asOf.getTime() + (deltaMiles / st.mpy) * YEAR_DAYS * DAY);
  }

  // ---------- Done: what has been performed ----------

  function renderDone(d, st, view) {
    const last = view.doneVisits[view.doneVisits.length - 1];
    renderKpis(els.doneKpis, [
      ["Visits recorded", String(view.doneVisits.length)],
      ["Services recorded", String(view.done.length)],
      ["Paid out of pocket", money(view.paid)],
      ["Gross invoice value", money(view.actTotal)],
      ["Last visit", last ? `${last.date} at ${mileage(last.odometer)}` : "None"],
      ["Miles since last visit", last ? mileage(Math.max(0, st.now - last.odometer)) : "—"],
    ]);
    els.source.textContent =
      `${view.doneVisits.length} visits from ${mileage(d.first.odometer)} to ${mileage(last ? last.odometer : d.first.odometer)}. ` +
      `${d.history.sourceNote}`;
    renderTimeline(d, view, st);
    renderMileageTimeline(d, view, st);
    els.visitCards.replaceChildren(...[...view.doneVisits].reverse().map((visit) => visitCard(d, visit)));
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
    plot(els.timeline, [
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
    ], {
      height: Math.max(360, labels.length * 28 + 120),
      margin: { t: 30, r: 20, b: 50, l: 260 },
      xaxis: { type: "date", title: `Date (miles to dates at ${Math.round(st.mpy).toLocaleString("en-US")} mi/yr)` },
      yaxis: { type: "category", categoryorder: "array", categoryarray: labels },
      shapes: [verticalShape(fmtDate(d.asOf))],
      legend: { orientation: "h", y: 1.08 },
    });
  }

  // Same services as the date timeline, but placed on the odometer (5K stops) instead of the calendar.
  function renderMileageTimeline(d, view, st) {
    const active = view.rows.filter((r) => r.work.length || r.required);
    const labels = active.map((r) => r.name).reverse();
    const done = [];
    const due = [];
    for (const row of active) {
      for (const w of row.work) {
        done.push({ x: w.stop, y: row.name, text: `${w.action} at ${mileage(w.odometer)} (${fmtDate(w.date)})` });
      }
      if (row.nextMileage !== null) {
        due.push({ x: row.nextMileage, y: row.name, text: `Next due at ${mileage(row.nextMileage)}` });
      }
    }
    plot(els.mileageTimeline, [
      {
        type: "scatter",
        mode: "markers",
        name: "Service performed (5K stop)",
        x: done.map((p) => p.x),
        y: done.map((p) => p.y),
        text: done.map((p) => p.text),
        hovertemplate: "%{y}<br>%{text}<extra></extra>",
        marker: { color: "#2f6fb0", size: 10 },
      },
      {
        type: "scatter",
        mode: "markers",
        name: "Next due (schedule)",
        x: due.map((p) => p.x),
        y: due.map((p) => p.y),
        text: due.map((p) => p.text),
        hovertemplate: "%{y}<br>%{text}<extra></extra>",
        marker: { color: "#c44", size: 12, symbol: "circle-open", line: { width: 2 } },
      },
    ], {
      height: Math.max(360, labels.length * 28 + 120),
      margin: { t: 30, r: 20, b: 50, l: 260 },
      xaxis: { title: "Odometer (mi, 5K stops)", tickformat: ",d", dtick: 10000, tickangle: 0 },
      yaxis: { type: "category", categoryorder: "array", categoryarray: labels },
      shapes: [verticalShape(st.now)],
      legend: { orientation: "h", y: 1.08 },
    });
  }

  function visitCard(d, visit) {
    const chips = [];
    for (const entry of visit.services) {
      for (const id of entry.ids) {
        const c = d.classify(id, visit.odometer);
        chips.push(el("span", {
          class: `chip chip-${c.kind}`,
          title: `${c.label}${entry.note ? ` · ${entry.note}` : ""}`,
          text: `${d.names.get(id)} · ${entry.action}`,
        }));
      }
    }
    return el("article", { class: "visit-card" },
      el("div", { class: "visit-head" },
        el("div", {},
          el("strong", { text: visit.date }),
          el("span", { class: "muted", text: `  ·  ${snapToStep(visit.odometer) / 1000}K stop  ·  ${mileage(visit.odometer)}` }),
        ),
        visit.confidence && visit.confidence !== "high"
          ? el("span", { class: "chip chip-warn", text: `${visit.confidence} confidence` })
          : null,
      ),
      el("div", { class: "muted small", text: visit.shop }),
      chips.length
        ? el("div", { class: "chip-wrap" }, ...chips)
        : el("div", { class: "muted small", text: "No services listed" }),
      el("div", { class: "visit-foot" },
        el("span", { text: `Paid ${money(visit.paid)}` }),
        el("span", { text: `Invoice ${money(visit.invoiceTotal)}` }),
      ),
      visit.inspection ? el("p", { class: "visit-note", text: inspectionLine(visit.inspection) }) : null,
      visit.notes ? el("p", { class: "visit-note", text: visit.notes }) : null,
    );
  }

  function inspectionLine(ins) {
    const b = ins.brakeLiningsMm || {};
    const t = ins.tireTread32nds || {};
    const yellow = (ins.yellow || []).length ? ` · yellow: ${ins.yellow.join("; ")}` : "";
    return `Intake inspection: front linings ${b.LF}/${b.RF} mm, rear ${b.LR}/${b.RR} mm · tread ${t.LF}/${t.RF}/${t.LR}/${t.RR} in./32${yellow}`;
  }

  // ---------- Next visit: must do, could do, and what it costs ----------

  function renderNextVisit(d, st, view) {
    if (!els.nvBody) return;
    const stop = view.stops[0] || null;
    const seen = new Set();
    const must = [];

    // Must do: required services that are overdue, due now or never recorded, then whatever the next stop requires.
    for (const r of view.rows) {
      if (!r.required || !["Overdue", "Due now", "No record"].includes(r.status)) continue;
      seen.add(r.id);
      must.push({
        decision: "Must do",
        item: r.name,
        why: r.status === "Overdue"
          ? `${mileage(-r.remaining)} past due`
          : r.status === "Due now"
            ? `due at ${mileage(r.nextMileage)}`
            : "never recorded in history (verify)",
        cost: d.dealer.get(r.id) ?? 0,
      });
    }
    if (stop) {
      for (const item of stop.req) {
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        must.push({
          decision: "Must do",
          item: item.name,
          why: `required at the ${mileage(stop.odometer)} stop`,
          cost: d.dealer.get(item.id) ?? item.cost,
        });
      }
    }

    // Could do: open recommendations from the record first (they carry the quoted price), then
    // as-needed items at the next stop that the record does not already cover.
    const could = [];
    const recIds = new Set();
    for (const rec of d.history.openRecommendations || []) {
      if (rec.serviceId !== null) recIds.add(rec.serviceId);
      could.push({
        decision: "Could do",
        item: rec.description,
        why: `recommended ${rec.recommendedOn}${rec.estimate === null ? "" : " (quoted)"}`,
        cost: rec.estimate ?? (rec.serviceId !== null ? d.dealer.get(rec.serviceId) ?? null : null),
      });
    }
    if (stop) {
      for (const item of stop.opt) {
        if (seen.has(item.id) || recIds.has(item.id)) continue;
        // Skip as-needed work done within the last 10K miles (for example, pads replaced at this visit).
        const row = view.rows.find((r) => r.id === item.id);
        if (row && row.last && st.now - row.last.odometer < 10000) continue;
        could.push({
          decision: "Could do",
          item: item.name,
          why: `as-needed at the ${mileage(stop.odometer)} stop`,
          cost: d.dealer.get(item.id) ?? item.cost,
        });
      }
    }

    const mustTotal = sum(must.map((m) => m.cost || 0));
    const priced = could.filter((c) => c.cost !== null);
    const couldTotal = sum(priced.map((c) => c.cost));
    const unpriced = could.length - priced.length;
    const basis = window.TacomaPrices.getBasis() === "observed" ? "invoice averages" : "dealer estimates";

    renderKpis(els.nvKpis, [
      ["Must do", money(mustTotal)],
      ["Could do", money(couldTotal)],
      ["Next stop", stop ? mileage(stop.odometer) : "—"],
      ["Est. date", stop ? fmtDate(stop.date) : "—"],
      ["Miles to stop", stop ? mileage(stop.odometer - st.now) : "—"],
    ]);

    els.nvHeading.textContent = stop ? `Next visit at ${mileage(stop.odometer)}` : "Next visit";
    els.nvSub.textContent =
      `You are at ${mileage(st.now)}. Must do: ${money(mustTotal)}. Could do: ${money(couldTotal)}` +
      (unpriced ? ` (${unpriced} unpriced)` : "") + `. Costs use ${basis}.`;

    const rows = [...must, ...could].map((item) => el("tr", {},
      el("td", {}, el("span", {
        class: `status status-${item.decision === "Must do" ? "overdue" : "as-needed"}`,
        text: item.decision,
      })),
      el("td", { text: item.item }),
      el("td", { class: "muted small", text: item.why }),
      el("td", { text: item.cost === null ? "unpriced" : money(item.cost) }),
    ));
    els.nvBody.replaceChildren(...rows);

    const chartItems = [...must, ...priced];
    plot(els.nvChart, [{
      type: "bar",
      orientation: "h",
      y: chartItems.map((c) => c.item),
      x: chartItems.map((c) => round2(c.cost || 0)),
      marker: { color: chartItems.map((c) => (c.decision === "Must do" ? "#b44" : "#c9a227")) },
      hovertemplate: "%{y}<br>%{x:$,.0f}<extra></extra>",
    }], {
      height: Math.max(260, chartItems.length * 38 + 120),
      margin: { t: 20, r: 30, b: 50, l: 300 },
      xaxis: { title: "USD", tickprefix: "$" },
      yaxis: { type: "category", autorange: "reversed" },
      showlegend: false,
    });
  }

  // ---------- Coming up: what is scheduled next ----------

  function renderComing(d, st, view) {
    const stops = view.stops;
    const dueNow = view.rows.filter((r) => r.required && (r.status === "Overdue" || r.status === "Due now")).length;
    const nextStop = stops[0] || null;
    renderKpis(els.comingKpis, [
      ["Overdue or due now", String(dueNow)],
      ["Next stop", nextStop ? mileage(nextStop.odometer) : "—"],
      ["Next stop, est. date", nextStop ? fmtDate(nextStop.date) : "—"],
      ["Cost of next stop", nextStop ? money(nextStop.cost) : "—"],
      [`Stops to ${mileage(st.now + st.horizon)}`, String(stops.length)],
      [`Spend to ${mileage(st.now + st.horizon)}`, money(sum(stops.map((s) => s.cost)))],
    ]);

    plot(els.lookahead, [
      {
        type: "bar",
        name: "Required",
        x: stops.map((s) => `${Math.round(s.odometer / 1000)}K`),
        y: stops.map((s) => round2(s.reqCost)),
        marker: { color: "#1f6f78" },
        hovertemplate: "%{x}<br>Required %{y:$,.2f}<extra></extra>",
      },
      {
        type: "bar",
        name: "As-needed (optional)",
        x: stops.map((s) => `${Math.round(s.odometer / 1000)}K`),
        y: stops.map((s) => round2(s.optCost)),
        marker: { color: "#c9a227" },
        hovertemplate: "%{x}<br>As-needed %{y:$,.2f}<extra></extra>",
      },
    ], {
      barmode: "stack",
      margin: { t: 20, r: 20, b: 60, l: 70 },
      yaxis: { title: "USD", tickprefix: "$" },
      xaxis: { title: "Scheduled stop" },
      legend: { orientation: "h", y: 1.12 },
    });

    const required = view.rows
      .filter((r) => r.required)
      .sort((a, b) => (a.remaining ?? Infinity) - (b.remaining ?? Infinity));
    els.statusCards.replaceChildren(...required.map(statusCard));

    const optional = view.rows.filter((r) => !r.required && r.work.length);
    els.asNeeded.replaceChildren(
      ...(optional.length
        ? optional.map((r) => el("li", {
            text: `${r.name}: last done ${fmtDate(r.last.date)} at ${mileage(r.last.odometer)} (${r.count} on record)`,
          }))
        : [el("li", { text: "No as-needed work on record." })]),
    );

    els.stops.replaceChildren(
      ...(stops.length
        ? stops.map(stopCard)
        : [el("p", { class: "muted", text: "No scheduled stops in this window. Increase the look-ahead to see more." })]),
    );
  }

  function statusCard(r) {
    const pct = r.spacing && r.milesSince !== null ? Math.min(100, (r.milesSince / r.spacing) * 100) : null;
    const left = r.remaining === null
      ? ""
      : r.remaining <= 0
        ? `${mileage(-r.remaining)} overdue`
        : `${mileage(r.remaining)} left`;
    return el("article", { class: "status-card" },
      el("div", { class: "status-head" },
        el("strong", { text: r.name }),
        el("span", { class: `status status-${slug(r.status)}`, text: r.status }),
      ),
      el("div", {
        class: "muted small",
        text: r.last ? `Last done ${fmtDate(r.last.date)} at ${mileage(r.last.odometer)}` : "Never recorded",
      }),
      pct === null
        ? null
        : el("div", { class: "bar", title: `${Math.round(pct)}% through the ${mileage(r.spacing)} interval` },
            el("div", { class: `bar-fill bar-${slug(r.status)}`, style: `width:${pct.toFixed(1)}%` })),
      el("div", { class: "status-foot" },
        el("span", { text: r.nextMileage !== null ? `Due ${mileage(r.nextMileage)}` : "—" }),
        el("span", { text: left }),
      ),
      el("div", {
        class: "muted small",
        text: [r.estDate ? `est. ${fmtDate(r.estDate)}` : null, r.dealerCost ? `dealer ${money(r.dealerCost)}` : null]
          .filter(Boolean)
          .join(" · "),
      }),
    );
  }

  function stopCard(s) {
    return el("article", { class: "stop-card" },
      el("div", { class: "status-head" },
        el("strong", { text: mileage(s.odometer) }),
        el("span", { class: "muted small", text: `est. ${fmtDate(s.date)}` }),
      ),
      el("div", { class: "chip-wrap" },
        ...s.req.map((i) => el("span", { class: "chip chip-required", text: i.name })),
        ...s.opt.map((i) => el("span", { class: "chip chip-asNeeded", text: i.name })),
      ),
      el("div", {
        class: "muted small",
        text: `Required ${money(s.reqCost)}${s.optCost ? ` · As-needed ${money(s.optCost)}` : ""}`,
      }),
    );
  }

  // ---------- Cost check: projected vs actual ----------

  function renderCost(d, st, view) {
    const diff = view.actTotal - view.projTotal;
    const pct = view.projTotal ? (view.actTotal / view.projTotal - 1) * 100 : null;
    const ids = [...new Set([...view.projPerId.keys(), ...view.actPerId.keys()])];
    const overEstimate = ids.filter((id) => (view.actPerId.get(id) || 0) > (view.projPerId.get(id) || 0) && view.projPerId.get(id)).length;
    renderKpis(els.costKpis, [
      ["Actual to date (invoice value)", money(view.actTotal)],
      ["Projected to date (schedule)", money(view.projTotal)],
      ["Actual minus projected", `${diff >= 0 ? "+" : "−"}${money(Math.abs(diff))}`],
      ["Actual vs projected", pct === null ? "—" : `${pct >= 0 ? "+" : ""}${pct.toFixed(0)}%`],
      ["Paid out of pocket", money(view.paid)],
      ["Services over estimate", `${overEstimate} of ${ids.filter((id) => view.projPerId.get(id)).length}`],
    ]);

    const sorted = ids.sort((a, b) =>
      (view.projPerId.get(b) || 0) - (view.projPerId.get(a) || 0) ||
      (view.actPerId.get(b) || 0) - (view.actPerId.get(a) || 0));
    const names = sorted.map((id) => d.names.get(id));
    plot(els.compare, [
      {
        type: "bar",
        orientation: "h",
        name: "Projected to date",
        x: sorted.map((id) => round2(view.projPerId.get(id) || 0)),
        y: names,
        marker: { color: "#c9a227" },
      },
      {
        type: "bar",
        orientation: "h",
        name: "Actual to date",
        x: sorted.map((id) => round2(view.actPerId.get(id) || 0)),
        y: names,
        marker: { color: "#2f6fb0" },
      },
    ], {
      barmode: "group",
      height: Math.max(360, sorted.length * 34 + 120),
      margin: { t: 30, r: 30, b: 50, l: 260 },
      xaxis: { title: "USD to date", tickprefix: "$" },
      yaxis: { type: "category", autorange: "reversed" },
      legend: { orientation: "h", y: 1.08 },
    });

    plot(els.cum, [
      {
        x: view.projCum.map((p) => p.odometer),
        y: view.projCum.map((p) => round2(p.cum)),
        name: "Projected (schedule)",
        mode: "lines",
        line: { color: "#c9a227", dash: "dot", width: 3 },
      },
      {
        x: view.actCum.map((p) => p.odometer),
        y: view.actCum.map((p) => round2(p.cum)),
        name: "Actual (invoice value)",
        mode: "lines+markers",
        line: { color: "#2f6fb0", width: 3 },
      },
    ], {
      xaxis: { title: "Odometer (mi)" },
      yaxis: { title: "Cumulative USD", tickprefix: "$" },
      shapes: [verticalShape(st.now)],
      legend: { orientation: "h", y: 1.12 },
    });

    renderByVisit(d, view);
    renderMix(d, view);
    renderServiceGrid(d, view);

    els.costBody.replaceChildren(
      ...view.rows
        .filter((r) => r.count || view.projPerId.get(r.id))
        .map((r) => {
          const proj = view.projPerId.get(r.id) || 0;
          const act = view.actPerId.get(r.id) || 0;
          const delta = act - proj;
          return el("tr", {},
            el("td", { text: r.name }),
            el("td", { text: String(r.count) }),
            el("td", { text: money(proj) }),
            el("td", { text: money(act) }),
            el("td", { class: delta > 0.5 ? "delta-over" : delta < -0.5 ? "delta-under" : "", text: `${delta >= 0 ? "+" : "−"}${money(Math.abs(delta))}` }),
            el("td", { text: r.avgActual === null ? "—" : money(r.avgActual) }),
            el("td", { text: r.dealerCost ? money(r.dealerCost) : "—" }),
            el("td", { text: varianceText(r.avgActual, r.dealerCost) }),
          );
        }),
    );
  }

  function renderByVisit(d, view) {
    const series = view.doneVisits.map((visit) => {
      let actual = 0;
      let theoretical = 0;
      for (const entry of visit.services) {
        if (entry.cost === null) continue;
        actual += entry.cost;
        theoretical += entry.ids.reduce((s, id) => s + (d.dealer.get(id) || 0), 0);
      }
      return { label: `${visit.date}<br>${mileage(visit.odometer)}`, actual: round2(actual), theoretical: round2(theoretical) };
    });
    plot(els.byVisit, [
      { type: "bar", name: "Actual invoice value", x: series.map((s) => s.label), y: series.map((s) => s.actual), marker: { color: "#2f6fb0" } },
      { type: "bar", name: "Dealer estimate (schedule)", x: series.map((s) => s.label), y: series.map((s) => s.theoretical), marker: { color: "#c9a227" } },
    ], {
      barmode: "group",
      margin: { t: 20, r: 20, b: 80, l: 60 },
      yaxis: { title: "USD", tickprefix: "$" },
      legend: { orientation: "h", y: 1.12 },
    });
  }

  // One small chart per service: what each visit actually cost, with the schedule estimate as a marker.
  function renderServiceGrid(d, view) {
    const ids = [...new Set(view.done.map((e) => e.id))].sort(
      (a, b) => view.done.filter((e) => e.id === b).length - view.done.filter((e) => e.id === a).length,
    );
    const cards = ids.map((id) => {
      const events = view.done.filter((e) => e.id === id);
      const known = events.filter((e) => e.share !== null);
      const avg = known.length ? sum(known.map((e) => e.share)) / known.length : null;
      const dealerCost = d.dealer.get(id);
      const chart = el("div", { class: "mini-chart" });
      queueMicrotask(() => {
        plot(chart, [
          {
            type: "bar",
            name: "Invoice value",
            x: events.map((e) => fmtDate(e.date)),
            y: events.map((e) => (e.share === null ? null : round2(e.share))),
            marker: { color: "#2f6fb0" },
            hovertemplate: "%{x}<br>Invoice %{y:$,.2f}<extra></extra>",
          },
          {
            type: "scatter",
            mode: "markers+lines",
            name: "Schedule estimate",
            x: events.map((e) => fmtDate(e.date)),
            y: events.map(() => dealerCost ?? null),
            line: { color: "#c9a227", dash: "dot", width: 2 },
            marker: { color: "#c9a227", size: 11, symbol: "diamond" },
            hovertemplate: "%{x}<br>Estimate %{y:$,.2f}<extra></extra>",
          },
        ], {
          height: 240,
          margin: { t: 14, r: 14, b: 40, l: 56 },
          showlegend: false,
          xaxis: { type: "category", tickangle: -30 },
          yaxis: { tickprefix: "$", rangemode: "tozero" },
        });
      });
      return el("article", { class: "service-card" },
        el("div", { class: "status-head" },
          el("strong", { text: d.names.get(id) }),
          el("span", { class: "muted small", text: `${events.length} visit${events.length === 1 ? "" : "s"}` }),
        ),
        el("div", {
          class: "muted small",
          text: `Estimate ${dealerCost ? money(dealerCost) : "—"} · Avg invoice ${avg === null ? "—" : money(avg)}`,
        }),
        chart,
      );
    });
    els.serviceGrid.replaceChildren(
      ...(cards.length ? cards : [el("p", { class: "muted", text: "No services recorded yet." })]),
    );
  }

  // Invoice value per visit, stacked by service: where the money went, visit by visit.
  function renderMix(d, view) {
    const ids = [...new Set(view.done.map((e) => e.id))];
    const labels = view.doneVisits.map((v) => v.date);
    const traces = ids.map((id) => ({
      type: "bar",
      name: d.names.get(id),
      x: labels,
      y: labels.map((label) =>
        round2(sum(view.done.filter((e) => e.id === id && e.visitDate === label && e.share !== null).map((e) => e.share))),
      ),
    }));
    plot(els.mix, traces, {
      barmode: "stack",
      height: 480,
      margin: { t: 20, r: 260, b: 90, l: 80 },
      xaxis: { type: "category", title: "Visit", tickangle: -30 },
      yaxis: { title: "Invoice value", tickprefix: "$" },
      legend: { orientation: "v", x: 1.01, y: 1, font: { size: 11 } },
    });
  }

  // ---------- Audit: data quality and schedule compliance ----------

  function renderAudit(d) {
    const withGaps = []; // interval chart uses the full record, independent of the mileage control
    for (const id of d.dealer.keys()) {
      const work = d.events.filter((e) => e.id === id);
      const gaps = [];
      for (let i = 1; i < work.length; i++) {
        gaps.push({ date: work[i].date, miles: work[i].odometer - work[i - 1].odometer });
      }
      if (gaps.length) withGaps.push({ name: d.names.get(id), gaps, spacing: d.reqPos.has(id) ? scheduleSpacing(d.reqPos.get(id)) : null });
    }
    plot(els.interval, withGaps.map((r) => ({
      x: r.gaps.map((g) => fmtDate(g.date)),
      y: r.gaps.map((g) => g.miles),
      name: r.spacing ? `${r.name} (schedule ${Math.round(r.spacing).toLocaleString("en-US")} mi)` : r.name,
      mode: "lines+markers",
      hovertemplate: `${r.name}<br>%{y:,} mi since previous<br>%{x}<extra></extra>`,
    })), {
      xaxis: { type: "date", title: "Date service done" },
      yaxis: { title: "Miles since previous service" },
      legend: { orientation: "h", y: -0.25 },
      margin: { t: 20, r: 20, b: 120, l: 60 },
    });

    els.packageBody.replaceChildren(
      ...[...d.visits].reverse().flatMap((visit) =>
        (visit.packageItems || []).map((op) => {
          const scheduled = op.scheduleItemId !== null;
          return el("tr", {},
            el("td", { text: visit.date }),
            el("td", { text: mileage(visit.odometer) }),
            el("td", { text: op.code }),
            el("td", { text: op.description }),
            el("td", { text: op.action }),
            el("td", { text: scheduled ? d.names.get(op.scheduleItemId) : "—" }),
            el("td", { text: scheduled ? d.classify(op.scheduleItemId, visit.odometer).label : "Not a schedule item" }),
          );
        }),
      ),
    );

    renderList(els.recommendations, d.history.openRecommendations.map(recommendationText), "No open recommendations.");
    renderList(els.gaps, d.history.dataGaps, "No data gaps recorded.");
    renderList(
      els.missed,
      d.audit.missed.map((m) => `${m.k}K: ${m.items.map((i) => `${i.name} (${i.severity})`).join("; ")}`),
      "No required items missed.",
    );
    renderList(
      els.offSchedule,
      d.audit.offSchedule.map((o) => `${fmtDate(o.date)} at ${mileage(o.odometer)}: ${o.name} (${o.action}), ${o.label}`),
      "All recorded work matches the schedule.",
    );
  }

  // ---------- shared rendering helpers ----------

  function renderKpis(target, cards) {
    target.replaceChildren(
      ...cards.map(([label, value]) =>
        el("article", { class: "kpi-card" },
          el("span", { class: "kpi-label", text: label }),
          el("strong", { class: "kpi-value", text: value }),
        ),
      ),
    );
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

  function plot(target, traces, layout) {
    if (!target) return;
    if (typeof Plotly === "undefined") {
      target.textContent = "Charts need the Plotly CDN; the tables still show all values.";
      return;
    }
    const base = {
      margin: { t: 20, r: 20, b: 60, l: 60 },
      paper_bgcolor: "rgba(0,0,0,0)",
      plot_bgcolor: "rgba(0,0,0,0)",
    };
    Plotly.react(target, traces, { ...base, ...layout }, { responsive: true, displaylogo: false });
  }

  function verticalShape(value) {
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

  // Cost Inputs overrides win over the JSON schedule estimate.
  function effectiveDealer(schedule) {
    return new Map(schedule.services.map((s) => [s.id, window.TacomaPrices.costFor(s.id, s.cost)]));
  }

  function loadOverrides() {
    try {
      return JSON.parse(localStorage.getItem("tacoma-lifecycle-cost-overrides-v3") || "{}");
    } catch {
      return {};
    }
  }

  // Snap an odometer to the nearest 5K stop, the grid the maintenance schedule is written on.
  function snapToStep(odometer) {
    return Math.round(odometer / STEP) * STEP;
  }

  // Schedule interval (in thousands, 1-100) that a mileage is matched to, to the nearest 5K.
  function scheduleKFor(odometer) {
    const k = (Math.round(odometer / STEP) * STEP) / 1000;
    return mod(k - 1, 100) + 1;
  }

  function money(value) {
    if (!Number.isFinite(value)) return "—";
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }

  function mileage(value) {
    return `${Math.round(value).toLocaleString("en-US")} mi`;
  }

  function sum(values) {
    return values.reduce((s, v) => s + v, 0);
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
