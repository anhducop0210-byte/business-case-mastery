/**
 * Aptitude Test Pro Helpers (Phase B)
 * - Pure SVG charts (Grouped Bar & Multi-series Line) for Numerical Reasoning
 * - Safe arithmetic Calculator widget (zero eval)
 * - Fisher-Yates shuffle for questions & options with exact answer/explanation mapping
 * - Mock Exam builder (Numerical + Verbal + Logical) & Retry Wrong mini-quiz builder
 * - Pure SVG Progress Dashboard (Category comparison + Recent trend)
 */
(function (global) {
  "use strict";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function parseMinutes(set) {
    if (typeof set.minutes === "number" && set.minutes > 0) return set.minutes;
    const m = String(set.time || "").match(/\d+/);
    return m ? Math.max(1, parseInt(m[0], 10)) : 8;
  }

  function formatMMSS(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  /* ============================================================
     1. PURE SVG CHART RENDERER (Bar & Line)
     ============================================================ */
  function niceStep(maxVal) {
    if (maxVal <= 0) return 10;
    const rough = maxVal / 4;
    const mag = Math.pow(10, Math.floor(Math.log10(rough)));
    const norm = rough / mag;
    let step;
    if (norm <= 1) step = 1;
    else if (norm <= 2) step = 2;
    else if (norm <= 2.5) step = 2.5;
    else if (norm <= 5) step = 5;
    else step = 10;
    return step * mag;
  }

  function renderQuizChart(chart) {
    if (!chart || !Array.isArray(chart.labels) || !Array.isArray(chart.series)) return "";

    const W = 680;
    const H = 310;
    const padL = 56;
    const padR = 26;
    const padT = 26;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    let minVal = 0;
    let maxVal = 0;
    chart.series.forEach(function (s) {
      s.data.forEach(function (v) {
        if (v > maxVal) maxVal = v;
        if (v < minVal) minVal = v;
      });
    });

    const rawSpan = Math.max(1, maxVal - minVal);
    const step = niceStep(rawSpan * 1.15);
    let yMax = maxVal > 0 ? Math.ceil((maxVal * 1.12) / step) * step : 0;
    const yMin = minVal < 0 ? Math.floor((minVal * 1.18) / step) * step : 0;
    if (yMax <= yMin) yMax = yMin + step;

    const yTicks = [];
    const maxTicks = 20;
    for (let i = 0; i <= maxTicks; i++) {
      const tv = Math.round((yMin + i * step) * 100) / 100;
      if (tv > yMax + step * 0.01) break;
      yTicks.push(tv);
    }

    function yPos(val) {
      return padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;
    }

    const yZero = yPos(0);
    const palette = ["var(--accent)", "var(--gold)"];
    let svgInner = "";

    // Gridlines & Y labels
    yTicks.forEach(function (tv) {
      const y = yPos(tv).toFixed(1);
      const isZero = Math.abs(tv) < 1e-6;
      svgInner += '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="' + (isZero ? "var(--ink-faint)" : "var(--line)") + '" stroke-dasharray="' + (isZero ? "" : "4 4") + '" stroke-width="' + (isZero ? "1.2" : "1") + '"/>';
      svgInner += '<text x="' + (padL - 8) + '" y="' + (parseFloat(y) + 4) + '" text-anchor="end" fill="' + (isZero ? "var(--ink-soft)" : "var(--ink-faint)") + '" font-size="11" font-family="var(--font-mono)">' + esc(tv) + "</text>";
    });

    const n = chart.labels.length;
    const xFontSize = n >= 5 ? "11" : "12";

    if (chart.type === "bar") {
      const groupW = plotW / n;
      const barCount = chart.series.length;
      const barW = Math.min(44, (groupW * 0.64) / barCount);
      const innerGap = 6;
      const totalGroupBarsW = barCount * barW + (barCount - 1) * innerGap;

      chart.labels.forEach(function (lbl, idx) {
        const groupStart = padL + idx * groupW + (groupW - totalGroupBarsW) / 2;
        chart.series.forEach(function (s, si) {
          const val = s.data[idx];
          const x = groupStart + si * (barW + innerGap);
          const yVal = yPos(val);
          const isNeg = val < 0;
          const y = isNeg ? yZero : yVal;
          const h = Math.max(2, Math.abs(yVal - yZero));
          const color = (isNeg && barCount === 1) ? "var(--bad)" : palette[si % palette.length];
          const labelY = isNeg ? (y + h + 13) : (y - 6);
          svgInner += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="4" fill="' + color + '" opacity="' + (si === 0 ? "0.95" : "0.88") + '"><title>' + esc(s.name + " " + lbl + ": " + val + (chart.unit ? " " + chart.unit : "")) + "</title></rect>";
          svgInner += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + labelY.toFixed(1) + '" text-anchor="middle" fill="' + (isNeg ? "var(--bad)" : "var(--ink)") + '" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke" font-size="11.5" font-weight="700" font-family="var(--font-mono)">' + esc(val) + "</text>";
        });
        const cx = padL + idx * groupW + groupW / 2;
        svgInner += '<text x="' + cx.toFixed(1) + '" y="' + (padT + plotH + 26) + '" text-anchor="middle" fill="var(--ink-soft)" font-size="' + xFontSize + '" font-weight="700">' + esc(lbl) + "</text>";
      });
    } else if (chart.type === "line") {
      const padX = n > 1 ? 24 : plotW / 2;
      const innerSpan = plotW - padX * 2;
      function xPos(idx) {
        return n > 1 ? padL + padX + (idx / (n - 1)) * innerSpan : padL + plotW / 2;
      }

      // Draw series lines
      chart.series.forEach(function (s, si) {
        const color = palette[si % palette.length];
        const pts = s.data.map(function (val, idx) {
          return xPos(idx).toFixed(1) + "," + yPos(val).toFixed(1);
        }).join(" ");
        svgInner += '<polyline fill="none" stroke="' + color + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"' + (si === 1 ? ' stroke-dasharray="7 5"' : "") + ' points="' + pts + '"/>';
      });

      // Draw markers & collision-aware value labels
      chart.labels.forEach(function (lbl, idx) {
        const x = xPos(idx);
        svgInner += '<text x="' + x.toFixed(1) + '" y="' + (padT + plotH + 26) + '" text-anchor="middle" fill="var(--ink-soft)" font-size="' + xFontSize + '" font-weight="700">' + esc(lbl) + "</text>";

        const vals = chart.series.map(function (s) { return s.data[idx]; });
        chart.series.forEach(function (s, si) {
          const val = s.data[idx];
          const y = yPos(val);
          const color = palette[si % palette.length];
          if (si === 0) {
            svgInner += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5" fill="' + color + '" stroke="var(--surface)" stroke-width="2"><title>' + esc(s.name + " " + lbl + ": " + val) + "</title></circle>";
          } else {
            svgInner += '<rect x="' + (x - 4.5).toFixed(1) + '" y="' + (y - 4.5).toFixed(1) + '" width="9" height="9" rx="2" fill="' + color + '" stroke="var(--surface)" stroke-width="2"><title>' + esc(s.name + " " + lbl + ": " + val) + "</title></rect>";
          }
          let placeAbove = true;
          if (chart.series.length === 2) {
            const otherVal = vals[1 - si];
            if (val < otherVal) placeAbove = false;
            else if (val === otherVal && si === 1) placeAbove = false;
          }
          const ly = placeAbove ? (y - 10) : (y + 18);
          svgInner += '<text x="' + x.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" fill="' + color + '" font-size="11.5" font-weight="800" font-family="var(--font-mono)">' + esc(val) + "</text>";
        });
      });
    }

    const legendHTML = chart.series.map(function (s, si) {
      const color = palette[si % palette.length];
      return '<span class="qr-legend-item"><span class="qr-legend-dot' + (si === 1 && chart.type === "line" ? " dashed" : "") + '" style="background:' + color + ';border-color:' + color + ';"></span>' + esc(s.name) + "</span>";
    }).join("");

    return (
      '<div class="qr-chart-wrap">' +
        '<div class="qr-chart-head">' +
          '<div><strong>' + esc(chart.title || "Biểu đồ số liệu") + "</strong>" +
          (chart.unit ? '<span class="qr-chart-unit">Đơn vị: ' + esc(chart.unit) + "</span>" : "") +
          "</div>" +
          '<div class="qr-legend">' + legendHTML + "</div>" +
        "</div>" +
        '<svg class="qr-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(chart.title || "Biểu đồ") + '">' +
          svgInner +
        "</svg>" +
      "</div>"
    );
  }

  /* ============================================================
     2. SAFE CALCULATOR WIDGET (zero eval)
     ============================================================ */
  function renderCalculatorHTML(opts) {
    const isFloat = Boolean(opts && opts.floating);
    const keys = [
      { label: "C", act: "clear", cls: "fn" },
      { label: "⌫", act: "back", cls: "fn" },
      { label: "%", act: "pct", cls: "fn" },
      { label: "÷", act: "op", val: "/", cls: "op" },
      { label: "7", act: "num", val: "7" },
      { label: "8", act: "num", val: "8" },
      { label: "9", act: "num", val: "9" },
      { label: "×", act: "op", val: "*", cls: "op" },
      { label: "4", act: "num", val: "4" },
      { label: "5", act: "num", val: "5" },
      { label: "6", act: "num", val: "6" },
      { label: "−", act: "op", val: "-", cls: "op" },
      { label: "1", act: "num", val: "1" },
      { label: "2", act: "num", val: "2" },
      { label: "3", act: "num", val: "3" },
      { label: "+", act: "op", val: "+", cls: "op" },
      { label: "±", act: "sign", cls: "fn" },
      { label: "0", act: "num", val: "0" },
      { label: ".", act: "dot" },
      { label: "=", act: "eq", cls: "eq" }
    ];
    const headRight = isFloat
      ? '<span class="ci-calc-ctrl">' +
          '<button type="button" class="ci-calc-icon-btn" id="ci-calc-min-btn" title="Thu gọn" aria-label="Thu gọn máy tính">—</button>' +
          '<button type="button" class="ci-calc-icon-btn" id="ci-calc-close-btn" title="Đóng" aria-label="Đóng máy tính">✕</button>' +
        '</span>'
      : '<span class="calc-sub">Numerical</span>';
    return (
      '<div class="calc-card" tabindex="0" aria-label="Máy tính hỗ trợ Numerical">' +
        '<div class="calc-title' + (isFloat ? ' ci-calc-drag-head" id="ci-calc-drag-head' : '') + '"><span>Máy tính nhanh</span>' + headRight + "</div>" +
        '<div class="calc-screen">' +
          '<div class="calc-expr" id="calc-expr"></div>' +
          '<div class="calc-val mono" id="calc-val">0</div>' +
        "</div>" +
        '<div class="calc-grid">' +
          keys.map(function (k) {
            return '<button type="button" class="calc-btn ' + (k.cls || "") + '" data-calc-act="' + k.act + '"' + (k.val ? ' data-calc-val="' + k.val + '"' : "") + ">" + esc(k.label) + "</button>";
          }).join("") +
        "</div>" +
      "</div>"
    );
  }

  function wireCalculator(rootEl, opts) {
    if (!rootEl || rootEl.dataset.calcWired === "1") return;
    const exprEl = rootEl.querySelector("#calc-expr");
    const valEl = rootEl.querySelector("#calc-val");
    if (!exprEl || !valEl) return;
    rootEl.dataset.calcWired = "1";
    const onChange = (opts && typeof opts.onChange === "function") ? opts.onChange : null;

    let current = "0";
    let prev = null;
    let op = null;
    let fresh = true;
    let error = false;

    const OP_SYM = { "+": "+", "-": "−", "*": "×", "/": "÷" };

    function fmt(n) {
      if (!Number.isFinite(n)) return "Lỗi";
      const rounded = Number(n.toPrecision(10));
      return String(rounded);
    }

    function compute(a, operator, b) {
      if (operator === "+") return a + b;
      if (operator === "-") return a - b;
      if (operator === "*") return a * b;
      if (operator === "/") return b === 0 ? NaN : a / b;
      return b;
    }

    function paint() {
      valEl.textContent = current;
      exprEl.textContent = prev !== null && op ? fmt(prev) + " " + OP_SYM[op] : "";
      if (onChange) onChange(current);
    }

    function handleAction(act, val) {
      if (act === "clear") {
        current = "0";
        prev = null;
        op = null;
        fresh = true;
        error = false;
        paint();
        return;
      }
      if (error) {
        current = "0";
        prev = null;
        op = null;
        fresh = true;
        error = false;
      }
      if (act === "num") {
        if (fresh || current === "0") current = val;
        else if (current.length < 14) current += val;
        fresh = false;
      } else if (act === "dot") {
        if (fresh) {
          current = "0.";
          fresh = false;
        } else if (current.indexOf(".") === -1) {
          current += ".";
        }
      } else if (act === "back") {
        if (fresh) {
          current = "0";
        } else {
          current = current.length > 1 ? current.slice(0, -1) : "0";
          if (current === "-") current = "0";
        }
      } else if (act === "sign") {
        if (current !== "0") {
          current = current.charAt(0) === "-" ? current.slice(1) : "-" + current;
        }
      } else if (act === "pct") {
        const curNum = parseFloat(current);
        if (Number.isFinite(curNum)) {
          if (prev !== null && (op === "+" || op === "-")) {
            current = fmt((prev * curNum) / 100);
          } else {
            current = fmt(curNum / 100);
          }
          fresh = true;
        }
      } else if (act === "op") {
        const curNum = parseFloat(current);
        if (prev !== null && op && !fresh) {
          const res = compute(prev, op, curNum);
          if (!Number.isFinite(res)) {
            current = "Lỗi";
            prev = null;
            op = null;
            error = true;
            fresh = true;
            paint();
            return;
          }
          prev = res;
          current = fmt(res);
        } else {
          prev = curNum;
        }
        op = val;
        fresh = true;
      } else if (act === "eq") {
        if (prev !== null && op) {
          const a = prev;
          const b = parseFloat(current);
          const usedOp = op;
          const res = compute(a, usedOp, b);
          if (!Number.isFinite(res)) {
            current = "Lỗi";
            exprEl.textContent = fmt(a) + " " + OP_SYM[usedOp] + " " + fmt(b) + " =";
            valEl.textContent = current;
            prev = null;
            op = null;
            error = true;
            fresh = true;
            if (onChange) onChange(current);
            return;
          }
          exprEl.textContent = fmt(a) + " " + OP_SYM[usedOp] + " " + fmt(b) + " =";
          current = fmt(res);
          valEl.textContent = current;
          prev = null;
          op = null;
          fresh = true;
          if (onChange) onChange(current);
          return;
        }
      }
      paint();
    }

    rootEl.querySelectorAll("[data-calc-act]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleAction(btn.getAttribute("data-calc-act"), btn.getAttribute("data-calc-val"));
      });
    });

    const card = rootEl.querySelector(".calc-card");
    if (card) {
      card.addEventListener("keydown", function (e) {
        if (e.key >= "0" && e.key <= "9") { e.preventDefault(); handleAction("num", e.key); }
        else if (e.key === ".") { e.preventDefault(); handleAction("dot"); }
        else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") { e.preventDefault(); handleAction("op", e.key); }
        else if (e.key === "%") { e.preventDefault(); handleAction("pct"); }
        else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); handleAction("eq"); }
        else if (e.key === "Backspace") { e.preventDefault(); handleAction("back"); }
        else if (e.key === "Escape" || e.key.toLowerCase() === "c") { e.preventDefault(); handleAction("clear"); }
      });
    }
    paint();
  }

  /* ============================================================
     3. SHUFFLE & SESSION BUILDERS (Single / Mock Exam / Retry)
     ============================================================ */
  function makeStimulusKey(type, set) {
    return type + "::" + set.id;
  }

  function makeStimulusObj(type, set) {
    if (set.passage) return { kind: "passage", passage: set.passage, setId: set.id, setTitle: set.title };
    if (set.chart) return { kind: "chart", chart: set.chart, setId: set.id, setTitle: set.title };
    if (set.tableRows) return { kind: "table", headers: set.tableHeaders, rows: set.tableRows, setId: set.id, setTitle: set.title };
    return null;
  }

  function buildSessionItem(rawQ, type, set, origIdx) {
    const rawOpts = rawQ.opts ? rawQ.opts : ["Đúng", "Sai", "Không đủ dữ kiện"];
    const indexed = rawOpts.map(function (text, idx) {
      return { text: text, origIdx: idx };
    });
    const shuffledOpts = shuffleArray(indexed);
    const correctPos = shuffledOpts.findIndex(function (o) {
      return o.origIdx === rawQ.correct;
    });

    return {
      uid: type + "_" + set.id + "_" + origIdx,
      type: type,
      sourceId: set.id,
      sourceTitle: set.title,
      stimulusKey: makeStimulusKey(type, set),
      stimulus: makeStimulusObj(type, set),
      q: rawQ.q || null,
      seq: rawQ.seq || null,
      options: shuffledOpts,
      correctPos: correctPos,
      explain: rawQ.explain
    };
  }

  function buildQuizSession(quizzes, type, setId, mode) {
    const set = quizzes[type].find(function (s) { return s.id === setId; });
    if (!set) return null;
    const minutes = parseMinutes(set);
    const indexedQs = set.questions.map(function (q, idx) { return { q: q, idx: idx }; });
    const shuffledQs = shuffleArray(indexedQs).map(function (entry) {
      return buildSessionItem(entry.q, type, set, entry.idx);
    });

    return {
      sessionKey: "set_" + set.id + "_" + Date.now(),
      id: set.id,
      type: type,
      title: set.title,
      mode: mode === "exam" ? "exam" : "practice",
      isMock: false,
      isRetry: false,
      limitSec: mode === "exam" ? minutes * 60 : 0,
      minutes: minutes,
      hasCalculator: type === "numerical",
      items: shuffledQs
    };
  }

  function buildMockExamSession(quizzes) {
    const numSet = quizzes.numerical[Math.floor(Math.random() * quizzes.numerical.length)];
    const verbSet = quizzes.verbal[Math.floor(Math.random() * quizzes.verbal.length)];

    const numItems = shuffleArray(numSet.questions.map(function (q, idx) { return { q: q, idx: idx }; }))
      .slice(0, 5)
      .map(function (e) { return buildSessionItem(e.q, "numerical", numSet, e.idx); });

    const verbItems = shuffleArray(verbSet.questions.map(function (q, idx) { return { q: q, idx: idx }; }))
      .slice(0, 5)
      .map(function (e) { return buildSessionItem(e.q, "verbal", verbSet, e.idx); });

    const logPool = [];
    quizzes.logical.forEach(function (set) {
      set.questions.forEach(function (q, idx) {
        logPool.push({ q: q, idx: idx, set: set });
      });
    });
    const logItems = shuffleArray(logPool)
      .slice(0, 5)
      .map(function (e) { return buildSessionItem(e.q, "logical", e.set, e.idx); });

    return {
      sessionKey: "mock_" + Date.now(),
      id: "mock",
      type: "mock",
      title: "Mock Exam — Thi thử tổng hợp (Numerical · Verbal · Logical)",
      mode: "exam",
      isMock: true,
      isRetry: false,
      limitSec: 15 * 60,
      minutes: 15,
      hasCalculator: true,
      items: numItems.concat(verbItems).concat(logItems)
    };
  }

  function buildRetryWrongSession(prevSession, wrongItems) {
    // Nhóm theo stimulusKey (nhưng vẫn xáo trộn thứ tự nhóm & thứ tự câu + đáp án) để tránh lặp lại bảng/biểu đồ nhiều lần
    const byStim = {};
    wrongItems.forEach(function (item) {
      const k = item.stimulusKey || item.uid;
      if (!byStim[k]) byStim[k] = [];
      byStim[k].push(item);
    });
    const orderedGroups = shuffleArray(Object.keys(byStim));
    const cloned = [];
    orderedGroups.forEach(function (k) {
      shuffleArray(byStim[k]).forEach(function (item) {
        const shuffledOpts = shuffleArray(item.options);
        const origCorrectVal = item.options[item.correctPos].origIdx;
        const newCorrectPos = shuffledOpts.findIndex(function (o) { return o.origIdx === origCorrectVal; });
        cloned.push(Object.assign({}, item, {
          options: shuffledOpts,
          correctPos: newCorrectPos
        }));
      });
    });
    return {
      sessionKey: "retry_" + Date.now(),
      id: prevSession.id,
      type: prevSession.type,
      title: "Luyện lại câu sai — " + prevSession.title.replace(/^Luyện lại câu sai —\s*/,""),
      mode: "practice",
      isMock: prevSession.isMock,
      isRetry: true,
      limitSec: 0,
      minutes: 0,
      hasCalculator: cloned.some(function (it) { return it.type === "numerical"; }),
      items: cloned
    };
  }

  /* ============================================================
     4. PROGRESS DASHBOARD (Pure SVG)
     ============================================================ */
  function computeDashboardStats(history) {
    const valid = (history || []).filter(function (h) { return h && h.mode !== "retry"; });
    const cats = {
      numerical: { label: "Numerical", color: "var(--accent)", scores: [] },
      verbal:    { label: "Verbal",    color: "var(--gold)",   scores: [] },
      logical:   { label: "Logical",   color: "var(--good)",   scores: [] }
    };

    valid.forEach(function (h) {
      if (h.type === "mock" && h.breakdown) {
        ["numerical", "verbal", "logical"].forEach(function (k) {
          const b = h.breakdown[k];
          if (b && b.total > 0) {
            cats[k].scores.push(Math.round((b.correct / b.total) * 100));
          }
        });
      } else if (cats[h.type]) {
        cats[h.type].scores.push(h.pct);
      }
    });

    const catSummary = ["numerical", "verbal", "logical"].map(function (k) {
      const arr = cats[k].scores;
      const avg = arr.length ? Math.round(arr.reduce(function (a, b) { return a + b; }, 0) / arr.length) : null;
      const latest = arr.length ? arr[arr.length - 1] : null;
      return {
        key: k,
        label: cats[k].label,
        color: cats[k].color,
        avg: avg,
        latest: latest,
        count: arr.length
      };
    });

    const recent = valid.slice(-10);
    const totalAttempts = valid.length;
    const avgAll = totalAttempts ? Math.round(valid.reduce(function (a, b) { return a + b.pct; }, 0) / totalAttempts) : 0;
    const bestAll = totalAttempts ? Math.max.apply(null, valid.map(function (h) { return h.pct; })) : 0;

    return { catSummary: catSummary, recent: recent, totalAttempts: totalAttempts, avgAll: avgAll, bestAll: bestAll };
  }

  function renderAptitudeDashboard(history) {
    const stats = computeDashboardStats(history);
    if (stats.totalAttempts === 0) return "";

    // SVG 1: Category comparison bar chart (320 x 195)
    const W1 = 320, H1 = 195, pL1 = 38, pR1 = 16, pT1 = 22, pB1 = 36;
    const plotW1 = W1 - pL1 - pR1, plotH1 = H1 - pT1 - pB1;
    let svg1 = "";
    [0, 25, 50, 75, 100].forEach(function (v) {
      const y = (pT1 + plotH1 - (v / 100) * plotH1).toFixed(1);
      const isTarget = v === 75;
      svg1 += '<line x1="' + pL1 + '" y1="' + y + '" x2="' + (W1 - pR1) + '" y2="' + y + '" stroke="' + (isTarget ? "var(--good)" : "var(--line)") + '" stroke-dasharray="' + (isTarget ? "5 3" : v === 0 ? "" : "3 3") + '" stroke-width="1"/>';
      svg1 += '<text x="' + (pL1 - 6) + '" y="' + (parseFloat(y) + 3.5) + '" text-anchor="end" fill="' + (isTarget ? "var(--good)" : "var(--ink-faint)") + '" font-size="10" font-family="var(--font-mono)">' + v + "%</text>";
    });
    const colW = plotW1 / 3;
    const bw = 42;
    stats.catSummary.forEach(function (c, i) {
      const cx = pL1 + i * colW + colW / 2;
      const x = cx - bw / 2;
      if (c.avg !== null) {
        const y = pT1 + plotH1 - (c.avg / 100) * plotH1;
        const h = Math.max(3, pT1 + plotH1 - y);
        svg1 += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw + '" height="' + h.toFixed(1) + '" rx="5" fill="' + c.color + '"><title>' + esc(c.label + ": TB " + c.avg + "% (" + c.count + " lượt)") + "</title></rect>";
        svg1 += '<text x="' + cx.toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="800" font-family="var(--font-mono)">' + c.avg + "%</text>";
      } else {
        svg1 += '<text x="' + cx.toFixed(1) + '" y="' + (pT1 + plotH1 - 8) + '" text-anchor="middle" fill="var(--ink-faint)" font-size="10.5">—</text>';
      }
      svg1 += '<text x="' + cx.toFixed(1) + '" y="' + (pT1 + plotH1 + 18) + '" text-anchor="middle" fill="var(--ink-soft)" font-size="11.5" font-weight="700">' + esc(c.label) + "</text>";
    });

    // SVG 2: Recent attempts trend line chart (340 x 195)
    const W2 = 340, H2 = 195, pL2 = 38, pR2 = 22, pT2 = 22, pB2 = 36;
    const plotW2 = W2 - pL2 - pR2, plotH2 = H2 - pT2 - pB2;
    let svg2 = "";
    [0, 50, 75, 100].forEach(function (v) {
      const y = (pT2 + plotH2 - (v / 100) * plotH2).toFixed(1);
      svg2 += '<line x1="' + pL2 + '" y1="' + y + '" x2="' + (W2 - pR2) + '" y2="' + y + '" stroke="' + (v === 75 ? "var(--good)" : "var(--line)") + '" stroke-dasharray="' + (v === 75 ? "5 3" : v === 0 ? "" : "3 3") + '" stroke-width="1"/>';
      svg2 += '<text x="' + (pL2 - 6) + '" y="' + (parseFloat(y) + 3.5) + '" text-anchor="end" fill="var(--ink-faint)" font-size="10" font-family="var(--font-mono)">' + v + "%</text>";
    });

    const pts = stats.recent.map(function (h, i) {
      const x = stats.recent.length === 1 ? pL2 + plotW2 / 2 : pL2 + (i / (stats.recent.length - 1)) * plotW2;
      const y = pT2 + plotH2 - (h.pct / 100) * plotH2;
      return { x: x, y: y, h: h, i: i };
    });

    if (pts.length > 1) {
      svg2 += '<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="' +
        pts.map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ") + '"/>';
    }
    const dotColors = { numerical: "var(--accent)", verbal: "var(--gold)", logical: "var(--good)", mock: "var(--ink)" };
    pts.forEach(function (p) {
      const col = dotColors[p.h.type] || "var(--accent)";
      svg2 += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="' + col + '" stroke="var(--surface)" stroke-width="2"><title>' + esc(p.h.title + " · " + p.h.pct + "%") + "</title></circle>";
      svg2 += '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 8).toFixed(1) + '" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="800" font-family="var(--font-mono)">' + p.h.pct + "</text>";
      svg2 += '<text x="' + p.x.toFixed(1) + '" y="' + (pT2 + plotH2 + 18) + '" text-anchor="middle" fill="var(--ink-faint)" font-size="10" font-family="var(--font-mono)">#' + (p.i + 1) + "</text>";
    });

    return (
      '<div class="apt-dash">' +
        '<div class="apt-dash-head">' +
          '<div><strong>📊 Biểu đồ tiến bộ Aptitude</strong><span class="apt-dash-sub"> · Tự động đồng bộ theo tài khoản</span></div>' +
          '<div class="apt-kpis">' +
            '<span><b>' + stats.totalAttempts + '</b> lượt</span>' +
            '<span>TB: <b>' + stats.avgAll + '%</b></span>' +
            '<span>Cao nhất: <b style="color:var(--good);">' + stats.bestAll + '%</b></span>' +
          "</div>" +
        "</div>" +
        '<div class="apt-dash-grid">' +
          '<div class="apt-dash-card"><div class="apt-dash-title">So sánh TB 3 mảng (mục tiêu 75%)</div>' +
            '<svg class="qr-svg" viewBox="0 0 ' + W1 + " " + H1 + '">' + svg1 + "</svg></div>" +
          '<div class="apt-dash-card"><div class="apt-dash-title">Xu hướng ' + stats.recent.length + ' lần làm gần nhất</div>' +
            '<svg class="qr-svg" viewBox="0 0 ' + W2 + " " + H2 + '">' + svg2 + "</svg></div>" +
        "</div>" +
      "</div>"
    );
  }

  global.BCMAptitude = {
    shuffleArray: shuffleArray,
    parseMinutes: parseMinutes,
    formatMMSS: formatMMSS,
    renderQuizChart: renderQuizChart,
    renderCalculatorHTML: renderCalculatorHTML,
    wireCalculator: wireCalculator,
    buildQuizSession: buildQuizSession,
    buildMockExamSession: buildMockExamSession,
    buildRetryWrongSession: buildRetryWrongSession,
    renderAptitudeDashboard: renderAptitudeDashboard
  };
})(window);
