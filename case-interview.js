/**
 * Module 7: Case Interview Thực Chiến (Phase C2 / C3 / C5)
 *
 * UI LAYOUT INTENT NOTE (Consultative Case Binder):
 * - Rhythm: Track Segmentation (General vs Functional -> Finance) + Language Toggle ->
 *   Featured Starter Brief + Structured Case Ledger -> BCG Casey Split Walkthrough
 *   (Left: 6-stage Clarify->Structure->Data->Analysis->Synthesis->Recommend with no-backtrack lock;
 *   Right: Persistent Client Brief & Progressive Unlocked Exhibits + Optional Calculator) ->
 *   Executive Debrief (Pyramid Recommendation + Gold-ruled Partner Intent Reveal + Step Log).
 * - Visual discipline: Strictly reuses index.html tokens (--accent, --gold, --surface, --line)
 *   and typography (Be Vietnam Pro + JetBrains Mono). No neon/purple gradients, no emoji spam,
 *   no monotonous identical card grids.
 */
(function (global) {
  "use strict";

  const STAGES = [
    { key: "clarify",   num: "01", vi: "Làm rõ",     en: "Clarify" },
    { key: "structure", num: "02", vi: "Cấu trúc",   en: "Structure" },
    { key: "data",      num: "03", vi: "Xin dữ liệu",en: "Data Request" },
    { key: "analysis",  num: "04", vi: "Phân tích",  en: "Analysis" },
    { key: "synthesis", num: "05", vi: "Tổng hợp",   en: "Synthesis" },
    { key: "recommend", num: "06", vi: "Đề xuất",    en: "Recommend" }
  ];

  const UI_COPY = {
    vi: {
      trackGeneral: "Case Interview thường",
      trackGeneralSub: "Phỏng vấn tổng hợp McKinsey / Bain / BCG",
      trackFunc: "Functional Case",
      trackFuncSub: "Chuyên sâu theo phòng ban (ưu tiên Finance)",
      subFinance: "Finance Case",
      subMktSoon: "Marketing Case · Sắp ra mắt",
      subOpsSoon: "Operations Case · Sắp ra mắt",
      langVi: "Tiếng Việt",
      langEn: "English (Native)",
      featuredTag: "CASE TIÊU BIỂU",
      bilingualTag: "Song ngữ VN / EN",
      startBtn: "Giải case này →",
      retryBtn: "Làm lại →",
      backToList: "← Quay lại danh sách case",
      confirmBtn: "Chốt lựa chọn (không thể quay lại) →",
      nextBtn: "Sang bước tiếp theo →",
      finishBtn: "Hoàn tất & Giải mã Ý đồ Ra đề →",
      binderTitle: "Hồ sơ đề bài & Exhibits đã mở",
      briefLabel: "Đề bài mở đầu",
      noExhibitsYet: "Chưa mở khóa exhibit bổ sung. Hãy hoàn thành bước Xin dữ liệu để thu thập số liệu.",
      unlockedBadge: "Đã mở dữ liệu",
      calcBtn: "Máy tính",
      stepPrefix: "Bước",
      scoreTitle: "Kết quả mô phỏng",
      exhibitsStat: "Exhibits đã mở",
      recTitle: "Khuyến nghị chuẩn (Pyramid Principle)",
      reasonsTitle: "Trụ cột lập luận",
      risksTitle: "Rủi ro & điều kiện kèm theo",
      intentTitle: "Giải mã Ý đồ Ra đề (Góc nhìn Interviewer)",
      skillLabel: "Kỹ năng cốt lõi đang kiểm tra",
      trapLabel: "Bẫy phổ biến khiến ứng viên trượt",
      altLabel: "Vì sao các hướng còn lại kém hơn",
      logTitle: "Nhật ký quyết định qua 6 bước",
      redoCase: "Làm lại case này",
      noEnHint: "Lọc các case có bản tiếng Anh gốc (Native English).",
      allCountPrefix: "Tổng số case:"
    },
    en: {
      trackGeneral: "General Case Interview",
      trackGeneralSub: "McKinsey / Bain / BCG Style Interviews",
      trackFunc: "Functional Case",
      trackFuncSub: "Function-Specific Track (Finance Priority)",
      subFinance: "Finance Case",
      subMktSoon: "Marketing Case · Coming soon",
      subOpsSoon: "Operations Case · Coming soon",
      langVi: "Tiếng Việt",
      langEn: "English (Native)",
      featuredTag: "FEATURED CASE",
      bilingualTag: "Bilingual VN / EN",
      startBtn: "Start Case →",
      retryBtn: "Retake →",
      backToList: "← Back to Case Library",
      confirmBtn: "Lock Answer (No Backtracking) →",
      nextBtn: "Continue to Next Stage →",
      finishBtn: "Finish & Reveal Interviewer Intent →",
      binderTitle: "Case Dossier & Unlocked Exhibits",
      briefLabel: "Opening Case Prompt",
      noExhibitsYet: "No supplementary exhibits unlocked yet. Progress through Data Request to uncover exhibits.",
      unlockedBadge: "Exhibit Unlocked",
      calcBtn: "Calculator",
      stepPrefix: "Stage",
      scoreTitle: "Simulation Score",
      exhibitsStat: "Exhibits Unlocked",
      recTitle: "Model Executive Recommendation (Pyramid Principle)",
      reasonsTitle: "Supporting Pillars",
      risksTitle: "Key Risks & Mitigations",
      intentTitle: "Interviewer Intent Reveal",
      skillLabel: "Core Skill Tested",
      trapLabel: "Common Candidate Trap",
      altLabel: "Why Alternative Approaches Fall Short",
      logTitle: "6-Stage Decision Log",
      redoCase: "Restart This Case",
      noEnHint: "Showing cases authored in native idiomatic English.",
      allCountPrefix: "Cases available:"
    }
  };

  let mountEl = null;
  let uiTrack = "general"; // "general" | "functional-finance"
  let uiLang = "vi";       // "vi" | "en"
  let activeSession = null; // { caseId, lang, stepIdx, selections: [], lockedSteps: [], unlockedExhibits: [], binderOpenMobile: false, calcOpen: false, finished: false }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function getCases() {
    return Array.isArray(global.CASE_INTERVIEWS) ? global.CASE_INTERVIEWS : [];
  }

  function getCaseById(id) {
    return getCases().find(function (c) { return c.id === id; }) || null;
  }

  function getLocalizedCase(rawCase, lang) {
    if (!rawCase) return null;
    if (lang === "en" && rawCase.en) {
      return Object.assign({}, rawCase, rawCase.en, {
        id: rawCase.id,
        code: rawCase.code,
        track: rawCase.track,
        subtrack: rawCase.subtrack,
        hasEn: true,
        activeLang: "en"
      });
    }
    return Object.assign({}, rawCase, {
      hasEn: Boolean(rawCase.en),
      activeLang: "vi"
    });
  }

  function renderExhibitHTML(exhibit) {
    if (!exhibit) return "";
    if ((exhibit.type === "chart" || exhibit.type === "bar" || exhibit.type === "line") && global.BCMAptitude && global.BCMAptitude.renderQuizChart) {
      var chartObj = exhibit.type === "chart" ? Object.assign({}, exhibit, { type: exhibit.chartType || "bar" }) : exhibit;
      return global.BCMAptitude.renderQuizChart(chartObj);
    }
    if (exhibit.type === "table") {
      let h = '<div class="ci-exhibit-card">';
      if (exhibit.title) {
        h += '<div class="ci-exhibit-title">' + esc(exhibit.title) + (exhibit.unit ? ' <span class="ci-exhibit-unit">(' + esc(exhibit.unit) + ')</span>' : "") + "</div>";
      }
      h += '<div class="qr-table-wrap" style="margin-bottom:0;"><table class="qr-table"><thead><tr>';
      (exhibit.headers || []).forEach(function (hd) {
        h += "<th>" + esc(hd) + "</th>";
      });
      h += "</tr></thead><tbody>";
      (exhibit.rows || []).forEach(function (row) {
        h += "<tr>" + row.map(function (cell) { return "<td>" + esc(cell) + "</td>"; }).join("") + "</tr>";
      });
      h += "</tbody></table></div>";
      if (exhibit.note) {
        h += '<div class="ci-exhibit-note">' + esc(exhibit.note) + "</div>";
      }
      h += "</div>";
      return h;
    }
    if (exhibit.type === "note") {
      return '<div class="ci-exhibit-card"><div class="ci-exhibit-title">' + esc(exhibit.title || "Exhibit") + '</div><p style="font-size:13.2px;color:var(--ink-soft);">' + esc(exhibit.body || "") + "</p></div>";
    }
    return "";
  }

  function getProgressMap() {
    return global.BCMSync && global.BCMSync.getCaseProgress ? global.BCMSync.getCaseProgress() : {};
  }

  /* ============================================================
     HUB VIEW (Segmentation + Featured + Ledger)
     ============================================================ */
  function renderHub() {
    if (!mountEl) return;
    const t = UI_COPY[uiLang];
    const all = getCases();
    const progress = getProgressMap();

    const trackCases = all.filter(function (c) {
      if (uiTrack === "general") return c.track === "general";
      return c.track === "functional-finance";
    });

    const visibleCases = trackCases.filter(function (c) {
      return uiLang === "en" ? Boolean(c.en) : true;
    }).map(function (c) {
      return getLocalizedCase(c, uiLang);
    });

    const genCount = all.filter(function (c) { return c.track === "general"; }).length;
    const finCount = all.filter(function (c) { return c.track === "functional-finance"; }).length;

    let html = '<div class="ci-hub-controls">';
    // Tier 1: Track Segmentation
    html += '<div class="ci-track-row">';
    html += '<button type="button" class="ci-track-btn ' + (uiTrack === "general" ? "on" : "") + '" data-ci-track="general">' +
      '<span class="ci-track-kicker">TRACK 01 · ' + genCount + ' CASE</span>' +
      '<strong>' + esc(t.trackGeneral) + '</strong>' +
      '<span>' + esc(t.trackGeneralSub) + '</span>' +
      '</button>';
    html += '<button type="button" class="ci-track-btn ' + (uiTrack === "functional-finance" ? "on" : "") + '" data-ci-track="functional-finance">' +
      '<span class="ci-track-kicker">TRACK 02 · ' + finCount + ' CASE</span>' +
      '<strong>' + esc(t.trackFunc) + '</strong>' +
      '<span>' + esc(t.trackFuncSub) + '</span>' +
      '</button>';
    html += "</div>";

    // Tier 2 (Functional subtracks) + Language toggle bar
    html += '<div class="ci-subbar">';
    if (uiTrack === "functional-finance") {
      html += '<div class="ci-subtracks">' +
        '<span class="pill-btn on">' + esc(t.subFinance) + " (" + finCount + ")</span>" +
        '<span class="pill-btn ci-disabled" aria-disabled="true">' + esc(t.subMktSoon) + "</span>" +
        '<span class="pill-btn ci-disabled" aria-disabled="true">' + esc(t.subOpsSoon) + "</span>" +
        "</div>";
    } else {
      html += '<div class="ci-count-note">' + esc(t.allCountPrefix) + " <b>" + visibleCases.length + "</b></div>";
    }
    html += '<div class="ci-lang-switch" role="group" aria-label="Language">' +
      '<button type="button" class="pill-btn ' + (uiLang === "vi" ? "on" : "") + '" data-ci-lang="vi">' + esc(t.langVi) + "</button>" +
      '<button type="button" class="pill-btn ' + (uiLang === "en" ? "on" : "") + '" data-ci-lang="en">' + esc(t.langEn) + "</button>" +
      "</div>";
    html += "</div>";

    if (uiLang === "en") {
      html += '<p class="ci-en-note">' + esc(t.noEnHint) + "</p>";
    }
    html += "</div>";

    if (visibleCases.length === 0) {
      html += '<div class="card"><p>Chưa có case nào trong mục này.</p></div>';
      mountEl.innerHTML = html;
      wireHubEvents();
      return;
    }

    // Featured case: first unfinished case (or first bilingual case)
    const featured = visibleCases.find(function (c) { return !progress[c.id]; }) || visibleCases[0];
    const rest = visibleCases.filter(function (c) { return c.id !== featured.id; });
    const fProg = progress[featured.id];

    html += '<div class="ci-featured">' +
      '<div class="ci-featured-main">' +
        '<div class="ci-featured-meta">' +
          '<span class="ci-code">' + esc(featured.code || featured.id.toUpperCase()) + "</span>" +
          '<span class="ci-tag">' + esc(t.featuredTag) + "</span>" +
          '<span class="ci-ind">' + esc(featured.industry) + "</span>" +
          (featured.hasEn ? '<span class="ci-bilingual">' + esc(t.bilingualTag) + "</span>" : "") +
        "</div>" +
        "<h3>" + esc(featured.title) + "</h3>" +
        "<p>" + esc(featured.hook || featured.prompt.slice(0, 150) + "...") + "</p>" +
      "</div>" +
      '<div class="ci-featured-act">' +
        '<div class="ci-diff">' + esc(featured.difficulty) + " · 6 bước</div>" +
        (fProg ? '<div class="ci-score-pill">Cao nhất: ' + fProg.bestScore + "/" + fProg.totalSteps + "</div>" : "") +
        '<button type="button" class="btn" data-ci-start="' + esc(featured.id) + '">' + esc(fProg ? t.retryBtn : t.startBtn) + "</button>" +
      "</div>" +
    "</div>";

    if (rest.length > 0) {
      html += '<div class="ci-ledger">';
      rest.forEach(function (c) {
        const p = progress[c.id];
        html += '<div class="ci-row">' +
          '<div class="ci-row-code mono">' + esc(c.code || c.id.toUpperCase()) + "</div>" +
          '<div class="ci-row-body">' +
            '<div class="ci-row-top">' +
              "<h4>" + esc(c.title) + "</h4>" +
              (c.hasEn ? '<span class="ci-bilingual">VN / EN</span>' : "") +
            "</div>" +
            '<div class="ci-row-sub">' + esc(c.industry) + " · " + esc(c.difficulty) + (c.hook ? " — " + esc(c.hook) : "") + "</div>" +
          "</div>" +
          '<div class="ci-row-act">' +
            (p ? '<span class="ci-score-pill">' + p.bestScore + "/" + p.totalSteps + "</span>" : "") +
            '<button type="button" class="btn ghost" data-ci-start="' + esc(c.id) + '">' + esc(p ? t.retryBtn : t.startBtn) + "</button>" +
          "</div>" +
        "</div>";
      });
      html += "</div>";
    }

    mountEl.innerHTML = html;
    wireHubEvents();
  }

  function wireHubEvents() {
    mountEl.querySelectorAll("[data-ci-track]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        uiTrack = btn.getAttribute("data-ci-track");
        renderHub();
      });
    });
    mountEl.querySelectorAll("[data-ci-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        uiLang = btn.getAttribute("data-ci-lang");
        renderHub();
      });
    });
    mountEl.querySelectorAll("[data-ci-start]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        startCase(btn.getAttribute("data-ci-start"));
      });
    });
  }

  /* ============================================================
     WALKTHROUGH SESSION & RUNNER
     ============================================================ */
  function startCase(caseId) {
    const raw = getCaseById(caseId);
    if (!raw) return;
    const lang = (uiLang === "en" && raw.en) ? "en" : "vi";
    activeSession = {
      caseId: raw.id,
      lang: lang,
      stepIdx: 0,
      selections: new Array(raw.steps.length).fill(null),
      lockedSteps: new Array(raw.steps.length).fill(false),
      unlockedKeys: [],
      binderOpenMobile: false,
      calcOpen: false,
      finished: false
    };
    renderRunner();
    mountEl.scrollIntoView({ behavior: "auto", block: "start" });
  }

  function renderRunner() {
    if (!mountEl || !activeSession) return;
    const raw = getCaseById(activeSession.caseId);
    if (!raw) { activeSession = null; renderHub(); return; }
    const c = getLocalizedCase(raw, activeSession.lang);
    const t = UI_COPY[activeSession.lang];

    if (activeSession.finished) {
      renderDebrief(c, t);
      return;
    }

    const sIdx = activeSession.stepIdx;
    const step = c.steps[sIdx];
    const isLocked = activeSession.lockedSteps[sIdx];
    const selIdx = activeSession.selections[sIdx];
    const stMeta = STAGES[sIdx] || { num: "0" + (sIdx + 1), vi: step.stage, en: step.stage };
    const stLabel = activeSession.lang === "en" ? stMeta.en : stMeta.vi;

    let html = "";
    // Top bar
    html += '<div class="qr-bar">' +
      '<div class="qr-bar-row">' +
        '<button type="button" class="qr-back" id="ci-back-btn" style="background:none;border:none;padding:0;">' + esc(t.backToList) + "</button>" +
        '<div class="qr-bar-right">' +
          '<span class="ci-code">' + esc(c.code || c.id.toUpperCase()) + "</span>" +
          '<span class="qr-mode-tag">' + esc(c.industry) + "</span>" +
          (c.hasEn ? '<button type="button" class="pill-btn" id="ci-toggle-lang">' + (activeSession.lang === "vi" ? "Switch to English" : "Chuyển Tiếng Việt") + "</button>" : "") +
          (global.BCMAptitude ? '<button type="button" class="pill-btn ' + (activeSession.calcOpen ? "on" : "") + '" id="ci-calc-btn">' + esc(t.calcBtn) + "</button>" : "") +
        "</div>" +
      "</div>" +
      // 6-stage step rail
      '<div class="ci-rail">';
    c.steps.forEach(function (st, idx) {
      const m = STAGES[idx] || { num: String(idx + 1), vi: st.stage, en: st.stage };
      const done = activeSession.lockedSteps[idx];
      const cur = idx === sIdx;
      const cls = cur ? "active" : (done ? "done" : "");
      html += '<div class="ci-rail-step ' + cls + '"><span class="mono">' + esc(m.num) + "</span><span>" + esc(activeSession.lang === "en" ? m.en : m.vi) + "</span></div>";
    });
    html += "</div></div>";

    html += '<h3 class="ci-case-title">' + esc(c.title) + "</h3>";

    // Build Binder HTML (Client prompt + unlocked exhibits + optional calculator)
    let binderHTML = '<div class="ci-binder-card">' +
      '<div class="ci-binder-head"><strong>' + esc(t.binderTitle) + '</strong><span class="mono">' + activeSession.unlockedKeys.length + "/" + Object.keys(c.exhibits || {}).length + "</span></div>" +
      '<div class="ci-brief-box"><div class="ci-mini-label">' + esc(t.briefLabel) + "</div><p>" + esc(c.prompt) + "</p></div>";

    if (activeSession.unlockedKeys.length > 0 && c.exhibits) {
      binderHTML += '<div class="ci-exhibits-stack">';
      activeSession.unlockedKeys.forEach(function (ek) {
        if (c.exhibits[ek]) {
          binderHTML += renderExhibitHTML(c.exhibits[ek]);
        }
      });
      binderHTML += "</div>";
    } else {
      binderHTML += '<div class="ci-empty-exhibit">' + esc(t.noExhibitsYet) + "</div>";
    }
    binderHTML += "</div>";

    if (activeSession.calcOpen && global.BCMAptitude) {
      binderHTML += '<div class="ci-calc-wrap" id="ci-calc-wrap">' + global.BCMAptitude.renderCalculatorHTML() + "</div>";
    }

    // Main step column
    let stepHTML = '<div class="ci-step-card">' +
      '<div class="ci-step-eyebrow">' + esc(t.stepPrefix) + " " + esc(stMeta.num) + "/06 · " + esc(stLabel) + "</div>" +
      '<div class="ci-step-prompt">' + esc(step.prompt) + "</div>";

    if (step.exhibit) {
      stepHTML += '<div style="margin:14px 0;">' + renderExhibitHTML(step.exhibit) + "</div>";
    }

    stepHTML += '<div class="ci-choices" id="ci-choices">';
    const letters = ["A", "B", "C", "D"];
    step.choices.forEach(function (ch, ci) {
      const isSelected = selIdx === ci;
      let cls = "ci-choice";
      if (isSelected) cls += " sel";
      if (isLocked) {
        cls += " locked";
        if (ch.isCorrect) cls += " correct";
        else if (isSelected) cls += " wrong";
      }
      html += "";
      stepHTML += '<button type="button" class="' + cls + '" data-ci-choice="' + ci + '"' + (isLocked ? " disabled" : "") + ">" +
        '<span class="ci-choice-let mono">' + (letters[ci] || (ci + 1)) + "</span>" +
        '<span class="ci-choice-txt">' + esc(ch.label) + "</span>" +
        "</button>";
    });
    stepHTML += "</div>";

    if (!isLocked) {
      stepHTML += '<div class="ci-step-actions">' +
        '<button type="button" class="btn gold" id="ci-confirm-step"' + (selIdx === null ? " disabled" : "") + ">" + esc(t.confirmBtn) + "</button>" +
        "</div>";
    } else {
      const picked = step.choices[selIdx];
      const ok = Boolean(picked && picked.isCorrect);
      stepHTML += '<div class="ci-feedback ' + (ok ? "ok" : "bad") + '">' +
        '<div class="ci-fb-head">' + (activeSession.lang === "en" ? (ok ? "Strong Consulting Judgment" : "Suboptimal Choice") : (ok ? "Đúng hướng phân tích" : "Chưa tối ưu")) +
        "</div>" +
        "<p>" + esc(picked ? picked.feedback : "") + "</p>" +
        "</div>";

      if (picked && picked.dataUnlocked && c.exhibits && c.exhibits[picked.dataUnlocked]) {
        stepHTML += '<div class="ci-unlocked-wrap"><div class="ci-unlocked-tag">' + esc(t.unlockedBadge) + "</div>" +
          renderExhibitHTML(c.exhibits[picked.dataUnlocked]) + "</div>";
      }

      const isLast = sIdx === c.steps.length - 1;
      stepHTML += '<div class="ci-step-actions">' +
        '<button type="button" class="btn" id="ci-next-step">' + esc(isLast ? t.finishBtn : t.nextBtn) + "</button>" +
        "</div>";
    }
    stepHTML += "</div>";

    html += '<div class="ci-split">' +
      '<div class="ci-split-main">' + stepHTML + "</div>" +
      '<aside class="ci-split-binder">' + binderHTML + "</aside>" +
      "</div>";

    mountEl.innerHTML = html;
    wireRunnerEvents(c);
  }

  function wireRunnerEvents(c) {
    document.getElementById("ci-back-btn").addEventListener("click", function () {
      activeSession = null;
      renderHub();
    });

    const langBtn = document.getElementById("ci-toggle-lang");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        activeSession.lang = activeSession.lang === "vi" ? "en" : "vi";
        uiLang = activeSession.lang;
        renderRunner();
      });
    }

    const calcBtn = document.getElementById("ci-calc-btn");
    if (calcBtn) {
      calcBtn.addEventListener("click", function () {
        activeSession.calcOpen = !activeSession.calcOpen;
        renderRunner();
      });
    }
    const calcWrap = document.getElementById("ci-calc-wrap");
    if (calcWrap && global.BCMAptitude) {
      global.BCMAptitude.wireCalculator(calcWrap);
    }

    const sIdx = activeSession.stepIdx;
    if (!activeSession.lockedSteps[sIdx]) {
      mountEl.querySelectorAll("[data-ci-choice]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const ci = Number(btn.getAttribute("data-ci-choice"));
          activeSession.selections[sIdx] = ci;
          mountEl.querySelectorAll("[data-ci-choice]").forEach(function (b) {
            b.classList.toggle("sel", b === btn);
          });
          const confirmBtn = document.getElementById("ci-confirm-step");
          if (confirmBtn) confirmBtn.disabled = false;
        });
      });

      const confirmBtn = document.getElementById("ci-confirm-step");
      if (confirmBtn) {
        confirmBtn.addEventListener("click", function () {
          const chosenIdx = activeSession.selections[sIdx];
          if (chosenIdx === null) return;
          activeSession.lockedSteps[sIdx] = true;
          const choice = c.steps[sIdx].choices[chosenIdx];
          if (choice && choice.dataUnlocked && activeSession.unlockedKeys.indexOf(choice.dataUnlocked) === -1) {
            activeSession.unlockedKeys.push(choice.dataUnlocked);
          }
          renderRunner();
        });
      }
    } else {
      const nextBtn = document.getElementById("ci-next-step");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          if (sIdx < c.steps.length - 1) {
            activeSession.stepIdx++;
            renderRunner();
            mountEl.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            let score = 0;
            c.steps.forEach(function (st, idx) {
              const si = activeSession.selections[idx];
              if (si !== null && st.choices[si] && st.choices[si].isCorrect) score++;
            });
            if (global.BCMSync && global.BCMSync.recordCaseResult) {
              global.BCMSync.recordCaseResult(c.id, score, c.steps.length);
            }
            activeSession.finished = true;
            renderRunner();
            mountEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }
    }
  }

  /* ============================================================
     EXECUTIVE DEBRIEF (Pyramid Answer + Mandatory Intent Reveal)
     ============================================================ */
  function renderDebrief(c, t) {
    let score = 0;
    c.steps.forEach(function (st, idx) {
      const si = activeSession.selections[idx];
      if (si !== null && st.choices[si] && st.choices[si].isCorrect) score++;
    });
    const pct = Math.round((score / c.steps.length) * 100);
    const totalExhibits = Object.keys(c.exhibits || {}).length;

    let html = '<div class="qr-bar"><div class="qr-bar-row">' +
      '<button type="button" class="qr-back" id="ci-back-btn" style="background:none;border:none;padding:0;">' + esc(t.backToList) + "</button>" +
      '<div class="qr-bar-right">' +
        '<span class="ci-code">' + esc(c.code || c.id.toUpperCase()) + "</span>" +
        (c.hasEn ? '<button type="button" class="pill-btn" id="ci-toggle-lang">' + (activeSession.lang === "vi" ? "Switch to English" : "Chuyển Tiếng Việt") + "</button>" : "") +
      "</div>" +
      "</div></div>";

    html += '<div id="ci-debrief">';
    html += '<h3 class="ci-case-title">' + esc(c.title) + "</h3>";

    // Score Summary
    html += '<div class="qr-score">' +
      '<div class="big">' + score + "/" + c.steps.length + "</div>" +
      '<div class="sub"><b>' + esc(t.scoreTitle) + ": " + pct + "%</b> · " + esc(t.exhibitsStat) + ": " + activeSession.unlockedKeys.length + "/" + totalExhibits + "</div>" +
      '<button type="button" class="btn ghost" id="ci-redo-btn">' + esc(t.redoCase) + "</button>" +
      "</div>";

    // Pyramid Principle Final Recommendation
    const fa = c.finalAnswer || {};
    html += '<div class="card ci-debrief-block">' +
      '<div class="ci-step-eyebrow">' + esc(t.recTitle) + "</div>" +
      '<p class="ci-rec-lead">' + esc(fa.recommendation || "") + "</p>";
    if (Array.isArray(fa.reasoning) && fa.reasoning.length) {
      html += '<div class="ci-mini-label" style="margin-top:12px;">' + esc(t.reasonsTitle) + '</div><ul class="ci-ul">';
      fa.reasoning.forEach(function (r) { html += "<li>" + esc(r) + "</li>"; });
      html += "</ul>";
    }
    if (Array.isArray(fa.risks) && fa.risks.length) {
      html += '<div class="ci-mini-label" style="margin-top:12px;">' + esc(t.risksTitle) + '</div><ul class="ci-ul">';
      fa.risks.forEach(function (rk) { html += "<li>" + esc(rk) + "</li>"; });
      html += "</ul>";
    }
    html += "</div>";

    // Mandatory Intent Reveal Block
    const ir = c.intentReveal || {};
    html += '<div class="ci-intent">' +
      '<div class="ci-intent-head">' + esc(t.intentTitle) + "</div>" +
      '<div class="ci-intent-grid">' +
        '<div><div class="ci-mini-label">' + esc(t.skillLabel) + "</div><p>" + esc(ir.skillTested || "") + "</p></div>" +
        '<div><div class="ci-mini-label">' + esc(t.trapLabel) + "</div><p>" + esc(ir.commonTrap || "") + "</p></div>" +
        '<div><div class="ci-mini-label">' + esc(t.altLabel) + "</div><p>" + esc(ir.whyAlternativesFail || "") + "</p></div>" +
      "</div>" +
    "</div>";

    // 6-stage Decision Log
    html += '<div class="ci-debrief-block"><h4 style="font-size:15px;margin-bottom:10px;">' + esc(t.logTitle) + "</h4>";
    c.steps.forEach(function (st, idx) {
      const si = activeSession.selections[idx];
      const picked = si !== null ? st.choices[si] : null;
      const optimal = st.choices.find(function (ch) { return ch.isCorrect; });
      const ok = Boolean(picked && picked.isCorrect);
      const m = STAGES[idx] || { num: String(idx + 1), vi: st.stage, en: st.stage };
      html += '<details class="ci-log-item"' + (!ok ? " open" : "") + ">" +
        "<summary>" +
          '<span class="mono">' + esc(m.num) + "</span>" +
          "<span>" + esc(activeSession.lang === "en" ? m.en : m.vi) + ": " + esc(st.prompt.slice(0, 95)) + (st.prompt.length > 95 ? "..." : "") + "</span>" +
          '<span class="qr-badge ' + (ok ? "correct" : "wrong") + '">' + (ok ? "Chuẩn" : "Lệch") + "</span>" +
        "</summary>" +
        '<div class="ci-log-body">' +
          "<p><b>Bạn chọn:</b> " + esc(picked ? picked.label : "—") + "</p>" +
          (!ok && optimal ? "<p style='margin-top:6px;color:var(--good);'><b>Hướng tối ưu:</b> " + esc(optimal.label) + "</p>" : "") +
          (picked && picked.feedback ? "<p style='margin-top:6px;color:var(--ink-soft);'>" + esc(picked.feedback) + "</p>" : "") +
        "</div>" +
      "</details>";
    });
    html += "</div></div>";

    mountEl.innerHTML = html;

    document.getElementById("ci-back-btn").addEventListener("click", function () {
      activeSession = null;
      renderHub();
    });
    document.getElementById("ci-redo-btn").addEventListener("click", function () {
      startCase(c.id);
    });
    const langBtn = document.getElementById("ci-toggle-lang");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        activeSession.lang = activeSession.lang === "vi" ? "en" : "vi";
        uiLang = activeSession.lang;
        renderRunner();
      });
    }
  }

  function mount(containerId) {
    mountEl = typeof containerId === "string" ? document.getElementById(containerId) : containerId;
    if (!mountEl) return;
    if (activeSession) renderRunner();
    else renderHub();
  }

  function refresh() {
    if (!mountEl || activeSession) return;
    renderHub();
  }

  global.CASE_INTERVIEWS = global.CASE_INTERVIEWS || [];
  global.BCMCaseInterview = {
    mount: mount,
    refresh: refresh,
    getCases: getCases,
    getCaseById: getCaseById
  };
})(window);

/* ============================================================
   CASE LIBRARY — BATCH 1 (GEN-01, GEN-02, FIN-01, FIN-02 · Bilingual VN + EN)
   ============================================================ */
window.CASE_INTERVIEWS.push(
  {
    id: "gen-01",
    code: "GEN-01",
    track: "general",
    subtrack: "general",
    industry: "FMCG — Đồ uống",
    difficulty: "Trung bình",
    lang: "vi",
    title: "VietBev: Ra mắt nước điện giải ít đường HydroLite",
    hook: "Đánh giá điểm hòa vốn thực tế khi tung SKU mới có nguy cơ ăn mòn dòng tăng lực chủ lực.",
    prompt: "VietBev (top 3 doanh nghiệp nước giải khát nội địa, doanh thu 4.200 tỷ/năm) tự chủ từ chiết rót đến phân phối toàn quốc. VP Marketing đề xuất tung dòng nước điện giải ít đường HydroLite (500ml) vào Q1 năm tới, đặt mục tiêu tạo thêm ít nhất 30 tỷ đồng lợi nhuận ròng trước thuế tăng thêm ngay trong Năm 1. Bạn sẽ tư vấn cho CEO có nên tung toàn quốc ngay không?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1 — Danh mục sản phẩm & Hiệu ứng ăn mòn (Cannibalization)",
        headers: ["Chỉ tiêu (1 chai 500ml)", "HydroLite (Mới)", "VietSport (Hiện hữu)"],
        rows: [
          ["Giá bán lẻ đề xuất", "14.000đ", "12.500đ"],
          ["Doanh thu thuần NSX (NTO)", "10.000đ", "9.000đ"],
          ["Biến phí sản xuất & giao hàng", "6.000đ", "4.000đ"],
          ["Biên đóng góp (CM/chai)", "4.000đ", "5.000đ"],
          ["Tỷ lệ khách chuyển từ VietSport", "20% sản lượng HydroLite", "—"]
        ],
        note: "Định phí tung hàng Năm 1 cho HydroLite (A&P 40 tỷ + vận hành/nhân sự bán hàng 20 tỷ) = 60 tỷ đồng."
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Trước khi vẽ khung phân tích, câu hỏi làm rõ nào quan trọng nhất cần hỏi VP Marketing?",
        choices: [
          {
            label: "Mục tiêu 30 tỷ lợi nhuận Năm 1 là tính lợi nhuận đứng riêng của HydroLite hay lợi nhuận tăng thêm ròng (Incremental Profit) của toàn công ty sau khi trừ ăn mòn dòng cũ?",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Chính xác. Trong case tung sản phẩm mới (như mô hình Electro-Light), phân biệt Standalone Profit và Net Incremental Profit quyết định toàn bộ bài toán hòa vốn."
          },
          {
            label: "Nên chọn màu vỏ chai xanh dương hay xanh lá để nổi bật trên kệ siêu thị?",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Quá chi tiết chiến thuật ở giai đoạn Clarify; thiết kế bao bì chưa giúp xác định mục tiêu kinh tế của thương vụ."
          },
          {
            label: "Chi phí R&D công thức điện giải đã chi năm ngoái là bao nhiêu tỷ?",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi phí R&D năm ngoái là chi phí chìm (sunk cost), không đưa vào quyết định đầu tư Go/No-Go sắp tới."
          },
          {
            label: "Công ty có kế hoạch niêm yết cổ phiếu vào năm sau hay không?",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Nằm ngoài phạm vi quyết định tung sản phẩm HydroLite của VP Marketing."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Xây cấu trúc phân tích (Issue Tree) MECE để quyết định Go / No-Go cho HydroLite trong Năm 1:",
        choices: [
          {
            label: "4 nhánh: (1) Quy mô & tăng trưởng phân khúc ít đường, (2) Kinh tế đơn vị & điểm hòa vốn sau ăn mòn danh mục, (3) Phản ứng đối thủ & định vị kênh, (4) Năng lực chuỗi cung ứng & rủi ro triển khai.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Cấu trúc MECE chặt chẽ: kết hợp thị trường, bài toán tài chính tăng thêm (incremental economics), cạnh tranh và năng lực nội bộ."
          },
          {
            label: "Chỉ phân tích 4P Marketing (Product, Price, Place, Promotion) vì đây là đề xuất của VP Marketing.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "4P chỉ giải quyết cách bán hàng chứ không trả lời được bài toán tài chính hòa vốn và mức độ hấp dẫn thị trường."
          },
          {
            label: "Chỉ tính tổng chi phí sản xuất chia cho 12 tháng rồi cộng 15% biên mong muốn.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Cost-plus bỏ qua cầu thị trường, chiết khấu kênh bán và hiệu ứng ăn mòn lợi nhuận dòng cũ."
          },
          {
            label: "Liệt kê SWOT (Điểm mạnh, Điểm yếu, Cơ hội, Thách thức) của VietBev.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "SWOT là danh sách mô tả tĩnh, không định lượng được ngưỡng sản lượng để đạt mục tiêu 30 tỷ."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn được phép yêu cầu một gói dữ liệu trọng tâm từ phòng Tài chính & Nghiên cứu thị trường. Bạn ưu tiên xin gói nào để giải nút thắt lợi nhuận?",
        choices: [
          {
            label: "Cơ cấu giá thuần (NTO), biến phí, định phí tung hàng Năm 1 của HydroLite cùng biên đóng góp & tỷ lệ ăn mòn lên dòng hiện hữu VietSport.",
            isCorrect: true,
            dataUnlocked: "ex1",
            feedback: "Tuyệt vời! Exhibit 1 đã được mở vào hồ sơ bên phải — cho thấy tỷ lệ ăn mòn 20% lên VietSport (vốn có biên đóng góp cao hơn HydroLite)."
          },
          {
            label: "Báo cáo doanh thu 5 năm quá khứ của ngành nước giải khát có gas truyền thống.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Dữ liệu quá khứ của nước có gas không giúp tính được điểm hòa vốn và hiệu ứng ăn mòn của nước điện giải mới."
          },
          {
            label: "Mức lương thưởng chi tiết của đội ngũ nhân viên bán hàng các tỉnh miền Trung.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Quá vụn vặt; bạn cần bức tranh Unit Economics và tổng định phí tung hàng trước."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Dựa trên dữ liệu đơn vị: HydroLite có NTO = 10.000đ, biến phí = 6.000đ, định phí tung hàng Năm 1 = 60 tỷ. Dòng VietSport đang có biên đóng góp 5.000đ/chai và bị ăn mòn 20% theo sản lượng HydroLite. Để hòa vốn THỰC TẾ (tổng lợi nhuận tăng thêm = 0) và đạt mục tiêu +30 tỷ, sản lượng HydroLite cần đạt lần lượt là bao nhiêu?",
        exhibit: {
          type: "chart",
          title: "Quy mô thị trường nước thể thao/điện giải VN & Phân khúc ít đường",
          unit: "triệu chai/năm",
          labels: ["Toàn thị trường", "Phân khúc ít đường", "2 đối thủ lớn (ít đường)"],
          series: [
            { name: "Sản lượng hiện tại", data: [250, 100, 70] }
          ]
        },
        choices: [
          {
            label: "Biên đóng góp ròng thực tế = 3.000đ/chai → Hòa vốn thực tế: 20 triệu chai; Đạt +30 tỷ mục tiêu: 30 triệu chai (chiếm 30% phân khúc ít đường ngay Năm 1).",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Tính chuẩn xác! CM ròng = (10.000 − 6.000) − 20% × 5.000 = 3.000đ/chai. Hòa vốn = 60 tỷ / 3.000 = 20 triệu chai. Đạt +30 tỷ = 90 tỷ / 3.000 = 30 triệu chai."
          },
          {
            label: "Biên đóng góp = 4.000đ/chai → Hòa vốn: 15 triệu chai; Đạt +30 tỷ mục tiêu: 22,5 triệu chai.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Dính bẫy! Bạn đã tính theo Standalone CM (4.000đ) và quên mất 20% sản lượng làm mất 1.000đ/chai từ VietSport."
          },
          {
            label: "Biên đóng góp = 8.000đ/chai (lấy giá bán lẻ 14.000 − biến phí 6.000) → Hòa vốn: 7,5 triệu chai.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Nhầm giá bán lẻ 14.000đ với doanh thu thuần nhà sản xuất nhận được (NTO = 10.000đ) và bỏ qua ăn mòn."
          },
          {
            label: "Hòa vốn = 20 triệu chai; Đạt +30 tỷ mục tiêu = 25 triệu chai.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Điểm hòa vốn 20 triệu đúng, nhưng để lãi thêm 30 tỷ với CM ròng 3.000đ cần thêm 10 triệu chai (tổng 30 triệu chai)."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Trước khi đưa ra khuyến nghị cuối, phát hiện mang tính quyết định nhất từ các con số vừa tính là gì?",
        choices: [
          {
            label: "Mục tiêu +30 tỷ với ngân sách toàn quốc 60 tỷ đòi hỏi 30 triệu chai (30% toàn phân khúc ít đường ngay Năm 1 — nơi 2 đối thủ lớn đã giữ 70%), mức kỳ vọng quá rủi ro; hơn nữa nếu bán được 16 triệu chai vẫn lỗ thật dù trông như đã 'hòa vốn đơn lẻ'.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Tổng hợp sắc bén theo Pyramid Principle: nối thẳng phép tính hòa vốn thực tế (20M–30M) với thực tế cạnh tranh (70% thị phần nằm trong tay 2 đối thủ)."
          },
          {
            label: "Biến phí 6.000đ/chai quá cao nên bắt buộc phải đổi sang chai thủy tinh để bán giá 25.000đ.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Đổi sang chai thủy tinh làm tăng chi phí logistics và đổi hoàn toàn hành vi tiêu dùng thể thao mang đi."
          },
          {
            label: "Nên ngừng bán VietSport để tránh hiện tượng ăn mòn sản phẩm.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "VietSport đang có CM cao hơn (5.000đ/chai so với 4.000đ); ngừng VietSport sẽ làm mất dòng tiền chủ lực."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Khuyến nghị hành động tốt nhất trình bày trước CEO VietBev:",
        choices: [
          {
            label: "KHÔNG tung toàn quốc theo gói 60 tỷ ngay. Chuyển sang thí điểm có điều kiện tại kênh Hiện đại (MT) & phòng gym 2 thành phố lớn với ngân sách định phí tối đa 42 tỷ, đồng thời tái định vị vị/dung tích khác biệt để hạ ăn mòn xuống ≤10% (kéo điểm hòa vốn về 12 triệu chai).",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Xuất sắc! Với ăn mòn <=10%, CM ròng tăng lên 4.000 − 500 = 3.500đ/chai; cắt định phí thí điểm còn 42 tỷ kéo điểm hòa vốn về 12 triệu chai trước khi mở rộng."
          },
          {
            label: "Đồng ý tung toàn quốc 60 tỷ và chi thêm 20 tỷ nữa để ép đại lý nhập hàng đạt 30 triệu chai.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Đẩy chi phí cố định lên 80 tỷ càng làm điểm hòa vốn vọt lên 26,7 triệu chai trong khi tỷ lệ mua lại chưa được kiểm chứng."
          },
          {
            label: "Từ chối hoàn toàn việc nghiên cứu sản phẩm ít đường vì mọi sản phẩm mới đều gây ăn mòn.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Thị trường ít đường chiếm 40% (100 triệu chai) và đang tăng trưởng; từ chối vĩnh viễn sẽ bỏ lỡ xu hướng dài hạn."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Không tung toàn quốc ngay với mức định phí 60 tỷ; triển khai thí điểm có điều kiện (pilot tại kênh MT & phòng gym đô thị lớn) nhằm giảm định phí xuống ≤42 tỷ và khống chế tỷ lệ ăn mòn ≤10% trước khi nhân rộng.",
      reasoning: [
        "Biên đóng góp đơn lẻ là 4.000đ/chai, nhưng 20% ăn mòn VietSport (CM 5.000đ) làm CM ròng thực tế chỉ còn 3.000đ/chai.",
        "Điểm hòa vốn thực tế là 20 triệu chai (cao hơn 33% so với mức 15 triệu chai tính đơn lẻ), và đạt +30 tỷ lợi nhuận cần 30 triệu chai — tương đương 30% toàn phân khúc ít đường ngay Năm 1.",
        "Hạ định phí thí điểm xuống 42 tỷ và tách phân khúc để giảm cannibalization về 10% (CM ròng 3.500đ/chai) giúp kéo ngưỡng hòa vốn xuống chỉ còn 12 triệu chai."
      ],
      risks: [
        "Hai đối thủ đang giữ 70% phân khúc ít đường có thể phản công bằng khuyến mãi giá mạnh tại kênh MT.",
        "Theo dõi chặt doanh số tuần của VietSport ở các điểm bán thí điểm; kích hoạt cảnh báo nếu cannibalization vượt quá 12%."
      ]
    },
    intentReveal: {
      skillTested: "Khả năng tính Lợi nhuận tăng thêm ròng (Net Incremental Economics) ở bài toán tung sản phẩm mới FMCG, kết hợp kiểm tra tính khả thi qua đối chiếu thị phần.",
      commonTrap: "Phần lớn ứng viên lấy NTO (10.000) trừ Biến phí (6.000) ra 4.000đ/chai rồi chia 60 tỷ = 15 triệu chai. Sai ở 2 điểm: (1) có thí sinh còn nhầm lấy giá bán lẻ 14.000đ làm doanh thu của NSX, (2) bỏ qua việc ăn mòn 20% sản lượng từ SKU biên cao hơn (VietSport 5.000đ).",
      whyAlternativesFail: "Tung toàn quốc 60 tỷ đánh cược vào 30% thị phần ngay năm đầu — chỉ cần bán được 17 triệu chai công ty đã lỗ ròng 9 tỷ dù báo cáo nội bộ riêng lẻ của HydroLite ghi nhận lãi."
    },
    en: {
      industry: "FMCG — Beverages",
      difficulty: "Intermediate",
      title: "VietBev: Launching Low-Sugar Electrolyte Drink HydroLite",
      hook: "Evaluate true break-even volume when a new launch risks cannibalizing a higher-margin flagship.",
      prompt: "VietBev, a top-3 domestic beverage maker (VND 4,200B annual revenue) with full in-house bottling and nationwide distribution, is evaluating a Q1 launch of HydroLite (500ml low-sugar electrolyte drink). The VP of Marketing targets at least VND 30B in incremental pre-tax profit in Year 1. Should the CEO greenlight a full national rollout immediately?",
      exhibits: {
        ex1: {
          type: "table",
          title: "Exhibit 1 — Portfolio Unit Economics & Cannibalization",
          headers: ["Metric (per 500ml bottle)", "HydroLite (New)", "VietSport (Existing)"],
          rows: [
            ["Suggested Retail Price", "14,000 VND", "12,500 VND"],
            ["Net Manufacturer Revenue (NTO)", "10,000 VND", "9,000 VND"],
            ["Variable Mfg & Delivery Cost", "6,000 VND", "4,000 VND"],
            ["Contribution Margin (CM/bottle)", "4,000 VND", "5,000 VND"],
            ["Cannibalization from VietSport", "20% of HydroLite vol.", "—"]
          ],
          note: "Year 1 incremental fixed launch cost for HydroLite (40B A&P + 20B dedicated sales/ops) = 60B VND."
        }
      },
      steps: [
        {
          stage: "clarify",
          prompt: "Before building your issue tree, which clarification question is most critical to ask the VP of Marketing?",
          choices: [
            {
              label: "Is the 30B VND profit target measured on a standalone product basis or as net incremental company profit after portfolio cannibalization?",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Spot on. As in classic beverage launch cases, distinguishing standalone P&L from net incremental profit changes the entire go/no-go threshold."
            },
            {
              label: "Should the bottle label use blue or neon green to stand out on supermarket shelves?",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Too tactical during problem framing; packaging aesthetics do not clarify the economic objective."
            },
            {
              label: "How much did VietBev spend on R&D formulation last year?",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Historical R&D is a sunk cost and irrelevant to the forward-looking launch decision."
            },
            {
              label: "Does management plan to pursue an IPO next year?",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Out of scope for assessing the HydroLite launch economics."
            }
          ]
        },
        {
          stage: "structure",
          prompt: "Select the strongest MECE framework to evaluate the HydroLite national launch:",
          choices: [
            {
              label: "Four pillars: (1) Low-sugar segment size & growth, (2) Unit economics & cannibalization-adjusted break-even, (3) Competitive positioning & channels, (4) Supply chain execution & risks.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Clean MECE structure linking market attractiveness, portfolio-adjusted economics, competitive response, and execution risk."
            },
            {
              label: "Apply only the 4Ps (Product, Price, Place, Promotion) because the brief comes from Marketing.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "The 4Ps describe execution tactics but fail to test financial break-even or cannibalization."
            },
            {
              label: "Compute production cost divided by 12 months plus a 15% target markup.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Cost-plus ignores trade discounts, fixed launch spend, and cannibalization."
            },
            {
              label: "List a qualitative SWOT table for VietBev.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "A descriptive SWOT does not quantify the volume required to hit the 30B VND profit goal."
            }
          ]
        },
        {
          stage: "data",
          prompt: "You can pull one primary data pack from Finance & Consumer Insights. Which request unlocks the decisive bottleneck?",
          choices: [
            {
              label: "HydroLite NTO, variable cost, Year 1 fixed launch budget, plus VietSport unit margin and expected cannibalization rate.",
              isCorrect: true,
              dataUnlocked: "ex1",
              feedback: "Great call. Exhibit 1 is now pinned to your Dossier — revealing 20% cannibalization from VietSport, which carries a higher unit margin."
            },
            {
              label: "Five-year historical sales of traditional carbonated soft drinks.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Legacy carbonated soda history neither measures low-sugar demand nor provides launch unit economics."
            },
            {
              label: "Individual bonus breakdowns for regional sales reps in Central Vietnam.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Too granular before establishing core unit economics and break-even volume."
            }
          ]
        },
        {
          stage: "analysis",
          prompt: "HydroLite yields 10,000 VND NTO minus 6,000 VND variable cost, with 60B VND Year 1 fixed launch cost. Each bottle cannibalizes 20% of VietSport volume (5,000 VND CM/bottle). What are the TRUE break-even volume and the volume needed for +30B VND net incremental profit?",
          exhibit: {
            type: "chart",
            title: "Vietnam Sports/Electrolyte Market vs. Low-Sugar Segment",
            unit: "million bottles/year",
            labels: ["Total Market", "Low-Sugar Segment", "Top-2 Rivals (Low-Sugar)"],
            series: [{ name: "Annual Volume", data: [250, 100, 70] }]
          },
          choices: [
            {
              label: "Net CM = 3,000 VND/bottle → True break-even = 20M bottles; Target (+30B) = 30M bottles (30% of the entire low-sugar segment in Year 1).",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Exact math: Net CM = 4,000 − (0.20 × 5,000) = 3,000 VND. Break-even = 60B / 3,000 = 20M bottles; Target = 90B / 3,000 = 30M bottles."
            },
            {
              label: "CM = 4,000 VND/bottle → Break-even = 15M bottles; Target = 22.5M bottles.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Trap triggered: using standalone 4,000 VND CM ignores the 1,000 VND/bottle profit drained from VietSport."
            },
            {
              label: "CM = 8,000 VND/bottle (14,000 retail minus 6,000 cost) → Break-even = 7.5M bottles.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Confuses suggested retail price (14,000) with manufacturer NTO (10,000) and ignores cannibalization."
            },
            {
              label: "Break-even = 20M bottles; Target (+30B) = 25M bottles.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Break-even is 20M, but adding 30B VND profit at 3,000 VND net CM requires +10M bottles (30M total)."
            }
          ]
        },
        {
          stage: "synthesis",
          prompt: "What is the sharpest insight connecting your math to market reality?",
          choices: [
            {
              label: "A 60B VND national launch requires 30M bottles (30% share of the low-sugar segment in Year 1 against two rivals holding 70%), while selling 16M bottles still loses money despite looking profitable on a standalone sheet.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Crisp synthesis: ties portfolio-adjusted break-even (20M–30M) directly to competitive share feasibility."
            },
            {
              label: "Variable cost of 6,000 VND is too high, so VietBev must switch to glass bottles priced at 25,000 VND.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Glass packaging raises freight cost and breaks on-the-go sports usage habits."
            },
            {
              label: "Discontinue VietSport immediately so it cannot be cannibalized.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "VietSport generates higher unit contribution (5,000 vs 4,000 VND); cutting it destroys cash flow."
            }
          ]
        },
        {
          stage: "recommend",
          prompt: "Deliver your final executive recommendation to VietBev's CEO:",
          choices: [
            {
              label: "Do NOT approve the 60B VND national rollout yet. Run a disciplined pilot in Modern Trade & urban fitness chains capped at 42B VND fixed spend while differentiating flavor/pack size to contain cannibalization ≤10% (lowering break-even to 12M bottles).",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Strong partner-level recommendation: cutting cannibalization to 10% lifts net CM to 3,500 VND and reduces pilot break-even to 12M bottles."
            },
            {
              label: "Proceed nationally with 60B VND and add 20B VND in trade push to force 30M bottles.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Pushing fixed spend to 80B VND raises break-even to 26.7M bottles before repeat purchase is proven."
            },
            {
              label: "Reject low-sugar innovation permanently because all new SKUs cause cannibalization.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Low-sugar is 40% of the market and growing; walking away concedes long-term category growth."
            }
          ]
        }
      ],
      finalAnswer: {
        recommendation: "Hold off on the 60B VND national launch; execute a targeted Modern Trade & urban gym pilot capped at ≤42B VND fixed spend while positioning HydroLite to keep VietSport cannibalization ≤10%.",
        reasoning: [
          "Standalone CM is 4,000 VND/bottle, but 20% cannibalization from higher-margin VietSport (5,000 VND CM) cuts true net incremental CM to 3,000 VND/bottle.",
          "True break-even jumps 33% from 15M to 20M bottles, and hitting +30B VND profit demands 30M bottles (30% share of the low-sugar segment in Year 1).",
          "De-risking via a 42B VND targeted pilot with ≤10% cannibalization (3,500 VND net CM) brings break-even down to 12M bottles."
        ],
        risks: [
          "Entrenched duopoly (70% low-sugar share) may retaliate with promotional discounting in Modern Trade.",
          "Monitor weekly sell-out of VietSport in pilot stores and trigger pack/promo adjustments if cannibalization exceeds 12%."
        ]
      },
      intentReveal: {
        skillTested: "Portfolio-adjusted incremental profitability math and reality-checking break-even targets against addressable market share.",
        commonTrap: "Calculating standalone break-even (60B / 4,000 = 15M bottles) or using retail price instead of NTO — missing that 20% cannibalization of a 5,000 VND SKU slashes true net margin by 25%.",
        whyAlternativesFail: "Going national at 60B VND leaves zero margin for error: hitting 17M bottles yields a net company loss despite positive standalone SKU reporting."
      }
    }
  },
  {
    id: "gen-02",
    code: "GEN-02",
    track: "general",
    subtrack: "general",
    industry: "F&B / Retail",
    difficulty: "Cơ bản",
    lang: "vi",
    title: "Mở quán Cà phê Specialty tại Quận 1 TP.HCM",
    hook: "Kiểm định tính khả thi bằng hợp đồng thuê cố định và trần công suất pha chế giờ cao điểm.",
    prompt: "Một người bạn sắp nghỉ việc văn phòng để mở 1 quán cà phê specialty tại mặt bằng 45m² ở Quận 1, TP.HCM. Vốn tự có 1.800 triệu đồng (dự kiến chi 1.080 triệu setup & đặt cọc, giữ 720 triệu dự phòng vốn lưu động). Chủ nhà yêu cầu hợp đồng cố định 3 năm giá 85 triệu/tháng. Người bạn muốn hoàn vốn setup (1.080 triệu) trong tối đa 24 tháng. Bạn tư vấn thế nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1 — Kinh tế đơn vị, Định phí & Công suất thực tế (30 ngày/tháng)",
        headers: ["Hạng mục", "Thông số dự kiến", "Ghi chú"],
        rows: [
          ["Giá trị đơn hàng TB (ly + bánh kèm)", "65.000đ / đơn", "Biến phí nguyên liệu & bao bì: 20.000đ"],
          ["Định phí tiền mặt hàng tháng", "150 triệu / tháng", "Thuê nhà 85 tr + Nhân sự 50 tr + Điện nước/POS 15 tr"],
          ["Công suất giờ cao điểm (3,5h/ngày)", "Tối đa 30 đơn / giờ", "1 máy 2-group, 1 barista chính (tối đa 105 đơn cao điểm)"],
          ["22 ngày làm việc T2–T6", "Tối đa ~135 đơn / ngày", "Cao điểm + ~30 đơn rải rác trong 9,5h còn lại"],
          ["8 ngày cuối tuần T7–CN", "Ước đạt ~60 đơn / ngày", "Khu văn phòng giảm mạnh lượng khách cuối tuần"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Bước Clarify đầu buổi nói chuyện, thông tin nào quyết định trực tiếp việc tư vấn mở hay không mở quán?",
        choices: [
          {
            label: "Xác nhận rõ mục tiêu hoàn vốn đầu tư setup 1.080 triệu trong 24 tháng (tương đương cần dòng tiền ròng 45 triệu/tháng) và mặt bằng có bắt buộc ký chết 3 năm ở mức 85 triệu/tháng không.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Chuẩn xác. Chuyển đổi mục tiêu hoàn vốn 24 tháng thành dòng tiền hàng tháng (45 triệu/tháng) tạo ngay thước đo cho mọi phép tính sau đó."
          },
          {
            label: "Hỏi bạn thích dùng hạt Arabica Cầu Đất hay Robusta rang mộc.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi tiết sản phẩm quá sớm; gu hạt cà phê không giải quyết áp lực thuê mặt bằng 85 triệu/tháng."
          },
          {
            label: "Hỏi người bạn đã có tài khoản mạng xã hội nhiều lượt theo dõi chưa.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Kênh marketing hỗ trợ traffic nhưng chưa phải tiêu chí quyết định kinh tế cơ bản."
          },
          {
            label: "Hỏi quy mô thị trường cà phê toàn Việt Nam năm ngoái là bao nhiêu tỷ USD.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Số liệu vĩ mô toàn quốc quá rộng đối với 1 cửa hàng đơn lẻ rộng 45m² tại Quận 1."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung phân tích nào mô phỏng chuẩn phong cách Bain cho bài toán mở quán độc lập?",
        choices: [
          {
            label: "4 nhánh: (1) Hòa vốn vận hành & mục tiêu hoàn vốn 24 tháng, (2) Ước lượng cầu thực tế theo ngày thường/cuối tuần & trần công suất máy pha, (3) Cạnh tranh xung quanh & điểm khác biệt, (4) Rủi ro thiếu kinh nghiệm F&B của chủ quán.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Cấu trúc chuẩn xác, vừa khóa chặt tài chính (break-even + payback) vừa kiểm tra nút thắt công suất vật lý và rủi ro vận hành."
          },
          {
            label: "Chỉ ước lượng Top-down: lấy tổng dân văn phòng Quận 1 nhân 0,5% là ra khách hàng mục tiêu.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Bẫy Top-down kinh điển! Quán 45m² bị giới hạn bởi số ly pha tối đa mỗi giờ cao điểm chứ không phục vụ nổi bất kỳ tỷ lệ dân số nào."
          },
          {
            label: "Áp dụng mô hình Porter 5 Forces cho toàn ngành F&B.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Porter 5 Forces quá vĩ mô, thiếu unit economics của 1 điểm bán cụ thể."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần mở khóa dữ liệu nào để kiểm định khả năng hoàn vốn trong 24 tháng?",
        choices: [
          {
            label: "Giá bán & biến phí/đơn, tổng định phí tiền mặt hàng tháng, kèm công suất pha chế giờ cao điểm và lưu lượng 22 ngày thường vs 8 ngày cuối tuần.",
            isCorrect: true,
            dataUnlocked: "ex1",
            feedback: "Chính xác! Exhibit 1 đã mở vào hồ sơ: cho thấy sự lệch pha lớn giữa ngày văn phòng và cuối tuần cùng giới hạn 30 đơn/giờ cao điểm."
          },
          {
            label: "Lịch sử giá thuê văn phòng hạng A tại Hà Nội và Đà Nẵng.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không liên quan đến mặt bằng F&B tại Quận 1 TP.HCM."
          },
          {
            label: "Danh sách thiết kế nội thất phong cách tối giản Nhật Bản.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không cung cấp số liệu phục vụ phân tích hòa vốn."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Với giá trị đơn TB 65.000đ, biến phí 20.000đ (CM = 45.000đ/đơn), định phí tiền mặt 150 triệu/tháng và mục tiêu dòng tiền ròng 45 triệu/tháng (hoàn 1.080 triệu trong 24 tháng). So sánh sản lượng mục tiêu/ngày (30 ngày/tháng) với công suất thực tế bình quân tối đa [(22 × 135 + 8 × 60) / 30]:",
        choices: [
          {
            label: "Hòa vốn vận hành cần ~112 đơn/ngày; Hoàn vốn 24 tháng cần ~145 đơn/ngày — nhưng công suất thực tế bình quân tháng tối đa chỉ đạt 115 đơn/ngày (chỉ dư 5,25 triệu/tháng → mất >17 năm mới hoàn vốn!).",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Tính toán chuẩn xác! Tổng mục tiêu = 195 tr/tháng = 6,5 tr/ngày → 6,5 tr / 45.000 = 144,4 (~145 đơn/ngày). Công suất thực tế = (2.970+480)/30 = 115 đơn/ngày → lãi tiền mặt vỏn vẹn 115×30×45k − 150 tr = 5,25 tr/tháng!"
          },
          {
            label: "Chỉ cần bán 77 đơn/ngày là hoàn vốn 24 tháng (lấy 150 tr / 65.000đ rồi chia 30 ngày), nên 115 đơn/ngày dư sức có lãi lớn.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Sai kép! Bạn lấy Giá bán 65.000đ thay vì Contribution Margin 45.000đ, và quên cộng mục tiêu hoàn vốn 45 triệu/tháng."
          },
          {
            label: "Công suất ngày thường đạt 135 đơn/ngày nên cả tháng chắc chắn đạt 135 đơn/ngày.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Bỏ qua 8 ngày cuối tuần khu văn phòng vắng khách (chỉ ~60 đơn/ngày), kéo trung bình cả tháng xuống 115 đơn/ngày."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Đâu là nút thắt cốt lõi khiến phương án hiện tại thất bại dù quán vẫn có khách giờ cao điểm?",
        choices: [
          {
            label: "Định phí thuê mặt bằng 85 triệu/tháng (57% tổng định phí) quá nặng so với trần phục vụ vật lý 45m² giờ cao điểm và hụt khách 8 ngày cuối tuần; lợi nhuận tối đa ~5,25 triệu/tháng không bù nổi rủi ro cam kết 3 năm.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Tóm lược chuẩn: chỉ rõ tỷ trọng thuê nhà 85/150 tr (57%) không khớp với năng lực phục vụ thực tế của mặt bằng nhỏ."
          },
          {
            label: "Giá cà phê 65.000đ quá rẻ, chỉ cần tăng thẳng lên 110.000đ/ly là tự động hoàn vốn.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Tăng giá vọt 70% tại quán mới không thương hiệu trong khu vực có nhiều chuỗi lớn sẽ làm sụp đổ sản lượng."
          },
          {
            label: "Cần tuyển thêm 4 nhân viên nữa nâng định phí lên 190 triệu để mở thêm ca đêm.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Khu văn phòng ban đêm vắng khách; tăng định phí càng đẩy điểm hòa vốn lên cao bất khả thi."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Khuyến nghị tư vấn có trách nhiệm nhất cho người bạn:",
        choices: [
          {
            label: "KHÔNG ký hợp đồng thuê 85 triệu/tháng hiện tại. Chỉ triển khai theo mô hình thay thế: (1) tìm mặt bằng chi phí ≤55 triệu/tháng ở khu dân cư + văn phòng để có khách cả 7 ngày/tuần, (2) mở kênh đặt khay B2B giao tận văn phòng ngoài giờ cao điểm nâng ticket size, và (3) tuyển quản lý F&B kinh nghiệm.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Khuyến nghị 'No-Go có điều kiện' chuẩn Bain: bảo vệ vốn 1,8 tỷ, chỉ rõ ngưỡng thuê mặt bằng mới (≤55 tr giảm định phí còn 120 tr → hoàn vốn cần ~122 đơn/ngày), giải pháp ngoài giờ cao điểm và bù lỗ hổng vận hành."
          },
          {
            label: "Vẫn ký 85 triệu/tháng và tự tin sẽ kéo được 160 đơn/ngày từ ngày khai trương.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Trái với giới hạn công suất pha chế (30 đơn/giờ cao điểm) và rủi ro cháy vốn 720 triệu dự phòng."
          },
          {
            label: "Khuyên người bạn bỏ ý định kinh doanh mãi mãi vì ngành F&B cạnh tranh.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Khuyến nghị thụ động, không đưa ra điều kiện để mô hình khả thi."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Không ký hợp đồng thuê mặt bằng 85 triệu/tháng hiện tại; chuyển hướng tìm mặt bằng ≤55 triệu/tháng có lưu lượng cả cuối tuần, kết hợp kênh đặt hàng B2B văn phòng ngoài giờ cao điểm và bổ sung nhân sự quản lý F&B thực chiến.",
      reasoning: [
        "Đạt mục tiêu hoàn vốn 1,08 tỷ trong 24 tháng (45 tr/tháng) trên định phí 150 tr/tháng đòi hỏi trung bình 145 đơn/ngày (CM 45.000đ/đơn).",
        "Trần pha chế 3,5h cao điểm (tối đa 30 đơn/h) cộng hiệu ứng vắng khách 8 ngày cuối tuần giới hạn công suất thực tế bình quân tối đa ở mức 115 đơn/ngày — chỉ dư 5,25 triệu/tháng (>17 năm mới hoàn vốn).",
        "Hạ tiền thuê xuống ≤55 triệu/tháng ở khu hỗn hợp văn phòng–dân cư kéo điểm hòa vốn vận hành xuống ~89 đơn/ngày và mục tiêu hoàn vốn 24 tháng xuống ~122 đơn/ngày."
      ],
      risks: [
        "Người bạn chưa có kinh nghiệm quản lý F&B dễ thất thoát nguyên liệu và biến phí vượt 20.000đ/đơn.",
        "Giữ nguyên tối thiểu 600–720 triệu tiền mặt dự phòng cho 6 tháng đầu xây tệp khách quen."
      ]
    },
    intentReveal: {
      skillTested: "Kết hợp tính toán Hòa vốn – Hoàn vốn (Unit Economics + Payback) với kiểm tra Giới hạn công suất vật lý & tính mùa vụ trong tuần (Weekday vs Weekend).",
      commonTrap: "Thí sinh hay rơi vào 2 bẫy: (1) Lấy Giá bán 65k thay vì Biên đóng góp 45k để chia định phí, và (2) dùng Market Sizing Top-down nhìn dòng người đi lại mà không tính nút thắt cổ chai ở máy pha 3,5 giờ cao điểm và 8 ngày cuối tuần.",
      whyAlternativesFail: "Cam kết thuê chết 3 năm × 85 triệu/tháng (~3,06 tỷ tổng tiền thuê) với trần 115 đơn/ngày biến quán thành cái bẫy đốt hết 720 triệu vốn dự phòng."
    },
    en: {
      industry: "F&B / Retail",
      difficulty: "Foundational",
      title: "Opening a Specialty Coffee Shop in District 1, HCMC",
      hook: "Stress-test a fixed 3-year lease against unit economics and peak-hour barista capacity ceilings.",
      prompt: "A close friend is leaving her corporate job to open an independent 45m² specialty coffee shop in District 1, Ho Chi Minh City. She has 1,800M VND in personal savings (allocating 1,080M VND for setup/deposit and 720M VND as working-capital buffer). The landlord demands a fixed 3-year lease at 85M VND/month. Your friend wants full setup payback within 24 months. How do you advise her?",
      exhibits: {
        ex1: {
          type: "table",
          title: "Exhibit 1 — Unit Economics, Fixed Overhead & Capacity Reality (30 days/mo)",
          headers: ["Line Item", "Assumptions", "Notes"],
          rows: [
            ["Average Ticket (drink + pastry attach)", "65,000 VND / order", "Direct variable COGS & cup: 20,000 VND"],
            ["Monthly Cash Fixed Costs", "150M VND / month", "Rent 85M + Staff 50M + Utilities/POS 15M"],
            ["Peak-Hour Throughput (3.5 hrs/day)", "Max 30 orders / hr", "1 two-group machine, 1 lead barista (105 max peak orders)"],
            ["22 Office Weekdays (Mon–Fri)", "Max ~135 orders / day", "Peak rush + ~30 orders across remaining 9.5 off-peak hrs"],
            ["8 Weekend Days (Sat–Sun)", "Est. ~60 orders / day", "CBD footfall drops sharply on weekends"]
          ]
        }
      },
      steps: [
        {
          stage: "clarify",
          prompt: "At the start of the conversation, which clarification question directly frames the go/no-go math?",
          choices: [
            {
              label: "Confirm that 24-month payback on 1,080M VND setup requires 45M VND/month in net cash flow, and verify whether the 85M VND/month 3-year lease is non-cancellable.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Exact framing. Converting 24-month payback into a concrete monthly cash flow target (45M VND/month) anchors every subsequent calculation."
            },
            {
              label: "Ask whether she prefers Arabica beans from Da Lat or blended Robusta.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Product detail is premature while fixed rent exposure remains unquantified."
            },
            {
              label: "Ask how many Instagram followers she currently has.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Marketing reach helps awareness, but cannot override structural capacity limits."
            },
            {
              label: "Ask for the total size of Vietnam's national coffee market in USD.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Macro national demand is irrelevant for a single 45m² storefront."
            }
          ]
        },
        {
          stage: "structure",
          prompt: "Choose the Bain-style framework best suited to evaluate an independent store launch:",
          choices: [
            {
              label: "Four buckets: (1) Operating break-even & 24-month payback target, (2) Bottom-up weekday/weekend demand & peak capacity ceiling, (3) Local competitive edge, (4) Founder F&B execution risk.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Strong candidate-led structure pairing financial thresholds with physical throughput constraints and operational readiness."
            },
            {
              label: "Run a purely top-down sizing: take 0.5% of District 1 office workers as daily customers.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Classic top-down trap: a tiny bar can only serve as many drinks as peak barista throughput allows."
            },
            {
              label: "Apply Porter's Five Forces to the entire national F&B sector.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Too abstract; lacks store-level unit economics."
            }
          ]
        },
        {
          stage: "data",
          prompt: "Which data pack should you request to test the 24-month payback feasibility?",
          choices: [
            {
              label: "Ticket price, variable cost per order, monthly fixed expenses, peak-hour machine throughput, and weekday vs. weekend traffic patterns.",
              isCorrect: true,
              dataUnlocked: "ex1",
              feedback: "Unlocked Exhibit 1 in your Dossier — exposing both the 30-order/hour peak bottleneck and the weekend CBD drop-off."
            },
            {
              label: "Grade-A office rent trends in Hanoi and Da Nang.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Irrelevant to District 1 street-level F&B economics in HCMC."
            },
            {
              label: "Moodboards of minimalist Japanese cafe interiors.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Provides zero financial or operational validation."
            }
          ]
        },
        {
          stage: "analysis",
          prompt: "Ticket size is 65,000 VND with 20,000 VND variable cost (45,000 VND CM/order). Monthly cash fixed costs are 150M VND plus a 45M VND/month payback target. Compare the required daily orders (30 days/month) against realistic blended capacity [(22×135 + 8×60) / 30]:",
          choices: [
            {
              label: "Operating break-even is ~112 orders/day and 24-month payback requires ~145 orders/day — yet realistic max monthly average is only 115 orders/day (leaving 5.25M VND/mo cash flow, >17 years to pay back!).",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Exact math: 195M / (30 × 45,000) = 144.4 (~145 orders/day). Blended realistic max = 3,450 / 30 = 115 orders/day → net cash = 155.25M − 150M = 5.25M VND/mo."
            },
            {
              label: "Break-even is only 77 orders/day (150M / 65,000 / 30), so 115 orders/day delivers comfortable returns.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Double error: divides by gross price (65k) instead of contribution margin (45k) and omits the 45M VND payback target."
            },
            {
              label: "Weekday capacity hits 135 orders/day, so monthly average is safely 135 orders/day.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Forgets the 8 weekend days averaging ~60 orders/day in an office corridor."
            }
          ]
        },
        {
          stage: "synthesis",
          prompt: "What is the core diagnosis behind why this location fails financially despite busy weekday mornings?",
          choices: [
            {
              label: "Fixed rent of 85M VND/month (57% of cash overhead) overwhelms the physical throughput of a 45m² bar during a 3.5-hour office rush plus dead weekends; 5.25M VND/month profit cannot justify a 3-year lock-in.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Sharp executive diagnosis tying lease rigidity directly to physical peak capacity and weekend utilization."
            },
            {
              label: "Pricing at 65,000 VND is too low; simply raise prices to 110,000 VND per cup to pay back quickly.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "A +70% price hike by an unbranded newcomer next to national chains will collapse footfall."
            },
            {
              label: "Hire four additional staff to keep the cafe open overnight.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "CBD foot traffic drops at night; raising fixed payroll worsens losses."
            }
          ]
        },
        {
          stage: "recommend",
          prompt: "Deliver your conditional recommendation to your friend:",
          choices: [
            {
              label: "Do NOT sign the 85M VND/month lease. Pivot to an alternative model: (1) secure a ≤55M VND/month mixed office-residential site with 7-day demand, (2) build pre-ordered B2B office tray delivery for off-peak hours, and (3) bring in an experienced F&B store manager.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Textbook conditional 'No-Go': preserves her 1.8B VND savings and sets clear financial & operational criteria for success."
            },
            {
              label: "Sign the 85M VND lease now and aim for 160 orders/day from opening week.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Physically unachievable given peak-hour capacity and risks burning through her 720M VND buffer."
            },
            {
              label: "Give up on entrepreneurship permanently because F&B is too competitive.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Overly pessimistic and lacks constructive next steps."
            }
          ]
        }
      ],
      finalAnswer: {
        recommendation: "Reject the current 85M VND/month 3-year lease; only proceed if she secures a ≤55M VND/month site with 7-day mixed traffic, adds off-peak B2B office pre-orders, and hires experienced F&B management.",
        reasoning: [
          "To cover 150M VND/month fixed costs plus 45M VND/month payback (24 months on 1,080M setup), the shop needs 145 orders/day at 45,000 VND contribution margin.",
          "Peak-hour throughput (max 30/hr for 3.5 hrs) plus slow weekends cap realistic average volume at 115 orders/day — generating only 5.25M VND/month (>17-year payback).",
          "Cutting rent to ≤55M VND/month in a mixed neighborhood lowers payback volume to ~122 orders/day while stabilizing weekend revenue."
        ],
        risks: [
          "Lack of prior F&B management experience creates spoilage, labor scheduling, and quality risks.",
          "Keep at least 600–720M VND ring-fenced for initial ramp-up working capital."
        ]
      },
      intentReveal: {
        skillTested: "Integrating unit-economics break-even and payback math with physical capacity constraints and weekday/weekend mix.",
        commonTrap: "Using top-down population assumptions without checking how many coffees one espresso bar can actually pull during a 3.5-hour rush, or dividing fixed costs by gross price (65k) instead of contribution margin (45k).",
        whyAlternativesFail: "A non-cancellable 3-year lease totaling ~3.06B VND leaves zero downside protection once peak capacity caps cash generation."
      }
    }
  },
  {
    id: "fin-01",
    code: "FIN-01",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Finance · M&A / Định giá",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "VitaGroup: Thẩm định mua lại chuỗi nhà thuốc MedCare",
    hook: "Cầu nối EV ↔ Equity Value, chuẩn hóa EBITDA thuê mặt bằng gia đình & xác định giá trần Walk-away.",
    prompt: "Tập đoàn bán lẻ VitaGroup (180 cửa hàng miền Nam) xem xét mua 100% cổ phần chuỗi nhà thuốc MedCare (45 cửa hàng miền Trung). Chủ sở hữu MedCare chào giá cổ phần (Equity Value) là 340 tỷ đồng. Hội đồng đầu tư VitaGroup giữ kỷ luật không trả vượt EV/EBITDA = 8,5x (tính theo EBITDA bền vững đã bao gồm synergy chắc chắn năm 2). Bạn thẩm định thương vụ này ra sao?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1 — Quality of Earnings & Balance Sheet của MedCare",
        headers: ["Chỉ tiêu tài chính", "Giá trị (tỷ đồng)", "Ghi chú thẩm định (Due Diligence)"],
        rows: [
          ["EBITDA báo cáo năm gần nhất", "42 tỷ", "Chưa điều chỉnh các khoản bất thường"],
          ["Thưởng/chi phí cá nhân chủ cũ (one-off)", "+3 tỷ", "Không phát sinh sau khi VitaGroup tiếp quản"],
          ["Điều chỉnh giá thuê 5 mặt bằng gia đình", "−5 tỷ", "Đang thuê rẻ hơn giá thị trường 5 tỷ/năm"],
          ["Tổng nợ vay chịu lãi (Total Debt)", "100 tỷ", "Nợ ngân hàng bên mua phải kế thừa"],
          ["Tiền mặt & tiền gửi (Cash)", "20 tỷ", "Tiền mặt tự do trên Bảng cân đối kế toán"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Khi chủ sở hữu MedCare đưa con số chào bán 340 tỷ đồng, điểm kỹ thuật tài chính nào phải làm rõ đầu tiên?",
        choices: [
          {
            label: "Xác nhận 340 tỷ là Equity Value (giá trả cho cổ đông, bên mua vẫn gánh Net Debt) hay Enterprise Value (Cash-free, Debt-free), và ngưỡng trần 8,5x tính trên Enterprise Value.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Đúng chuẩn chuyên viên M&A! Nhầm lẫn giữa Equity Value và Enterprise Value là lỗi nặng nhất trong các bài phỏng vấn Finance/PE."
          },
          {
            label: "Hỏi chuỗi MedCare hiện có bán mỹ phẩm hay chỉ bán thuốc kê đơn.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi tiết cơ cấu SKU cần xem sau, chưa quan trọng bằng bản chất định giá Equity vs Enterprise Value."
          },
          {
            label: "Hỏi tuổi đời trung bình của dược sĩ trưởng tại 45 cửa hàng.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Nằm ở phần thẩm định nhân sự (HR DD), chưa định hình khung định giá."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung thẩm định M&A chuẩn Finance nên sắp xếp theo trình tự nào?",
        choices: [
          {
            label: "4 bước: (1) Chuẩn hóa EBITDA bền vững (Quality of Earnings), (2) Quy đổi giá chào sang Implied EV qua cầu nối Net Debt, (3) Định giá Synergy thực tế sau haircut & trừ chi phí tích hợp một lần, (4) Xác định Walk-away Equity Price vs phương án tự mở mới.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Trình tự thẩm định M&A chuẩn ngân hàng đầu tư / quỹ đầu tư tư nhân: QoE → EV Bridge → Synergy Haircut → Walk-away Price."
          },
          {
            label: "Lấy giá chào 340 tỷ chia cho doanh thu để xem P/S có dưới 1,0x hay không.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Bội số P/S bỏ qua cấu trúc biên lợi nhuận, giá thuê mặt bằng thực tế và đòn bẩy nợ vay."
          },
          {
            label: "Chỉ đánh giá độ nhận diện thương hiệu MedCare tại miền Trung.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Thiếu hoàn toàn định lượng tài chính và ngưỡng trần 8,5x của Hội đồng đầu tư."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Trong phòng dữ liệu (Data Room), bạn ưu tiên mở khóa báo cáo nào trước?",
        choices: [
          {
            label: "Báo cáo Quality of Earnings (các khoản one-off, thuê mặt bằng bên liên quan) và Bảng cân đối kế toán (Nợ vay chịu lãi & Tiền mặt).",
            isCorrect: true,
            dataUnlocked: "ex1",
            feedback: "Tuyệt vời! Exhibit 1 đã mở khóa vào hồ sơ — cho thấy điều chỉnh thuê mặt bằng gia đình (-5 tỷ) và Net Debt = 80 tỷ."
          },
          {
            label: "Lịch sử biến động tỷ giá EUR/VND 3 năm gần nhất.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "MedCare là chuỗi nhà thuốc nội địa tại miền Trung, tỷ giá EUR không phải biến số cốt lõi."
          },
          {
            label: "Danh sách giải thưởng nội bộ nhân viên xuất sắc năm qua.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không có giá trị định lượng tài chính."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Tính toán: MedCare có EBITDA báo cáo = 42 tỷ (+3 tỷ thưởng one-off của chủ cũ, −5 tỷ thuê 5 mặt bằng gia đình theo giá thị trường), Total Debt = 100 tỷ, Cash = 20 tỷ. Bên bán hứa synergy +10 tỷ, nhưng thẩm định chỉ xác nhận +4 tỷ/năm bền vững kèm 14 tỷ chi phí tích hợp IT một lần. Với trần EV/EBITDA tối đa 8,5x, giá chào 340 tỷ tương ứng bội số bao nhiêu và Walk-away Equity Price tối đa là bao nhiêu?",
        choices: [
          {
            label: "Normalized EBITDA = 40 tỷ; Net Debt = 80 tỷ → Implied EV đang chào = 420 tỷ (10,5x). Sau synergy (+4 tỷ → 44 tỷ EBITDA) và trừ 14 tỷ tích hợp, Walk-away Equity Price tối đa chỉ là 280 tỷ (bên bán đòi đắt hơn 60 tỷ!).",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Chính xác tuyệt đối! Max EV = 8,5 × 44 = 374 tỷ; trừ 14 tỷ tích hợp còn 360 tỷ trả cho thương vụ; trừ Net Debt 80 tỷ → Max Equity Value = 280 tỷ."
          },
          {
            label: "Giá chào 340 tỷ / 42 tỷ = 8,1x (rẻ hơn trần 8,5x); cộng synergy 10 tỷ cho phép trả tối đa 442 tỷ Equity.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Mắc cùng lúc 3 lỗi: quên cộng Net Debt 80 tỷ vào EV, quên chuẩn hóa EBITDA về 40 tỷ, và nhận 100% synergy bánh vẽ của bên bán."
          },
          {
            label: "Max EV = 8,5 × 44 = 374 tỷ; trừ 14 tỷ tích hợp = 360 tỷ → Walk-away Equity Price là 360 tỷ, mua được giá 340 tỷ.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Bạn quên bước cuối của cầu nối EV → Equity: phải trừ tiếp Net Debt 80 tỷ (= 280 tỷ), không thể trả 340 tỷ cho cổ đông khi còn gánh 80 tỷ nợ ròng!"
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp tài chính cốt lõi báo cáo lên Hội đồng đầu tư VitaGroup:",
        choices: [
          {
            label: "Mức chào Equity 340 tỷ thực chất ép VitaGroup trả 420 tỷ Enterprise Value (10,5x EBITDA chuẩn hóa) — vượt xa giá trị hợp lý có kiểm soát rủi ro là 280 tỷ Equity (chênh 60 tỷ, tương đương +21,4% quá đắt).",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Tổng hợp cực kỳ đanh thép: bóc trần lớp vỏ 340 tỷ thực chất là thương vụ 420 tỷ (10,5x) vượt trần kỷ luật."
          },
          {
            label: "Thương vụ rất hời vì nhà thuốc nào cũng tăng trưởng đều và có tiền mặt 20 tỷ.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "20 tỷ tiền mặt chỉ bù được 1/5 trong tổng 100 tỷ nợ vay — Net Debt vẫn còn +80 tỷ."
          },
          {
            label: "Cứ mua với giá 340 tỷ rồi cắt lương dược sĩ 20% để bù phần chênh lệch.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Cắt lương dược sĩ dẫn đến chảy máu nhân sự và mất khách hàng cốt lõi ngay sau khi tiếp quản."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Chiến lược đàm phán và quyết định cuối cùng cho VitaGroup:",
        choices: [
          {
            label: "KHÔNG chốt ở mức 340 tỷ. Đưa đề nghị tối đa 265–280 tỷ Equity Value (kèm 20% thanh toán trả chậm theo earn-out năm 2 & khóa hợp đồng thuê 5 mặt bằng gia đình dài hạn); nếu bên bán không nhượng bộ, rút lui và mở mới (greenfield) tại miền Trung.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Đúng chuẩn bản lĩnh Finance M&A: giữ kỷ luật Walk-away 280 tỷ, dùng Earn-out khóa rủi ro synergy và khóa hợp đồng thuê bên liên quan."
          },
          {
            label: "Chốt nhanh ở 335 tỷ để lấy thị phần trước đối thủ rồi tính sau.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Trả vượt trần Walk-away 55 tỷ phá hủy giá trị cổ đông (Value Destroyer)."
          },
          {
            label: "Yêu cầu chủ cũ xóa toàn bộ 100 tỷ nợ vay ngân hàng miễn phí dù vẫn giữ giá 340 tỷ.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không khả thi với ngân hàng cho vay bên thứ 3 và không thay thế được phương pháp định giá chuẩn EV."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Từ chối mức giá chào 340 tỷ Equity Value; phản đề xuất tối đa 265–280 tỷ (gắn 20% trả chậm theo earn-out đạt synergy và ký cố định hợp đồng thuê 5 mặt bằng bên liên quan), hoặc chuyển sang tự mở mới tại miền Trung.",
      reasoning: [
        "Normalized EBITDA thực tế = 42 + 3 (one-off) − 5 (chênh lệch thuê mặt bằng gia đình) = 40 tỷ đồng.",
        "Net Debt = 100 − 20 = 80 tỷ → giá chào 340 tỷ Equity tương đương Implied EV = 420 tỷ (10,5x Normalized EBITDA).",
        "Sau synergy khả thi (+4 tỷ → 44 tỷ) và trừ 14 tỷ chi phí tích hợp, Max EV ở trần 8,5x là 360 tỷ ròng → Walk-away Equity Price = 360 − 80 = 280 tỷ."
      ],
      risks: [
        "Chủ cũ có thể nâng giá thuê 5 mặt bằng gia đình ngay sau khi hết hạn hợp đồng nếu không ràng buộc trước khi đóng giao dịch (Closing Condition).",
        "Rủi ro mất dược sĩ chủ chốt và chậm đồng bộ tồn kho thuốc làm tiêu tốn thêm vốn lưu động."
      ]
    },
    intentReveal: {
      skillTested: "Thành thạo cầu nối EV = Equity Value + Net Debt, chuẩn hóa EBITDA (Quality of Earnings) và chiết khấu synergy thực tế để chốt giá trần Walk-away.",
      commonTrap: "Lấy giá chào cổ phần (340 tỷ) chia trực tiếp cho EBITDA báo cáo (42 tỷ) ra 8,1x rồi kết luận rẻ hơn trần 8,5x! Ngoài ra, nhiều ứng viên cộng đủ 10 tỷ synergy do bên bán vẽ mà quên trừ chi phí tích hợp 14 tỷ và Net Debt 80 tỷ.",
      whyAlternativesFail: "Trả 340 tỷ Equity đồng nghĩa bỏ ra 420 tỷ EV (cộng thêm 14 tỷ tích hợp = 434 tỷ) cho 44 tỷ EBITDA — bội số thực gần 9,9x, phá vỡ kỷ luật hoàn vốn của VitaGroup."
    },
    en: {
      industry: "Finance · M&A / Valuation",
      difficulty: "Advanced",
      title: "VitaGroup: Evaluating the MedCare Pharmacy Acquisition",
      hook: "Master the EV-to-Equity Value bridge, family-lease EBITDA normalization, and walk-away pricing discipline.",
      prompt: "VitaGroup (180 retail stores in Southern Vietnam) is evaluating a 100% acquisition of MedCare (45 pharmacies in Central Vietnam). MedCare's founder is asking 340B VND for 100% Equity Value. VitaGroup's investment committee enforces a strict cap of 8.5x EV/EBITDA (including verified Year 2 synergies). How should you value and advise on this deal?",
      exhibits: {
        ex1: {
          type: "table",
          title: "Exhibit 1 — MedCare Quality of Earnings & Balance Sheet",
          headers: ["Financial Item", "Amount (B VND)", "Due Diligence Finding"],
          rows: [
            ["Reported LTM EBITDA", "42B", "Unadjusted for related-party / one-offs"],
            ["Founder one-off personal bonus", "+3B", "Non-recurring post-acquisition"],
            ["Market rent adjustment (5 family stores)", "−5B", "Currently leased 5B/yr below market rate"],
            ["Total Interest-Bearing Debt", "100B", "Assumed by acquirer"],
            ["Unrestricted Cash", "20B", "On balance sheet"]
          ]
        }
      },
      steps: [
        {
          stage: "clarify",
          prompt: "When the seller quotes 340B VND, which technical distinction must you clarify first?",
          choices: [
            {
              label: "Confirm that 340B VND is Equity Value (buyer still assumes Net Debt) rather than Enterprise Value (cash-free, debt-free), and verify the 8.5x cap applies to Enterprise Value.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Text-book M&A discipline. Confusing Equity Value with Enterprise Value is one of the fastest ways to fail a finance case."
            },
            {
              label: "Ask whether MedCare sells cosmetics alongside prescription drugs.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Product mix matters operationally later, not before confirming valuation basis."
            },
            {
              label: "Ask for the average tenure of store pharmacists across the 45 branches.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Important during HR diligence, but not the primary framing question."
            }
          ]
        },
        {
          stage: "structure",
          prompt: "Select the institutional M&A valuation sequence:",
          choices: [
            {
              label: "Four steps: (1) Normalize sustainable EBITDA (QoE), (2) Bridge Equity ask to Implied EV via Net Debt, (3) Haircut synergies & deduct one-time integration cost, (4) Derive Walk-away Equity Price vs. greenfield alternative.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Clean PE/IB sequence: Quality of Earnings → EV Bridge → Synergy Haircut → Walk-Away Threshold."
            },
            {
              label: "Divide 340B VND by annual sales and approve if Price/Sales is below 1.0x.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Revenue multiples ignore margin structure, lease normalization, and debt burden."
            },
            {
              label: "Focus strictly on MedCare's regional brand awareness.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Lacks quantitative valuation rigor against the 8.5x hurdle."
            }
          ]
        },
        {
          stage: "data",
          prompt: "Which Data Room package unlocks the core valuation inputs?",
          choices: [
            {
              label: "Quality of Earnings adjustments (one-offs, related-party leases) alongside Balance Sheet Debt and Cash.",
              isCorrect: true,
              dataUnlocked: "ex1",
              feedback: "Exhibit 1 unlocked in your Dossier — exposing the −5B VND lease adjustment and 80B VND Net Debt."
            },
            {
              label: "Three-year historical EUR/VND exchange rate volatility.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "MedCare operates domestically in VND; EUR rates are irrelevant noise."
            },
            {
              label: "Annual employee-of-the-year award lists.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Does not inform EV or EBITDA."
            }
          ]
        },
        {
          stage: "analysis",
          prompt: "MedCare reports 42B VND EBITDA (+3B one-off founder expense, −5B market rent adjustment), 100B Debt, and 20B Cash. Seller pitches +10B synergies, but DD verifies only +4B/yr recurring plus 14B one-time IT integration cost. At a max 8.5x EV/EBITDA cap, what is the Implied EV multiple of the 340B ask and your max Walk-away Equity Price?",
          choices: [
            {
              label: "Normalized EBITDA = 40B; Net Debt = 80B → Implied EV at ask = 420B (10.5x). With +4B net synergy (44B EBITDA) less 14B integration cost, Walk-away Equity Price is capped at 280B VND (ask is 60B overpriced!).",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Exact valuation math: Max EV = 8.5 × 44 = 374B; less 14B integration = 360B net deal EV; less 80B Net Debt = 280B max Equity Value."
            },
            {
              label: "340B / 42B = 8.1x (< 8.5x cap), and adding 10B synergies supports up to 442B Equity.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Three simultaneous errors: omits 80B Net Debt, skips EBITDA normalization to 40B, and credits 100% of unverified seller synergies."
            },
            {
              label: "Max EV = 8.5 × 44 = 374B less 14B integration = 360B → Walk-away Equity Price is 360B, so 340B works.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Missed the final bridge step: subtracting 80B Net Debt from 360B gives 280B Equity, not 360B."
            }
          ]
        },
        {
          stage: "synthesis",
          prompt: "Formulate your headline finding for VitaGroup's Investment Committee:",
          choices: [
            {
              label: "The 340B Equity headline actually prices MedCare at 420B EV (10.5x normalized EBITDA) — 60B VND (+21.4%) above our disciplined 280B Equity walk-away ceiling.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Crisp synthesis stripping away headline price illusion."
            },
            {
              label: "Pharmacies are defensive and MedCare holds 20B Cash, making 340B attractive.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "20B Cash is offset by 100B Debt, leaving 80B Net Debt."
            },
            {
              label: "Pay 340B and cut pharmacist pay by 20% post-close to close the valuation gap.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Cutting clinical staff triggers attrition and collapses store sales."
            }
          ]
        },
        {
          stage: "recommend",
          prompt: "Choose your final negotiation and capital-allocation recommendation:",
          choices: [
            {
              label: "Decline 340B VND. Counter at 265–280B Equity Value with 20% deferred earn-out tied to Year 2 synergy realization and long-term locked leases on the 5 family stores; if rejected, walk away and expand via greenfield rollout.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Institutional-grade recommendation protecting shareholder discipline and closing related-party lease risk."
            },
            {
              label: "Close at 335B immediately to lock out competitors.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Overpaying 55B above walk-away destroys acquisition IRR."
            },
            {
              label: "Ask the founder to forgive 100B of bank debt for free while keeping the 340B Equity price.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Unrealistic with third-party bank lenders and fails to reflect true cash-free/debt-free EV."
            }
          ]
        }
      ],
      finalAnswer: {
        recommendation: "Walk away from the 340B VND asking price; counter at a maximum 265–280B VND Equity Value with a 20% synergy-linked earn-out and locked market leases on the 5 family-owned stores, or pursue greenfield store openings instead.",
        reasoning: [
          "Normalized EBITDA stands at 40B VND (42B reported + 3B one-off expense − 5B below-market family rent adjustment).",
          "With 80B VND Net Debt (100B Debt − 20B Cash), the 340B Equity ask implies 420B EV (10.5x normalized EBITDA).",
          "At an 8.5x cap on 44B post-synergy EBITDA (374B EV) minus 14B integration cost (360B) and 80B Net Debt, true Walk-away Equity Value is 280B VND."
        ],
        risks: [
          "Related-party landlords could hike rents sharply if not locked into multi-year contracts as a closing condition.",
          "ERP/POS integration delays or pharmacist turnover could erode even the conservative 4B synergy target."
        ]
      },
      intentReveal: {
        skillTested: "Enterprise Value vs. Equity Value bridging, Quality of Earnings normalization, and disciplined walk-away valuation.",
        commonTrap: "Dividing Equity price (340B) directly by unadjusted EBITDA (42B) to get 8.1x — missing 80B Net Debt, −5B hidden market rent, and 14B integration CapEx.",
        whyAlternativesFail: "Paying 340B Equity means committing 420B EV (+14B integration = 434B) for 44B EBITDA (~9.9x all-in), breaching investment hurdle rates."
      }
    }
  },
  {
    id: "fin-02",
    code: "FIN-02",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Finance · Báo cáo Tài chính & Cash Flow",
    difficulty: "Trung bình",
    lang: "vi",
    title: "VinaVolt: Lợi nhuận tăng 25% nhưng cạn tiền mặt trả lương",
    hook: "Giải mã liên kết 3 báo cáo tài chính (P&L – Balance Sheet – Cash Flow) và bẫy Cash Conversion Cycle.",
    prompt: "Công ty phân phối thiết bị điện công nghiệp B2B VinaVolt vừa công bố kết quả kinh doanh tăng trưởng rực rỡ: Doanh thu từ 800 tỷ lên 1.000 tỷ (+25%), Lợi nhuận sau thuế (Net Income) từ 40 tỷ lên 50 tỷ (+25%). Tuy nhiên, tài khoản tiền mặt cạn kiệt khiến CFO phải vay khẩn cấp lãi suất 14%/năm để trả lương và thanh toán nhà cung cấp. Tại sao và phải xử lý thế nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1 — Trích yếu P&L & Vốn lưu động (tỷ đồng · Quy ước 360 ngày/năm)",
        headers: ["Khoản mục", "Năm trước", "Năm nay", "Biến động"],
        rows: [
          ["Doanh thu thuần (Revenue)", "800", "1.000", "+200 (+25%)"],
          ["Giá vốn hàng bán (COGS)", "540", "720", "+180"],
          ["Lợi nhuận sau thuế (Net Income)", "40", "50", "+10 (+25%)"],
          ["Khấu hao (Depreciation)", "14", "15", "+1"],
          ["Phải thu khách hàng (AR)", "120", "240", "+120 (+100%)"],
          ["Hàng tồn kho (Inventory)", "150", "230", "+80 (+53%)"],
          ["Phải trả nhà cung cấp (AP)", "90", "110", "+20 (+22%)"],
          ["Đầu tư TSCĐ (CapEx)", "18", "25", "+7"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Khi thấy Net Income tăng +25% nhưng doanh nghiệp hết tiền mặt trả lương, bạn hỏi rõ điều gì trước?",
        choices: [
          {
            label: "Tình trạng tiền mặt cạn kiệt là do dòng tiền kinh doanh (Operating Cash Flow / Vốn lưu động) bị âm hay do công ty vừa chi khoản lớn cho đầu tư TSCĐ (CapEx) / trả cổ tức / trả nợ gốc?",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Chính xác! Chia ngay bài toán theo 3 dòng của Báo cáo Lưu chuyển tiền tệ: CFO (hoạt động) – CFI (đầu tư) – CFF (tài chính)."
          },
          {
            label: "Hỏi bộ phận Marketing chạy quảng cáo Facebook hay Google nhiều hơn trong năm qua.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không chạm tới bản chất chênh lệch giữa lợi nhuận kế toán và dòng tiền thực tế."
          },
          {
            label: "Hỏi văn phòng công ty có thuê thêm tầng lầu mới hay không.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi phí thuê văn phòng đã nằm trong P&L (nếu tăng nhiều thì Net Income đã giảm chứ không tăng +25%)."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung chẩn đoán chuẩn cho tình trạng 'Lãi trên giấy nhưng thiếu tiền mặt':",
        choices: [
          {
            label: "3 chặng: (1) Lập cầu nối Net Income → Operating Cash Flow & Free Cash Flow qua biến động NWC, (2) Phân rã Chu kỳ chuyển hóa tiền mặt (CCC = DSO + DIO − DPO) so với năm trước, (3) Định lượng lượng tiền mặt giải phóng khi đưa DSO/DIO về chuẩn cũ.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Cấu trúc chuẩn CFO: bóc từ dòng tiền kế toán sang từng ngày công nợ và hàng tồn kho."
          },
          {
            label: "Chỉ xem bảng P&L tìm cách tăng giá bán thêm 5%.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Nếu vẫn nới công nợ 90 ngày, tăng doanh thu/giá bán trên giấy chỉ càng làm thiếu tiền mặt nặng hơn!"
          },
          {
            label: "Kiểm tra xem kế toán có cộng nhầm thuế GTGT vào doanh thu không.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Bỏ qua chẩn đoán cốt lõi về Vốn lưu động (Working Capital) khi quy mô doanh thu tăng nhanh."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn yêu cầu mở bộ số liệu tài chính nào để truy tìm điểm chảy máu tiền mặt?",
        choices: [
          {
            label: "Trích yếu P&L (Revenue, COGS, Net Income, Khấu hao) cùng biến động AR, Hàng tồn kho, AP và CapEx qua 2 năm.",
            isCorrect: true,
            dataUnlocked: "ex1",
            feedback: "Chính xác! Exhibit 1 đã mở vào hồ sơ — cho thấy AR tăng gấp đôi (+120 tỷ) và tồn kho tăng +80 tỷ dù doanh thu chỉ tăng +25%."
          },
          {
            label: "Bảng chấm công tăng ca của nhân viên kho vận.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không giải thích được sự thâm hụt hàng trăm tỷ đồng dòng tiền."
          },
          {
            label: "Danh sách mã cổ phiếu đối thủ niêm yết trên sàn HOSE.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Dữ liệu bên ngoài, không giúp giải bài toán nội tại của VinaVolt."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ số liệu năm nay (Net Income = +50 tỷ, Khấu hao = +15 tỷ; AR tăng +120 tỷ, Inventory tăng +80 tỷ, AP tăng +20 tỷ; CapEx = 25 tỷ; Revenue = 1.000 tỷ, COGS = 720 tỷ — quy ước 360 ngày): Operating Cash Flow (OCF) và Chu kỳ chuyển hóa tiền mặt (CCC) năm nay là bao nhiêu?",
        choices: [
          {
            label: "ΔNWC hút +180 tỷ → OCF = −115 tỷ (FCF = −140 tỷ). CCC vọt từ 94 ngày lên 146,4 ngày (DSO tăng 54 → 86,4 ngày; DIO 100 → 115 ngày; DPO giảm 60 → 55 ngày).",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Chuẩn xác tuyệt đối! OCF = 50 + 15 − (120 + 80 − 20) = −115 tỷ. DSO = 240/1000×360 = 86,4; DIO = 230/720×360 = 115; DPO = 110/720×360 = 55 → CCC = 146,4 ngày."
          },
          {
            label: "OCF = Net Income (50) + Khấu hao (15) = +65 tỷ; công ty thiếu tiền do CapEx 25 tỷ.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Bạn quên hoàn toàn phần trừ biến động Vốn lưu động (ΔNWC = +180 tỷ), yếu tố nuốt sạch dòng tiền."
          },
          {
            label: "OCF = −180 tỷ vì lấy ΔNWC làm dòng tiền và bỏ qua Net Income + Khấu hao.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Phải cộng lại Net Income (+50) và Khấu hao không tiền mặt (+15) trước khi trừ ΔNWC (+180) → ra −115 tỷ."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Đâu là nguyên nhân gốc rễ tạo ra nghịch lý '+25% lợi nhuận nhưng OCF âm −115 tỷ'?",
        choices: [
          {
            label: "Tăng trưởng doanh thu +25% đến từ việc nới lỏng kỷ luật thương mại: DSO tăng vọt +32,4 ngày (từ 54 lên 86,4 ngày — Sales cho khách nợ 90 ngày để chạy chỉ tiêu doanh số) và ôm thêm 15 ngày tồn kho chậm luân chuyển, hút 180 tỷ tiền mặt.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Chẩn đoán chuẩn CFO: chỉ ra tăng trưởng kém chất lượng (tài trợ cho tăng trưởng bằng công nợ kéo dài và tồn kho ứ đọng)."
          },
          {
            label: "Do biên lợi nhuận gộp năm nay giảm nhẹ từ 32,5% xuống 28%.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Dù biên gộp giảm nhẹ, Net Income vẫn đạt +50 tỷ (+25%) — không phải thủ phạm gây thâm hụt 115 tỷ tiền mặt."
          },
          {
            label: "Do khấu hao 15 tỷ quá nhỏ so với doanh thu 1.000 tỷ.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Khấu hao là chi phí phi tiền mặt, không trực tiếp gây ra dòng tiền âm."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Kế hoạch hành động giúp VinaVolt thoát nợ vay nóng 14% ngay trong 2 quý tới mà không cần bóp nghẹt tăng trưởng:",
        choices: [
          {
            label: "Đưa DSO về lại 54 ngày (AR = 150 tỷ, giải phóng 90 tỷ) & DIO về 100 ngày (Inventory = 200 tỷ, giải phóng 30 tỷ) → mở khóa ngay 120 tỷ tiền mặt bằng cách: (1) chuyển thưởng KPI Sales sang theo tiền thực thu (Cash Collected), (2) thu hồi nợ quá hạn & chiết khấu thanh toán sớm, (3) thanh lý tồn kho >90 ngày.",
            isCorrect: true,
            dataUnlocked: null,
            feedback: "Xuất sắc! Phép tính mở khóa vốn lưu động chính xác (90 + 30 = 120 tỷ) đủ trả dứt điểm nợ khẩn cấp 14%."
          },
          {
            label: "Xin vay thêm trái phiếu doanh nghiệp kỳ hạn 3 năm lãi suất 13% để tiếp tục cho khách hàng nợ 90 ngày.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Dùng nợ dài hạn đắt đỏ để tài trợ cho khách hàng chiếm dụng vốn là lãng phí chi phí vốn."
          },
          {
            label: "Dừng bán hàng hoàn toàn trong 6 tháng cho tới khi thu hết nợ cũ.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Đóng băng bán hàng làm mất thị phần vào tay đối thủ và gãy định phí vận hành."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Tái cơ cấu ngay kỷ luật Vốn lưu động để đưa DSO từ 86,4 về 54 ngày và DIO từ 115 về 100 ngày — giải phóng ngay 120 tỷ tiền mặt nhằm tất toán khoản vay nóng 14%, đồng thời đổi KPI Sales sang gắn với tiền thực thu.",
      reasoning: [
        "Dù Net Income tăng +25% lên 50 tỷ (+15 tỷ khấu hao), ΔNWC tăng vọt +180 tỷ (AR +120, Inventory +80, AP +20) kéo Operating Cash Flow âm −115 tỷ và FCF âm −140 tỷ.",
        "Chu kỳ tiền mặt (CCC) giãn từ 94 lên 146,4 ngày (+52,4 ngày), chủ yếu do Sales nới hạn nợ đẩy DSO từ 54 lên 86,4 ngày.",
        "Khôi phục DSO = 54 ngày (AR mục tiêu 150 tỷ) giải phóng 90 tỷ; DIO = 100 ngày (Inventory mục tiêu 200 tỷ) giải phóng 30 tỷ — tổng cộng 120 tỷ tiền mặt nội sinh."
      ],
      risks: [
        "Siết hạn công nợ quá đột ngột có thể làm rơi một số đại lý cấp 1; cần áp dụng cơ chế chiết khấu thanh toán sớm (early-payment discount) theo bậc thay vì cắt thẳng tay.",
        "Kiểm tra chất lượng khoản phải thu quá hạn >90 ngày để trích lập dự phòng nợ xấu trung thực."
      ]
    },
    intentReveal: {
      skillTested: "Đọc thông suốt 3 báo cáo tài chính (P&L → Balance Sheet → Cash Flow) và tính Chu kỳ chuyển hóa tiền mặt (CCC = DSO + DIO − DPO) để quy đổi ngày công nợ thành tiền mặt giải phóng.",
      commonTrap: "Nhìn doanh thu và Net Income tăng +25% nên vội nghĩ công ty khỏe mạnh, hoặc tính OCF = Net Income + Depreciation (+65 tỷ) mà bỏ qua ΔNWC hút mất 180 tỷ tiền mặt.",
      whyAlternativesFail: "Giải pháp vay thêm nợ để bù đắp dòng tiền âm chỉ che lấp triệu chứng; doanh nghiệp tăng trưởng càng nhanh sẽ càng phá sản nhanh nếu CCC tiếp tục phình lên 146+ ngày."
    },
    en: {
      industry: "Finance · Financial Statements & Cash Flow",
      difficulty: "Intermediate",
      title: "VinaVolt: Net Income Up 25% Yet Out of Cash for Payroll",
      hook: "Trace the 3-statement linkage (P&L – Balance Sheet – Cash Flow) and fix a bloated Cash Conversion Cycle.",
      prompt: "VinaVolt, a B2B industrial electrical distributor, just reported strong P&L growth: Revenue climbed from 800B to 1,000B VND (+25%) and Net Income rose from 40B to 50B VND (+25%). Yet cash balances are exhausted and the CFO had to tap an emergency 14% short-term credit line to cover payroll and supplier bills. Why did this happen, and how do you fix it?",
      exhibits: {
        ex1: {
          type: "table",
          title: "Exhibit 1 — P&L & Working Capital Summary (B VND · 360-day convention)",
          headers: ["Line Item", "Prior Year", "Current Year", "YoY Change"],
          rows: [
            ["Net Revenue", "800", "1,000", "+200 (+25%)"],
            ["COGS", "540", "720", "+180"],
            ["Net Income", "40", "50", "+10 (+25%)"],
            ["Depreciation", "14", "15", "+1"],
            ["Accounts Receivable (AR)", "120", "240", "+120 (+100%)"],
            ["Inventory", "150", "230", "+80 (+53%)"],
            ["Accounts Payable (AP)", "90", "110", "+20 (+22%)"],
            ["CapEx", "18", "25", "+7"]
          ]
        }
      },
      steps: [
        {
          stage: "clarify",
          prompt: "Faced with +25% Net Income alongside a cash crunch, which diagnostic question comes first?",
          choices: [
            {
              label: "Verify whether the cash shortfall stems from negative Operating Cash Flow (working capital drain) or from large investing/financing outflows (CapEx, dividends, debt repayment).",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Spot on — cleanly splits the Cash Flow Statement into Operating, Investing, and Financing buckets."
            },
            {
              label: "Ask whether Marketing shifted spend from Facebook to Google Ads.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Does not explain why accounting profit diverges sharply from cash balances."
            },
            {
              label: "Ask if the company leased an extra office floor.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Rent increases hit P&L expenses directly and would compress Net Income."
            }
          ]
        },
        {
          stage: "structure",
          prompt: "Select the CFO-grade diagnostic structure for a 'Profitable on paper, broke in cash' problem:",
          choices: [
            {
              label: "Three steps: (1) Bridge Net Income → OCF and FCF via ΔNWC, (2) Decompose Cash Conversion Cycle (CCC = DSO + DIO − DPO) YoY, (3) Quantify cash unlocked by restoring prior DSO/DIO discipline.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Rigorous cash diagnostic framework linking accounting statements directly to working-capital levers."
            },
            {
              label: "Look strictly at the P&L to see if prices can be raised 5%.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Pushing higher sales on lax 90-day credit terms only deepens the cash deficit."
            },
            {
              label: "Check whether accounting misclassified VAT inside revenue.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Misses the structural working-capital drain typical of aggressive B2B credit growth."
            }
          ]
        },
        {
          stage: "data",
          prompt: "Which financial data pack pinpoints the exact cash leak?",
          choices: [
            {
              label: "P&L drivers (Revenue, COGS, Net Income, Depreciation) together with Balance Sheet changes in AR, Inventory, AP, and CapEx.",
              isCorrect: true,
              dataUnlocked: "ex1",
              feedback: "Unlocked Exhibit 1 in your Dossier — revealing AR doubled (+120B) while sales grew only +25%."
            },
            {
              label: "Overtime timesheets from warehouse forklift operators.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Cannot explain a >100B VND liquidity swing."
            },
            {
              label: "Stock ticker multiples of listed competitors on HOSE.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "External market pricing does not explain VinaVolt's internal cash burn."
            }
          ]
        },
        {
          stage: "analysis",
          prompt: "Using Current Year numbers (Net Income +50B, Dep +15B; ΔAR +120B, ΔInv +80B, ΔAP +20B; CapEx 25B; Revenue 1,000B, COGS 720B; 360-day basis): calculate Operating Cash Flow (OCF) and the new Cash Conversion Cycle (CCC).",
          choices: [
            {
              label: "ΔNWC drains +180B → OCF = −115B (FCF = −140B). CCC stretched from 94 days to 146.4 days (DSO jumped 54 → 86.4d; DIO 100 → 115d; DPO fell 60 → 55d).",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Exact 3-statement math: OCF = 50 + 15 − (120 + 80 − 20) = −115B. DSO = 86.4, DIO = 115, DPO = 55 → CCC = 146.4 days."
            },
            {
              label: "OCF = Net Income (50) + Depreciation (15) = +65B; cash shortage is driven by 25B CapEx.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Omits ΔNWC (+180B cash outflow), completely inverting OCF from −115B to +65B."
            },
            {
              label: "OCF = −180B because ΔNWC equals cash flow directly.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "You must add Net Income (+50B) and non-cash Depreciation (+15B) before subtracting ΔNWC (+180B) → −115B."
            }
          ]
        },
        {
          stage: "synthesis",
          prompt: "What is the root cause behind '+25% Net Income yet −115B OCF'?",
          choices: [
            {
              label: "Top-line growth was bought via loose trade credit: DSO jumped +32.4 days (54 → 86.4d as Sales offered 90-day credit to hit quotas) while slow inventory added +15 days, locking up 180B VND in cash.",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Sharp executive synthesis identifying low-quality, credit-funded revenue expansion."
            },
            {
              label: "Gross margin compressed slightly from 32.5% to 28%.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Despite slight margin compression, Net Income still rose +25% — it did not cause −115B OCF."
            },
            {
              label: "Depreciation of 15B VND is too small relative to 1,000B revenue.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Depreciation is a non-cash add-back and does not drive cash deficits."
            }
          ]
        },
        {
          stage: "recommend",
          prompt: "Select the highest-impact turnaround plan to pay down the 14% emergency credit line within 2 quarters:",
          choices: [
            {
              label: "Restore DSO to 54d (target AR = 150B → frees 90B) and DIO to 100d (target Inv = 200B → frees 30B), unlocking 120B VND cash by: (1) tying sales incentives to Cash Collected, (2) tiered early-pay discounts & strict collections, and (3) liquidating aged inventory (>90d).",
              isCorrect: true,
              dataUnlocked: null,
              feedback: "Exact working-capital math (90B + 30B = 120B cash unlocked) eliminating emergency debt without halting growth."
            },
            {
              label: "Issue 3-year corporate bonds at 13% to keep funding 90-day customer credit.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Borrowing expensive debt to subsidize slow-paying customers destroys economic profit."
            },
            {
              label: "Freeze all sales for 6 months until existing receivables are collected.",
              isCorrect: false,
              dataUnlocked: null,
              feedback: "Halting sales surrenders market share and leaves fixed overhead unabsorbed."
            }
          ]
        }
      ],
      finalAnswer: {
        recommendation: "Enforce working-capital discipline to bring DSO from 86.4 down to 54 days and DIO from 115 to 100 days — unlocking 120B VND in internal cash to retire the 14% emergency loan while linking sales bonuses to Cash Collected.",
        reasoning: [
          "While Net Income grew +25% to 50B VND (+15B depreciation), ΔNWC surged by +180B (AR +120, Inv +80, AP +20), driving OCF to −115B VND and FCF to −140B VND.",
          "Cash Conversion Cycle expanded by +52.4 days (94 → 146.4d), led by DSO ballooning from 54 to 86.4 days.",
          "Restoring 54-day DSO (150B AR) frees 90B VND and restoring 100-day DIO (200B Inv) frees 30B VND — unlocking 120B VND internally."
        ],
        risks: [
          "Abruptly cutting dealer credit can trigger churn; roll out tiered early-payment incentives alongside overdue caps.",
          "Audit AR >90 days immediately to assess bad-debt provisioning."
        ]
      },
      intentReveal: {
        skillTested: "Connecting P&L, Balance Sheet, and Cash Flow Statement via OCF = NI + D&A − ΔNWC and translating DSO/DIO day targets into cash freed.",
        commonTrap: "Assuming +25% Net Income equals healthy cash generation, or computing OCF = NI + Depreciation (+65B) while ignoring the 180B working-capital drain.",
        whyAlternativesFail: "Financing a bloated 146.4-day CCC with long-term debt only masks the leak — faster growth accelerates insolvency."
      }
    }
  }
);

window.CASE_INTERVIEWS.push(
  {
    id: "gen-03",
    code: "GEN-03",
    track: "general",
    subtrack: "general",
    industry: "Thời trang / Retail",
    difficulty: "Trung bình",
    lang: "vi",
    title: "LumaWear — Doanh thu giảm 6.7% dù lượng đơn tăng +16%",
    hook: "Lưu lượng khách & số đơn tăng mạnh nhưng doanh thu và lợi nhuận cùng giảm; CEO tính cắt 10% giá bán toàn hệ thống.",
    prompt: "LumaWear là chuỗi thời trang công sở & casual với 42 cửa hàng tại Hà Nội & TP.HCM cùng kênh sàn TMĐT. Năm N, doanh thu giảm từ 540 tỷ xuống 504 tỷ VND (-6.7% YoY), trong khi lưu lượng khách vào cửa hàng tăng +5% và tổng số đơn toàn hệ thống tăng +16% (từ 500k lên 580k đơn). CEO nghi nhân viên chốt đơn yếu đi hoặc đối thủ phá giá nên đề xuất giảm giá 10% đồng loạt toàn hệ thống. Bạn tư vấn thế nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Doanh thu & Biên đóng góp (CM) theo sản phẩm và kênh",
        headers: ["Dòng sản phẩm / Kênh", "Năm N-1 (Đơn / DT / CM)", "Năm N (Đơn / DT / CM)", "CM% / AOV"],
        rows: [
          ["Công sở (Blazer/Quần âu) — Offline", "200k / 360 tỷ / 205.2 tỷ", "130k / 234 tỷ / 133.4 tỷ", "CM 57% · AOV 1.80M"],
          ["Casual (Basic/Áo thun) — Offline", "200k / 120 tỷ / 44.4 tỷ", "150k / 90 tỷ / 33.3 tỷ", "CM 37% · AOV 0.60M"],
          ["Casual — Sàn TMĐT & Livestream", "100k / 60 tỷ / 12.0 tỷ", "300k / 180 tỷ / 36.0 tỷ", "CM 20% · AOV 0.60M"],
          ["Tổng hợp toàn công ty", "500k / 540 tỷ / 261.6 tỷ", "580k / 504 tỷ / 202.7 tỷ", "AOV 1.08M -> 0.87M"]
        ],
        note: "Công sở có GM 65%, phí kênh Offline 8% -> CM 57%. Casual có GM 45%: Offline trừ 8% phí kênh -> CM 37%; TMĐT trừ 25% (phí sàn + ship + voucher + hoàn) -> CM 20%."
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Kinh tế đơn hàng Casual TMĐT & Tác động giảm giá 10%",
        headers: ["Chỉ tiêu trên 1 đơn Casual TMĐT", "Giá hiện tại (600k)", "Kịch bản CEO giảm 10% (540k)", "Chênh lệch"],
        rows: [
          ["Doanh thu thuần / đơn", "600,000đ", "540,000đ", "-60,000đ (-10%)"],
          ["Giá vốn hàng bán (COGS)", "-330,000đ", "-330,000đ", "Không đổi"],
          ["Phí sàn + ship + xử lý đơn cố định", "-150,000đ", "-150,000đ", "Không đổi theo đơn"],
          ["Contribution Margin (CM/đơn)", "+120,000đ (20.0%)", "+60,000đ (11.1%)", "Giảm 50% CM/đơn"]
        ],
        note: "Trên 300k đơn Casual TMĐT, nếu cắt 10% giá bán mà COGS & phí cố định theo đơn giữ nguyên, CM giảm phân nửa -> cần gấp đôi sản lượng (+100%) mới giữ nguyên lợi nhuận."
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Trước khi đi sâu vào bảng số liệu, câu hỏi Clarify nào giúp bạn định hướng đúng ngay từ phút đầu?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận mục tiêu CEO là phục hồi lợi nhuận đóng góp & doanh thu bền vững (không chạy doanh số ảo), đồng thời làm rõ sự sụt giảm đến từ giá bán, sản lượng từng dòng hay cơ cấu kênh?",
            isCorrect: true,
            feedback: "Chuẩn xác. Mục tiêu thật là lợi nhuận đóng góp bền vững, và cần tách biệt Price vs Volume vs Product/Channel Mix trước khi ra quyết định giảm giá."
          },
          {
            label: "Hỏi xem đối thủ nào đang chạy quảng cáo mạnh nhất trên TikTok Shop.",
            isCorrect: false,
            feedback: "Hơi vội. Nếu chưa biết sản phẩm nào của chính LumaWear đang sụt giảm, phân tích đối thủ dễ lệch trọng tâm."
          },
          {
            label: "Đề nghị xin KPI thưởng doanh số của nhân viên bán hàng 42 cửa hàng.",
            isCorrect: false,
            feedback: "Bạn đang chấp nhận sẵn giả thuyết chủ quan của CEO ('nhân viên chốt đơn yếu') khi chưa kiểm chứng dữ liệu."
          },
          {
            label: "Hỏi ngân sách mở thêm 10 cửa hàng mới trong năm tới.",
            isCorrect: false,
            feedback: "Không liên quan tới chẩn đoán nguyên nhân doanh thu hiện tại giảm dù đơn tăng."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung phân tích MECE nào giải thích chính xác nhất nghịch lý 'lượng đơn tăng +16% nhưng doanh thu giảm -6.7%'?",
        exhibit: null,
        choices: [
          {
            label: "Tách nhân sự bán hàng thành Ca sáng vs Ca tối.",
            isCorrect: false,
            feedback: "Bỏ sót động lực lớn nhất là Product Mix và Channel Economics."
          },
          {
            label: "Phân rã Doanh thu = Số đơn × AOV trên 2 trục MECE: (1) Cơ cấu Sản phẩm (Công sở giá cao vs Casual giá thấp) & (2) Cơ cấu Kênh (Offline vs TMĐT) cùng Biên đóng góp ròng (CM), sau đó kiểm tra độ nhạy khi giảm giá 10%.",
            isCorrect: true,
            feedback: "Cấu trúc sắc bén: cô lập chính xác hiệu ứng pha loãng AOV (Mix Shift) và chi phí biến đổi theo kênh."
          },
          {
            label: "Chỉ kiểm tra tỷ lệ chuyển đổi (Conversion Rate) tại quầy thu ngân.",
            isCorrect: false,
            feedback: "Conversion thấp không giải thích tại sao tổng số đơn toàn hệ thống vẫn tăng +16%."
          },
          {
            label: "Lập ma trận SWOT tổng quan ngành thời trang Việt Nam.",
            isCorrect: false,
            feedback: "SWOT quá chung chung, không giúp tính được nguyên nhân sụt -36 tỷ doanh thu."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Ở bước xin dữ liệu, bộ dữ liệu nào giúp bạn bóc trần ngay nghịch lý 'đơn tăng nhưng doanh thu & lợi nhuận tụt'?",
        exhibit: null,
        choices: [
          {
            label: "Xin số lượng followers trên fanpage của LumaWear trong 12 tháng qua.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Followers là vanity metric, không giải thích được gap doanh thu và biên lợi nhuận."
          },
          {
            label: "Xin phân rã Số đơn, Doanh thu, AOV, GM% và Phí kênh theo từng dòng sản phẩm (Công sở vs Casual) & Kênh (Offline vs TMĐT) kèm cấu trúc kinh tế đơn hàng nếu giảm giá 10%.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Tuyệt vời! Bạn đã mở khóa Exhibit 1 & Exhibit 2 về Product/Channel Mix và unit economics."
          },
          {
            label: "Xin hợp đồng thuê mặt bằng của 5 cửa hàng lớn nhất.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Tiền thuê là chi phí cố định, không giải thích được nguyên nhân doanh thu gộp giảm 36 tỷ."
          },
          {
            label: "Xin lịch sử nhập vải từ nhà cung cấp Trung Quốc.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chưa giải thích được dịch chuyển sản lượng giữa hàng Công sở và hàng Casual."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & 2, nhận định định lượng nào phản ánh đúng bản chất vấn đề của LumaWear và đề xuất giảm giá 10%?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Contribution Margin (Tỷ VND): Năm N-1 vs Năm N",
          unit: "tỷ VND",
          labels: ["Công sở Offline", "Casual Offline", "Casual TMĐT", "Tổng CM"],
          series: [
            { name: "Năm N-1", data: [205.2, 44.4, 12.0, 261.6] },
            { name: "Năm N", data: [133.4, 33.3, 36.0, 202.7] }
          ]
        },
        choices: [
          {
            label: "Đơn Casual TMĐT tăng gấp 3 (+200k đơn) nên LumaWear nên chuyển toàn bộ sang bán online giá rẻ.",
            isCorrect: false,
            feedback: "Bẫy doanh số ảo: CM của Casual TMĐT chỉ 20%, tăng thêm +24 tỷ CM nhưng không bù nổi -71.8 tỷ CM mất từ nhóm Công sở."
          },
          {
            label: "Mỗi cửa hàng giảm 15% nhân viên là đủ bù lại mức giảm 58.9 tỷ CM.",
            isCorrect: false,
            feedback: "Không giải quyết vấn đề sụt cầu Công sở và chi phí sàn TMĐT cao."
          },
          {
            label: "Doanh thu tụt vì nhóm Công sở (AOV 1.80M, CM 57%) mất 70k đơn (-126 tỷ DT, -71.8 tỷ CM), làm AOV chung giảm từ 1.08M xuống 0.87M dù Casual TMĐT tăng mạnh. Giảm giá 10% sẽ cắt đôi CM/đơn Casual TMĐT (120k -> 60k), đòi hỏi +100% sản lượng chỉ để hòa vốn.",
            isCorrect: true,
            feedback: "Chính xác tuyệt đối! Mix shift mất nhóm biên cao Công sở + hiệu ứng giảm 50% CM/đơn khi giảm giá 10% là đòn kép phá hủy lợi nhuận."
          },
          {
            label: "Giảm giá 10% chỉ làm giảm doanh thu 10%, sản lượng chỉ cần tăng +11% là hòa vốn lợi nhuận.",
            isCorrect: false,
            feedback: "Nhầm lẫn giữa Doanh thu và Contribution Margin: COGS và phí cố định trên đơn không giảm khi giảm giá bán."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Tổng hợp theo mô hình So-What trước khi trình bày với CEO?",
        exhibit: null,
        choices: [
          {
            label: "Giảm giá 10% đồng loạt không cứu được doanh thu mà sẽ đốt nửa lợi nhuận biên trên kênh TMĐT; gốc rễ nằm ở việc mất 35% sản lượng Công sở (CM 57%) và tăng trưởng lệch sang hàng Casual TMĐT (CM 20%).",
            isCorrect: true,
            feedback: "Thông điệp sắc gọn, trực diện bác bỏ đề xuất sai và chỉ ra đúng hai đòn bẩy lợi nhuận."
          },
          {
            label: "Khách hàng Việt Nam không còn mặc đồ công sở nữa nên công ty cần bỏ hẳn dòng Công sở.",
            isCorrect: false,
            feedback: "Kết luận thái quá khi chưa thử cải tiến dòng Công sở hiện đại (smart-casual / co giãn) hoặc B2B."
          },
          {
            label: "Lưu lượng khách offline tăng +5% chứng tỏ đội bán hàng thực sự làm việc kém.",
            isCorrect: false,
            feedback: "Khách vào xem đồ Casual nhiều hơn không có nghĩa nhân viên chốt đơn kém — sai nhân quả."
          },
          {
            label: "Nên đóng ngay kênh TMĐT để quay về thuần offline như Năm N-1.",
            isCorrect: false,
            feedback: "Kênh TMĐT vẫn tạo +36 tỷ CM dương; chỉ cần nâng AOV và sửa cấu trúc đơn chứ không phải đóng bỏ."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Khuyến nghị hành động hoàn chỉnh theo Pyramid Principle gửi CEO LumaWear?",
        exhibit: null,
        choices: [
          {
            label: "Giữ nguyên kế hoạch giảm giá 10% trên sàn TMĐT trong 6 tháng để đẩy thêm 300k đơn lấy thị phần.",
            isCorrect: false,
            feedback: "Tiếp tục phá hủy biên lợi nhuận và tạo thói quen chờ giảm giá cho khách."
          },
          {
            label: "Phủ quyết giảm giá 10% đại trà; thay vào đó: (1) Ra mắt dòng Công sở 'Smart-Stretch' + gói đồng phục B2B để kéo lại +40k đơn Công sở (+72 tỷ DT, +41 tỷ CM); (2) Đẩy combo 2–3 áo trên TMĐT nâng AOV từ 600k lên 900k (pha loãng phí ship/xử lý đơn từ 25% xuống ~17%); (3) Chỉ xả tồn theo SKU chậm bằng flash-sale.",
            isCorrect: true,
            feedback: "Khuyến nghị đầy đủ, định lượng rõ nguồn đóng góp CM và chặn được hai rủi ro thương hiệu & unit economics."
          },
          {
            label: "Sa thải 30% nhân viên cửa hàng và tăng hoa hồng livestream.",
            isCorrect: false,
            feedback: "Tăng livestream hoa hồng cao càng đẩy mạnh mix Casual TMĐT biên thấp."
          },
          {
            label: "Tăng giá toàn bộ áo Casual thêm 20% mà không đổi sản phẩm.",
            isCorrect: false,
            feedback: "Áo basic có độ co giãn giá cao, tăng giá đơn thuần sẽ khiến mất đơn hàng loạt."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Phủ quyết phương án giảm giá 10% toàn hệ thống; tập trung phục hồi sản lượng Công sở biên cao (+40k đơn -> +41 tỷ CM) và nâng AOV Casual TMĐT từ 600k lên 900k bằng chiến lược combo.",
      reasoning: [
        "Tổng đơn tăng +16% nhưng sản lượng Công sở (AOV 1.8M, CM 57%) tụt -35% (-70k đơn, mất 126 tỷ DT & 71.8 tỷ CM), làm AOV bình quân rơi từ 1.08M xuống 0.87M.",
        "Trên Casual TMĐT (CM 20% = 120k/đơn), giảm giá 10% không làm giảm COGS (330k) và phí sàn/ship theo đơn (150k), khiến CM/đơn rơi một nửa còn 60k -> cần +100% sản lượng mới hòa vốn.",
        "Gom đơn thành combo 2-3 áo kéo AOV lên 900k giúp chia loãng phí vận chuyển/xử lý đơn, cải thiện CM% TMĐT lên ~28% mà không cần phá giá."
      ],
      risks: [
        "Độ trễ sản xuất BST Công sở Smart-Stretch: giải quyết bằng pilot trước tại 12 cửa hàng flagship trước khi phủ 42 điểm.",
        "Khách quen mua giá rẻ trên livestream có thể phản ứng khi bỏ voucher lẻ: thay bằng ưu đãi freeship cho giỏ >= 850k."
      ]
    },
    intentReveal: {
      skillTested: "Product & Channel Mix Analysis + Price-Cut Contribution Margin Breakeven.",
      commonTrap: "Nhìn số đơn (+16%) và footfall (+5%) mà tưởng cầu tăng trưởng khỏe, rồi dùng công thức giảm giá ngây thơ dựa trên Gross Margin thay vì Contribution Margin sau phí kênh cố định theo đơn.",
      whyAlternativesFail: "Giảm giá 10% đánh thẳng vào đáy lợi nhuận của kênh TMĐT (vốn có chi phí ship & xử lý đơn tính trên đầu đơn chứ không giảm theo % giá), còn đóng kênh TMĐT sẽ vứt đi +36 tỷ CM dương."
    }
  },
  {
    id: "gen-04",
    code: "GEN-04",
    track: "general",
    subtrack: "general",
    industry: "Food Delivery / Tech Platform",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "BếpNhanh — GMV tăng +40% nhưng Lỗ EBITDA gấp 4 lần",
    hook: "Sàn giao đồ ăn đạt 1,400 tỷ GMV (+40% YoY) với AOV giữ nguyên 100k, nhưng EBITDA lao dốc từ -30 tỷ xuống -120 tỷ VND.",
    prompt: "BếpNhanh là nền tảng giao đồ ăn đứng #3 tại Việt Nam. Năm N, GMV tăng +40% từ 1,000 tỷ lên 1,400 tỷ VND (số đơn từ 10 triệu lên 14 triệu đơn, AOV bình quân không đổi ở mức 100,000đ/đơn). Tuy nhiên lỗ EBITDA phình gấp 4 lần, từ -30 tỷ lên -120 tỷ VND. Quỹ đầu tư Series C yêu cầu phải đạt hòa vốn Contribution Margin trong 6 tháng tới. Gốc rễ vấn đề ở đâu?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Kinh tế đơn hàng bình quân (Year N-1 vs Year N)",
        headers: ["Chỉ tiêu (VND / đơn)", "Năm N-1 (10M đơn)", "Năm N (14M đơn)", "Chênh lệch"],
        rows: [
          ["AOV (Giá trị giỏ hàng)", "100,000đ", "100,000đ", "0đ"],
          ["Hoa hồng nhà hàng (18% -> 17%)", "+18,000đ", "+17,000đ", "-1,000đ"],
          ["Phí giao hàng thu của khách", "+14,000đ", "+12,000đ", "-2,000đ"],
          ["Tổng Doanh thu sàn / đơn", "32,000đ", "29,000đ", "-3,000đ"],
          ["Trả tài xế (Driver Payout)", "-17,000đ", "-19,000đ", "-2,000đ"],
          ["Khuyến mãi/Voucher sàn bù", "-9,000đ", "-10,000đ", "-1,000đ"],
          ["Thanh toán & CSKH/Hoàn hủy", "-5,000đ", "-5,000đ", "0đ"],
          ["Contribution Margin (CM/đơn)", "+1,000đ (+10 tỷ)", "-5,000đ (-70 tỷ)", "-6,000đ (-80 tỷ CM)"],
          ["Fixed Tech & Ops (Tỷ VND)", "40 tỷ", "50 tỷ", "+10 tỷ"],
          ["EBITDA toàn công ty", "-30 tỷ", "-120 tỷ", "-90 tỷ"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Phân rã 14M đơn Năm N theo 3 phân khúc giỏ hàng & khu vực",
        headers: ["Phân khúc (Số đơn / AOV)", "Doanh thu sàn/đơn", "Chi phí biến đổi/đơn", "CM/đơn & Tổng CM"],
        rows: [
          ["Nhóm A: Nội thành giỏ >=120k (6M đơn · 150k)", "37,500đ (25.5k + 12k)", "28,500đ (17k + 6.5k + 5k)", "+9,000đ/đơn -> +54 tỷ"],
          ["Nhóm B: Cận biên 80–119k (4M đơn · 90k)", "27,300đ (15.3k + 12k)", "33,300đ (18k + 10.3k + 5k)", "-6,000đ/đơn -> -24 tỷ"],
          ["Nhóm C: Vùng ven & Săn mã <50k (4M đơn · 35k)", "18,000đ (6.0k + 12k)", "43,000đ (23k + 15k + 5k)", "-25,000đ/đơn -> -100 tỷ"],
          ["Tổng cộng 14M đơn (AOV BQ 100k)", "29,000đ", "34,000đ", "-5,000đ -> -70 tỷ CM"]
        ],
        note: "AOV bình quân = (6x150 + 4x90 + 4x35) / 14 = 1,400 / 14 = 100k. Tổng CM = +54 - 24 - 100 = -70 tỷ."
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Đứng trước yêu cầu khẩn của nhà đầu tư Series C, câu hỏi Clarify nào quan trọng nhất?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận điều kiện bắt buộc: nhà đầu tư yêu cầu hòa vốn Contribution Margin (trước Fixed Tech/Ops 50 tỷ) trong 6 tháng — đồng nghĩa có chấp nhận cắt GMV/đơn hàng lỗ để cứu CM dương không?",
            isCorrect: true,
            feedback: "Rất chuẩn. Trong giai đoạn siết vốn, phải làm rõ đánh đổi giữa tăng trưởng GMV ngắn hạn với mục tiêu bắt buộc là CM >= 0."
          },
          {
            label: "Hỏi xem ứng dụng BếpNhanh được viết bằng React Native hay Flutter.",
            isCorrect: false,
            feedback: "Chi tiết công nghệ không quyết định cấu trúc doanh thu/chi phí từng đơn."
          },
          {
            label: "Hỏi mức lương trung bình của kỹ sư phần mềm ở Hà Nội.",
            isCorrect: false,
            feedback: "Fixed Tech chỉ tăng +10 tỷ (từ 40 -> 50 tỷ), trong khi CM sụt tới -80 tỷ (+10 tỷ xuống -70 tỷ)."
          },
          {
            label: "Hỏi số lượng màu sắc áo đồng phục của tài xế.",
            isCorrect: false,
            feedback: "Không có tác động đến EBITDA."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung cấu trúc nào giúp cô lập nhanh nhất -80 tỷ CM bị mất từ +10 tỷ xuống -70 tỷ?",
        exhibit: null,
        choices: [
          {
            label: "Phân tích chiến dịch PR thương hiệu trên báo chí.",
            isCorrect: false,
            feedback: "Thiếu góc nhìn kinh tế đơn vị (Unit Economics)."
          },
          {
            label: "Mổ xẻ Unit Economics/đơn: [Hoa hồng + Phí ship thu] trừ [Trả tài xế + Voucher + Thanh toán/CSKH], sau đó phân rã sâu theo phân khúc Giá trị giỏ hàng (AOV) × Khoảng cách giao để tìm các cụm đơn đốt tiền.",
            isCorrect: true,
            feedback: "Chuẩn MECE: AOV trung bình không đổi (100k) thường che giấu phân bổ hai đầu (lãi ở đơn to nội thành, lỗ nặng ở đơn nhỏ ngoại thành)."
          },
          {
            label: "Chỉ tính tỷ lệ tăng lương tối thiểu của nhân viên văn phòng.",
            isCorrect: false,
            feedback: "Không chạm tới biến động chi phí biến đổi trên 14 triệu đơn."
          },
          {
            label: "So sánh tỷ giá USD/VND trong 2 năm qua.",
            isCorrect: false,
            feedback: "Giao đồ ăn thu & chi hoàn toàn bằng VND."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn sẽ yêu cầu dữ liệu nào để tìm ra đúng các 'hố đen' đang kéo CM xuống -5,000đ/đơn?",
        exhibit: null,
        choices: [
          {
            label: "Xin số lượt tải app trên iOS và Android theo từng tuần.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Số lượt tải không cho biết đơn nào đang có lãi hoặc lỗ."
          },
          {
            label: "Xin bảng P&L theo đơn vị (Unit Economics) Năm N-1 vs N, và phân rã 14 triệu đơn Năm N theo quy mô giỏ hàng (AOV) & khu vực giao (Nội thành vs Vùng ven).",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 cho thấy rõ bức tranh lệch pha đằng sau con số AOV 100k."
          },
          {
            label: "Xin danh sách món ăn bán chạy nhất buổi tối thứ Bảy.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Quá chi tiết ở mức SKU món ăn trước khi biết cấu trúc giỏ hàng."
          },
          {
            label: "Xin giá thuê trụ sở chính trong 3 năm tới.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi phí cố định văn phòng chỉ là phần nhỏ so với lỗ CM -70 tỷ."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, tính toán và xác định nguyên nhân gốc lớn nhất gây lỗ -120 tỷ EBITDA?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Contribution Margin Năm N theo phân khúc (Tỷ VND)",
          unit: "tỷ VND",
          labels: ["Nhóm A (Nội thành >=120k)", "Nhóm B (Cận biên)", "Nhóm C (Vùng ven <50k)", "Tổng CM"],
          series: [
            { name: "CM (Tỷ VND)", data: [54, -24, -100, -70] }
          ]
        },
        choices: [
          {
            label: "Fixed Tech tăng +10 tỷ là nguyên nhân chính làm lỗ tăng từ -30 tỷ lên -120 tỷ.",
            isCorrect: false,
            feedback: "Fixed tăng +10 tỷ chỉ chiếm 11% mức tăng lỗ; phần còn lại (-80 tỷ) đến từ CM đảo chiều."
          },
          {
            label: "AOV không đổi (100k) nhưng ẩn sau đó là Nhóm C vùng ven giỏ 35k (4M đơn) đang lỗ -25,000đ/đơn -> đốt -100 tỷ VND (vì hoa hồng chỉ thu 6k trong khi phí tài xế 23k + voucher 15k), thổi bay toàn bộ +54 tỷ lãi đóng góp của Nhóm A.",
            isCorrect: true,
            feedback: "Tuyệt đối chính xác! Mở rộng +4M đơn chủ yếu rơi vào nhóm giỏ nhỏ vùng ven trợ giá nặng, tạo hiệu ứng 'tăng trưởng âm giá trị' (negative scale)."
          },
          {
            label: "Nên giảm hoa hồng xuống 10% cho tất cả nhà hàng để tăng số đơn lên 20 triệu.",
            isCorrect: false,
            feedback: "CM đang âm -5,000đ/đơn; tăng lên 20 triệu đơn mà không sửa kinh tế đơn hàng chỉ làm lỗ tăng thêm."
          },
          {
            label: "Cả 3 nhóm A, B, C đều đang lỗ như nhau ở mức -5,000đ/đơn.",
            isCorrect: false,
            feedback: "Sai: Nhóm A nội thành giỏ >=120k thực tế đang sinh lãi +9,000đ/đơn (+54 tỷ)."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis chuẩn mực để thuyết phục Founder từ bỏ mục tiêu GMV ảo trước thềm Series C?",
        exhibit: null,
        choices: [
          {
            label: "Tăng trưởng +40% GMV của BếpNhanh là tăng trưởng mua bằng tiền trợ giá: 4 triệu đơn săn mã vùng ven lỗ -100 tỷ đang xóa sạch +54 tỷ lãi lõi của 6 triệu đơn nội thành; cắt bỏ đơn dưới ngưỡng sẽ lập tức giúp CM dương.",
            isCorrect: true,
            feedback: "So-what cực mạnh: chỉ thẳng phép cộng (+54 - 24 - 100 = -70 tỷ) để chứng minh 'thu hẹp đúng chỗ = cứu sống lợi nhuận'."
          },
          {
            label: "BếpNhanh nên tạm ngừng toàn bộ ứng dụng tại Việt Nam trong 6 tháng để viết lại code.",
            isCorrect: false,
            feedback: "Đóng cửa hệ thống làm mất hoàn toàn nhóm khách A đang sinh +54 tỷ."
          },
          {
            label: "Phải gọi gấp thêm 200 tỷ tiền mặt để tiếp tục trợ giá đánh bại đối thủ #1 và #2.",
            isCorrect: false,
            feedback: "Quỹ đầu tư đã ra điều kiện CM >= 0; tiếp tục đốt tiền là bất khả thi."
          },
          {
            label: "Chuyển toàn bộ tài xế sang đi xe đạp để tiết kiệm tiền xăng.",
            isCorrect: false,
            feedback: "Thiếu tính thực tế vận hành ở quy mô 14 triệu đơn và khoảng cách giao vùng ven."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Lộ trình 6 tháng đưa Contribution Margin từ -70 tỷ về >= 0 theo Pyramid Principle?",
        exhibit: null,
        choices: [
          {
            label: "Cắt toàn bộ ngân sách voucher trên cả 3 nhóm và giữ nguyên phí ship 12k.",
            isCorrect: false,
            feedback: "Cắt trắng voucher trên Nhóm A nội thành làm sụt mạnh tần suất đặt hàng của nhóm khách nuôi sống sàn."
          },
          {
            label: "(1) Chặn lỗ Nhóm C: áp dụng giỏ tối thiểu 80,000đ để được freeship/voucher + phụ phí khoảng cách >4 km (loại bỏ ~80–90 tỷ lỗ từ đơn săn mã <50k); (2) Đưa Nhóm B về hòa vốn bằng Platform Fee +2,000đ/đơn & đồng tài trợ voucher từ nhà hàng; (3) Giữ & gom đơn (batching) cho Nhóm A để tăng CM lên >+11k/đơn -> Đưa tổng CM đạt dương (+40 đến +60 tỷ) dù GMV giảm nhẹ.",
            isCorrect: true,
            feedback: "Lộ trình hành động sắc bén, đo lường được tác động trực tiếp lên từng biến trong công thức CM để thuyết phục nhà đầu tư Series C."
          },
          {
            label: "Sa thải 50% đội Tech để giảm Fixed Cost từ 50 tỷ xuống 25 tỷ.",
            isCorrect: false,
            feedback: "Cắt Fixed Cost không đưa được CM (-70 tỷ) về mức >= 0 theo yêu cầu nhà đầu tư."
          },
          {
            label: "Chuyển sang giao bưu kiện đường dài thay vì đồ ăn.",
            isCorrect: false,
            feedback: "Đổi mô hình kinh doanh hoàn toàn trong 6 tháng là thiếu khả thi."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Chuyển trọng tâm từ GMV sang Unit Economics: chặn lỗ Nhóm C bằng ngưỡng giỏ >=80k & phụ phí khoảng cách, chuyển phí dịch vụ + đồng tài trợ nhà hàng cho Nhóm B, và dồn nguồn lực batching giữ chân Nhóm A nội thành.",
      reasoning: [
        "Đằng sau mức AOV bình quân 100k không đổi là sự phân hóa cực lớn: 6M đơn Nhóm A (AOV 150k) lãi +54 tỷ, trong khi 4M đơn Nhóm C vùng ven giỏ 35k lỗ -25k/đơn (-100 tỷ).",
        "Cắt bỏ phần lớn đơn săn mã <80k giúp xóa ngay gần 90–100 tỷ CM âm mà vẫn giữ được cốt lõi khách hàng giá trị cao.",
        "Thu thêm Platform Fee +2k–3k/đơn và yêu cầu nhà hàng đồng tài trợ 50% voucher đưa Nhóm B từ -6k/đơn lên điểm hòa vốn hoặc lãi nhẹ."
      ],
      risks: [
        "GMV danh nghĩa sẽ giảm 20–25% khi loại bỏ đơn rác săn mã: cần truyền thông trước với cổ đông rằng GMV giảm nhưng CM chuyển từ -70 tỷ lên dương.",
        "Tài xế thiếu cuốc vùng ven giờ thấp điểm: giữ tỷ lệ gắn kết tài xế tại nội thành bằng thuật toán gom 2 đơn/chuyến."
      ]
    },
    intentReveal: {
      skillTested: "Marketplace Unit Economics, Cohort/Basket Segmentation & Average Fallacy.",
      commonTrap: "Thấy AOV trung bình không đổi (100k) và GMV +40% nên nghĩ cấu trúc đơn hàng vẫn như cũ, chỉ lo cắt chi phí cố định 50 tỷ mà bỏ qua khoản đốt -100 tỷ ở phân khúc giỏ nhỏ.",
      whyAlternativesFail: "Cắt chi phí cố định chỉ giảm được tối đa vài chục tỷ và làm tê liệt sản phẩm, trong khi tiếp tục tăng quy mô với CM -5,000đ/đơn chỉ tăng tốc đốt tiền."
    }
  },
  {
    id: "fin-03",
    code: "FIN-03",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Sản xuất Đồ uống / CapEx",
    difficulty: "Trung bình",
    lang: "vi",
    title: "AquaViet — Thẩm định dự án Dây chuyền Tự động 120 tỷ",
    hook: "Kỹ thuật báo cáo 'ROI 30%/năm, hoàn vốn 3.3 năm', nhưng CFO nghi ngờ dự án phá hủy giá trị sau khi tính NWC, thuế & WACC 11%.",
    prompt: "Ban Kỹ thuật công ty đồ uống AquaViet đề xuất đầu tư 120 tỷ VND thay thế khâu đóng gói thủ công bằng dây chuyền tự động (vòng đời 5 năm, giá trị thanh lý 0, khấu hao đường thẳng 24 tỷ/năm). Họ tính: 'Dự án tiết kiệm EBITDA trung bình 36 tỷ/năm -> ROI = 36/120 = 30%, hoàn vốn chỉ 3.3 năm — đề nghị duyệt gấp!'. Tuy nhiên CFO lưu ý dự án cần tăng Vốn lưu động ròng (NWC) 15 tỷ ở Năm 0 (thu hồi Năm 5), thuế TNDN 20%, WACC 11% và bảo trì tăng về cuối vòng đời. Bạn đánh giá dự án này thế nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Thông số tài chính & Giả định thẩm định",
        headers: ["Khoản mục", "Giá trị", "Ghi chú tài chính"],
        rows: [
          ["CapEx dây chuyền (Năm 0)", "120 tỷ VND", "Khấu hao đường thẳng 5 năm = 24 tỷ/năm"],
          ["Tăng NWC (Phụ tùng & Tồn kho dự phòng)", "15 tỷ VND (Năm 0)", "Thu hồi nguyên vẹn +15 tỷ vào cuối Năm 5"],
          ["Thuế suất TNDN (CIT)", "20%", "Lá chắn thuế khấu hao = 24 × 20% = 4.8 tỷ/năm"],
          ["Chi phí sử dụng vốn bình quân (WACC)", "11.0% / năm", "Hệ số chiết khấu Năm 1..5: 1.11^t"],
          ["Lịch EBITDA tiết kiệm thực tế (sau bảo trì)", "[34, 39, 39, 34, 34] tỷ", "Trung bình = 36 tỷ/năm (Năm 4-5 tăng bảo trì)"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Bảng quy đổi FCF & So sánh độ nhạy Kịch bản Bất lợi",
        headers: ["Chỉ tiêu (Tỷ VND)", "Năm 0", "Năm 1", "Năm 2", "Năm 3", "Năm 4", "Năm 5"],
        rows: [
          ["EBITDA tiết kiệm (Base)", "—", "34.0", "39.0", "39.0", "34.0", "34.0"],
          ["(-) Khấu hao (Dep)", "—", "-24.0", "-24.0", "-24.0", "-24.0", "-24.0"],
          ["(=) EBIT", "—", "10.0", "15.0", "15.0", "10.0", "10.0"],
          ["(-) Thuế TNDN 20%", "—", "-2.0", "-3.0", "-3.0", "-2.0", "-2.0"],
          ["(+) Cộng lại Khấu hao (OCF)", "—", "32.0", "36.0", "36.0", "32.0", "32.0"],
          ["CapEx & NWC", "-135.0", "0", "0", "0", "0", "+15.0"],
          ["Dòng tiền tự do (FCF Base)", "-135.0", "32.0", "36.0", "36.0", "32.0", "47.0"]
        ],
        note: "Kịch bản bất lợi (-20% sản lượng): EBITDA giảm 10 tỷ/năm -> FCF = [-135, 24, 28, 28, 24, 39]. Ngoài ra nếu đàm phán CapEx giảm xuống 100 tỷ, khấu hao = 20 tỷ -> FCF = [-115, 31.2, 35.2, 35.2, 31.2, 46.2]."
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Khi tiếp nhận đề xuất đầu tư CapEx từ khối Kỹ thuật, điểm Clarify nào là cốt lõi để bảo vệ kỷ luật vốn?",
        exhibit: null,
        choices: [
          {
            label: "Làm rõ mục tiêu thẩm định bằng dòng tiền tự do gia tăng (Incremental FCF) sau thuế, bao gồm NWC, giá trị thanh lý và chiết khấu tại WACC 11% của AquaViet — không dựa vào ROI kế toán trước thuế.",
            isCorrect: true,
            feedback: "Chính xác! ROI dựa trên EBITDA trước thuế bỏ qua 3 yếu tố sống còn: NWC, thuế sau lá chắn khấu hao và giá trị thời gian của tiền."
          },
          {
            label: "Hỏi tên nhà cung cấp dây chuyền tự động đến từ Đức hay Nhật Bản.",
            isCorrect: false,
            feedback: "Xuất xứ máy không thay đổi công thức định giá FCF, dù liên quan tới đàm phán sau này."
          },
          {
            label: "Hỏi số lượng công nhân hiện tại đang làm việc ở nhà máy.",
            isCorrect: false,
            feedback: "Tiết kiệm chi phí nhân công đã được phản ánh trong phần EBITDA tiết kiệm gia tăng."
          },
          {
            label: "Hỏi màu sắc logo mới trên vỏ chai đồ uống.",
            isCorrect: false,
            feedback: "Không liên quan tới thẩm định CapEx dây chuyền đóng gói."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Chuỗi công thức chuẩn Corporate Finance để tính NPV dự án tự động hóa này?",
        exhibit: null,
        choices: [
          {
            label: "NPV = Tổng EBITDA 5 năm trừ 120 tỷ CapEx.",
            isCorrect: false,
            feedback: "Sai cả 3 điểm: thiếu NWC, thiếu thuế, và không chiết khấu về hiện tại tại WACC 11%."
          },
          {
            label: "(1) Tổng chi Năm 0 = CapEx + Tăng NWC; (2) OCF từng năm = EBITDA × (1 - Thuế) + Khấu hao × Thuế; (3) Cộng thu hồi NWC Năm 5 -> ra FCF; (4) Chiết khấu tại WACC 11% để tính NPV và kiểm tra kịch bản sản lượng giảm.",
            isCorrect: true,
            feedback: "Cấu trúc chuẩn mực tuyệt đối cho bài toán Capital Budgeting (Incremental FCF & Depreciation Tax Shield)."
          },
          {
            label: "Lấy Lợi nhuận sau thuế chia cho 120 tỷ để so với lãi suất gửi tiết kiệm ngân hàng.",
            isCorrect: false,
            feedback: "Lợi nhuận sau thuế đã trừ khấu hao (non-cash), khác với dòng tiền thực tế."
          },
          {
            label: "Chỉ tính hoàn vốn giản đơn không cần biết WACC.",
            isCorrect: false,
            feedback: "Simple payback bỏ qua chi phí cơ hội của vốn (11%/năm)."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần mở khóa những dữ liệu nào để bác bỏ hoặc xác nhận con số 'ROI 30%' của khối Kỹ thuật?",
        exhibit: null,
        choices: [
          {
            label: "Xin giá cổ phiếu của các hãng giải khát đối thủ trên sàn HOSE.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Giá cổ phiếu đối thủ không dùng để tính dòng tiền gia tăng nội bộ của dây chuyền."
          },
          {
            label: "Xin bảng thông số CapEx, tăng/thu hồi NWC, thuế suất, WACC và lịch dự báo EBITDA (kèm chi phí bảo trì) 5 năm quy đổi sang Incremental FCF & kịch bản bất lợi.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chuẩn xác! Exhibit 1 & Exhibit 2 cung cấp đủ toàn bộ dữ liệu để tính chính xác NPV."
          },
          {
            label: "Xin hóa đơn tiền điện 6 tháng gần nhất của khối văn phòng.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi phí văn phòng là sunk/overhead không đổi theo dây chuyền đóng gói."
          },
          {
            label: "Xin danh sách siêu thị bán sản phẩm AquaViet tại miền Trung.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phục vụ việc tính Incremental FCF của CapEx sản xuất."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Hãy tính NPV tại WACC 11% của kịch bản Base (FCF = [-135, 32, 36, 36, 32, 47]) và Kịch bản Bất lợi (-20% sản lượng)?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Dòng tiền tự do Base (Tỷ VND) theo năm",
          unit: "tỷ VND",
          labels: ["Năm 0", "Năm 1", "Năm 2", "Năm 3", "Năm 4", "Năm 5"],
          series: [
            { name: "FCF Base", data: [-135, 32, 36, 36, 32, 47] }
          ]
        },
        choices: [
          {
            label: "Tổng FCF vào là 32+36+36+32+47 = 183 tỷ, trừ 135 tỷ -> NPV dương +48.0 tỷ.",
            isCorrect: false,
            feedback: "Đây là dòng tiền chưa chiết khấu! Quên chia cho (1.11)^t biến dự án lỗ thành lãi +48 tỷ."
          },
          {
            label: "PV dòng tiền Base Năm 1–5 ~ 133.3 tỷ < Đầu tư 135.0 tỷ -> NPV Base = -1.7 tỷ (IRR ~10.6% < WACC 11%). Ở kịch bản bất lợi -20% sản lượng, NPV rơi sâu xuống -31.2 tỷ.",
            isCorrect: true,
            feedback: "Tính toán chuẩn xác! 28.8 + 29.2 + 26.3 + 21.1 + 27.9 = 133.34 tỷ; trừ 135 tỷ ra NPV = -1.66 tỷ (âm nhẹ ở Base và rủi ro âm rất nặng ở Downside)."
          },
          {
            label: "Khấu hao 24 tỷ/năm phải trừ luôn khỏi OCF khiến NPV = -90 tỷ.",
            isCorrect: false,
            feedback: "Khấu hao là chi phí không bằng tiền (non-cash), chỉ làm giảm thuế 4.8 tỷ/năm rồi phải cộng ngược vào OCF."
          },
          {
            label: "Vì không tính thuế nên NPV dương +25 tỷ.",
            isCorrect: false,
            feedback: "Dự án doanh nghiệp bắt buộc tính sau thuế TNDN 20%."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Tổng hợp 3 lỗ hổng trong cách tính của Ban Kỹ thuật để giải thích ngắn gọn cho HĐQT?",
        exhibit: null,
        choices: [
          {
            label: "Con số 'ROI 30% / hoàn vốn 3.3 năm' đánh giá sai do (1) bỏ sót 15 tỷ NWC chôn vốn Năm 0, (2) dùng EBITDA trước thuế thay vì FCF sau thuế 20%, và (3) bỏ qua WACC 11%. Thực tế NPV Base hơi âm (-1.7 tỷ) và lỗ -31.2 tỷ nếu sản lượng thấp hơn 20%.",
            isCorrect: true,
            feedback: "Tổng hợp xuất sắc: gọi tên đúng 3 lỗi sai kỹ thuật và quy về tác động giá trị cho cổ đông."
          },
          {
            label: "Dự án không có giá trị thanh lý Năm 5 nên không nên đầu tư bất kỳ máy móc nào.",
            isCorrect: false,
            feedback: "Giá trị thanh lý = 0 không phải nguyên nhân cấm đầu tư nếu dòng tiền hoạt động đủ bù đắp ở mức giá CapEx hợp lý hơn."
          },
          {
            label: "WACC 11% quá cao, CFO nên hạ WACC xuống 5% cho dự án dễ đậu.",
            isCorrect: false,
            feedback: "Thay đổi WACC để hợp thức hóa dự án vi phạm nguyên tắc kỷ luật tài chính."
          },
          {
            label: "Dự án tạo ra 183 tỷ tiền mặt nên chắc chắn có lợi cho công ty.",
            isCorrect: false,
            feedback: "Không chiết khấu đồng tiền tương lai sẽ luôn đánh giá quá cao các dự án thâm dụng vốn."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Quyết định đầu tư & Phương án đàm phán tối ưu trình HĐQT AquaViet?",
        exhibit: null,
        choices: [
          {
            label: "Phê duyệt nguyên trạng 120 tỷ vì -1.7 tỷ là con số nhỏ gần bằng 0.",
            isCorrect: false,
            feedback: "NPV âm với độ nhạy cực xấu (-31.2 tỷ khi giảm 20% sản lượng) không có biên an toàn (margin of safety)."
          },
          {
            label: "Không duyệt ở mức giá 120 tỷ; thay vào đó: (1) Đàm phán giảm CapEx trọn gói xuống <= 100–105 tỷ hoặc trả chậm theo tiến độ sản lượng (tại CapEx 100 tỷ, NPV đảo dương thành +15.4 tỷ); (2) Giảm NWC dự phòng bằng hợp đồng ký gửi phụ tùng (consignment); (3) Xem xét nâng cấp bán tự động chỉ ở khâu nút cổ chai nếu không ép được giá.",
            isCorrect: true,
            feedback: "Khuyến nghị đúng chất CFO: bảo vệ vốn trước giá đắt, nhưng mở lối đàm phán biến NPV từ -1.7 tỷ thành +15.4 tỷ thay vì chỉ nói 'Không'."
          },
          {
            label: "Vay thêm nợ ngân hàng lãi suất 13% để dự án trông có vẻ dùng ít vốn chủ hơn.",
            isCorrect: false,
            feedback: "Vay 13% đắt hơn WACC 11% không cải thiện chất lượng kinh tế của bản thân tài sản đầu tư."
          },
          {
            label: "Tăng giá bán nước uống gấp đôi để ép doanh thu của máy mới.",
            isCorrect: false,
            feedback: "Máy đóng gói chỉ tiết kiệm chi phí, không tạo quyền định giá bán lẻ gấp đôi trên thị trường cạnh tranh."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Từ chối đầu tư ở mức giá CapEx 120 tỷ (NPV -1.7 tỷ, rủi ro Downside -31.2 tỷ); yêu cầu đàm phán giảm CapEx <= 100–105 tỷ (NPV đạt +15.4 tỷ tại 100 tỷ) hoặc chuyển sang giải pháp bán tự động theo nút cổ chai.",
      reasoning: [
        "Đầu tư ban đầu thực tế là 135 tỷ (120 tỷ CapEx + 15 tỷ NWC), không phải 120 tỷ như báo cáo kỹ thuật.",
        "Dù đã cộng lại lá chắn thuế khấu hao (24 × 20% = 4.8 tỷ/năm), FCF [-135, 32, 36, 36, 32, 47] chiết khấu tại WACC 11% chỉ đạt PV = 133.34 tỷ -> NPV = -1.66 tỷ (IRR ~10.6% < 11%).",
        "Hạ CapEx xuống 100 tỷ giảm dòng chi Năm 0 (115 tỷ) và giữ dòng tiền mạnh -> NPV đảo dương +15.39 tỷ với biên an toàn tốt hơn."
      ],
      risks: [
        "Nếu nhà cung cấp không hạ giá CapEx: chạy đấu thầu thêm 2 nhà cung cấp hoặc thuê máy (operating lease) có cam kết SLA.",
        "Rủi ro bảo trì Năm 4-5 đội chi phí cao hơn dự kiến: buộc ràng hợp đồng bảo trì trọn gói (maintenance cap) 5 năm."
      ]
    },
    intentReveal: {
      skillTested: "Incremental Free Cash Flow (OCF = EBITDA(1-T) + Dep×T), NWC timing & Discounted NPV vs Accounting ROI Trap.",
      commonTrap: "Tin vào 'ROI kế toán 30%' hoặc quên cộng NWC Năm 0 (+15 tỷ) / quên chiết khấu tại WACC 11% khiến dự án âm NPV trông như đang sinh lời lớn.",
      whyAlternativesFail: "Bỏ chiết khấu hoặc nhầm khấu hao làm triệt tiêu tính thời gian của tiền; ngược lại từ chối thẳng thừng mà không đưa ra mức giá đàm phán mục tiêu (<= 100–105 tỷ) sẽ bỏ lỡ cơ hội tối ưu hóa CapEx."
    }
  },
  {
    id: "fin-04",
    code: "FIN-04",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Hạ tầng Nước sạch / M&A vs Greenfield",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "HydroPure — Build vs. Buy mở rộng 100,000 m³/ngày",
    hook: "Tự xây tốn 400 tỷ (ROIC 18%) nhưng mất 2 năm mới có tiền; mua lại tốn 500 tỷ (ROIC 14.4%) nhưng nhận dòng tiền ngay Năm 1.",
    prompt: "HydroPure cần bổ sung công suất 100,000 m³/ngày cấp nước cho KCN phía Bắc (khi chạy 100% công suất sẽ tạo FCF ổn định = 80 tỷ/năm sau thuế 20% & CapEx duy tu; lợi nhuận sau thuế NOPAT ổn định = 72 tỷ/năm). Có 2 lựa chọn: PA1 (Build): tự xây tốn 400 tỷ (Năm 0 chi 250 tỷ, Năm 1 chi 150 tỷ), mất 2 năm xây dựng & cấp phép -> Năm 3 mới đạt 75% công suất (FCF 60 tỷ), Năm 4–5 đạt 100% (80 tỷ). PA2 (Buy): mua ngay nhà máy 80k m³/ngày giá 450 tỷ + 50 tỷ nâng cấp lên 100k m³/ngày (chi ngay Năm 0 = 500 tỷ), chạy ngay Năm 1 đạt FCF 64 tỷ, Năm 2–5 đạt 80 tỷ. Với WACC = 10% và Terminal Value cuối Năm 5 = 80 / 0.10 = 800 tỷ, chọn phương án nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Dòng tiền tự do (Tỷ VND) & Hệ số chiết khấu WACC = 10%",
        headers: ["Chỉ tiêu (Tỷ VND)", "Năm 0", "Năm 1", "Năm 2", "Năm 3", "Năm 4", "Năm 5 (+TV 800)"],
        rows: [
          ["PA1 — Build (CapEx 400 tỷ)", "-250", "-150", "0", "+60", "+80", "+880 (80+800)"],
          ["PA2 — Buy + Upgrade (500 tỷ)", "-500", "+64", "+80", "+80", "+80", "+880 (80+800)"],
          ["Hệ số chiết khấu 1/(1.10)^t", "1.000", "0.909", "0.826", "0.751", "0.683", "0.621"]
        ],
        note: "PA1 có PV(CapEx) = -250 - 150/1.10 = -386.36 tỷ. Cả hai PA cùng đạt 100% công suất (80 tỷ FCF/năm) từ trước Năm 5 nên chung Terminal Value = 800 tỷ."
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Chỉ số tài chính bổ sung & Rủi ro thực thi",
        headers: ["Tiêu chí so sánh", "PA1: Tự xây (Build)", "PA2: Mua lại (Buy)", "Lưu ý thẩm định"],
        rows: [
          ["Tổng vốn đầu tư danh nghĩa", "400 tỷ", "500 tỷ (+100 tỷ)", "Build rẻ hơn trên giấy"],
          ["Steady-state ROIC (NOPAT 72B / Vốn)", "18.0% (72 / 400)", "14.4% (72 / 500)", "Build có % ROIC cao hơn"],
          ["Dòng tiền Năm 1 + Năm 2 cộng dồn", "0 tỷ (đang thi công)", "+144 tỷ (64 + 80)", "Buy hưởng lợi Time-to-Cash"],
          ["Độ nhạy nếu Build trễ thêm 1 năm", "NPV giảm ~ -55 tỷ", "Không ảnh hưởng", "Rủi ro giấy phép xả thải/KCN"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Với 2 lựa chọn khác nhau cả về số tiền đầu tư (400 tỷ vs 500 tỷ) và thời gian sinh lời, câu hỏi Clarify nào giúp chốt đúng tiêu chí ra quyết định?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận HydroPure ưu tiên tối đa hóa Giá trị hiện tại ròng tuyệt đối (NPV tại WACC 10%) và khả năng chiếm lĩnh khách hàng KCN sớm, chứ không tối ưu hóa mù quáng tỷ lệ % ROIC ổn định.",
            isCorrect: true,
            feedback: "Chuẩn M&A finance: khi so sánh các phương án loại trừ nhau (mutually exclusive) có quy mô và timing khác nhau, NPV là thước đo tối thượng, không phải % ROIC."
          },
          {
            label: "Hỏi xem màu sắc đường ống nước của nhà máy mục tiêu có mới không.",
            isCorrect: false,
            feedback: "Không phải câu hỏi tài chính mở đầu cốt lõi."
          },
          {
            label: "Hỏi xem công ty có sẵn 500 tỷ tiền mặt không và gạt ngay PA2 nếu phải vay.",
            isCorrect: false,
            feedback: "Tài chính doanh nghiệp giả định vốn có sẵn tại chi phí WACC 10% trước khi bàn cơ cấu tài trợ."
          },
          {
            label: "Hỏi xem KCN phía Bắc có bao nhiêu cây xanh.",
            isCorrect: false,
            feedback: "Lệch trọng tâm bài toán."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung đánh giá Build vs. Buy toàn diện cho ban điều hành?",
        exhibit: null,
        choices: [
          {
            label: "Chỉ cần so sánh 400 tỷ với 500 tỷ — cái nào tốn ít tiền hơn thì chọn.",
            isCorrect: false,
            feedback: "Bỏ qua hoàn toàn dòng tiền mất đi trong 2 năm đầu của phương án Build."
          },
          {
            label: "Đặt 2 phương án lên 3 trụ cột cân xứng: (1) Định giá NPV dòng tiền tự do tại WACC 10% (bao gồm Time-to-Cash); (2) Phân tích bẫy ROIC vs NPV & độ nhạy trễ tiến độ; (3) Rủi ro thực thi (giấy phép xây dựng vs rủi ro Due Diligence hậu M&A).",
            isCorrect: true,
            feedback: "Cấu trúc MECE mẫu mực: kết hợp định lượng NPV, góc nhìn chiến lược chiếm khách KCN và quản trị rủi ro M&A."
          },
          {
            label: "Chỉ tính Thời gian hoàn vốn giản đơn không chiết khấu.",
            isCorrect: false,
            feedback: "Không phản ánh giá trị dòng tiền sau điểm hoàn vốn và chi phí vốn 10%."
          },
          {
            label: "Lấy ROIC 18% so với 14.4% để chốt Build luôn.",
            isCorrect: false,
            feedback: "Dùng ROIC ổn định bỏ qua 2 năm đầu không có dòng tiền là cái bẫy lớn nhất của case này."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Dữ liệu nào cần mở khóa để định lượng phần bù Time-to-Cash và giải mã nghịch lý ROIC?",
        exhibit: null,
        choices: [
          {
            label: "Xin bảng giá điện sinh hoạt hộ gia đình ở Hà Nội.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Nhà máy cấp nước công nghiệp dùng giá điện sản xuất và đã phản ánh trong FCF 80 tỷ/năm."
          },
          {
            label: "Xin bảng dòng tiền chi tiết Năm 0–5 (kèm Terminal Value) tại WACC 10% và các chỉ số ROIC, độ nhạy trễ tiến độ của cả hai phương án.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 cho phép tính thẳng NPV của PA1 và PA2."
          },
          {
            label: "Xin danh sách kỹ sư vận hành nhà máy miền Nam.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chưa giải quyết câu hỏi so sánh NPV giữa Build và Buy ở phía Bắc."
          },
          {
            label: "Xin biên bản cuộc họp cổ đông thường niên năm trước.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không chứa dữ liệu dòng tiền 5 năm của 2 phương án."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Tính toán NPV tại WACC 10% từ Exhibit 1 cho PA1 (Build) và PA2 (Buy)?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "So sánh NPV tại WACC 10% & Dòng tiền tích lũy Y1-Y2 (Tỷ VND)",
          unit: "tỷ VND",
          labels: ["NPV Build (PA1)", "NPV Buy (PA2)", "Chênh lệch (Buy - Build)"],
          series: [
            { name: "Tỷ VND", data: [259.8, 285.5, 25.7] }
          ]
        },
        choices: [
          {
            label: "NPV Build = +310 tỷ cao hơn NPV Buy = +260 tỷ vì Build tốn ít vốn hơn 100 tỷ.",
            isCorrect: false,
            feedback: "Bạn quên chiết khấu lùi 2 năm không có tiền của Build và đánh giá thấp 144 tỷ tiền mặt sớm của Buy."
          },
          {
            label: "PA1 (Build): PV(Inflows) 646.1 - PV(CapEx) 386.4 = NPV +259.8 tỷ. PA2 (Buy): PV(Inflows) 785.5 - CapEx 500.0 = NPV +285.5 tỷ -> Buy thắng Build tới +25.7 tỷ NPV dù giá đầu tư cao hơn 100 tỷ & ROIC ổn định thấp hơn (14.4% vs 18.0%).",
            isCorrect: true,
            feedback: "Tính toán chuẩn mực từng con số! Năm 1-2 Buy thu ngay 64/1.1 + 80/1.21 = 124.3 tỷ PV, cộng lợi thế Year 3 (80 vs 60 -> +15 tỷ PV) = +139.3 tỷ PV dòng tiền thêm so với chênh lệch PV CapEx chỉ 113.6 tỷ (500 - 386.4) -> Lợi ròng đúng +25.7 tỷ NPV!"
          },
          {
            label: "Hai phương án có NPV bằng nhau đúng 280 tỷ.",
            isCorrect: false,
            feedback: "Chênh lệch tới +25.7 tỷ NPV (tương đương +10% giá trị dự án), chưa kể rủi ro trễ tiến độ của Build."
          },
          {
            label: "PA2 (Buy) có NPV âm vì phải chi ngay một cục 500 tỷ ở Năm 0.",
            isCorrect: false,
            feedback: "Riêng PV Terminal Value cuối Năm 5 (800 × 0.6209 = 496.7 tỷ) gần bằng toàn bộ tiền mua 500 tỷ; thêm 5 năm dòng tiền dương biến NPV thành +285.5 tỷ."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis đắt giá nhất giải quyết mâu thuẫn giữa ROIC và NPV trình HĐQT?",
        exhibit: null,
        choices: [
          {
            label: "Dù đắt hơn 100 tỷ danh nghĩa và có ROIC ổn định thấp hơn (14.4% vs 18%), phương án Buy tạo NPV cao hơn +25.7 tỷ (+80 tỷ nếu Build trễ 1 năm) nhờ thu tiền ngay từ Năm 1 và loại bỏ rủi ro xin phép xây dựng.",
            isCorrect: true,
            feedback: "Cực kỳ sắc sảo: hóa giải tâm lý 'sợ trả 500 tỷ' và chứng minh vì sao Time-to-Cash tạo giá trị vượt trội."
          },
          {
            label: "Nên chia nửa vốn để vừa Build 50k vừa Buy 50k.",
            isCorrect: false,
            feedback: "Mất lợi thế quy mô CapEx và không ai bán một nửa nhà máy hiện hữu."
          },
          {
            label: "Nên chọn PA1 (Build) vì 18% > 14.4% mới là chỉ số cổ đông quan tâm.",
            isCorrect: false,
            feedback: "Cổ đông giàu lên nhờ tổng giá trị tăng thêm (NPV +285.5B > +259.8B), không phải tỷ lệ % trên tử số nhỏ hơn khi mất 2 năm trắng dòng tiền."
          },
          {
            label: "Cả hai phương án đều quá rủi ro, HydroPure không nên mở rộng nữa.",
            isCorrect: false,
            feedback: "NPV > +250 tỷ tại WACC 10% là cơ hội tăng trưởng rất hiếm có."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Khuyến nghị cuối cùng kèm điều kiện bảo vệ rủi ro hậu M&A?",
        exhibit: null,
        choices: [
          {
            label: "Chọn PA1 (Build) và ép nhà thầu hoàn thành trong 1 năm.",
            isCorrect: false,
            feedback: "Rủi ro trượt tiến độ giấy phép đấu nối/môi trường thường ngoài tầm kiểm soát của nhà thầu."
          },
          {
            label: "Chọn PA2 (Buy 450 tỷ + Nâng cấp 50 tỷ) để thu ngay +285.5 tỷ NPV, kèm 3 điều kiện chặt: (1) Thẩm định kỹ thuật/môi trường (DD đường ống, công nợ ẩn); (2) Giữ lại 10% giá mua (escrow ~45–50 tỷ) giải ngân sau khi chạy ổn định 100k m³/ngày; (3) Ký ngay hợp đồng bao tiêu dài hạn (offtake) với các nhà máy KCN đang hoạt động.",
            isCorrect: true,
            feedback: "Hoàn hảo! Vừa nắm phần thắng tài chính (+25.7 tỷ NPV) vừa khóa chặt các rủi ro kinh điển của thương vụ M&A hạ tầng."
          },
          {
            label: "Thanh toán 100% tiền mặt 450 tỷ ngay khi ký MOU mà không cần thẩm định kỹ thuật.",
            isCorrect: false,
            feedback: "Rủi ro mua phải đường ống rò rỉ hoặc nghĩa vụ phạt môi trường từ chủ cũ."
          },
          {
            label: "Chỉ mua nhà máy giá 450 tỷ và bỏ luôn gói nâng cấp 50 tỷ lên 100k m³/ngày.",
            isCorrect: false,
            feedback: "Thiếu 20k m³/ngày công suất nâng cấp (tốn 50 tỷ nhưng tạo thêm +16 tỷ FCF/năm = +160 tỷ giá trị vĩnh viễn) sẽ lãng phí cực lớn."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Chọn PA2 (Buy 450 tỷ + Nâng cấp 50 tỷ) vì đạt NPV +285.5 tỷ (vượt Build +25.7 tỷ) và chiếm ngay dòng tiền + khách thuê KCN từ Năm 1, kết hợp escrow 10% và DD kỹ thuật/môi trường.",
      reasoning: [
        "PA1 (Build) có NPV = +259.77 tỷ (PV inflows 646.13 - PV CapEx 386.36); PA2 (Buy) đạt NPV = +285.45 tỷ (PV inflows 785.45 - 500.00).",
        "Dù vốn danh nghĩa của Buy cao hơn 100 tỷ (làm ROIC ổn định là 14.4% vs 18.0%), 2 năm không có dòng tiền (0 tỷ ở Y1-Y2) khiến Build mất 139.3 tỷ PV dòng tiền sớm so với chênh lệch PV CapEx chỉ 113.6 tỷ.",
        "Build còn đối mặt rủi ro trễ 1 năm giấy phép môi trường/thi công làm bốc hơi thêm ~55 tỷ NPV."
      ],
      risks: [
        "Rủi ro tài sản ẩn sau M&A (đường ống xuống cấp, nợ thuế/phạt môi trường): xử lý bằng Technical & Environmental DD độc lập + giữ lại 45-50 tỷ trong tài khoản escrow.",
        "Đứt gãy cấp nước khi nâng cấp từ 80k lên 100k m³/ngày: thi công song song module bổ sung trong giờ thấp điểm."
      ]
    },
    intentReveal: {
      skillTested: "Build vs. Buy Financial Modeling, Time-to-Cash NPV Valuation & Mutually Exclusive Project Trap (ROIC vs NPV).",
      commonTrap: "Nhìn giá rẻ (400B < 500B) và ROIC cao (18% > 14.4%) để chọn Build mà không nhận ra 2 năm mất trắng dòng tiền làm NPV của Build kém hơn Buy tới 25.7 tỷ (và cực nhạy nếu trễ tiến độ).",
      whyAlternativesFail: "Chọn Build dựa trên % ROIC hoặc bỏ qua nâng cấp 50 tỷ đều hy sinh giá trị cổ đông tuyệt đối; ngược lại mua đứt không escrow dễ gánh rủi ro kỹ thuật hạ tầng."
    }
  }
);

window.CASE_INTERVIEWS.push(
  {
    id: "gen-05",
    code: "GEN-05",
    track: "general",
    subtrack: "general",
    industry: "Ngân hàng Bán lẻ",
    difficulty: "Trung bình",
    lang: "vi",
    title: "VietTrust Bank — Chiến lược Zero-Fee kéo CASA giữa lúc NIM bị ép",
    hook: "Tung gói miễn phí chuyển khoản trọn đời tốn 450 tỷ/năm; thí điểm 200k khách lại phát sinh 40% 'free-rider' kéo lợi nhuận ròng xuống âm.",
    prompt: "VietTrust Bank phục vụ 2.0 triệu khách hàng cá nhân với tổng tiền gửi không kỳ hạn (CASA) 16,000 tỷ (bình quân 8 triệu/khách). Ngân hàng đang thu phí chuyển khoản & thanh toán 180,000đ/khách/năm (360 tỷ/năm). Trong bối cảnh chi phí vốn tăng (lãi suất tiền gửi kỳ hạn 5.5%/năm vs CASA 0.5%/năm -> spread tiết kiệm vốn 5.0%), CEO đề xuất miễn 100% phí giao dịch trọn đời ('Zero-Fee') với chi phí IT & cashback bổ sung 90 tỷ/năm. Bạn đánh giá hiệu quả tài chính và thiết kế lại chương trình này thế nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Thông số Chi phí vốn (CoF) & Chi phí chiến lược Zero-Fee",
        headers: ["Chỉ tiêu tài chính (Năm)", "Quy mô hiện tại", "Tác động tài chính"],
        rows: [
          ["Tổng khách hàng cá nhân hoạt động", "2.0 triệu khách", "CASA bình quân 8 triệu -> Tổng CASA 16,000 tỷ"],
          ["Lãi suất Tiền gửi kỳ hạn vs CASA", "5.5% vs 0.5% / năm", "Spread tiết kiệm chi phí vốn = 5.0% / năm"],
          ["Thu phí giao dịch mất đi nếu Zero-Fee", "180,000đ / khách / năm", "-360 tỷ VND / năm"],
          ["Chi phí nâng cấp IT & Cashback bổ sung", "Cố định hàng năm", "-90 tỷ VND / năm"],
          ["Tổng chi phí chương trình Zero-Fee", "—", "450 tỷ VND / năm"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Kết quả thí điểm 6 tháng trên 200,000 khách (10% danh mục)",
        headers: ["Nhóm khách hàng (Tỷ trọng)", "CASA tăng thêm / khách", "Tổng CASA tăng & Tiết kiệm vốn (5%)", "Chi phí (mất phí + IT) & Lãi ròng"],
        rows: [
          ["Lương cao & SME (40k = 20%)", "+15.0 triệu/khách", "+600 tỷ -> Tiết kiệm +30 tỷ", "Chi phí 9 tỷ -> Lãi ròng +21 tỷ"],
          ["Khách đại chúng Mass (80k = 40%)", "+3.0 triệu/khách", "+240 tỷ -> Tiết kiệm +12 tỷ", "Chi phí 18 tỷ -> Lỗ ròng -6 tỷ"],
          ["Free-rider săn miễn phí (80k = 40%)", "+0.5 triệu/khách", "+40 tỷ -> Tiết kiệm +2 tỷ", "Chi phí 18 tỷ -> Lỗ ròng -16 tỷ"],
          ["Tổng cộng 200k khách Pilot", "+4.4 triệu/khách BQ", "+880 tỷ -> Tiết kiệm +44 tỷ", "Chi phí 45 tỷ -> Ròng -1 tỷ"]
        ],
        note: "Để bù đủ 450 tỷ/năm toàn hàng, CASA toàn ngân hàng cần tăng tối thiểu 450 / 5.0% = +9,000 tỷ (+56%). Nhóm Free-rider nạp tiền qua ví rồi rút ngay không giữ số dư bình quân."
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify nào giúp bạn chốt đúng mục tiêu trước khi đánh giá đề xuất Zero-Fee của CEO?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận mục tiêu cuối cùng là mở rộng NIM & lợi nhuận ròng ngân hàng bán lẻ (lấy phần tiết kiệm chi phí vốn 5.0% bù đắp vượt chi phí mất phí & IT), thay vì chỉ chạy theo số lượng tài khoản mở mới.",
            isCorrect: true,
            feedback: "Chính xác! Rất nhiều ngân hàng sa vào bẫy chạy số lượng tài khoản ảo ('account openings') mà quên đo phần chênh lệch P&L ròng từ CASA."
          },
          {
            label: "Hỏi xem đối thủ lớn nhất có màu nhận diện thương hiệu là gì.",
            isCorrect: false,
            feedback: "Không ảnh hưởng tới kinh tế đơn vị của chính danh mục VietTrust."
          },
          {
            label: "Hỏi số lượng cây ATM đang đặt tại các trường đại học.",
            isCorrect: false,
            feedback: "Chi phí ATM chỉ là một phần nhỏ, không phải trọng tâm chiến lược Zero-Fee."
          },
          {
            label: "Hỏi tổng dư nợ cho vay bất động sản của ngân hàng.",
            isCorrect: false,
            feedback: "Đây là câu hỏi bên phía Tài sản (Asset); trọng tâm bài toán nằm ở Chi phí vốn (Funding/Liabilities)."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung phân tích MECE chuẩn mực cho bài toán Zero-Fee kéo CASA?",
        exhibit: null,
        choices: [
          {
            label: "Chỉ nhìn vào tăng trưởng tỷ lệ % số giao dịch chuyển khoản trên mobile app.",
            isCorrect: false,
            feedback: "Giao dịch nhiều nhưng số dư để qua đêm bằng 0đ chỉ làm tăng chi phí server chứ không tạo CASA."
          },
          {
            label: "Đối chiếu Cân bằng Kinh tế (P&L vs Balance Sheet): Điểm hòa vốn CASA = Tổng chi phí [Phí mất + IT/Marketing] ÷ CoF Spread (5%), rồi phân rã kết quả Pilot theo 3 phân khúc hành vi (Lương/SME vs Mass vs Free-rider) để chặn lỗ.",
            isCorrect: true,
            feedback: "Cấu trúc quá sắc: nối thẳng giữa P&L (450 tỷ chi phí) và Bảng cân đối (CASA × 5% spread), sau đó cô lập rủi ro free-rider."
          },
          {
            label: "So sánh tỷ lệ nợ xấu thẻ tín dụng theo độ tuổi.",
            isCorrect: false,
            feedback: "Lệch sang rủi ro tín dụng thay vì huy động vốn."
          },
          {
            label: "Liệt kê các tính năng UX của app ngân hàng đối thủ.",
            isCorrect: false,
            feedback: "Thiếu định lượng tài chính điểm hòa vốn."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bộ dữ liệu nào cho phép bạn tính ngay ngưỡng hòa vốn CASA và bóc trần rủi ro từ Pilot?",
        exhibit: null,
        choices: [
          {
            label: "Xin chi phí thuê văn phòng hội sở chính trong 5 năm.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Định phí trụ sở không đổi theo quyết định Zero-Fee."
          },
          {
            label: "Xin thông số lãi suất TD vs CASA, tổng thu phí & chi phí IT dự kiến, kèm bảng phân rã kết quả thí điểm 200k khách chia theo nhóm hành vi.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chuẩn xác! Exhibit 1 & Exhibit 2 mở ra toàn bộ số liệu hòa vốn và cơ cấu 3 nhóm khách."
          },
          {
            label: "Xin danh sách nhân viên chi nhánh xuất sắc quý gần nhất.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phục vụ tính toán tài chính chương trình."
          },
          {
            label: "Xin tỷ lệ sở hữu cổ phần của ban điều hành.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không liên quan tới phân tích CASA."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & 2, con số định lượng nào mô tả chính xác điểm hòa vốn và kết quả Pilot?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Kết quả Pilot 6 tháng theo phân khúc (Lãi/Lỗ ròng — Tỷ VND)",
          unit: "tỷ VND",
          labels: ["Lương cao & SME", "Mass", "Free-rider", "Tổng Pilot"],
          series: [
            { name: "Tác động ròng (Tỷ VND)", data: [21, -6, -16, -1] }
          ]
        },
        choices: [
          {
            label: "Chỉ cần CASA tăng thêm +2,000 tỷ là đủ hoàn vốn 450 tỷ/năm.",
            isCorrect: false,
            feedback: "2,000 tỷ × 5.0% chỉ tiết kiệm 100 tỷ — thiếu tới 350 tỷ so với 450 tỷ chi phí."
          },
          {
            label: "Điểm hòa vốn đòi hỏi +9,000 tỷ CASA (+56% từ nền 16,000 tỷ). Tuy nhiên trong Pilot 200k khách, dù tăng +880 tỷ CASA (+44 tỷ CoF), 40% nhóm Free-rider chỉ tăng 0.5M CASA (lỗ ròng -16 tỷ), kéo tổng kết Pilot xuống âm nhẹ -1 tỷ thay vì có lãi như kỳ vọng.",
            isCorrect: true,
            feedback: "Chính xác từng con số! 450 tỷ / 5% = 9,000 tỷ CASA cần thêm; nhóm Lương/SME sinh +21 tỷ bị nhóm Free-rider (-16 tỷ) và Mass (-6 tỷ) nuốt sạch."
          },
          {
            label: "Pilot sinh lời lớn vì nhóm Lương/SME mang lại +600 tỷ tiền mặt thẳng vào P&L.",
            isCorrect: false,
            feedback: "+600 tỷ là số dư tiền gửi (Balance Sheet), không phải doanh thu! P&L chỉ hưởng chênh lệch lãi suất 5% × 600 = 30 tỷ."
          },
          {
            label: "Nên giảm lãi suất tiền gửi kỳ hạn xuống 0.5% thay vì làm Zero-Fee.",
            isCorrect: false,
            feedback: "Khách hàng sẽ rút sạch tiền gửi kỳ hạn sang ngân hàng khác."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Tổng hợp theo kiểu So-What cho Ban điều hành VietTrust?",
        exhibit: null,
        choices: [
          {
            label: "Zero-Fee vô điều kiện sẽ không tự hoàn vốn vì 40% khách Free-rider ăn mòn +21 tỷ lãi của nhóm Lương/SME; chìa khóa nằm ở việc khóa điều kiện số dư/giao dịch tối thiểu để giữ phần +21 tỷ và loại bỏ hố đen -16 tỷ.",
            isCorrect: true,
            feedback: "Sắc bén! Tránh việc hủy cả chương trình (mất cạnh tranh) lẫn triển khai mù quáng không điều kiện."
          },
          {
            label: "Ngừng hoàn toàn mọi chương trình thu hút CASA và tăng phí chuyển khoản lên gấp đôi.",
            isCorrect: false,
            feedback: "Làm khách hàng rời bỏ sang các ngân hàng số cạnh tranh."
          },
          {
            label: "Triển khai Zero-Fee không điều kiện trên 2 triệu khách ngay lập tức để lấy tiếng vang truyền thông.",
            isCorrect: false,
            feedback: "Nhân rộng lỗ từ pilot (-1 tỷ × 10 = -10 tỷ, thậm chí nặng hơn nếu free-rider kéo vào thêm)."
          },
          {
            label: "Đóng cửa tài khoản của toàn bộ nhóm Mass ngay trong tuần này.",
            isCorrect: false,
            feedback: "Nhóm Mass vẫn là nguồn bán chéo (thẻ, vay tiêu dùng); chỉ cần điều kiện kích hoạt hoặc giữ phí hợp lý thay vì đuổi khách."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Thiết kế chiến lược Zero-Fee thông minh trình CEO VietTrust?",
        exhibit: null,
        choices: [
          {
            label: "Miễn phí vô điều kiện cho tất cả 2 triệu khách hàng và cấp thêm 200 tỷ chạy TVC.",
            isCorrect: false,
            feedback: "Càng làm tăng lỗ từ nhóm free-rider."
          },
          {
            label: "Triển khai 'Tiered Conditional Zero-Fee': (1) Chỉ miễn phí cho khách đạt điều kiện giữ CASA bình quân >= 5 triệu hoặc nhận lương / thanh toán hóa đơn >= 3 lần/tháng (khách không đạt vẫn thu 11k–15k/tháng -> triệt tiêu lỗ -16 tỷ từ Free-rider); (2) Tập trung gói Payroll doanh nghiệp, QR Merchant tiểu thương SME & tính năng Auto-sweep để đẩy sâu nhóm Lương/SME (+21 tỷ/40k khách).",
            isCorrect: true,
            feedback: "Thiết kế đúng chuẩn ngân hàng bán lẻ hàng đầu: giữ nguyên lực hút với khách tạo CASA thật và thu phí trở lại từ nhóm ăn bám."
          },
          {
            label: "Giảm lãi suất CASA từ 0.5% xuống 0% và không thay đổi điều kiện miễn phí.",
            isCorrect: false,
            feedback: "Chỉ tăng thêm 0.5% spread không bù được hố lỗ phí giao dịch của nhóm Free-rider, lại gây phản cảm."
          },
          {
            label: "Chỉ áp dụng Zero-Fee vào thứ Ba hàng tuần.",
            isCorrect: false,
            feedback: "Gây trải nghiệm tệ và không khuyến khích chuyển khoản lương hay dòng tiền kinh doanh vào VietTrust."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Không tung Zero-Fee vô điều kiện; áp dụng 'Conditional Zero-Fee' (miễn phí khi duy trì CASA >= 5M hoặc nhận lương/thanh toán >= 3 giao dịch/tháng) kết hợp đẩy Payroll & QR Merchant cho SME.",
      reasoning: [
        "Tổng chi phí 450 tỷ/năm đòi hỏi tăng thêm +9,000 tỷ CASA (+56% nền hiện hữu) mới hòa vốn ở mức spread 5.0%.",
        "Thí điểm 200k khách cho thấy nhóm Lương/SME tạo +21 tỷ ròng (+15M CASA/khách), nhưng 40% Free-rider chỉ nạp 0.5M gây lỗ -16 tỷ, kéo cả pilot về -1 tỷ.",
        "Đặt điều kiện số dư >= 5M hoặc giao dịch lương khóa chặt được khoản lỗ -16 tỷ mà vẫn giữ hấp lực kéo tiền nhàn rỗi."
      ],
      risks: [
        "Phản ứng truyền thông khi có điều kiện 'ngầm': truyền thông khéo thành 'Gói Tài khoản Chính — Đặc quyền Zero-Fee khi đồng hành'.",
        "Đứt luồng chuyển đổi từ Mass lên Lương/SME: tặng miễn phí 3 tháng đầu làm quen trước khi áp dụng tiêu chí số dư."
      ]
    },
    intentReveal: {
      skillTested: "Banking Funding Economics (CoF Spread × Balance Sheet vs P&L Fee Sacrifice) & Behavioral Cohort Segmentation.",
      commonTrap: "Nhầm con số tăng trưởng số dư (Balance Sheet +600B) thành doanh thu P&L, hoặc nhìn Pilot tăng +880 tỷ CASA mà quên kiểm tra lợi nhuận ròng theo 3 nhóm hành vi.",
      whyAlternativesFail: "Miễn phí toàn dân tạo nam châm hút free-rider làm âm P&L; ngược lại đứng im không Zero-Fee sẽ mất dần khách hàng trẻ và dòng tiền giao dịch."
    }
  },
  {
    id: "gen-06",
    code: "GEN-06",
    track: "general",
    subtrack: "general",
    industry: "Viễn thông / Telecom",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "VinaConnect — Triển khai 5G tại 5 đô thị lớn: ARPU vs CapEx & Churn Defense",
    hook: "Kỹ thuật xin 2,800 tỷ phủ 5G toàn bộ 5 thành phố nhưng ARPU trực tiếp chỉ thêm +160 tỷ/năm; CFO đòi bác bỏ toàn bộ dự án.",
    prompt: "Đối thủ viễn thông #1 vừa bật thương mại hóa 5G. VinaConnect đang giữ 2.0 triệu thuê bao trả sau tại 5 đô thị lớn (ARPU 200k/tháng). Khối Kỹ thuật đề xuất phủ kín 5G toàn bộ 5 đô thị với tổng CapEx 2,800 tỷ VND và OpEx vận hành/điện tăng thêm 280 tỷ/năm. Tuy nhiên bộ phận Thương mại dự báo doanh thu gói cước nâng cấp 5G trực tiếp chỉ tăng +160 tỷ/năm, khiến CFO đòi bác bỏ hoàn toàn vì lỗ nặng. Bạn đánh giá và thiết kế phương án thế nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: So sánh Phủ kín (Blanket) vs Phủ trọng điểm (Targeted + B2B)",
        headers: ["Chỉ tiêu (Tỷ VND)", "Phương án Không làm 5G", "PA1: Phủ kín Blanket 5 đô thị", "PA2: Targeted CBD + 20 KCN + DSS"],
        rows: [
          ["CapEx đầu tư ban đầu (Năm 0)", "0", "2,800 tỷ", "900 tỷ (-68% CapEx)"],
          ["Incremental OpEx (Điện, trạm, bảo trì/năm)", "0", "-280 tỷ/năm", "-90 tỷ/năm"],
          ["Tăng ARPU trực tiếp từ gói 5G B2C", "0", "+160 tỷ/năm", "+135 tỷ/năm"],
          ["Giá trị Churn Defense (Giữ khách ARPU cao)", "-140 tỷ/năm (bị mất khách!)", "+140 tỷ/năm (giữ lại)", "+125 tỷ/năm (giữ 90%)"],
          ["B2B Private 5G (20 Khu công nghiệp)", "0", "0 (chưa đóng gói)", "+100 tỷ/năm"],
          ["EBITDA gia tăng ròng / năm & Payback", "Mất dần thị phần trả sau", "+20 tỷ/năm (>100 năm!)", "+270 tỷ/năm (~3.3 năm)"]
        ],
        note: "Công nghệ DSS (Dynamic Spectrum Sharing) tận dụng trạm 4G hiện hữu ở vùng dân cư rìa; trạm 5G thực chỉ đặt tại lõi CBD mật độ cao & 20 KCN có nhu cầu Smart Factory."
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Chi tiết bài toán Churn Defense & B2B Khu công nghiệp",
        headers: ["Hạng mục giá trị ẩn", "Định lượng chi tiết"],
        rows: [
          ["Nhóm trả sau ARPU cao (>=250k/tháng)", "800k thuê bao, biên đóng góp 2.4M/năm; nếu chậm 5G sẽ rời mạng thêm ~50k thuê bao/năm -> +120–140 tỷ/năm giá trị bảo vệ."],
          ["Phân bổ lưu lượng 5 đô thị", "72% lưu lượng dữ liệu tốc độ cao tập trung chỉ ở 22% diện tích (Lõi CBD, sân bay, trung tâm thương mại & KCN)."],
          ["Doanh thu B2B Private 5G", "20 KCN (nhà máy FDI điện tử/xe hơi) sẵn sàng trả ~5 tỷ/KCN/năm cho mạng riêng độ trễ thấp (~100 tỷ EBITDA/năm)."]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Trước khi kết luận 5G là lỗ hay lãi theo ý CFO, bạn cần Clarify điểm chiến lược nào đầu tiên?",
        exhibit: null,
        choices: [
          {
            label: "Làm rõ thước đo đánh giá phải tính cả giá trị phòng thủ rời mạng (Churn Defense — nếu không có 5G sẽ mất bao nhiêu thuê bao trả sau cao cấp) và doanh thu B2B KCN, chứ không chỉ đếm tiền bán lẻ nâng gói B2C.",
            isCorrect: true,
            feedback: "Chuẩn xác! Trong kinh doanh thuê bao (subscription/telecom), bỏ qua Churn Defense luôn khiến các khoản đầu tư nâng cấp chất lượng trông như âm NPV."
          },
          {
            label: "Hỏi màu sắc trạm phát sóng BTS trên mái nhà.",
            isCorrect: false,
            feedback: "Không ảnh hưởng tới tài chính dự án."
          },
          {
            label: "Hỏi xem khách hàng dùng điện thoại Android hay iPhone nhiều hơn.",
            isCorrect: false,
            feedback: "Tỷ lệ máy hỗ trợ 5G chỉ là biến đầu vào nhỏ trong dự báo ARPU."
          },
          {
            label: "Hỏi tổng số nhân viên tổng đài CSKH toàn quốc.",
            isCorrect: false,
            feedback: "Không giải quyết bài toán đầu tư CapEx 5G."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung đánh giá bài toán CapEx Công nghệ Viễn thông 5G gồm những thành phần nào?",
        exhibit: null,
        choices: [
          {
            label: "Chỉ tính Doanh thu nâng gói 5G trừ CapEx.",
            isCorrect: false,
            feedback: "Thiếu Incremental OpEx (trạm 5G rất tốn điện), Churn Defense và kiến trúc phân kỳ CapEx theo cụm lưu lượng."
          },
          {
            label: "Khung 3 lớp: (1) Tổng giá trị tạo ra = Direct ARPU Uplift + Defensive Churn Value + B2B Private 5G; (2) Tối ưu mật độ đầu tư (Blanket vs Targeted Clusters 80/20 + DSS); (3) So sánh EBITDA ròng & thời gian hoàn vốn.",
            isCorrect: true,
            feedback: "Cấu trúc chuẩn McKinsey Telecom: kết hợp kinh tế phòng thủ (Churn Defense), nguyên lý tập trung 80/20 hạ tầng và mở nguồn thu mới B2B."
          },
          {
            label: "Khảo sát xem có bao nhiêu người thích tải video 4K ngoài công viên.",
            isCorrect: false,
            feedback: "Dữ liệu khảo sát cảm tính, không thay thế phân tích hoàn vốn đầu tư."
          },
          {
            label: "So sánh cổ tức của các hãng viễn thông châu Âu.",
            isCorrect: false,
            feedback: "Không giúp ra quyết định CapEx tại 5 đô thị Việt Nam."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần xin bộ dữ liệu nào để tìm ra lối thoát giữa 'bác bỏ hoàn toàn' và 'đầu tư 2,800 tỷ dàn trải'?",
        exhibit: null,
        choices: [
          {
            label: "Xin lịch sử giá cước tin nhắn SMS từ 10 năm trước.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Dữ liệu lịch sử SMS không có giá trị cho 5G."
          },
          {
            label: "Xin mô hình tài chính so sánh Blanket vs Targeted Cluster (CBD/KCN + DSS), kèm phân bổ lưu lượng 80/20, dự báo Churn Defense và hợp đồng B2B Khu công nghiệp.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 phơi bày sự chênh lệch khổng lồ giữa 2 cách triển khai CapEx."
          },
          {
            label: "Xin báo cáo chi phí quảng cáo bảng billboard trên đường cao tốc.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi phí truyền thông không phải nút thắt chính của bài toán hạ tầng."
          },
          {
            label: "Xin số lượng sim rác bị khóa trong quý vừa rồi.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không liên quan tới phân khúc trả sau đô thị và KCN."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Tính toán EBITDA ròng và thời gian hoàn vốn từ Exhibit 1 cho Blanket 5G vs Targeted 5G?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "So sánh CapEx & EBITDA ròng/năm (Tỷ VND): Blanket vs Targeted 5G",
          unit: "tỷ VND",
          labels: ["Blanket CapEx", "Blanket EBITDA/năm", "Targeted CapEx", "Targeted EBITDA/năm"],
          series: [
            { name: "Tỷ VND", data: [2800, 20, 900, 270] }
          ]
        },
        choices: [
          {
            label: "Blanket 5G lãi +300 tỷ/năm nên hoàn vốn trong 9.3 năm, chấp nhận được.",
            isCorrect: false,
            feedback: "Bạn quên trừ 280 tỷ/năm Incremental OpEx (điện & thuê cột phát)! EBITDA ròng thực tế chỉ còn 300 - 280 = +20 tỷ/năm."
          },
          {
            label: "Dù cộng thêm +140 tỷ Churn Defense, PA1 Blanket vẫn chỉ tạo 300 - 280 = +20 tỷ EBITDA ròng/năm (hoàn vốn >100 năm trên 2,800 tỷ CapEx). Ngược lại, PA2 Targeted (900 tỷ CapEx, 90 tỷ OpEx) giữ được 260 tỷ B2C (ARPU + Churn) và thêm +100 tỷ B2B KCN -> tạo +270 tỷ EBITDA ròng/năm, hoàn vốn chỉ ~3.3 năm.",
            isCorrect: true,
            feedback: "Tính toán chuẩn xác 100%! Nhờ nguyên lý 80/20 (72% nhu cầu nằm ở 22% diện tích lõi & KCN), Targeted giảm 68% CapEx/OpEx mà vẫn thu trọn 85-90% giá trị cộng thêm nguồn thu B2B."
          },
          {
            label: "Không làm 5G vẫn là lựa chọn tốt nhất vì tiết kiệm toàn bộ CapEx.",
            isCorrect: false,
            feedback: "Không làm 5G sẽ mất dần ~140 tỷ/năm giá trị từ nhóm trả sau ARPU cao bỏ sang đối thủ."
          },
          {
            label: "Targeted 5G có EBITDA ròng +360 tỷ/năm và hoàn vốn trong 2.5 năm.",
            isCorrect: false,
            feedback: "Quên trừ -90 tỷ OpEx/năm: 360 - 90 = +270 tỷ/năm (hoàn vốn 900 / 270 = 3.33 năm)."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis giúp thống nhất quan điểm giữa CFO (muốn cắt) và Kỹ thuật (muốn phủ kín)?",
        exhibit: null,
        choices: [
          {
            label: "CFO đúng khi bác bỏ gói phủ kín 2,800 tỷ (chỉ lãi +20 tỷ/năm), nhưng đứng im sẽ mất -140 tỷ/năm do rời mạng; giải pháp Targeted 900 tỷ đánh trúng 22% vùng lõi + 20 KCN giúp hoàn vốn trong 3.3 năm.",
            isCorrect: true,
            feedback: "Trung dung đầy bản lĩnh: công nhận lý lẽ kỷ luật vốn của CFO, nhưng giải bài toán bằng kiến trúc triển khai 80/20 thay vì đóng dự án."
          },
          {
            label: "Phải thuyết phục CFO rằng 5G không cần hoàn vốn tài chính vì là trách nhiệm xã hội.",
            isCorrect: false,
            feedback: "Không thuyết phục được ban điều hành doanh nghiệp niêm yết/thương mại."
          },
          {
            label: "Cắt toàn bộ ngân sách bảo trì mạng 4G để bù sang 2,800 tỷ 5G.",
            isCorrect: false,
            feedback: "Làm sập trải nghiệm mạng 4G lõi vốn đang tạo doanh thu chính."
          },
          {
            label: "Đầu tư 2,800 tỷ trước rồi tăng giá cước 4G lên gấp đôi để thu hồi vốn.",
            isCorrect: false,
            feedback: "Tăng giá 4G gấp đôi sẽ đẩy thuê bao chạy sạch sang đối thủ."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Lộ trình triển khai 5G chuẩn xác trình HĐQT VinaConnect?",
        exhibit: null,
        choices: [
          {
            label: "Từ chối hoàn toàn 5G trong 3 năm tới và chỉ cạnh tranh bằng giảm giá gói 4G.",
            isCorrect: false,
            feedback: "Giảm giá gây chiến tranh giá và mất sạch phân khúc ARPU >=250k vào tay đối thủ."
          },
          {
            label: "Phê duyệt PA2 Targeted 5G (CapEx trần 900 tỷ): (1) Triển khai trạm 5G thực tại các lõi CBD, sân bay, TTTM mật độ cao (nơi tập trung 72% nhu cầu) kết hợp DSS trên hạ tầng 4G ở vùng rìa; (2) Ký hợp đồng neo với 20 KCN cho giải pháp B2B Private 5G (+100 tỷ EBITDA/năm); (3) Đặt cổng kiểm soát vốn theo giai đoạn (Stage-gate): chỉ mở rộng vùng tiếp theo khi tỷ lệ thiết bị 5G đạt >= 45%.",
            isCorrect: true,
            feedback: "Xuất sắc! Hoàn vốn nhanh 3.3 năm, chặn được rời mạng cao cấp và khóa chặt kỷ luật đầu tư bằng Stage-gate."
          },
          {
            label: "Phát sóng 5G miễn phí toàn quốc ở vùng nông thôn trước khi phủ 5 đô thị.",
            isCorrect: false,
            feedback: "Nông thôn có mật độ máy 5G và ARPU thấp, hoàn vốn cực chậm."
          },
          {
            label: "Mua lại toàn bộ điện thoại 5G phát miễn phí cho 2 triệu khách hàng.",
            isCorrect: false,
            feedback: "Chi phí trợ giá thiết bị đầu cuối hàng nghìn tỷ đồng sẽ phá vỡ hoàn toàn bài toán hoàn vốn."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Không phủ kín 2,800 tỷ; phê duyệt phương án Targeted 5G (900 tỷ CapEx) tại các lõi CBD + 20 Khu công nghiệp kết hợp DSS vùng rìa để đạt +270 tỷ EBITDA ròng/năm (hoàn vốn ~3.3 năm).",
      reasoning: [
        "Phương án phủ kín Blanket 2,800 tỷ tiêu tốn 280 tỷ OpEx/năm nên chỉ lãi ròng +20 tỷ/năm dù đã cộng +140 tỷ Churn Defense.",
        "72% lưu lượng dữ liệu tập trung tại 22% diện tích lõi và KCN -> phương án Targeted cắt giảm 68% CapEx & OpEx nhưng giữ 85-90% lợi ích B2C (+260 tỷ) và bổ sung +100 tỷ B2B Smart Factory.",
        "Tổng đóng góp 360 tỷ trừ 90 tỷ OpEx tạo +270 tỷ EBITDA/năm, vừa chặn mất thuê bao cao cấp vừa kỷ luật vốn chặt chẽ."
      ],
      risks: [
        "Khách hàng ở vùng rìa phản ánh sóng 5G chưa phủ đều: minh bạch bản đồ vùng lõi Ultra-5G và đảm bảo trải nghiệm mượt trên DSS/4G+.",
        "Chu kỳ chốt hợp đồng B2B KCN kéo dài hơn 12 tháng: ưu tiên triển khai KCN đã có MOU sẵn từ các khách thuê FDI lớn."
      ]
    },
    intentReveal: {
      skillTested: "Defensive Investment Valuation (Avoided Churn), 80/20 CapEx Clustering & B2B Commercialization.",
      commonTrap: "Hai thái cực sai: hoặc bỏ qua Churn Defense & B2B như CFO (chỉ thấy +160B B2C nên cắt bỏ), hoặc bỏ qua chi phí điện/trạm OpEx 280B/năm để duyệt phủ kín 2,800 tỷ dàn trải.",
      whyAlternativesFail: "Phủ kín 2,800 tỷ không bao giờ hoàn vốn (+20B/năm), còn đứng yên làm chảy máu nhóm thuê bao trả sau biên cao (-140B/năm)."
    }
  },
  {
    id: "fin-05",
    code: "FIN-05",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Hạ tầng & Logistics / Debt Restructuring",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "Nam Việt Infra — Tái cấu trúc trái phiếu 600 tỷ đáo hạn trong 12 tháng",
    hook: "Công ty thiếu 512 tỷ thanh khoản trước ngày đáo hạn trái phiếu; CEO định đảo toàn bộ ở lãi suất 14% nhưng có nguy cơ kích hoạt vỡ nợ chéo ngân hàng.",
    prompt: "Nam Việt Infra đạt EBITDA 240 tỷ/năm (CapEx duy tu 30 tỷ, thuế tiền mặt 10 tỷ) và có 120 tỷ tiền mặt. Tổng nợ vay hiện tại = 1,400 tỷ gồm: 800 tỷ nợ ngân hàng cấp cao (lãi 9% = 72 tỷ/năm, trả gốc 100 tỷ/năm; hợp đồng tín dụng bắt buộc EBITDA/Lãi vay >= 2.0x và Net Debt/EBITDA <= 4.5x) và 600 tỷ trái phiếu (lãi 10% = 60 tỷ/năm) đáo hạn sau 12 tháng. CEO dự định phát hành trái phiếu mới 600 tỷ đảo toàn bộ nợ ở lãi suất 14%/năm. Trong khi đó, một đối tác chiến lược chào mua cụm Kho bãi vệ tinh không cốt lõi (đang tạo 30 tỷ EBITDA) với giá 420 tỷ (14x EV/EBITDA). Bạn tư vấn phương án nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Thanh khoản 12 tháng tới & Khung kiểm tra Covenant",
        headers: ["Chỉ tiêu (Tỷ VND)", "Hiện tại (Status Quo)", "Ghi chú / Điều khoản Ngân hàng"],
        rows: [
          ["EBITDA / Dòng tiền hoạt động trước lãi", "240 tỷ / 200 tỷ", "240 - Thuế 10 - Maint CapEx 30 = 200 tỷ"],
          ["Chi phí lãi vay hiện tại (72 NH + 60 TP)", "132 tỷ/năm", "FCF trước trả gốc = 200 - 132 = +68 tỷ"],
          ["Tiền mặt + FCF khả dụng 12T tới", "188 tỷ (120 + 68)", "Nghĩa vụ gốc phải trả = 600 TP + 100 NH = 700 tỷ"],
          ["Lỗ hổng thanh khoản (Liquidity Gap)", "-512 tỷ VND", "Bắt buộc tái cấu trúc trong 12 tháng"],
          ["Tỷ lệ Covenant Ngân hàng cấp cao", "Net Debt/EBITDA: 5.33x · EBITDA/Int: 1.82x", "Yêu cầu bắt buộc: Net Debt/EBITDA <= 4.5x & EBITDA/Int >= 2.0x"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: So sánh PA Đảo nợ 100% (@14%) vs Bán Kho bãi 420B + Tái cấp vốn",
        headers: ["Chỉ tiêu sau phương án", "PA1: Đảo 600B TP @14%", "PA2: Bán Kho 420B + Tái cấp vốn 380B @11.5%"],
        rows: [
          ["EBITDA sau phương án", "240 tỷ", "210 tỷ (240 - 30 kho bán)"],
          ["Tổng Nợ vay còn lại (Tiền mặt dự phòng)", "1,400 tỷ (Cash 120B)", "980 tỷ (NH 600B @9% + TP 380B @11.5%; Cash 100B)"],
          ["Net Debt sau phương án", "1,280 tỷ", "880 tỷ"],
          ["Net Debt / EBITDA (Chuẩn <= 4.5x)", "5.33x -> VI PHẠM", "4.19x -> ĐẠT CHUẨN"],
          ["Tổng Lãi vay/năm & EBITDA/Interest (>=2.0x)", "156 tỷ -> 1.54x (VI PHẠM!)", "97.7 tỷ (54 + 43.7) -> 2.15x (ĐẠT CHUẨN!)"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Với hồ sơ nợ căng thẳng như Nam Việt Infra, câu hỏi Clarify nào quyết định khung xử lý?",
        exhibit: null,
        choices: [
          {
            label: "Làm rõ điều kiện kích hoạt thu hồi nợ sớm (Cross-default / Covenant breach) của khoản vay ngân hàng 800 tỷ và liệu cụm Kho bãi 30 tỷ EBITDA có phải tài sản thế chấp hoặc tách bán độc lập được không.",
            isCorrect: true,
            feedback: "Chuẩn xác tuyệt đối! Trong tái cấu trúc nợ, vi phạm covenant ngân hàng cấp cao có thể làm sụp đổ toàn bộ phương án phát hành trái phiếu."
          },
          {
            label: "Hỏi năm thành lập của công ty kiểm toán báo cáo tài chính.",
            isCorrect: false,
            feedback: "Không quyết định bài toán thanh khoản và covenant."
          },
          {
            label: "Hỏi dự báo giá cổ phiếu thị trường chứng khoán tuần sau.",
            isCorrect: false,
            feedback: "Cần giải bài toán nghĩa vụ nợ và dòng tiền nội tại trong 12 tháng."
          },
          {
            label: "Hỏi số lượng xe tải hiện tại của công ty.",
            isCorrect: false,
            feedback: "Quá chi tiết trước khi kiểm tra cấu trúc nợ & thanh khoản."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung phân tích Restructuring Finance cho trường hợp đáo hạn 600 tỷ trái phiếu?",
        exhibit: null,
        choices: [
          {
            label: "Chỉ tính tiền lãi phải trả của lô trái phiếu mới 600 tỷ.",
            isCorrect: false,
            feedback: "Bỏ sót kiểm tra Liquidity Gap toàn công ty và tác động lên cả 2 covenant của khoản vay ngân hàng 800 tỷ."
          },
          {
            label: "(1) Lập Cầu thanh khoản 12M (Sources vs Uses -> xác định Liquidity Gap); (2) Stress-test cả 2 Debt Covenants (Net Debt/EBITDA & EBITDA/Interest) cho PA Đảo nợ 14%; (3) Định lượng tác động Deleverage của Bán tài sản bội số cao (420 tỷ = 14x EV/EBITDA) + tái cấp vốn phần dư.",
            isCorrect: true,
            feedback: "Cấu trúc toàn diện chuẩn Investment Banking Restructuring."
          },
          {
            label: "Đề nghị xin ngân hàng xóa nợ 500 tỷ không điều kiện.",
            isCorrect: false,
            feedback: "Công ty vẫn có EBITDA 240 tỷ dương mạnh; không ngân hàng nào xóa nợ khi doanh nghiệp chưa cạn tài sản."
          },
          {
            label: "Dừng trả toàn bộ CapEx duy tu 30 tỷ và ngừng đóng thuế.",
            isCorrect: false,
            feedback: "Ngừng CapEx duy tu làm hỏng hạ tầng sinh EBITDA; trốn thuế là bất hợp pháp."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần yêu cầu bộ dữ liệu nào để kiểm định PA đảo nợ 14% của CEO và định giá phương án bán tài sản?",
        exhibit: null,
        choices: [
          {
            label: "Xin bảng chấm công bộ phận kho vận 3 tháng gần nhất.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phục vụ phân tích cầu thanh khoản và covenant."
          },
          {
            label: "Xin Cầu thanh khoản 12M, điều khoản Debt Covenants chi tiết, và mô hình pro-forma so sánh PA Đảo nợ 14% vs PA Bán cụm kho bãi 420 tỷ + Tái cấp vốn.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Tuyệt vời! Exhibit 1 & Exhibit 2 giúp tính ngay lỗ hổng -512 tỷ và kết quả vượt chuẩn covenant ở PA2."
          },
          {
            label: "Xin danh sách tất cả trái chủ cá nhân đang nắm giữ trái phiếu.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chưa cần tới danh sách chi tiết trái chủ nếu chưa tính xong khả năng trả nợ."
          },
          {
            label: "Xin hợp đồng bảo hiểm cháy nổ trụ sở chính.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không giải quyết thanh khoản 512 tỷ."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & 2, tại sao phương án đảo nợ 14% của CEO bị phá sản và PA2 bán kho bãi lại giải quyết được?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Kiểm tra Covenant: PA1 Đảo nợ 14% vs PA2 Bán Kho 420B",
          unit: "x",
          labels: ["Net Debt/EBITDA (<=4.5x)", "EBITDA/Interest (>=2.0x)"],
          series: [
            { name: "PA1 Đảo 14%", data: [5.33, 1.54] },
            { name: "PA2 Bán Kho 420B", data: [4.19, 2.15] }
          ]
        },
        choices: [
          {
            label: "PA1 đảo nợ 14% rất tốt vì tổng nợ giữ nguyên 1,400 tỷ không phải bán tài sản sinh lời.",
            isCorrect: false,
            feedback: "PA1 đẩy lãi vay lên 156 tỷ làm EBITDA/Interest rơi xuống 1.54x (< 2.0x) và Net Debt/EBITDA vẫn 5.33x (> 4.5x) -> Kích hoạt vỡ nợ chéo ngân hàng!"
          },
          {
            label: "PA1 thất bại vì tổng lãi tăng lên 156 tỷ -> EBITDA/Interest tụt xuống 1.54x (thủng sàn 2.0x) & Net Debt/EBITDA giữ mức 5.33x (vượt trần 4.5x). PA2 bán cụm kho không cốt lõi ở bội số cực cao 14x EV/EBITDA (420 tỷ) giúp hạ Net Debt xuống 880 tỷ & lãi vay xuống 97.7 tỷ -> đưa Net Debt/EBITDA về 4.19x và EBITDA/Int lên 2.15x (đạt chuẩn cả 2 covenant).",
            isCorrect: true,
            feedback: "Phân tích sắc bén tuyệt đối! Điểm tinh tế nhất là bán một tài sản ngoài cốt lõi ở giá 14x EV/EBITDA (cao hơn nhiều bội số doanh nghiệp 6–7x) để xóa phần nợ lãi suất cao nhất (deleveraging accretive)."
          },
          {
            label: "Bán kho bãi mất 30 tỷ EBITDA sẽ làm EBITDA/Interest xấu hơn nữa.",
            isCorrect: false,
            feedback: "30 tỷ EBITDA bán đi ở giá 14x thu 420 tỷ -> tiết kiệm ~50–55 tỷ lãi vay/năm (vì giảm cả gốc vay và hạ lãi suất phần dư về 11.5%), giúp ICR cải thiện từ 1.54x lên 2.15x!"
          },
          {
            label: "Lỗ hổng thanh khoản chỉ có 68 tỷ nên tiền mặt 120 tỷ đủ trả hết.",
            isCorrect: false,
            feedback: "Ngược dấu: Tiền mặt + FCF chỉ được 188 tỷ vs 700 tỷ gốc đáo hạn -> thiếu hụt tới 512 tỷ!"
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis chuẩn CFO trình HĐQT để bác bỏ phương án đảo nợ 14%?",
        exhibit: null,
        choices: [
          {
            label: "Đảo toàn bộ 600 tỷ ở lãi 14% không phải lối thoát mà sẽ vi phạm cả 2 covenant ngân hàng (1.54x & 5.33x); bán cụm kho không cốt lõi giá 14x EBITDA (420 tỷ) giúp giảm mạnh đòn bẩy xuống 4.19x, phục hồi thanh khoản và mở đường tái cấp vốn phần dư ở lãi suất thấp hơn.",
            isCorrect: true,
            feedback: "Thông điệp dứt khoát, định lượng chuẩn xác và bảo vệ toàn vẹn cấu trúc vốn công ty."
          },
          {
            label: "Nên tuyên bố phá sản ngay hôm nay dù công ty vẫn tạo ra 240 tỷ EBITDA/năm.",
            isCorrect: false,
            feedback: "Nam Việt Infra vẫn tạo dòng tiền mạnh; vấn đề chỉ là mất cân đối kỳ hạn nợ (liquidity/maturity mismatch), hoàn toàn cứu được bằng bán tài sản & giảm nợ."
          },
          {
            label: "Chỉ cần vay nóng ngoài thị trường 512 tỷ lãi 20%/năm để trả xong ngân hàng.",
            isCorrect: false,
            feedback: "Lãi 20% phá hủy hoàn toàn dòng tiền và làm mất khả năng thanh toán thật."
          },
          {
            label: "Cứ giữ lại cụm kho vì 30 tỷ EBITDA là rất lớn không nên bán bao giờ.",
            isCorrect: false,
            feedback: "Giá chào mua 420 tỷ (14x EV/EBITDA) tương đương bán một tài sản lợi suất 7.1% để trả món nợ lãi suất 11.5–14% — giao dịch tạo giá trị rõ ràng!"
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Kế hoạch hành động 12 tháng cho Nam Việt Infra?",
        exhibit: null,
        choices: [
          {
            label: "Chấp thuận phát hành 600 tỷ trái phiếu mới lãi suất 14%.",
            isCorrect: false,
            feedback: "Kích hoạt điều khoản vi phạm hợp đồng tín dụng ngân hàng."
          },
          {
            label: "(1) Khởi động bán ngay cụm kho không cốt lõi thu 420 tỷ (14x EBITDA) với điều kiện đóng giao dịch trước T-3 tháng; (2) Dùng 420 tỷ + phần tiền mặt/FCF giảm dư nợ tổng xuống ~980 tỷ, chỉ đảo/tái cấp vốn ~380 tỷ ở mức lãi <=11.5%; (3) Đồng thời làm việc trước với ngân hàng cấp cao xin cam kết miễn trừ tạm thời (waiver) trong giai đoạn chờ giải ngân thương vụ bán kho nhằm khóa rủi ro cross-default.",
            isCorrect: true,
            feedback: "Hoàn mỹ! Xử lý cả bài toán thanh khoản, toán covenant, tối ưu lãi suất lẫn thủ tục ngân hàng dự phòng."
          },
          {
            label: "Phát hành thêm trái phiếu 1,000 tỷ để giữ lại 400 tỷ tiền mặt phòng hờ.",
            isCorrect: false,
            feedback: "Tăng tổng nợ lên 1,800 tỷ làm Net Debt/EBITDA vọt qua 5.8x, không nhà đầu tư nào dám mua."
          },
          {
            label: "Tạm ngừng trả lãi ngân hàng trong 12 tháng để dồn tiền trả trái phiếu.",
            isCorrect: false,
            feedback: "Ngừng trả lãi là sự kiện vỡ nợ ngay lập tức (Event of Default)."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Từ chối đảo nợ 600 tỷ ở lãi 14%; thực hiện bán cụm kho không cốt lõi giá 420 tỷ (14x EBITDA) để giảm đòn bẩy, chỉ tái cấp vốn 380 tỷ ở lãi ~11.5%, đưa Net Debt/EBITDA về 4.19x & EBITDA/Interest lên 2.15x.",
      reasoning: [
        "Thanh khoản khả dụng 12M là 188 tỷ (120 tỷ cash + 68 tỷ FCF sau lãi) vs 700 tỷ gốc đến hạn -> hụt 512 tỷ thanh khoản.",
        "Đảo 600 tỷ @14% đẩy lãi lên 156 tỷ, làm EBITDA/Interest tụt xuống 1.54x (vi phạm sàn 2.0x) và giữ Net Debt/EBITDA ở 5.33x (vượt trần 4.5x).",
        "Bán tài sản ngoài cốt lõi thu 420 tỷ (lợi suất bán ~7.1%) để trả nợ lãi 11.5–14% vừa giải quyết hụt thanh khoản vừa đưa cả 2 covenant về vùng an toàn (4.19x và 2.15x)."
      ],
      risks: [
        "Thương vụ bán kho bị kéo dài quá ngày đáo hạn trái phiếu: ký hợp đồng đặt cọc ràng buộc từ tháng thứ 4 và xin waiver tạm thời từ ngân hàng cấp cao.",
        "Thị trường trái phiếu thắt chặt: song song đàm phán khoản vay hợp vốn trung hạn có tài sản đảm bảo thay thế phần 380 tỷ trái phiếu."
      ]
    },
    intentReveal: {
      skillTested: "Liquidity Bridge (Sources & Uses), Debt Covenant Math (ICR & Leverage) & Accretive Asset-Sale Deleveraging.",
      commonTrap: "Chỉ tính tiền lãi tăng thêm của lô trái phiếu mới mà quên kiểm tra Debt Covenant tổng hợp với khoản vay ngân hàng cấp cao, hoặc tưởng bán 30 tỷ EBITDA sẽ làm đòn bẩy xấu đi.",
      whyAlternativesFail: "Đảo nợ 14% đẩy công ty vào vòng xoáy cross-default với ngân hàng; ngược lại giữ khư khư tài sản 7.1% yield khi đang chịu nợ 14% là phá hủy giá trị."
    }
  },
  {
    id: "fin-06",
    code: "FIN-06",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Dệt may Xuất khẩu / Working Capital",
    difficulty: "Trung bình",
    lang: "vi",
    title: "TexVina — Giải phóng 150 tỷ tiền mặt từ Chu kỳ chuyển đổi tiền mặt (CCC)",
    hook: "Kế toán trưởng khuyên trả chậm toàn bộ nhà cung cấp tới ngày 45 dù đang được chào chiết khấu '2/10 net 45' — lời hay lỗ?",
    prompt: "TexVina đạt doanh thu 1,825 tỷ/năm (= 5.0 tỷ/ngày, quy ước 365 ngày) và Giá vốn hàng bán COGS 1,460 tỷ/năm (= 4.0 tỷ/ngày). Công ty đang thiếu 150 tỷ tiền mặt đầu tư chuyền may mới trong khi vốn lưu động ròng (NWC) đang phình tới 540 tỷ: Tồn kho = 360 tỷ, Phải thu = 300 tỷ, Phải trả = 120 tỷ. Riêng nhóm nhà cung cấp vải chính (50% giá trị mua) đang áp điều khoản '2/10 net 45' (chiết khấu 2% nếu trả trong 10 ngày thay vì 45 ngày), còn lãi vay hạn mức vốn lưu động của TexVina ở ngân hàng là 8.5%/năm. Kế toán trưởng khuyên cứ trả ngày 45 để giữ tiền. Bạn đánh giá và lập kế hoạch giải phóng >= 150 tỷ tiền mặt thế nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Hiện trạng Vốn lưu động & Quy đổi giá trị 1 ngày CCC",
        headers: ["Khoản mục (Tỷ VND)", "Số dư hiện tại", "Công thức & Số ngày hiện tại", "Tiền mặt giải phóng / 1 ngày giảm"],
        rows: [
          ["Tồn kho (Inventory)", "360 tỷ", "DIO = 360 / 4.0 (COGS/ngày) = 90 ngày", "+4.0 tỷ / 1 ngày DIO giảm"],
          ["Phải thu khách hàng (AR)", "300 tỷ", "DSO = 300 / 5.0 (Rev/ngày) = 60 ngày", "+5.0 tỷ / 1 ngày DSO giảm"],
          ["Phải trả nhà cung cấp (AP)", "120 tỷ", "DPO = 120 / 4.0 (COGS/ngày) = 30 ngày", "+4.0 tỷ / 1 ngày DPO tăng"],
          ["NWC & CCC tổng cộng", "540 tỷ", "CCC = 90 + 60 - 30 = 120 ngày", "Mục tiêu: giải phóng >= 150 tỷ tiền mặt"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Đánh giá điều khoản '2/10 net 45' & Khả năng tối ưu thực tế",
        headers: ["Đòn bẩy thực thi", "Thông số chi tiết", "Tiền mặt tạo ra / Hiệu quả tài chính"],
        rows: [
          ["Đòn bẩy 1 — Tinh gọn SKU & VMI", "Giảm DIO từ 90 -> 70 ngày (-20 ngày)", "+80 tỷ tiền mặt (20 × 4.0 tỷ/ngày)"],
          ["Đòn bẩy 2 — Số hóa L/C & Factoring chọn lọc", "Giảm DSO từ 60 -> 50 ngày (-10 ngày)", "+50 tỷ tiền mặt (10 × 5.0 tỷ/ngày)"],
          ["Đòn bẩy 3a — NCC có chiết khấu '2/10 net 45' (50% mua)", "Bỏ 2% để trì hoãn 35 ngày: (2/98)×(365/35)", "Chi phí năm hóa = 21.28%/năm (đắt hơn vay NH 8.5% -> TRẢ SỚM!)"],
          ["Đòn bẩy 3b — NCC KHÔNG chiết khấu (50% mua = 2B/ngày)", "Đàm phán nới DPO từ 30 -> 45 ngày (+15 ngày)", "+30 tỷ tiền mặt (15 × 2.0 tỷ/ngày) -> Tổng = +160 tỷ!"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Trước khi ép giảm tồn kho hay kéo dài công nợ, điểm Clarify nào là sống còn với một doanh nghiệp dệt may xuất khẩu?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận việc giải phóng >= 150 tỷ tiền mặt không được phép làm thiếu hụt nguyên liệu gây phạt trễ đơn hàng xuất khẩu, và không hủy hoại quan hệ giá ưu đãi với nhà cung cấp vải chiến lược.",
            isCorrect: true,
            feedback: "Chuẩn xác! Tối ưu vốn lưu động mù quáng có thể giải phóng tiền mặt bằng cách đánh mất doanh thu hoặc cắt đứt nguồn cung."
          },
          {
            label: "Hỏi số lượng máy may hiệu Juki đang chạy ở xưởng 2.",
            isCorrect: false,
            feedback: "Chi tiết máy móc không quyết định công thức CCC."
          },
          {
            label: "Hỏi màu sắc đồng phục công nhân may.",
            isCorrect: false,
            feedback: "Không liên quan tới tài chính vốn lưu động."
          },
          {
            label: "Hỏi mức thưởng Tết âm lịch năm ngoái của ban giám đốc.",
            isCorrect: false,
            feedback: "Không nằm trong cấu trúc DIO/DSO/DPO."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung phân tích chuẩn mực cho bài toán CCC & Chiết khấu thương mại?",
        exhibit: null,
        choices: [
          {
            label: "Lấy tổng 540 tỷ NWC chia đều cho 3 tháng để cắt 180 tỷ.",
            isCorrect: false,
            feedback: "Cách tiếp cận thô bạo, không đo bằng COGS/ngày vs Doanh thu/ngày."
          },
          {
            label: "(1) Tính chính xác DIO, DSO, DPO & CCC hiện tại bằng quy ước 365 ngày (lưu ý DIO & DPO chia cho COGS/ngày, còn DSO chia cho Doanh thu/ngày); (2) Tính chi phí vốn năm hóa của điều khoản '2/10 net 45' so với lãi vay 8.5%; (3) Phối hợp 3 đòn bẩy vượt mốc >= 150 tỷ.",
            isCorrect: true,
            feedback: "Cấu trúc chuẩn Corporate Treasury & Working Capital!"
          },
          {
            label: "Chỉ tập trung tăng DPO của tất cả nhà cung cấp lên 90 ngày.",
            isCorrect: false,
            feedback: "Bỏ qua chi phí ngầm 21.3%/năm của '2/10 net 45' và rủi ro đứt nguồn vải."
          },
          {
            label: "Bán chịu toàn bộ hàng tồn kho giảm giá 30% ngay hôm nay.",
            isCorrect: false,
            feedback: "Phá hủy nặng biên lợi nhuận để lấy tiền mặt ngắn hạn."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần mở khóa dữ liệu nào để tính CCC, giá trị từng ngày tiền mặt và kiểm định điều khoản '2/10 net 45'?",
        exhibit: null,
        choices: [
          {
            label: "Xin giá bông sợi giao sau trên sàn hàng hóa Chicago.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chưa cần tới giá tương lai hàng hóa để tính CCC từ số dư hiện tại."
          },
          {
            label: "Xin bảng số dư Tồn kho, Phải thu, Phải trả kèm Doanh thu/COGS ngày, và chi tiết cơ cấu nhà cung cấp áp điều khoản '2/10 net 45' vs tiềm năng cắt DIO/DSO.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 cho phép giải mã toàn bộ bài toán."
          },
          {
            label: "Xin danh sách ngân hàng ở châu Âu nơi khách hàng đặt trụ sở.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không đủ dữ liệu để tính DSO hay DIO."
          },
          {
            label: "Xin chi phí khấu hao nhà xưởng 10 năm qua.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Khấu hao không nằm trong NWC tiền mặt."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Tính CCC hiện tại và đánh giá lời khuyên của Kế toán trưởng về điều khoản '2/10 net 45'?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Kế hoạch giải phóng tiền mặt từ NWC (Tỷ VND)",
          unit: "tỷ VND",
          labels: ["Giảm 20d DIO", "Giảm 10d DSO", "Tăng 15d DPO (nhóm ko CK)", "Tổng tiền mặt tạo ra"],
          series: [
            { name: "Tiền mặt giải phóng (Tỷ)", data: [80, 50, 30, 160] }
          ]
        },
        choices: [
          {
            label: "CCC hiện tại = 120 ngày; Kế toán trưởng đúng hoàn toàn vì trả chậm 45 ngày là nguồn vốn miễn phí 0%.",
            isCorrect: false,
            feedback: "Sai! Bỏ qua chiết khấu 2% để kéo dài thêm 35 ngày thực chất tốn chi phí vốn năm hóa lên tới 21.28%/năm!"
          },
          {
            label: "CCC = 90 + 60 - 30 = 120 ngày. Bỏ chiết khấu '2/10 net 45' để giữ tiền thêm 35 ngày có chi phí năm hóa = (2/98)×(365/35) = 21.28%/năm — đắt gấp 2.5 lần lãi vay ngân hàng (8.5%) -> Lời khuyên của Kế toán trưởng làm công ty lỗ nặng 12.78%/năm!",
            isCorrect: true,
            feedback: "Tuyệt đỉnh chuẩn mực! Công thức (d / (1-d)) × (365 / (Net - Discount)) cho ra 21.28%/năm vs 8.5% lãi vay -> vay ngân hàng để trả ngày 10 ăn chiết khấu mới là tối ưu!"
          },
          {
            label: "Cả 3 chỉ số DIO, DSO, DPO đều chia cho Doanh thu 5.0 tỷ/ngày -> mỗi 1 ngày đều bằng 5.0 tỷ.",
            isCorrect: false,
            feedback: "Lỗi kỹ thuật kinh điển: Tồn kho (DIO) & Phải trả (DPO) hạch toán theo giá vốn nên phải chia cho COGS/ngày (4.0 tỷ), chỉ Phải thu (DSO) mới chia cho Doanh thu/ngày (5.0 tỷ)!"
          },
          {
            label: "Chi phí bỏ qua '2/10 net 45' chỉ là 2.0%/năm nên không đáng kể.",
            isCorrect: false,
            feedback: "2% là cho một kỳ hạn chỉ 35 ngày, không phải 1 năm! Quy đổi theo năm (× 365/35) vọt lên 21.28%/năm."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis đắt giá trình CFO TexVina?",
        exhibit: null,
        choices: [
          {
            label: "TexVina đang có CCC quá dài (120 ngày -> chôn 540 tỷ), nhưng cách Kế toán trưởng kéo DPO trên NCC '2/10 net 45' sẽ mất nguồn lợi 21.3%/năm; giải phóng tiền bền vững phải đi từ cắt DIO (-20d = +80B), DSO (-10d = +50B) và chỉ nới DPO (+30B) ở nhóm NCC không chiết khấu.",
            isCorrect: true,
            feedback: "Thông điệp chuẩn Treasury CFO: tách đôi nguồn vốn rẻ vs nguồn vốn ngầm đắt đỏ."
          },
          {
            label: "Nên vay ngân hàng để trả trước 100% cho toàn bộ khách hàng nước ngoài.",
            isCorrect: false,
            feedback: "Khách hàng phải trả tiền cho TexVina, không phải ngược lại."
          },
          {
            label: "Đặt mục tiêu giảm DIO từ 90 xuống 0 ngày ngay trong tháng này.",
            isCorrect: false,
            feedback: "Dệt may xuất khẩu cần vải và bán thành phẩm sản xuất (WIP), DIO = 0 ngày làm nhà máy dừng chuyền."
          },
          {
            label: "Chấp nhận mất 150 tỷ đầu tư chuyền mới vì vốn lưu động không cải thiện được.",
            isCorrect: false,
            feedback: "Hoàn toàn mở khóa được +160 tỷ tiền mặt bằng các đòn bẩy vận hành chuẩn hóa."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Lộ trình thực thi giải phóng +160 tỷ tiền mặt (> mục tiêu 150 tỷ)?",
        exhibit: null,
        choices: [
          {
            label: "Làm theo Kế toán trưởng: giữ toàn bộ hóa đơn thanh toán sang ngày 45.",
            isCorrect: false,
            feedback: "Chịu chi phí vốn ngầm 21.28%/năm trên phần hóa đơn có chiết khấu."
          },
          {
            label: "(1) Xóa 20 ngày DIO (+80 tỷ) qua thanh lý SKU vải tồn >120 ngày & ký VMI ký gửi phụ liệu với NCC lớn; (2) Giảm 10 ngày DSO (+50 tỷ) bằng chứng từ L/C điện tử e-Docs & bao thanh toán không truy đòi chọn lọc (lãi ~6%); (3) Chia đôi DPO: dùng hạn mức NH 8.5% trả sớm ngày 10 cho nhóm '2/10 net 45' (ăn spread ròng +12.8%/năm) và đàm phán tăng DPO lên 45 ngày ở nhóm NCC không chiết khấu (+30 tỷ) -> Tổng giải phóng +160 tỷ tiền mặt!",
            isCorrect: true,
            feedback: "Kế hoạch trọn vẹn đến từng tỷ đồng: đạt +160 tỷ (>150 tỷ mục tiêu) lại còn giảm chi phí tài chính cho công ty!"
          },
          {
            label: "Bán tháo toàn bộ nhà xưởng rồi thuê lại.",
            isCorrect: false,
            feedback: "Sale-and-leaseback không phải bài toán tối ưu Chu kỳ chuyển đổi tiền mặt."
          },
          {
            label: "Đòi khách hàng trả trước 100% bằng tiền mặt khi mới ký hợp đồng may.",
            isCorrect: false,
            feedback: "Các nhãn hàng thời trang quốc tế hiếm khi chấp nhận trả trước 100%, sẽ làm mất đơn hàng."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Phản bác lời khuyên trả chậm của Kế toán trưởng đối với NCC '2/10 net 45'; triển khai combo giảm 20 ngày DIO (+80 tỷ) + 10 ngày DSO (+50 tỷ) + nới DPO 15 ngày ở nhóm NCC không chiết khấu (+30 tỷ) để giải phóng +160 tỷ tiền mặt.",
      reasoning: [
        "Hiện tại CCC = 90 (DIO) + 60 (DSO) - 30 (DPO) = 120 ngày, chôn 540 tỷ NWC (mỗi ngày DIO/DPO = 4.0 tỷ; DSO = 5.0 tỷ).",
        "Bỏ qua chiết khấu 2% trong '2/10 net 45' tương đương chịu lãi suất năm hóa (2/98) × (365/35) = 21.28%/năm — đắt hơn hẳn lãi suất hạn mức NH 8.5%/năm.",
        "Dùng hạn mức 8.5% trả sớm nhóm có chiết khấu để ăn chênh lệch +12.8%/năm, đồng thời mở khóa +160 tỷ từ tồn kho VMI, L/C điện tử và nới DPO nhóm không chiết khấu."
      ],
      risks: [
        "Cắt tồn kho vải quá tay dẫn đến đứt chuyền khi khách tăng đơn đột xuất: chỉ áp VMI và giảm buffer với các mã vải phổ thông thời gian giao <= 10 ngày.",
        "Phí bao thanh toán (factoring) biến động theo lãi suất ngoại tệ: chỉ áp dụng cho hóa đơn người mua EU/US hạng tín nhiệm A trở lên."
      ]
    },
    intentReveal: {
      skillTested: "Cash Conversion Cycle (DIO/DPO on COGS vs DSO on Revenue) & Annualized Cost of Trade Credit (2/10 net 45 Trap).",
      commonTrap: "Hai bẫy kinh điển: (1) Lấy DIO hoặc DPO chia cho Doanh thu thay vì COGS; (2) Tưởng 'kéo dài DPO miễn phí' mà không biết bỏ 2% chiết khấu 35 ngày đắt tới 21.3%/năm.",
      whyAlternativesFail: "Kéo chậm mọi nhà cung cấp làm công ty mất hàng chục tỷ tiền chiết khấu; ngược lại bán tháo tồn kho hay đòi khách trả trước 100% làm hỏng biên lợi nhuận & mất đơn hàng."
    }
  }
);

window.CASE_INTERVIEWS.push(
  {
    id: "gen-07",
    code: "GEN-07",
    track: "general",
    subtrack: "general",
    industry: "Y tế / Chuỗi Nha khoa",
    difficulty: "Trung bình",
    lang: "vi",
    title: "SmileCare — Mở rộng từ 8 lên 20 phòng khám nhưng lợi nhuận/cơ sở giảm 45%",
    hook: "Doanh thu toàn chuỗi tăng vọt sau khi mở thêm 12 chi nhánh, nhưng lợi nhuận bình quân mỗi phòng khám rơi từ 2.40 tỷ xuống 1.32 tỷ/năm.",
    prompt: "Chuỗi nha khoa SmileCare vừa mở rộng nhanh trong 12 tháng từ 8 lên 20 phòng khám. Tổng lợi nhuận tăng nhẹ nhưng lợi nhuận bình quân mỗi phòng khám lại sụt đúng -45%, từ 2.40 tỷ xuống 1.32 tỷ VND/cơ sở/năm. Chủ chuỗi lo ngại bác sĩ mới tay nghề yếu hoặc thị trường đã bão hòa. Hãy chẩn đoán nguyên nhân gốc và đề xuất giải pháp.",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Phân rã lợi nhuận 20 phòng khám Năm N (Same-store vs Mới mở)",
        headers: ["Nhóm phòng khám", "Số lượng", "Công suất ghế BQ", "Lợi nhuận / cơ sở & Tổng"],
        rows: [
          ["Trưởng thành đứng độc lập (>3 km)", "5 cơ sở", "78%", "2.40 tỷ/cơ sở -> 12.0 tỷ"],
          ["Trưởng thành bị trùng vùng phủ (<2 km)", "3 cơ sở", "62%", "1.60 tỷ/cơ sở -> 4.8 tỷ"],
          ["Mới mở dưới 12 tháng (Cohort mới)", "12 cơ sở", "42%", "0.80 tỷ/cơ sở -> 9.6 tỷ"],
          ["Tổng cộng / Bình quân toàn chuỗi", "20 cơ sở", "54%", "1.32 tỷ/cơ sở -> 26.4 tỷ"]
        ],
        note: "Năm N-1 chỉ có 8 cơ sở trưởng thành (đều đạt 2.40 tỷ/cơ sở -> 19.2 tỷ). Năm N có 3 cơ sở cũ bị mở điểm mới quá gần (<2 km) gây ăn mòn 20% lượng khách."
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Thay đổi chính sách hoa hồng bác sĩ & Biên gộp theo dịch vụ",
        headers: ["Nhóm dịch vụ", "Giá vốn vật tư / labo", "Biên gộp (GM%)", "Thù lao bác sĩ mới (25% Doanh thu)"],
        rows: [
          ["Implant & Niềng khay trong suốt", "55% doanh thu", "45% doanh thu", "25% DT (= 55.6% của Gross Profit!)"],
          ["Điều trị tổng quát / Tẩy trắng / Bọc sứ phổ thông", "15% doanh thu", "85% doanh thu", "25% DT (= 29.4% của Gross Profit!)"]
        ],
        note: "Trước đây SmileCare trả bác sĩ 35% trên Lợi nhuận gộp (sau trừ labo/vật tư). Từ đầu Năm N chuyển sang trả 25% trên Doanh thu khiến bác sĩ dồn đẩy các ca Implant/khay trong vốn tốn 55% tiền vật tư."
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify nào giúp bạn tách bạch giữa sự đi xuống của từng phòng khám cũ và hiệu ứng pha loãng khi mở rộng?",
        exhibit: null,
        choices: [
          {
            label: "Đề nghị tách riêng kết quả của 8 phòng khám cũ (same-store) với 12 phòng khám mới dưới 12 tháng tuổi, và xác nhận mục tiêu là phục hồi lợi nhuận/phòng khám hay tiếp tục mở mới.",
            isCorrect: true,
            feedback: "Chuẩn mực chuỗi bán lẻ/y tế! Luôn phải tách 'Same-store performance' khỏi 'New-store ramp-up dilution' trước khi kết luận chuỗi cũ đang yếu đi."
          },
          {
            label: "Hỏi thương hiệu ghế nha khoa nhập từ Hàn Quốc hay châu Âu.",
            isCorrect: false,
            feedback: "Nhãn hiệu ghế không giải thích vì sao bình quân lợi nhuận/cơ sở rơi 45%."
          },
          {
            label: "Hỏi thời gian chờ trung bình ngoài quầy lễ tân là bao nhiêu phút.",
            isCorrect: false,
            feedback: "Quá chi tiết vận hành trước khi kiểm tra phân bổ cohort."
          },
          {
            label: "Hỏi số lượng biển quảng cáo ngoài trời quanh quận Hoàn Kiếm.",
            isCorrect: false,
            feedback: "Chưa chạm vào cấu trúc phòng khám cũ vs mới."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung cấu trúc MECE cho bài toán chuỗi dịch vụ mở rộng nhanh bị tụt lợi nhuận bình quân?",
        exhibit: null,
        choices: [
          {
            label: "Lập danh sách 10 lý do có thể khiến khách ngại đi khám răng.",
            isCorrect: false,
            feedback: "Thiếu định lượng và không cô lập được ảnh hưởng từ mở rộng."
          },
          {
            label: "Phân tích 3 lớp: (1) Hiệu ứng pha loãng Cohort mới (công suất ghế thấp dưới điểm hòa vốn định phí); (2) Ăn mòn vùng khách (Cannibalization giữa cơ sở cũ & mới <2 km); (3) Kinh tế từng cơ sở (Service Mix & Cơ chế khuyến khích bác sĩ).",
            isCorrect: true,
            feedback: "Khung cực kỳ sắc bén: giải thích trọn vẹn cả yếu tố pha loãng danh mục lẫn sụt biên gộp bên trong từng cơ sở."
          },
          {
            label: "Chỉ tính tiền thuê mặt bằng chia cho số phòng khám.",
            isCorrect: false,
            feedback: "Bỏ qua công suất ghế, ăn mòn địa bàn và cấu trúc hoa hồng bác sĩ."
          },
          {
            label: "So sánh lương y tá với bệnh viện công.",
            isCorrect: false,
            feedback: "Không giải thích mức sụt giảm -45%."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bộ dữ liệu nào giúp bạn bóc tách ngay cả 3 lớp nguyên nhân trên?",
        exhibit: null,
        choices: [
          {
            label: "Xin ảnh chụp mặt tiền của 12 phòng khám mới mở.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không giúp tính được hiệu suất hay biên lợi nhuận."
          },
          {
            label: "Xin phân rã lợi nhuận & công suất ghế của 20 phòng khám theo nhóm tuổi/khoảng cách (độc lập vs bị trùng vùng phủ vs mới mở), kèm thay đổi chính sách hoa hồng bác sĩ theo cơ cấu dịch vụ.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 phơi bày đầy đủ bức tranh phía sau con số -45%."
          },
          {
            label: "Xin danh sách nhà cung cấp kem đánh răng tại quầy.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Doanh thu bán lẻ kem đánh răng chiếm tỷ trọng không đáng kể."
          },
          {
            label: "Xin giờ mở cửa cuối tuần của phòng khám thứ 15.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phản ánh vấn đề toàn chuỗi."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, phân tích định lượng nào giải thích chính xác mức giảm -45% (từ 2.40 tỷ xuống 1.32 tỷ)?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Lợi nhuận / cơ sở (Tỷ VND/năm) theo nhóm Cohort",
          unit: "tỷ VND",
          labels: ["Độc lập (5 CS)", "Bị ăn mòn (3 CS)", "Mới mở (12 CS)", "Bình quân 20 CS"],
          series: [
            { name: "LN/cơ sở (Tỷ VND)", data: [2.4, 1.6, 0.8, 1.32] }
          ]
        },
        choices: [
          {
            label: "Thị trường nha khoa đã bão hòa nên cả 8 cơ sở cũ đều tụt còn 1.32 tỷ/cơ sở.",
            isCorrect: false,
            feedback: "Sai: 5 cơ sở cũ đứng độc lập (>3 km) vẫn lãi nguyên 2.40 tỷ/năm với công suất ghế 78%!"
          },
          {
            label: "Không phải thị trường bão hòa (5 cơ sở độc lập vẫn đạt 2.40 tỷ). Mức rơi -45% là tổng hòa 3 lỗi: (1) 12 cơ sở mới đạt công suất ghế chỉ 42% nên lãi 0.80 tỷ; (2) 3 cơ sở cũ bị mở chèn <2 km kéo lãi xuống 1.60 tỷ; (3) Đổi hoa hồng sang 25% Doanh thu (chiếm 55.6% GP ở ca Implant/Khay) khiến bác sĩ đẩy dịch vụ vật tư cao biên gộp thấp (45%) thay vì tổng quát (85%).",
            isCorrect: true,
            feedback: "Chính xác tuyệt đối! Bạn phát hiện cả hiệu ứng thống kê (cohort dilution + cannibalization) lẫn bẫy incentive ẩn (25% Revenue > 55% GP)."
          },
          {
            label: "Nên giảm giá niêm yết Implant xuống 50% để tăng công suất ghế lên 90%.",
            isCorrect: false,
            feedback: "Implant vốn đã có chi phí vật tư/labo tới 55%; giảm giá 50% biến mọi ca làm ra thành lỗ nặng."
          },
          {
            label: "Chỉ cần sa thải bớt 1/2 bác sĩ ở 5 phòng khám độc lập để chia sang phòng khám mới.",
            isCorrect: false,
            feedback: "5 phòng khám độc lập đang kín lịch (78%) và đóng góp gần nửa lợi nhuận chuỗi (12.0/26.4 tỷ)."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis đắt giá giúp chủ chuỗi nhìn đúng thực trạng thay vì lo lắng cảm tính?",
        exhibit: null,
        choices: [
          {
            label: "Mô hình lõi của SmileCare vẫn rất khỏe (5 điểm độc lập vẫn đạt 2.40 tỷ/năm), vấn đề nằm ở mở rộng thiếu kỷ luật khoảng cách (<2 km) gây loãng công suất ghế (42%) và cơ chế hoa hồng theo Doanh thu khuyến khích bác sĩ bán ca biên thấp.",
            isCorrect: true,
            feedback: "Rõ ràng, có cấu trúc và trút bỏ hiểu lầm 'bão hòa' hoặc 'tay nghề bác sĩ xuống cấp'."
          },
          {
            label: "Phải đóng cửa ngay cả 12 phòng khám mới trong tháng này.",
            isCorrect: false,
            feedback: "12 cơ sở mới vẫn tạo lãi +9.6 tỷ dương chứ không lỗ vận hành; chỉ cần thời gian & kênh khách B2B để kéo công suất từ 42% lên >=70%."
          },
          {
            label: "Chuyển chuỗi sang mô hình làm đẹp spa để bù lợi nhuận.",
            isCorrect: false,
            feedback: "Phân tán thương hiệu y khoa nha khoa cốt lõi."
          },
          {
            label: "Tăng lương cứng bác sĩ gấp đôi và bỏ hoàn toàn hoa hồng.",
            isCorrect: false,
            feedback: "Chuyển sang định phí cứng cao sẽ làm điểm hòa vốn ở 12 cơ sở công suất 42% nặng nề hơn nữa."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Kế hoạch hành động 12 tháng khôi phục lợi nhuận/cơ sở cho SmileCare?",
        exhibit: null,
        choices: [
          {
            label: "Tiếp tục mở thêm 10 cơ sở mới nữa ở các khu vực trung tâm để lấy quy mô thương hiệu.",
            isCorrect: false,
            feedback: "Nhân rộng ăn mòn địa bàn và kéo công suất bình quân xuống thấp hơn nữa."
          },
          {
            label: "(1) Tạm dừng mở mới 12 tháng để dồn khách B2B (gói khám răng doanh nghiệp/bảo hiểm) đẩy công suất ghế 12 cơ sở mới từ 42% lên >=70%, đồng thời chia sẻ lịch bác sĩ xoay tua giữa các điểm gần nhau; (2) Ban hành quy tắc khoảng cách mở điểm >= 3 km; (3) Sửa ngay hoa hồng bác sĩ quay về % trên Lợi nhuận gộp (sau trừ labo/vật tư) kèm thưởng tỷ lệ tái khám định kỳ.",
            isCorrect: true,
            feedback: "Hoàn hảo! Chữa đúng cả 3 căn bệnh: công suất cohort mới, ăn mòn địa bàn và lệch chuẩn hoa hồng."
          },
          {
            label: "Giữ nguyên hoa hồng 25% Doanh thu nhưng cắt 50% chi phí vật tư bằng hàng không rõ nguồn gốc.",
            isCorrect: false,
            feedback: "Rủi ro tai biến y khoa và sụp đổ uy tín thương hiệu."
          },
          {
            label: "Bắt buộc 3 cơ sở bị ăn mòn phải tự tăng giá dịch vụ thêm 40%.",
            isCorrect: false,
            feedback: "Tăng giá riêng 3 điểm có cạnh tranh sát vách chỉ đuổi hết khách sang điểm lân cận."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Tạm dừng mở mới 12 tháng, lấp công suất 12 cơ sở mới từ 42% -> 70%+ qua gói khám B2B & xoay tua bác sĩ, khóa luật khoảng cách >=3 km và chuyển hoa hồng bác sĩ về % trên Gross Profit sau vật tư.",
      reasoning: [
        "5 cơ sở trưởng thành đứng độc lập vẫn đạt 2.40 tỷ lợi nhuận/năm (78% công suất ghế) -> mô hình gốc không hề suy yếu.",
        "Mức sụt -45% bình quân (2.40B -> 1.32B) bị gây ra bởi 12 điểm mới còn ở pha ramp-up 42% (0.80B/CS), 3 điểm cũ bị mở đè vùng phủ <2 km (1.60B/CS) và cơ chế hoa hồng 25% doanh thu.",
        "Trả hoa hồng trên Doanh thu khiến chi phí thù lao chiếm tới 55.6% Gross Profit ở ca vật tư đắt (Implant/Khay), triệt tiêu biên lợi nhuận của chuỗi."
      ],
      risks: [
        "Bác sĩ phản ứng khi đổi lại công thức hoa hồng về % Gross Profit: tính bảng quy đổi đảm bảo bác sĩ làm tốt ca tổng quát biên cao vẫn giữ nguyên hoặc tăng thu nhập.",
        "Một số mặt bằng trong 12 điểm mới thực sự quá gần điểm cũ (<1.5 km) không thể lấp ghế: xem xét hợp nhất 2 điểm sát nhau khi hết hạn cọc."
      ]
    },
    intentReveal: {
      skillTested: "Same-Store vs Cohort Dilution Analysis, Spatial Cannibalization & Sales Incentive Misalignment (% Revenue vs % Gross Profit).",
      commonTrap: "Nhìn số bình quân toàn chuỗi (-45%) rồi kết luận thị trường bão hòa, hoặc không phát hiện ra 25% hoa hồng trên Doanh thu đồng nghĩa 55.6% Gross Profit khi vật tư chiếm 55%.",
      whyAlternativesFail: "Mở thêm điểm chỉ làm nặng thêm bài toán pha loãng định phí, còn đóng cửa đồng loạt 12 cơ sở đang lãi +9.6 tỷ sẽ đốt sạch vốn đầu tư thiết bị y tế."
    }
  },
  {
    id: "gen-08",
    code: "GEN-08",
    track: "general",
    subtrack: "general",
    industry: "Sản xuất Bao bì B2B",
    difficulty: "Trung bình",
    lang: "vi",
    title: "PackPro — Thua thầu B2B liên tiếp vì giá chào cao hơn đối thủ 8%",
    hook: "Chào giá 30.0 triệu/tấn (biên lãi chỉ 6.7%) nhưng thua sạch trước đối thủ chào 27.6 triệu/tấn — đối thủ có thực sự bán lỗ?",
    prompt: "PackPro sản xuất 10,000 tấn bao bì nhựa/năm (nhà máy định phí 60 tỷ/năm) và chào thầu ở mức 30.0 triệu VND/tấn (chỉ lời mỏng 2.0 triệu/tấn = 6.7%). Trong 6 tháng qua, PackPro thua 4/5 gói thầu lớn vì một đối thủ có quy mô máy tương đương chào giá 27.6 triệu/tấn (-8.0%). Giám đốc kinh doanh khẳng định đối thủ đang bán phá giá chịu lỗ. Hãy kiểm chứng và đề xuất chiến lược phản công.",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Bóc tách Giá thành trên 1 tấn thành phẩm (Triệu VND/tấn)",
        headers: ["Thành phần chi phí / tấn", "PackPro (10,000 tấn · OEE 60%)", "Đối thủ (13,333 tấn · OEE 80%)", "Chênh lệch (Gap)"],
        rows: [
          ["Nguyên liệu nhựa/giấy lý thuyết", "14.0M", "14.0M", "0.0M (mua cùng giá đầu vào)"],
          ["Phế phẩm & Hao hụt cài máy (Scrap)", "1.5M (tỷ lệ 9.7%)", "0.5M (tỷ lệ 3.4%)", "+1.0M/tấn"],
          ["Định phí nhà máy (60 tỷ / Sản lượng)", "6.0M (60B / 10k tấn)", "4.5M (60B / 13.33k tấn)", "+1.5M/tấn"],
          ["Điện năng & Nhân công trực tiếp", "4.5M", "3.8M", "+0.7M/tấn"],
          ["Vận chuyển & SG&A", "2.0M", "1.8M", "+0.2M/tấn"],
          ["Tổng Giá thành & Biên tại giá chào", "28.0M -> Chào 30.0M (Lãi +2.0M)", "24.6M -> Chào 27.6M (Lãi +3.0M!)", "Gap tổng = +3.4M/tấn"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Chẩn đoán nguyên nhân OEE thấp (60%) & Hao hụt 9.7% tại PackPro",
        headers: ["Chỉ số vận hành", "PackPro hiện tại", "Chuẩn đối thủ (Best Practice)", "Nguyên nhân gốc tại PackPro"],
        rows: [
          ["Thời gian dừng chuyển đổi khuôn", "22% tổng giờ máy", "7% tổng giờ máy", "Nhận ồ ạt đơn lô siêu nhỏ (<500kg) không MOQ"],
          ["Phế phẩm đầu chuyền (Setup waste)", "9.7% (1.5M/tấn)", "3.4% (0.5M/tấn)", "Mỗi lần đổi khuôn mất ~120kg nhựa xả thử"],
          ["Tiềm năng cải thiện (SMED + MOQ)", "OEE 60% -> 78–80%; Scrap <= 4%", "Giảm tổng giá thành ~ -2.9M/tấn", "Giá thành mới ~ 25.1M/tấn -> Chào 27.4M vẫn lãi +2.3M (8.4%)!"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify đầu tiên giúp tránh kết luận võ đoán 'đối thủ bán lỗ phá giá'?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận hai bên có đấu thầu cùng tiêu chuẩn chất lượng/độ dày nhựa không, và mục tiêu là hạ giá thành thực chất để thắng thầu có lãi (tối thiểu >= 8% biên) chứ không bán dưới giá vốn.",
            isCorrect: true,
            feedback: "Rất chính xác! Phải loại trừ trường hợp đối thủ giảm chất lượng (độ dày/nhựa tái sinh) trước khi đối chiếu cấu trúc hiệu suất sản xuất."
          },
          {
            label: "Hỏi năm sinh của giám đốc nhà máy đối thủ.",
            isCorrect: false,
            feedback: "Không liên quan tới phân tích giá thành."
          },
          {
            label: "Hỏi PackPro đang sử dụng phần mềm kế toán nào.",
            isCorrect: false,
            feedback: "Không giải thích chênh lệch chi phí sản xuất."
          },
          {
            label: "Hỏi màu sắc hạt nhựa nguyên sinh phổ biến nhất.",
            isCorrect: false,
            feedback: "Không phải nguyên nhân thua thầu 8%."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung phân tích Cost Benchmarking sản xuất nào bóc đúng 3.4 triệu/tấn chênh lệch?",
        exhibit: null,
        choices: [
          {
            label: "Chỉ xem bảng báo giá hạt nhựa từ nhà cung cấp.",
            isCorrect: false,
            feedback: "Chênh lệch có thể nằm ở hiệu suất chuyển đổi, phế phẩm và hấp thụ định phí chứ không chỉ giá hạt nhựa."
          },
          {
            label: "Phân rã Cost/Tấn giao khách: [Giá nguyên liệu đầu vào] + [Hao hụt phế phẩm Scrap] + [Định phí nhà máy hấp thụ theo OEE] + [Điện & Nhân công biến đổi] + [Logistics], từ đó tìm nguyên nhân vận hành (quy mô lô hàng & đổi khuôn).",
            isCorrect: true,
            feedback: "Chuẩn xác tuyệt đối cho Manufacturing Operations Case!"
          },
          {
            label: "Phỏng vấn nhân viên phòng marketing về thiết kế logo trên thùng carton.",
            isCorrect: false,
            feedback: "Thị trường B2B đấu thầu dựa trên giá thành và tiêu chuẩn kỹ thuật, không phải logo quảng cáo."
          },
          {
            label: "Chỉ đề xuất giảm lương công nhân 20% để giảm giá bán.",
            isCorrect: false,
            feedback: "Cắt lương công nhân trực tiếp không đủ kéo 3.4M/tấn lại gây nghỉ việc hàng loạt."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần xin bộ dữ liệu nào để chứng minh đối thủ có đang bán lỗ hay không và tìm đòn bẩy cắt giá thành?",
        exhibit: null,
        choices: [
          {
            label: "Xin danh sách tất cả khách hàng từ 5 năm trước.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phản ánh cấu trúc giá thành hiện tại."
          },
          {
            label: "Xin bảng bóc tách Giá thành trên 1 tấn (so sánh với benchmark đối thủ) và dữ liệu vận hành dây chuyền (OEE, thời gian đổi khuôn, tỷ lệ phế phẩm, kích thước lô hàng).",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chuẩn xác! Exhibit 1 & Exhibit 2 chứng minh ngay đối thủ không hề bán lỗ mà đang thắng nhờ OEE và kiểm soát phế phẩm."
          },
          {
            label: "Xin số lượng bóng đèn LED lắp trong kho thành phẩm.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi tiết quá nhỏ nhặt."
          },
          {
            label: "Xin hợp đồng thuê xe đưa đón nhân viên văn phòng.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không liên quan tới khoảng cách 8% giá thầu."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, nhận định nào là sự thật định lượng đằng sau giá chào 27.6 triệu/tấn của đối thủ?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "So sánh Cấu trúc Giá thành / tấn (Triệu VND): PackPro vs Đối thủ",
          unit: "M VND/tấn",
          labels: ["Phế phẩm Scrap", "Định phí hấp thụ", "Điện & Nhân công", "Tổng giá thành"],
          series: [
            { name: "PackPro (OEE 60%)", data: [1.5, 6.0, 4.5, 28.0] },
            { name: "Đối thủ (OEE 80%)", data: [0.5, 4.5, 3.8, 24.6] }
          ]
        },
        choices: [
          {
            label: "Đối thủ chắc chắn đang bán lỗ 0.4M/tấn ở giá 27.6M giống như PackPro sẽ lỗ nếu hạ giá ngay.",
            isCorrect: false,
            feedback: "Sai! Đối thủ có giá thành chỉ 24.6M/tấn nên chào 27.6M họ vẫn lời 3.0M/tấn (biên 10.9%, cao hơn cả biên 6.7% của PackPro!)."
          },
          {
            label: "Đối thủ không hề bán lỗ: giá thành họ chỉ 24.6M/tấn (lãi +3.0M/tấn ở giá 27.6M). PackPro đắt hơn 3.4M/tấn chủ yếu do (1) OEE 60% vs 80% làm định phí mỗi tấn đội thêm +1.5M và điện/nhân công +0.7M, (2) Phế phẩm đổi khuôn 9.7% làm tốn thêm +1.0M/tấn — cả hai đều bắt nguồn từ việc nhận quá nhiều đơn lô siêu nhỏ.",
            isCorrect: true,
            feedback: "Phân tích chuẩn B2B Manufacturing! Chính xác tới từng 0.1 triệu/tấn."
          },
          {
            label: "Nguyên liệu nhựa của đối thủ rẻ hơn PackPro 3.4M/tấn.",
            isCorrect: false,
            feedback: "Cả hai cùng mua nguyên liệu lý thuyết 14.0M/tấn; chênh lệch nằm hoàn toàn ở vận hành trong nhà máy."
          },
          {
            label: "Chỉ cần giảm 5% chi phí vận chuyển (0.1M/tấn) là PackPro thắng lại thầu ngay.",
            isCorrect: false,
            feedback: "0.1M/tấn không thấm vào đâu so với chênh lệch 3.4M/tấn."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis chấn chỉnh lại góc nhìn của Giám đốc Kinh doanh?",
        exhibit: null,
        choices: [
          {
            label: "Đối thủ không bán phá giá — họ đạt giá thành thấp hơn ta tới 3.4M/tấn (24.6M vs 28.0M) nhờ OEE 80% & phế phẩm 3.4%. Hạ giá ngay lập tức sẽ làm ta lỗ; lối ra duy nhất là xử lý nút thắt đổi khuôn đơn nhỏ để hạ giá thành xuống ~25.1M trước.",
            isCorrect: true,
            feedback: "Sắc bén! Đặt đúng bài toán nội bộ lên bàn lãnh đạo thay vì đổ lỗi thị trường."
          },
          {
            label: "Nên tố cáo đối thủ bán phá giá lên hiệp hội ngành.",
            isCorrect: false,
            feedback: "Đối thủ lãi tới 10.9%, hoàn toàn không có hành vi bán phá giá dưới giá vốn."
          },
          {
            label: "Từ bỏ phân khúc bao bì nhựa FMCG vì không bao giờ cạnh tranh nổi.",
            isCorrect: false,
            feedback: "PackPro có năng lực nguyên liệu ngang ngửa (14.0M/tấn) và cùng định phí 60B; chỉ cần tối ưu lịch chạy máy là lấy lại lợi thế."
          },
          {
            label: "Vay tiền mua gấp thêm 2 dây chuyền mới dù dây chuyền cũ mới chạy 60% công suất.",
            isCorrect: false,
            feedback: "Mua thêm máy khi OEE chỉ 60% sẽ đẩy định phí tăng thêm và làm giá thành càng đắt."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Kế hoạch 4 tháng lấy lại sức cạnh tranh đấu thầu ở mức giá ~27.4 triệu/tấn có lãi?",
        exhibit: null,
        choices: [
          {
            label: "Giảm giá bán xuống 27.4 triệu/tấn ngay hôm nay dù giá thành vẫn là 28.0 triệu.",
            isCorrect: false,
            feedback: "Lỗ -0.6M mỗi tấn giao đi."
          },
          {
            label: "(1) Áp ngưỡng đặt hàng tối thiểu (MOQ) & phụ phí chuyển đổi khuôn cho đơn lẻ <500kg (loại bỏ đơn gây 22% downtime); (2) Áp dụng kỹ thuật đổi khuôn nhanh (SMED) & gộp lịch chạy cùng họ màu/kích thước để kéo OEE từ 60% lên ~78–80% và hạ phế phẩm từ 9.7% xuống <= 4.0% -> Cắt ~2.9M/tấn giá thành xuống còn ~25.1M/tấn; (3) Đấu thầu lại khách lớn ở mức 27.4M/tấn với biên lãi +8.4%.",
            isCorrect: true,
            feedback: "Khuyến nghị đầy đủ quy trình kỹ thuật (SMED + Batch Scheduling + MOQ) quy đổi trực tiếp ra lợi thế giá đấu thầu 27.4M/tấn có lãi!"
          },
          {
            label: "Chỉ nhận đơn hàng vào ban đêm để tiết kiệm điện mà không sửa lịch đổi khuôn.",
            isCorrect: false,
            feedback: "Tiết kiệm giá điện giờ thấp điểm không bù nổi 22% thời gian máy chết và 1.5M/tấn phế phẩm."
          },
          {
            label: "Chuyển sang dùng 100% nhựa tái chế kém chất lượng mà không báo khách FMCG.",
            isCorrect: false,
            feedback: "Vi phạm hợp đồng chất lượng và mất vĩnh viễn khách hàng lớn."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Không hạ giá chịu lỗ theo kiểu phản xạ; triển khai MOQ + phụ phí đơn nhỏ kết hợp SMED & gộp lịch chạy để nâng OEE từ 60% -> 80% và giảm scrap từ 9.7% -> <=4%, đưa giá thành từ 28.0M về ~25.1M/tấn trước khi chào thầu 27.4M có lãi.",
      reasoning: [
        "Đối thủ không hề bán lỗ: nhờ OEE 80% (13,333 tấn/năm) và scrap 3.4%, giá thành họ chỉ là 24.6M/tấn -> chào 27.6M vẫn đạt biên 10.9% (+3.0M/tấn).",
        "PackPro đắt hơn 3.4M/tấn ở 3 khoản nội bộ: Định phí phân bổ kém (+1.5M/tấn), phế phẩm khởi động máy (+1.0M/tấn) và điện/nhân công (+0.7M/tấn).",
        "Gộp lô theo họ màu & đặt MOQ cắt giảm phân nửa thời gian đổi khuôn (22% -> ~9%), hạ giá thành ~2.9M/tấn xuống ~25.1M để đấu thầu thắng lợi ở 27.4M/tấn (biên 8.4%)."
      ],
      risks: [
        "Khách hàng nhỏ phàn nàn về phụ phí đổi khuôn/MOQ: cung cấp lựa chọn đặt lịch giao gộp theo chu kỳ tháng cố định thay vì bắt buộc phải từ chối họ.",
        "Công nhân kỹ thuật chưa quen quy trình SMED: chạy đào tạo chuẩn hóa trên 1 chuyền mẫu trước khi nhân rộng toàn xưởng."
      ]
    },
    intentReveal: {
      skillTested: "Should-Cost / Unit Cost Benchmarking, OEE Fixed-Cost Absorption Math & Manufacturing Scheduling Economics.",
      commonTrap: "Tin lời bộ phận kinh doanh rằng đối thủ đang 'bán lỗ phá giá' khi thấy giá họ thấp hơn cost của mình, hoặc quên tính lượng tấn hữu ích tăng thêm làm giảm định phí trên mỗi tấn.",
      whyAlternativesFail: "Giảm giá trước khi giảm cost gây lỗ trực tiếp (-0.6M/tấn), còn mua thêm máy khi OEE mới 60% chỉ nhân đôi gánh nặng định phí."
    }
  },
  {
    id: "fin-07",
    code: "FIN-07",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Bán lẻ Điện máy / IPO Valuation",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "TechMart — Định giá IPO, Pha loãng cổ phần & Bẫy P/E",
    hook: "Chuyên viên phân tích định giá 3,920 tỷ bằng NTM P/E 14x, nhưng CFO dùng EV/EBITDA trừ nợ thuê IFRS 16 lại chỉ ra con số thấp hơn hẳn.",
    prompt: "Chuỗi bán lẻ điện máy TechMart chuẩn bị IPO phát hành cổ phần sơ cấp để huy động 500 tỷ VND tiền mặt mở rộng hệ thống. Dự phóng 12 tháng tới (NTM): EBITDA = 500 tỷ, Lợi nhuận ròng = 280 tỷ (hiện có 100 triệu cổ phiếu trước IPO). Trên bảng cân đối: Tổng nợ vay & Nợ thuê tài chính mặt bằng dài hạn = 1,700 tỷ, Tiền mặt = 200 tỷ (Net Debt = 1,500 tỷ). Trung vị các hãng niêm yết cùng ngành có NTM EV/EBITDA = 9.0x và NTM P/E = 14.0x (với đòn bẩy trung bình ngành chỉ ~1.0x vs 3.0x của TechMart, và TechMart đang hưởng ưu đãi thuế 10% sắp hết hạn năm sau). Thông lệ IPO cần chiết khấu ~15–17%. Nên định giá chào bán thế nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Dữ liệu Định giá So sánh (TechMart vs Ngành)",
        headers: ["Chỉ tiêu tài chính", "TechMart (NTM)", "Trung vị Peers ngành", "Lưu ý chuẩn hóa"],
        rows: [
          ["NTM EBITDA / Net Income", "500 tỷ / 280 tỷ", "Bội số: 9.0x EV/EBITDA · 14.0x P/E", "Net Income TechMart hưởng thuế ưu đãi 10% sắp hết"],
          ["Tổng Nợ (gồm Nợ thuê mặt bằng) - Tiền", "1,700 - 200 = 1,500 tỷ Net Debt", "Net Debt / EBITDA ~ 1.0x", "TechMart vay & thuê đòn bẩy tới 3.0x EBITDA!"],
          ["Pre-Money EV (500 × 9.0x)", "4,500 tỷ", "—", "EV/EBITDA chuẩn hóa khác biệt đòn bẩy & thuế"],
          ["Pre-Money Equity Value hợp lý", "4,500 - 1,500 = 3,000 tỷ (30,000đ/cp)", "Bẫy P/E thô: 280 × 14 = 3,920 tỷ", "P/E định giá vống +30.7% do quên nợ thuê & ưu đãi thuế!"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Cấu trúc chào bán IPO (Huy động 500 tỷ) & Tác động pha loãng",
        headers: ["Hạng mục IPO", "Giá trị ở mức Chiết khấu ~16.7%", "Công thức kiểm tra"],
        rows: [
          ["Giá trị Pre-Money sau chiết khấu IPO", "2,500 tỷ VND", "3,000 tỷ × (1 - 16.7%) = 2,500 tỷ -> 25,000đ/cp"],
          ["Số cổ phiếu phát hành mới (huy động 500 tỷ)", "20 triệu cổ phiếu", "500 tỷ / 25,000đ = 20M cp mới"],
          ["Tổng cổ phiếu Post-IPO & Post-Money Cap", "120 triệu cp · 3,000 tỷ", "Cổ đông mới nắm 20 / 120 = 16.7%"],
          ["Pha loãng EPS ngắn hạn & Ngưỡng ROE biên", "2,800đ -> 2,333đ (-16.7%)", "500 tỷ vốn mới cần tạo >= 56 tỷ LNST/năm (ROE >= 11.2%) để bù EPS"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Trước khi tính giá chào sàn, câu hỏi Clarify nào quyết định chọn đúng bội số định giá và cấu trúc đợt phát hành?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận mục tiêu phát hành cổ phiếu sơ cấp (tiền 500 tỷ đi vào công ty chứ không phải cổ đông sáng lập bán tháo) và làm rõ nghĩa vụ Nợ thuê mặt bằng (Lease Liabilities) cũng như tính bền vững của thuế suất TNDN năm sau.",
            isCorrect: true,
            feedback: "Chuẩn Investment Banking! Nợ thuê mặt bằng + thuế ưu đãi sắp hết là hai yếu tố khiến EV/EBITDA và P/E tách nhau tới 30%."
          },
          {
            label: "Hỏi sàn chứng khoán HOSE dự kiến mất bao nhiêu ngày mở mã mới.",
            isCorrect: false,
            feedback: "Thủ tục hành chính không quyết định mức định giá chào bán."
          },
          {
            label: "Hỏi chuỗi có bán tủ lạnh kèm bảo hành 2 năm không.",
            isCorrect: false,
            feedback: "Quá chi tiết vận hành bán lẻ."
          },
          {
            label: "Hỏi tên công ty thiết kế bản cáo bạch.",
            isCorrect: false,
            feedback: "Không liên quan tới định giá IPO."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung 4 bước Định giá & Cấu trúc chào bán IPO cho TechMart?",
        exhibit: null,
        choices: [
          {
            label: "Lấy trung bình cộng giữa giá từ P/E (3,920 tỷ) và EV (4,500 tỷ).",
            isCorrect: false,
            feedback: "Sai nguyên tắc tài chính: 4,500 tỷ là Enterprise Value (nợ + vốn), không thể cộng trung bình với Equity Value!"
          },
          {
            label: "(1) Chọn EV/EBITDA để trung hòa khác biệt đòn bẩy 3.0x và thuế ưu đãi; (2) Cầu nối từ EV sang Pre-Money Equity Value (trừ 1,500 tỷ Net Debt); (3) Áp chiết khấu IPO (~15–17%) -> Giá chào bán/cp; (4) Tính số cổ phần sơ cấp phát hành thêm & mức pha loãng EPS + ROE biên tối thiểu.",
            isCorrect: true,
            feedback: "Cấu trúc hoàn hảo chuẩn Equity Capital Markets (ECM)."
          },
          {
            label: "Chỉ lấy giá trị sổ sách tài sản cố định chia 100 triệu cổ phiếu.",
            isCorrect: false,
            feedback: "Chuỗi bán lẻ điện máy định giá theo khả năng sinh lời dòng tiền (EV/EBITDA), không phải giá trị thanh lý tài sản."
          },
          {
            label: "Đặt giá chào sàn bằng đúng đối thủ cao nhất thị trường mà không cần chiết khấu IPO.",
            isCorrect: false,
            feedback: "Không có IPO discount khiến quỹ tổ chức không có động lực tham gia dựng sổ."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần mở khóa bộ dữ liệu nào để giải thích chênh lệch giữa định giá P/E và EV/EBITDA cũng như tính pha loãng?",
        exhibit: null,
        choices: [
          {
            label: "Xin số lượng điều hòa bán ra trong tháng 6 năm ngoái.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không đủ dữ liệu định giá toàn chuỗi."
          },
          {
            label: "Xin bảng đối chiếu bội số ngành (EV/EBITDA vs P/E), chi tiết Nợ & Nợ thuê mặt bằng (1,700 tỷ), thuế suất ưu đãi sắp hết, và tham số phát hành sơ cấp 500 tỷ.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 cung cấp đủ toàn bộ dữ liệu để tính giá IPO & pha loãng EPS."
          },
          {
            label: "Xin hợp đồng quảng cáo của đối thủ số 1.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không nằm trong công thức định giá doanh nghiệp."
          },
          {
            label: "Xin mức lương của nhân viên thu ngân cửa hàng.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi phí lương đã nằm trong NTM EBITDA 500 tỷ."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, giá cổ phiếu IPO hợp lý (sau chiết khấu ~16.7%) và mức pha loãng EPS tức thời là bao nhiêu?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "So sánh Định giá Pre-Money Equity Value (Tỷ VND)",
          unit: "tỷ VND",
          labels: ["Bẫy P/E (Chưa điều chỉnh)", "Hợp lý (EV/EBITDA - Debt)", "Pre-Money IPO (-16.7%)"],
          series: [
            { name: "Tỷ VND", data: [3920, 3000, 2500] }
          ]
        },
        choices: [
          {
            label: "Dùng P/E ra Pre-Money 3,920 tỷ -> giá chào hợp lý là 39,200đ/cp.",
            isCorrect: false,
            feedback: "Định giá vống tới +920 tỷ (+30.7%) do bỏ qua đòn bẩy nợ/thuê 1,500 tỷ (3.0x EBITDA) và thuế ưu đãi sắp hết hạn!"
          },
          {
            label: "EV = 500 × 9.0x = 4,500 tỷ -> Trừ 1,500 tỷ Net Debt còn 3,000 tỷ Equity hợp lý (30k/cp). Sau chiết khấu IPO 16.7% còn Pre-Money 2,500 tỷ -> Giá chào 25,000đ/cp. Huy động 500 tỷ cần phát hành 20M cổ phiếu mới (tổng 120M cp), làm EPS tạm thời pha loãng 16.7% từ 2,800đ xuống 2,333đ/cp.",
            isCorrect: true,
            feedback: "Tính toán chuẩn chỉnh tuyệt đối! Mọi bước từ EV -> Equity Value -> IPO Discount -> Primary Dilution đều khớp chính xác."
          },
          {
            label: "Vì có 200 tỷ tiền mặt nên được cộng thêm 200 tỷ vào 4,500 tỷ thành 4,700 tỷ (47,000đ/cp).",
            isCorrect: false,
            feedback: "Quên trừ tổng nợ vay & nợ thuê dài hạn 1,700 tỷ! Net Debt = 1,700 - 200 = 1,500 tỷ phải TRỪ khỏi EV."
          },
          {
            label: "Phát hành 20 triệu cổ phiếu mới làm tổng cổ phiếu tăng nhưng EPS vẫn giữ nguyên 2,800đ/cp ngay lập tức.",
            isCorrect: false,
            feedback: "Mẫu số cổ phiếu tăng ngay từ 100M lên 120M trước khi 500 tỷ vốn mới kịp đầu tư mở cửa hàng sinh lợi -> EPS giảm xuống 2,333đ."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis giúp thuyết phục cổ đông sáng lập TechMart chấp nhận vùng giá 25,000đ/cp thay vì 33,000–39,000đ?",
        exhibit: null,
        choices: [
          {
            label: "Định giá theo P/E thô (3,920 tỷ) bỏ qua gánh nặng nợ thuê 1,500 tỷ và cú nhảy thuế năm sau; chào bán quanh 25,000đ/cp (chiết khấu ~16.7% trên Equity Value 3,000 tỷ) giúp dựng sổ thành công 500 tỷ và tạo dư địa tăng giá hậu niêm yết thay vì 'vỡ giá' ngày lên sàn.",
            isCorrect: true,
            feedback: "Thuyết phục cả về kỹ thuật tài chính lẫn chiến lược thị trường vốn (ECM)."
          },
          {
            label: "Nên hoãn IPO vô thời hạn hoặc bán toàn bộ 100% công ty ở giá 15,000đ/cp.",
            isCorrect: false,
            feedback: "Không cần hoãn nếu vùng giá 25,000đ đã thu đủ 500 tỷ vốn tăng trưởng với bội số EV/EBITDA hợp lý 7.5x post-discount."
          },
          {
            label: "Chủ động vay thêm 500 tỷ ngân hàng để giữ nguyên 39,200đ/cp khi lên sàn.",
            isCorrect: false,
            feedback: "Đòn bẩy hiện tại đã 3.0x EBITDA (gấp 3 trung vị ngành), vay thêm sẽ làm giảm mạnh định giá Equity."
          },
          {
            label: "Công bố lợi nhuận ròng cao gấp đôi bằng cách tạm hoãn bảo trì cửa hàng.",
            isCorrect: false,
            feedback: "Làm đẹp sổ sách ngắn hạn sẽ bị kiểm toán & quỹ ngoại phát hiện khi Due Diligence."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Khuyến nghị cơ cấu đợt IPO TechMart trình HĐQT?",
        exhibit: null,
        choices: [
          {
            label: "Chốt cứng mức giá 39,000đ/cp theo công thức NTM P/E 14x.",
            isCorrect: false,
            feedback: "Gần như chắc chắn thất bại dựng sổ khi nhà đầu tư tổ chức trừ nợ thuê IFRS 16."
          },
          {
            label: "(1) Định vị khung giá dựng sổ (Bookbuilding) quanh 24,500đ–26,000đ/cp (mục tiêu 25,000đ/cp theo EV/EBITDA 9.0x chuẩn hóa trừ 1,500 tỷ Net Debt và chiết khấu IPO ~16.7%); (2) Phát hành ~20 triệu cổ phiếu sơ cấp (pha loãng 16.7%) thu 500 tỷ; (3) Cam kết rõ lộ trình giải ngân 500 tỷ vào các điểm bán hoàn vốn nhanh đạt ROE biên >= 11.2% (+56 tỷ LNST/năm) trong 18 tháng để bù trọn phần pha loãng EPS.",
            isCorrect: true,
            feedback: "Khuyến nghị chuẩn mực bậc thầy: vừa chốt khung giá thực tế vừa trao cho nhà đầu tư câu chuyện 'anti-dilution' thuyết phục."
          },
          {
            label: "Chỉ phát hành 5 triệu cổ phiếu với giá 100,000đ/cp để giữ pha loãng dưới 5%.",
            isCorrect: false,
            feedback: "Không thể bán cổ phiếu ở bội số P/E > 35x khi trung vị ngành chỉ 14x."
          },
          {
            label: "Dùng 500 tỷ huy động được để chia cổ tức ngay cho cổ đông hiện hữu.",
            isCorrect: false,
            feedback: "Nhà đầu tư IPO rót vốn sơ cấp (primary) để tài trợ tăng trưởng mở rộng cửa hàng, không phải để trả cổ tức cho chủ cũ."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Dùng EV/EBITDA (9.0x) trừ 1,500 tỷ Net Debt + chiết khấu IPO ~16.7% để chào bán mục tiêu 25,000đ/cp (20M cổ phiếu mới thu 500 tỷ, pha loãng 16.7%) kèm cam kết ROE vốn mới >= 11.2%.",
      reasoning: [
        "TechMart có đòn bẩy + nợ thuê tới 3.0x EBITDA (vs ngành 1.0x) và thuế ưu đãi sắp hết -> NTM P/E 14x (3,920 tỷ) định giá vống +30.7% so với thực chất EV/EBITDA (4,500 tỷ EV - 1,500 tỷ Net Debt = 3,000 tỷ Equity).",
        "Chiết khấu IPO ~16.7% đưa Pre-Money Equity Value về 2,500 tỷ (25,000đ/cp), phát hành 20M cổ phiếu mới (tổng 120M cp) -> EPS tạm điều chỉnh từ 2,800đ xuống 2,333đ (-16.7%).",
        "Khoản vốn mới 500 tỷ cần tạo thêm >= 56 tỷ lợi nhuận sau thuế/năm (ROE biên 11.2%) để khôi phục EPS về 2,800đ (336 tỷ / 120M)."
      ],
      risks: [
        "Thị trường chứng khoán biến động giảm sát ngày chốt sổ: chuẩn bị sẵn dải giá 24,500đ–26,000đ và chốt trước tối thiểu 40–50% với nhà đầu tư neo (cornerstone investors).",
        "Giải ngân mở mới cửa hàng chậm hơn dự kiến làm kéo dài pha loãng EPS: ưu tiên trước 15 mặt bằng đã có lưu lượng sẵn."
      ]
    },
    intentReveal: {
      skillTested: "EV/EBITDA vs P/E Valuation Divergence (Capital Structure & Tax Distortion), IPO Liquidity Discount & Primary EPS Dilution.",
      commonTrap: "Nhân thẳng NTM Net Income với P/E trung vị ngành mà quên điều chỉnh đòn bẩy nợ thuê IFRS 16 (1,500 tỷ Net Debt) và ưu đãi thuế tạm thời, hoặc cộng nhầm tiền mặt mà quên trừ tổng nợ.",
      whyAlternativesFail: "Chào giá theo P/E vống 39k sẽ thất bại khi dựng sổ với quỹ tổ chức; ngược lại không tính ngưỡng bù pha loãng ROE >=11.2% khiến câu chuyện IPO thiếu sức thuyết phục."
    }
  },
  {
    id: "fin-08",
    code: "FIN-08",
    track: "functional-finance",
    subtrack: "finance",
    industry: "F&B / Chuỗi Nhà hàng",
    difficulty: "Cơ bản",
    lang: "vi",
    title: "BistroHouse — Biên lợi nhuận gộp 62% nhưng EBITDA vẫn âm",
    hook: "Giá vốn đồ ăn chỉ 38% (biên gộp tới 62%), nhưng mỗi nhà hàng vẫn lỗ -20 triệu/tháng; tái cấu trúc điểm hòa vốn thế nào?",
    prompt: "Chuỗi nhà hàng BistroHouse (10 cơ sở ở vị trí đắc địa) có doanh thu bình quân 500 triệu VND/cơ sở/tháng, giá vốn thực phẩm/đồ uống 38% (= 190 triệu -> Biên lợi nhuận gộp 62%!). Thế nhưng chuỗi đang lỗ EBITDA -20 triệu/cơ sở/tháng (-2.4 tỷ/năm toàn chuỗi). Nhà sáng lập không hiểu vì sao biên gộp cao ngất mà tiền vẫn hụt. Hãy chẩn đoán Đòn bẩy hoạt động (Operating Leverage) và tái cấu trúc để chuỗi có lãi.",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: P&L bình quân 1 cửa hàng / tháng (Triệu VND)",
        headers: ["Chỉ tiêu (Triệu VND/tháng)", "Hiện tại", "% Doanh thu", "Ngưỡng chuẩn ngành F&B"],
        rows: [
          ["Doanh thu thuần", "500.0M", "100%", "—"],
          ["Giá vốn F&B (COGS)", "-190.0M", "38%", "35–40% (Đang tốt!)"],
          ["Phí biến đổi khác (GrabFood, thẻ, hộp)", "-35.0M", "7%", "6–8%"],
          ["Contribution Margin (CM)", "275.0M", "55.0%", "54–58%"],
          ["Tiền thuê mặt bằng cố định", "-135.0M", "27.0%", "Ngưỡng an toàn <= 12–15%!"],
          ["Lương nhân sự full-time cố định", "-110.0M", "22.0%", "Ngưỡng chuẩn 15–18% (dư nhân sự sáng thứ 2–5)"],
          ["Điện nước, MKT & Bảo trì cố định", "-50.0M", "10.0%", "8–10%"],
          ["Tổng Định phí & EBITDA/cơ sở", "Fixed 295M -> EBITDA -20M", "-4.0%", "BEP hiện tại = 295 / 55% = 536.4M/tháng!"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Kịch bản Chuyển Định phí sang Biến phí (Fixed-to-Variable Restructuring)",
        headers: ["Đòn bẩy tái cấu trúc", "Thay đổi cấu trúc", "Tác động tại 500M Doanh thu & BEP mới"],
        rows: [
          ["Đàm phán thuê mặt bằng chia sẻ doanh thu", "Từ 135M cứng -> 65M cứng + 10% doanh thu", "Tiền thuê ở 500M DT = 115M (-20M), CM% còn 45.0%"],
          ["Tối ưu lịch ca Part-time sáng thứ 2–5", "Cắt dư thừa định phí lương 110M -> 90M", "Tiết kiệm thêm -20M định phí/tháng"],
          ["Kết quả sau tái cấu trúc (tại 500M DT)", "CM mới 225M (45%) - Fixed mới 205M (65+90+50)", "EBITDA = +20M/cơ sở/tháng; BEP hạ từ 536.4M -> 455.6M!"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify đầu tiên khi thấy một chuỗi F&B có biên gộp 62% nhưng lỗ vận hành?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận chất lượng món ăn và độ hài lòng khách hàng vẫn ổn định (chứng tỏ COGS 38% đang lành mạnh), đồng thời làm rõ thời hạn tái đàm phán mặt bằng và mục tiêu đưa chuỗi về EBITDA dương trong 3–6 tháng.",
            isCorrect: true,
            feedback: "Rất chính xác! Xác nhận biên gộp 62% không phải lỗi hay ăn bớt nguyên liệu để tập trung ngay vào các dòng chi phí bên dưới Gross Profit."
          },
          {
            label: "Hỏi chuỗi đang dùng phần mềm POS nào để xuất hóa đơn.",
            isCorrect: false,
            feedback: "Không giải thích mức lỗ -20 triệu/cơ sở/tháng."
          },
          {
            label: "Hỏi thực đơn hiện tại có bao nhiêu món tráng miệng.",
            isCorrect: false,
            feedback: "Chi tiết quá nhỏ so với cấu trúc định phí nhà hàng."
          },
          {
            label: "Hỏi xem đối thủ có mở chi nhánh tại Đà Nẵng không.",
            isCorrect: false,
            feedback: "Chưa liên quan tới lỗ dòng tiền tại 10 cửa hàng hiện tại."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung phân tích Tài chính Vận hành giải thích 'Biên gộp cao nhưng EBITDA âm'?",
        exhibit: null,
        choices: [
          {
            label: "So sánh thực đơn của BistroHouse với nhà hàng Michelin.",
            isCorrect: false,
            feedback: "Không phải khung tài chính vận hành."
          },
          {
            label: "Phân tích P&L từ Gross Profit (62%) xuống EBITDA qua Contribution Margin% và Cấu trúc Định phí (Mặt bằng + Nhân sự + Tiện ích) đối chiếu chuẩn ngành, sau đó tính Điểm hòa vốn (BEP = Fixed / CM%) và các đòn bẩy chuyển định phí thành biến phí.",
            isCorrect: true,
            feedback: "Cấu trúc Break-even & Operating Leverage chuẩn mực cho ngành F&B / Bán lẻ!"
          },
          {
            label: "Chỉ cắt 100% chi phí marketing để chuyển ngay thành lãi.",
            isCorrect: false,
            feedback: "Cắt sạch marketing dễ kéo doanh thu rơi xuống dưới 450M, làm lỗ nặng hơn nữa."
          },
          {
            label: "Tính chi phí khấu hao nội thất bàn ghế trong 20 năm.",
            isCorrect: false,
            feedback: "Khấu hao không nằm trong EBITDA tiền mặt đang âm -20M/tháng."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần yêu cầu dữ liệu nào để chỉ ra đúng thủ phạm ăn mòn biên gộp 62%?",
        exhibit: null,
        choices: [
          {
            label: "Xin danh sách nhà cung cấp rau củ ở Đà Lạt.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Giá vốn 38% (biên gộp 62%) đã nằm ở mức chuẩn tốt rồi!"
          },
          {
            label: "Xin P&L chi tiết từng khoản bên dưới Gross Profit (biến phí sàn, thuê mặt bằng, lương theo ca ngày thường/cuối tuần) đối chiếu chuẩn F&B và phương án chuyển sang thuê chia sẻ doanh thu.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chuẩn xác! Exhibit 1 & Exhibit 2 chỉ thẳng mặt bằng chiếm 27% doanh thu và định phí lương cứng."
          },
          {
            label: "Xin số lượng ly tách bị vỡ hàng tuần.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không đáng kể so với 295 triệu định phí cố định mỗi tháng."
          },
          {
            label: "Xin thời gian giao hàng của ứng dụng giao đồ ăn.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phải vấn đề cốt lõi của cửa hàng vật lý."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, tính Điểm hòa vốn (BEP) hiện tại vs BEP sau tái cấu trúc, và lý giải nguyên nhân gốc?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "So sánh Điểm hòa vốn BEP & EBITDA/cơ sở (Triệu VND/tháng)",
          unit: "M VND",
          labels: ["BEP Hiện tại", "BEP Tái cấu trúc", "EBITDA Hiện tại", "EBITDA Mới"],
          series: [
            { name: "Triệu VND/tháng", data: [536.4, 455.6, -20.0, 20.0] }
          ]
        },
        choices: [
          {
            label: "Nguyên nhân gốc là giá vốn 38% quá cao; phải ép giảm giá vốn xuống 30% mới hòa vốn.",
            isCorrect: false,
            feedback: "COGS 38% (GP 62%) đang cực kỳ tốt! Ép giá vốn xuống 30% làm hỏng chất lượng món ăn."
          },
          {
            label: "Dù CM% đạt 55% (275M), tổng định phí phình tới 295M/tháng (riêng tiền thuê chiếm 27% = 135M gấp đôi chuẩn 12–15%, cộng lương full-time 22% = 110M) -> BEP = 295 / 55% = 536.4M > doanh thu 500M nên lỗ -20M/tháng. Chuyển sang thuê 65M + 10% DT & cắt dư ca ngày thường giúp hạ định phí còn 205M (CM% mới 45%) -> BEP tụt xuống 455.6M (-80.8M!) và EBITDA đảo chiều thành +20M/tháng.",
            isCorrect: true,
            feedback: "Tính toán xuất sắc! Cả 2 con số BEP (536.4M -> 455.6M) và bước nhảy EBITDA (-20M -> +20M = +4.8 tỷ/năm cho chuỗi 10 điểm) đều chính xác tuyệt đối."
          },
          {
            label: "Điểm hòa vốn hiện tại chỉ là 300 triệu/tháng nên không hiểu sao lại lỗ.",
            isCorrect: false,
            feedback: "Bạn quên chia Định phí 295M cho tỷ lệ CM% (0.55): 295 / 0.55 = 536.4 triệu!"
          },
          {
            label: "Nếu doanh thu vẫn 500M mà tăng CM% lên 45% thì EBITDA chắc chắn giảm đi.",
            isCorrect: false,
            feedback: "CM% giảm từ 55% xuống 45% (do thêm 10% biến phí thuê theo doanh thu), nhưng Định phí cứng lại giảm tới -90M (từ 295M xuống 205M), nên Lợi nhuận ròng tăng thêm +40M/tháng!"
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis trả lời thẳng thắc mắc của Nhà sáng lập BistroHouse?",
        exhibit: null,
        choices: [
          {
            label: "Biên gộp 62% là lợi thế rất tốt của bếp và định giá, nhưng chuỗi bị 'ngạt thở' dưới đòn bẩy hoạt động quá cứng (tiền thuê chiếm 27% doanh thu + nhân sự full-time sáng thứ 2–5), đẩy điểm hòa vốn lên 536.4M vượt khả năng thu 500M hiện tại.",
            isCorrect: true,
            feedback: "Giải thích cực kỳ dễ hiểu, giữ niềm tin vào chất lượng sản phẩm và đánh đúng chỗ phải sửa."
          },
          {
            label: "Ngành F&B không thể kiếm tiền trừ khi tăng giá món ăn lên gấp đôi.",
            isCorrect: false,
            feedback: "Tăng giá gấp đôi làm mất sạch khách, kéo doanh thu sụt xuống dưới BEP sâu hơn."
          },
          {
            label: "Phải sa thải toàn bộ đầu bếp chính để tiết kiệm lương.",
            isCorrect: false,
            feedback: "Đầu bếp chính giữ chất lượng tạo ra biên gộp 62%; cái cần cắt là sự dư thừa giờ trực vắng khách bằng part-time."
          },
          {
            label: "Bỏ hoàn toàn việc bán qua GrabFood để tiết kiệm 7% phí biến đổi.",
            isCorrect: false,
            feedback: "Mỗi đơn bán thêm mang về CM dương, bỏ đi sẽ càng khó vượt qua điểm hòa vốn định phí 295M."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Gói giải pháp tái cấu trúc toàn chuỗi đưa BistroHouse từ lỗ -2.4 tỷ sang lãi +2.4 tỷ/năm?",
        exhibit: null,
        choices: [
          {
            label: "Giảm định lượng khẩu phần ăn để hạ giá vốn từ 38% xuống 28%.",
            isCorrect: false,
            feedback: "Cắt xén khẩu phần làm sụt tỷ lệ khách quay lại và phá vỡ doanh thu 500M."
          },
          {
            label: "(1) Đàm phán lại hợp đồng thuê với chủ nhà theo cấu trúc chia sẻ doanh thu (65M nền + 10% DT -> tổng 115M tại 500M DT; đóng/chuyển 2–3 mặt bằng nếu chủ nhà từ chối ở điểm lỗ nặng); (2) Chuyển 40% ca phục vụ sáng/chiều thứ 2–5 sang nhân sự Part-time tiết kiệm 20M/cơ sở -> Hạ BEP từ 536.4M xuống 455.6M và chuyển EBITDA sang +20M/cơ sở/tháng; (3) Bán thêm set trưa văn phòng tận dụng công suất bàn trống ban ngày.",
            isCorrect: true,
            feedback: "Gói giải pháp hoàn chỉnh cả về đàm phán BĐS, sắp xếp ca kíp vận hành lẫn khai thác công suất nhàn rỗi!"
          },
          {
            label: "Vay thêm ngân hàng 10 tỷ để mở tiếp 5 nhà hàng vị trí đắc địa hơn nữa.",
            isCorrect: false,
            feedback: "Nhân rộng mô hình âm EBITDA -20M/tháng chỉ làm tăng lỗ nhanh hơn."
          },
          {
            label: "Đóng cửa nhà hàng các ngày thứ 2 đến thứ 5, chỉ mở cuối tuần.",
            isCorrect: false,
            feedback: "Tiền thuê mặt bằng và phần lớn định phí vẫn phải trả đủ 30 ngày, đóng cửa làm mất hết doanh thu ngày thường."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Giữ nguyên chất lượng món ăn (COGS 38%), tái cấu trúc định phí bằng mô hình thuê chia sẻ doanh thu (65M + 10% DT) và lịch ca Part-time ngày thường (-20M/tháng), hạ BEP từ 536.4M xuống 455.6M/tháng để đảo EBITDA lên +20M/cơ sở/tháng.",
      reasoning: [
        "Biên gộp 62% (CM 55% = 275M/tháng) không phải lỗi; vấn đề là Định phí quá nặng (295M/tháng) do tiền thuê chiếm tới 27% doanh thu (gấp đôi chuẩn F&B 12–15%) và dư nhân sự full-time.",
        "Điểm hòa vốn hiện tại = 295 / 55% = 536.4M/tháng > 500M thực tế -> lỗ -20M/tháng.",
        "Chuyển sang 65M cứng + 10% doanh thu & tối ưu part-time cắt tổng định phí xuống 205M (CM mới 45%) -> BEP giảm 80.8M xuống còn 455.6M/tháng, xoay chuyển +4.8 tỷ EBITDA/năm cho chuỗi 10 điểm."
      ],
      risks: [
        "Chủ nhà từ chối mô hình chia sẻ doanh thu: xếp hạng 10 điểm bán và kiên quyết trả mặt bằng 2–3 điểm lỗ sâu nhất khi hết kỳ thuê nếu không đàm phán được trần <= 18% DT.",
        "Chất lượng phục vụ part-time kém ổn định: chuẩn hóa SOP 5 bước và giữ tổ trưởng ca full-time điều phối."
      ]
    },
    intentReveal: {
      skillTested: "Operating Leverage, Break-even Revenue Formula (Fixed ÷ CM%) & Fixed-to-Variable Cost Restructuring.",
      commonTrap: "Nhìn Gross Margin cao (62%) rồi băn khoăn vô ích hoặc muốn cắt nguyên liệu (COGS) làm hỏng chất lượng món, thay vì tính thẳng Fixed / CM% (295M / 55% = 536.4M) để phát hiện tiền thuê chiếm 27% doanh thu.",
      whyAlternativesFail: "Cắt nguyên liệu hay cắt sạch marketing đánh sập doanh thu dưới mức hòa vốn, còn mở rộng tiếp khi BEP > doanh thu thực tế chỉ nhân rộng khoản lỗ."
    }
  }
);

window.CASE_INTERVIEWS.push(
  {
    id: "gen-09",
    code: "GEN-09",
    track: "general",
    subtrack: "general",
    industry: "E-commerce Mỹ phẩm",
    difficulty: "Cơ bản",
    lang: "vi",
    title: "GlowBox — Tỷ lệ hoàn hàng nhảy vọt lên 14% ăn mòn biên ròng",
    hook: "Mỗi đơn hoàn không chỉ tốn 40k phí ship 2 chiều mà thực tế lỗ tới 150–160k khi cộng hỏng seal và CAC đã đốt.",
    prompt: "Thương hiệu D2C mỹ phẩm GlowBox xuất đi 100,000 đơn/tháng (AOV 400,000đ -> 40 tỷ GMV gửi đi). Tuy nhiên tỷ lệ hoàn hàng tăng vọt lên 14.0% (14,000 đơn/tháng). Với kênh Search/Organic, mỗi đơn giao thành công tạo Contribution Margin +100k, nhưng mỗi đơn hoàn lỗ tới -150k (40k ship 2 chiều + 40k hàng bóc seal hỏng 20% + 60k CAC quảng cáo + 10k CSKH). Giám đốc vận hành đề xuất bỏ hoàn toàn thanh toán thu hộ COD. Bạn kiểm chứng và đề xuất giải pháp gì?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Kinh tế Đơn Giao Thành Công vs Đơn Hoàn (Nghìn VND / đơn)",
        headers: ["Khoản mục (Nghìn VND)", "Search (Giao / Hoàn)", "Livestream COD (Giao / Hoàn)"],
        rows: [
          ["Lãi gộp sản phẩm (50% của 400k)", "+200k / -40k (hỏng seal)", "+200k / -40k (hỏng seal)"],
          ["Marketing CAC & Voucher Livestream", "-60k / -60k (CAC chìm)", "-110k (CAC 70k + Voucher 40k) / -70k"],
          ["Vận chuyển & Xử lý đơn", "-40k / -50k (ship 2 chiều + CSKH)", "-40k / -50k (ship 2 chiều + CSKH)"],
          ["Contribution Margin ròng / 1 đơn", "+100k / -150k", "+50k / -160k"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Phân rã 100,000 đơn gửi đi theo Kênh × Hình thức thanh toán",
        headers: ["Phân khúc (Số đơn)", "Tỷ lệ hoàn", "Thành công / Hoàn", "Contribution Margin ròng / tháng"],
        rows: [
          ["Search/Organic — Trả trước (30,000 đơn)", "2.0%", "29,400 / 600", "+2.94 tỷ - 0.09 tỷ = +2.85 tỷ"],
          ["Search/Social — Thu hộ COD (40,000 đơn)", "11.0%", "35,600 / 4,400", "+3.56 tỷ - 0.66 tỷ = +2.90 tỷ"],
          ["Livestream — Thu hộ COD (30,000 đơn)", "30.0%", "21,000 / 9,000", "+1.05 tỷ - 1.44 tỷ = -0.39 tỷ (LỖ!)"],
          ["Tổng hệ thống (100,000 đơn)", "14.0% (14,000)", "86,000 / 14,000", "+5.36 tỷ VND/tháng"]
        ],
        note: "40% số ca hoàn trả thật ở Livestream đến từ lỗi chọn sai tone kem nền/son trên màn hình live hoặc tâm lý bốc đồng."
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify nào giúp bạn tránh sa vào quyết định cực đoan (như cấm 100% COD)?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận mục tiêu là tối đa hóa Lợi nhuận đóng góp ròng (Net CM) bằng cách cân bằng giữa tỷ lệ chuyển đổi (Conversion) và kiểm soát hoàn hàng, đồng thời làm rõ chi phí đầy đủ của một đơn hoàn có bao gồm CAC & hàng mở seal hỏng không.",
            isCorrect: true,
            feedback: "Chuẩn xác! Mục tiêu không phải đưa tỷ lệ hoàn về 0% bằng mọi giá (vì cấm COD sẽ giết Conversion), mà là tối đa hóa Net CM."
          },
          {
            label: "Hỏi xem màu vỏ hộp mỹ phẩm là màu hồng hay màu trắng.",
            isCorrect: false,
            feedback: "Không giải thích tỷ lệ hoàn 14%."
          },
          {
            label: "Hỏi số lượng người theo dõi kênh TikTok chính thức.",
            isCorrect: false,
            feedback: "Vanity metric không cho biết đơn nào đang hoàn."
          },
          {
            label: "Hỏi công ty dùng đơn vị giao hàng nào ở tỉnh Cà Mau.",
            isCorrect: false,
            feedback: "Quá chi tiết địa bàn trước khi phân rã theo kênh và phương thức thanh toán."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung phân tích chuẩn mực cho bài toán Hoàn hàng Thương mại Điện tử?",
        exhibit: null,
        choices: [
          {
            label: "Chỉ nhìn tổng tỷ lệ hoàn 14% rồi tính `14,000 × 40k phí ship`.",
            isCorrect: false,
            feedback: "Sai hai chỗ: thiếu chi phí hàng hỏng & CAC bị mất (-150k/-160k chứ không phải -40k) và gộp chung cả kênh Search COD đang có lãi với Livestream COD."
          },
          {
            label: "Phân tích hai tầng: (1) Định lượng 'Full Cost of a Return' (Ship 2 chiều + Hỏng seal + CAC đã chi); (2) Phân rã 100k đơn theo ma trận [Kênh bán × Prepaid/COD] kèm nguyên nhân hành vi hoàn trả.",
            isCorrect: true,
            feedback: "Khung MECE chuẩn E-commerce Unit Economics!"
          },
          {
            label: "Chỉ phỏng vấn 5 khách hàng ngẫu nhiên vì sao họ không nhận hàng.",
            isCorrect: false,
            feedback: "Không định lượng được đóng góp lợi nhuận từng kênh."
          },
          {
            label: "Tính chi phí thuê kho bãi tổng của công ty.",
            isCorrect: false,
            feedback: "Định phí kho không phải thủ phạm chính khiến tỷ lệ hoàn nhảy lên 14%."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Dữ liệu nào giúp bạn bóc trần kênh nào đang 'đốt tiền' vì hoàn hàng và bác bỏ việc cấm COD đồng loạt?",
        exhibit: null,
        choices: [
          {
            label: "Xin hóa đơn tiền điện kho mỹ phẩm 6 tháng qua.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không liên quan tới hoàn đơn E-commerce."
          },
          {
            label: "Xin bảng chi phí đầy đủ 1 đơn hoàn vs giao thành công, và bảng phân rã 100k đơn theo Kênh (Search vs Livestream) × Thanh toán (Prepaid vs COD) kèm lý do hoàn trả.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Tuyệt vời! Exhibit 1 & Exhibit 2 chỉ thẳng Livestream COD là điểm đốt tiền duy nhất."
          },
          {
            label: "Xin bảng lương nhân viên livestream tháng vừa qua.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chưa giải thích tỷ lệ hoàn hàng 30% trên kênh Livestream COD."
          },
          {
            label: "Xin danh sách các loại son bán chạy nhất dịp 8/3.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phục vụ phân rã tài chính theo kênh & thanh toán."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & 2, kết luận tài chính nào mô tả chính xác thiệt hại của tỷ lệ hoàn 14% và kênh thủ phạm?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Contribution Margin ròng hàng tháng theo Phân khúc (Tỷ VND)",
          unit: "tỷ VND",
          labels: ["Search Prepaid (2% hoàn)", "Search COD (11% hoàn)", "Livestream COD (30% hoàn)"],
          series: [
            { name: "Net CM (Tỷ VND/tháng)", data: [2.85, 2.9, -0.39] }
          ]
        },
        choices: [
          {
            label: "Nên cấm sạch COD vì nhóm Search COD đang lỗ nặng do có tới 4,400 đơn hoàn.",
            isCorrect: false,
            feedback: "Sai! Search COD vẫn tạo +2.90 tỷ/tháng lãi ròng dương (+3.56B - 0.66B). Cấm COD làm bốc hơi gần 3 tỷ lợi nhuận!"
          },
          {
            label: "64% lượng đơn hoàn (9,000/14,000 đơn) tập trung ở kênh Livestream COD với tỷ lệ hoàn 30%. Do mỗi đơn thành công kênh này chỉ lãi +50k nhưng hoàn lỗ tới -160k, Livestream COD âm ròng -0.39 tỷ/tháng (-390 triệu), trong khi Search COD vẫn lãi mạnh +2.90 tỷ/tháng.",
            isCorrect: true,
            feedback: "Chính xác từng con số! Phân tách được điểm lãi thật (+2.90B Search COD) và ổ lỗ thật (-0.39B Livestream COD)."
          },
          {
            label: "Chi phí một đơn hoàn chỉ mất 40,000đ tiền cước giao hoàn.",
            isCorrect: false,
            feedback: "Bạn quên -40k tổn thất bao bì/mở seal mỹ phẩm, -60–70k CAC đã tiêu cho quảng cáo/live và -10k CSKH -> lỗ thực tới 150k–160k/đơn!"
          },
          {
            label: "Cả 3 kênh đều đang có lợi nhuận ngang nhau (~1.8 tỷ/kênh).",
            isCorrect: false,
            feedback: "Livestream COD đang lỗ -390 triệu/tháng."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis thuyết phục Giám đốc Vận hành dừng đề xuất cấm COD toàn sàn?",
        exhibit: null,
        choices: [
          {
            label: "Cấm COD đồng loạt sẽ giết nhầm kênh Search COD đang sinh +2.90 tỷ/tháng; vấn đề nằm tập trung ở Livestream COD (30% hoàn, lỗ -390 triệu/tháng) do chốt đơn bốc đồng & sai màu sản phẩm.",
            isCorrect: true,
            feedback: "Sắc gọn, giữ nguyên nguồn thu khỏe và khoanh đúng vùng xử lý."
          },
          {
            label: "Đóng hoàn toàn mảng bán mỹ phẩm trên livestream từ ngày mai.",
            isCorrect: false,
            feedback: "Nếu kéo hoàn Livestream từ 30% xuống 12% bằng xác thực nhẹ & AR thử màu, kênh này sẽ chuyển từ -0.39B lên lãi ròng ~+0.80B/tháng và vẫn giữ lượng khách mới!"
          },
          {
            label: "Tăng giá sản phẩm lên 600k để bù tiền ship hoàn.",
            isCorrect: false,
            feedback: "Làm khách tốt (86% nhận hàng) phải gánh chi phí cho người boom hàng, gây mất cạnh tranh."
          },
          {
            label: "Ngừng cho đồng kiểm và giữ nguyên tỷ lệ hoàn 30%.",
            isCorrect: false,
            feedback: "Không giải quyết tỷ lệ boom/trả vì sai màu và tiếp tục lỗ -390 triệu/tháng."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Kế hoạch xử lý hoàn hàng đa tầng theo Pyramid Principle?",
        exhibit: null,
        choices: [
          {
            label: "Bỏ hoàn toàn hình thức thanh toán COD trên tất cả các kênh.",
            isCorrect: false,
            feedback: "Đánh mất phần lớn khách hàng Search COD (+2.90 tỷ/tháng)."
          },
          {
            label: "(1) Giữ COD ở kênh Search, nhưng phân tầng xác thực cho Livestream COD (yêu cầu đặt cọc 20k/OTP xác nhận đơn hàng livestream đầu tiên hoặc tài khoản từng boom >1 lần); (2) Triển khai công cụ AR thử màu son/phấn ảo & quà sample dùng thử trước khi bóc hộp chính (chặn 40% hoàn trả do sai màu & hư seal); (3) Trích ~25k tặng Freeship + ưu đãi ĐỘC QUYỀN cho khách chuyển sang Prepaid (rẻ hơn hẳn chi phí rủi ro hoàn ~48k/đơn Livestream).",
            isCorrect: true,
            feedback: "Giải pháp E-commerce hoàn chỉnh từ tài chính, hành vi người dùng (sample trước khi bóc seal) đến tech UX (AR Shade Finder)!"
          },
          {
            label: "Bắt nhân viên giao hàng tự bỏ tiền túi đền 100% đơn hoàn.",
            isCorrect: false,
            feedback: "Đơn vị vận chuyển sẽ từ chối hợp tác."
          },
          {
            label: "Giảm thời gian livestream xuống còn 5 phút mỗi tuần.",
            isCorrect: false,
            feedback: "Làm sụt phễu thu hút khách mới mà không sửa bản chất tỷ lệ hoàn trên mỗi đơn."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Không cấm COD toàn sàn; áp dụng xác thực/đặt cọc phân tầng riêng cho Livestream COD, triển khai AR thử màu + gói sample chống bóc seal chính, và thưởng 25k thúc đẩy chuyển đổi sang Prepaid.",
      reasoning: [
        "Mỗi đơn hoàn thực chất lỗ -150k đến -160k (gồm ship 2 chiều 40k, tổn thất mở seal 40k, CAC chìm 60–70k và CSKH 10k) chứ không chỉ 40k tiền ship.",
        "Search COD (11% hoàn) vẫn lãi ròng +2.90 tỷ/tháng; chỉ Livestream COD (30% hoàn = 9,000/14,000 đơn hoàn) bị âm -390 triệu/tháng.",
        "Chuyển 1 đơn Livestream sang Prepaid tiết kiệm kỳ vọng 30% × 160k = 48k -> bỏ ra 25k khuyến khích Prepaid rất có lãi."
      ],
      risks: [
        "Đặt cọc 20k trên Livestream có thể làm rớt tỷ lệ chốt đơn bốc đồng: giữ cơ chế xác nhận OTP/tin nhắn nhắc tự động cho khách mới và chỉ bắt cọc với tài khoản rủi ro từng hủy đơn.",
        "Chi phí tích hợp sample tặng kèm: tận dụng gói sample do hãng mẹ/nhà phân phối tài trợ marketing."
      ]
    },
    intentReveal: {
      skillTested: "Full Cost of Return Calculation (Logistics + Spoilage + Sunk CAC) & Channel × Payment Segmentation.",
      commonTrap: "Đề xuất cấm sạch COD vì nhìn tỷ lệ hoàn chung 14%, hoặc chỉ tính chi phí hoàn bằng đúng tiền cước ship 40k mà bỏ sót CAC đã chi & mỹ phẩm hỏng seal.",
      whyAlternativesFail: "Cấm COD toàn bộ đánh sập +2.90 tỷ lãi từ Search COD; còn đóng hẳn Livestream bỏ phí kênh kéo khách mới nếu sửa được hoàn trả."
    }
  },
  {
    id: "gen-10",
    code: "GEN-10",
    track: "general",
    subtrack: "general",
    industry: "Logistics Kho lạnh / Nông sản",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "MekongCold — Kho lạnh ĐBSCL lỗ -23.4 tỷ vì kẹt tính mùa vụ 4/8",
    hook: "4 tháng mùa thu hoạch cháy phòng (98%), nhưng 8 tháng còn lại chỉ đầy 38% trong khi máy nén lạnh chạy -20°C 24/7.",
    prompt: "MekongCold vận hành kho lạnh công suất 50,000 pallets tại Cần Thơ phục vụ thủy sản & sầu riêng ĐBSCL. Công suất lấp đầy chênh lệch cực gắt: 4 tháng cao điểm đạt 98%, nhưng 8 tháng thấp điểm chỉ đạt 38%. Giá thuê 600,000đ/pallet/tháng, biến phí xử lý chỉ 150,000đ (CM = 450,000đ/pallet/tháng), trong khi định phí cố định (khấu hao, nhân sự, điện chạy máy lạnh nền 24/7) lên tới 15.0 tỷ/tháng (180 tỷ/năm). Công ty đang lỗ EBITDA -23.4 tỷ/năm. Cần tái cấu trúc thế nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Công suất Mùa vụ, Điểm hòa vốn & P&L Hiện tại",
        headers: ["Chỉ tiêu vận hành & Tài chính", "Giá trị thực tế", "Tính toán kiểm tra"],
        rows: [
          ["Công suất thiết kế / 4T Cao điểm / 8T Thấp điểm", "50,000 pallets / 98% / 38%", "Bình quân năm = (4×98% + 8×38%) / 12 = 58.0%"],
          ["Đơn giá & Contribution Margin / pallet / tháng", "600k - 150k = 450,000đ", "Tổng CM năm = 50k × 58% × 0.45M × 12 = 156.6 tỷ"],
          ["Định phí cố định (Điện nền -20°C + KH + NS)", "15.0 tỷ / tháng (180 tỷ/năm)", "Điểm hòa vốn BEP = 15B / 450k = 33,333 pallets (66.7%)!"],
          ["EBITDA toàn công ty hiện tại", "156.6 tỷ - 180.0 tỷ = -23.4 tỷ/năm", "Thiếu 8.7 điểm % lấp đầy so với ngưỡng BEP 66.7%"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Tiềm năng Hàng trái mùa & Tối ưu Điện năng Thermal Bank",
        headers: ["Đòn bẩy tái cấu trúc", "Cơ chế vận hành", "Tác động EBITDA hàng năm"],
        rows: [
          ["Thu hút +16k pallets hàng trái mùa (chỉ 8 tháng TĐ)", "Sữa/chế biến TP.HCM về ĐBSCL & trái cây nhập (kho 0–5°C, giá ưu đãi CM 360k)", "16,000 × 360k × 8 tháng = +46.08 tỷ CM (nâng lấp đầy TĐ 38% -> 70%)"],
          ["Hệ thống tích nhiệt Thermal Ice-Bank giờ thấp điểm", "Chạy máy nén công suất tối đa ban đêm (điện rẻ hơn 55%) để giữ lạnh ban ngày", "Giảm chi phí điện -1.0 tỷ/tháng = +12.0 tỷ/năm"],
          ["EBITDA pro-forma sau tái cấu trúc", "-23.4 + 46.08 + 12.0", "+34.68 tỷ/năm (Xoay chuyển +58.1 tỷ!)"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify kỹ thuật & thương mại nào quyết định khả năng giải cứu công suất 8 tháng thấp điểm?",
        exhibit: null,
        choices: [
          {
            label: "Làm rõ các buồng kho có thể chuyển đổi dải nhiệt độ linh hoạt (từ đông -20°C sang kho mát 0–5°C để chứa sữa/trái cây nhập) hay không, và mục tiêu đưa EBITDA về dương bền vững trong 12 tháng.",
            isCorrect: true,
            feedback: "Rất sắc bén! Nếu buồng kho chỉnh được dải nhiệt linh hoạt theo mùa, MekongCold mới tiếp nhận được nhóm hàng FMCG/nhập khẩu tiêu thụ quanh năm."
          },
          {
            label: "Hỏi màu sắc áo bảo hộ của công nhân lái xe nâng.",
            isCorrect: false,
            feedback: "Không liên quan tới công suất kho và định phí lạnh."
          },
          {
            label: "Hỏi xem sầu riêng xuất khẩu đi nước nào ăn ngon nhất.",
            isCorrect: false,
            feedback: "Không giải quyết 8 tháng trống 62% kho."
          },
          {
            label: "Hỏi năm xây dựng cầu Cần Thơ.",
            isCorrect: false,
            feedback: "Không tác động tới P&L kho lạnh."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung phân tích Tài sản Định phí cao theo Mùa vụ cho MekongCold?",
        exhibit: null,
        choices: [
          {
            label: "Xây thêm 20,000 pallets kho mới để mở rộng thị phần.",
            isCorrect: false,
            feedback: "Kho hiện tại còn đang trống tới 62% trong 8 tháng thấp điểm!"
          },
          {
            label: "(1) Tính Công suất bình quân gia quyền năm so với Điểm hòa vốn BEP Occupancy (Định phí ÷ CM/pallet); (2) Tách 2 chiến lược giá & cơ cấu hàng hóa riêng cho 4T Cao điểm (giữ biên) vs 8T Thấp điểm (lấp hàng trái mùa); (3) Cắt đỉnh chi phí điện 24/7.",
            isCorrect: true,
            feedback: "Cấu trúc chuẩn Industry Operations cho Cold-Chain, Khách sạn & Hạ tầng!"
          },
          {
            label: "Chỉ giảm giá 30% cho toàn bộ khách hàng suốt cả 12 tháng.",
            isCorrect: false,
            feedback: "Giảm giá trong 4 tháng cao điểm đang đầy 98% sẽ làm mất trắng doanh thu mà không tăng thêm được lượng hàng nào."
          },
          {
            label: "Tính thời gian khấu hao của xe nâng điện.",
            isCorrect: false,
            feedback: "Quá chi tiết nhỏ nhặt."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần xin dữ liệu nào để xác định điểm hòa vốn và kiểm chứng các giải pháp lấp trống 8 tháng thấp điểm?",
        exhibit: null,
        choices: [
          {
            label: "Xin danh sách nhân viên bảo vệ làm việc theo 3 ca.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không đủ dữ liệu để tính BEP và chiến lược hàng trái mùa."
          },
          {
            label: "Xin thông số công suất 4T cao điểm vs 8T thấp điểm, đơn giá/biến phí, định phí 15 tỷ/tháng, kèm dữ liệu nhu cầu hàng trái mùa tại ĐBSCL & biểu giá điện giờ cao điểm/thấp điểm.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chuẩn xác! Exhibit 1 & Exhibit 2 giúp tính ngay BEP 66.7% và lộ trình lội ngược dòng +34.68 tỷ."
          },
          {
            label: "Xin sản lượng lúa gạo tỉnh An Giang năm 2020.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Lúa gạo bảo quản kho khô thông thường, không dùng kho lạnh -20°C."
          },
          {
            label: "Xin chi phí thuê xe container của hãng tàu biển.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không nằm trong cấu trúc P&L kho lạnh."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, tính công suất bình quân hiện tại, ngưỡng BEP và tác động ròng của 2 giải pháp?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Công suất lấp đầy (%): Hiện tại vs BEP vs Sau tái cấu trúc",
          unit: "%",
          labels: ["4T Cao điểm", "8T Thấp điểm cũ", "BQ Năm cũ", "Ngưỡng BEP", "8T Thấp điểm mới"],
          series: [
            { name: "% Lấp đầy", data: [98, 38, 58, 66.7, 70] }
          ]
        },
        choices: [
          {
            label: "Trung bình cộng (98% + 38%)/2 = 68% > BEP 66.7% nên kho đáng lẽ phải có lãi chứ không thể lỗ -23.4 tỷ.",
            isCorrect: false,
            feedback: "Bẫy trung bình giản đơn! Cao điểm chỉ dài 4 tháng còn thấp điểm kéo dài tận 8 tháng -> Trung bình gia quyền là (4×98 + 8×38)/12 = 58.0% < 66.7% BEP!"
          },
          {
            label: "Công suất bình quân năm thực chất là 58.0% (< ngưỡng BEP 66.7% = 33,333 pallets) -> gây lỗ -23.4 tỷ/năm. Nếu nhận thêm +16k pallets hàng trái mùa (sữa, thực phẩm ĐBSCL, trái cây nhập) chỉ trong 8 tháng thấp điểm (CM 360k -> +46.08 tỷ) kết hợp tích nhiệt giờ thấp điểm (+12.0 tỷ điện), EBITDA đảo chiều mạnh lên +34.68 tỷ/năm.",
            isCorrect: true,
            feedback: "Tính toán chuẩn chỉnh từng con số! Tránh trọn vẹn bẫy trung bình cộng (68% vs 58%) và định lượng rõ sức bật +58.1 tỷ từ hàng trái mùa + điện."
          },
          {
            label: "Nếu giảm giá cả 12 tháng xuống còn 450k (CM = 300k), công suất bình quân vẫn 58% -> EBITDA được cải thiện.",
            isCorrect: false,
            feedback: "Giảm giá đồng loạt làm giảm CM ở 4 tháng đang đầy 98% xuống 300k mà không sinh thêm hàng trái mùa, khiến lỗ nặng hơn nữa!"
          },
          {
            label: "Chỉ cần chạy tiết kiệm điện +12 tỷ/năm là đủ đưa EBITDA về dương +5 tỷ.",
            isCorrect: false,
            feedback: "-23.4 + 12.0 vẫn còn lỗ -11.4 tỷ/năm."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis chốt gốc rễ vấn đề cho HĐQT MekongCold?",
        exhibit: null,
        choices: [
          {
            label: "Kho lạnh Cần Thơ thua lỗ -23.4 tỷ không vì thiếu nhu cầu nông sản mà vì công suất bình quân chỉ đạt 58.0% dưới ngưỡng hòa vốn 66.7% do phụ thuộc đơn độc mùa vụ thủy sản/sầu riêng (8 tháng trống 62% trong khi trả đủ 180 tỷ định phí); chìa khóa là bù lấp 8 tháng thấp điểm bằng hàng trái mùa & cắt đỉnh điện.",
            isCorrect: true,
            feedback: "Tổng hợp cực kỳ gãy gọn, đối chiếu đúng 58.0% vs 66.7% BEP."
          },
          {
            label: "Phải tắt toàn bộ máy lạnh trong 8 tháng thấp điểm dù đang chứa 38% hàng của khách.",
            isCorrect: false,
            feedback: "Làm hỏng toàn bộ 19,000 pallets hàng thủy sản đang gửi."
          },
          {
            label: "Bán rẻ 1/2 diện tích kho lạnh ngay lập tức.",
            isCorrect: false,
            feedback: "Mất khả năng phục vụ mùa cao điểm 98% (vốn là nguồn thu biên cao 450k/pallet) và lãng phí tài sản hạ tầng."
          },
          {
            label: "Yêu cầu nông dân ĐBSCL thu hoạch sầu riêng đều quanh năm.",
            isCorrect: false,
            feedback: "Sinh trưởng cây trồng phụ thuộc tự nhiên, không thể áp đặt từ đơn vị logistics."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Lộ trình hành động 12 tháng xoay chuyển MekongCold từ -23.4 tỷ lên +34.7 tỷ EBITDA?",
        exhibit: null,
        choices: [
          {
            label: "Giảm giá 25% suốt cả năm cho khách thủy sản hiện tại.",
            isCorrect: false,
            feedback: "Tự cắt biên lợi nhuận 4 tháng cao điểm mà không lấp được 8 tháng thấp điểm."
          },
          {
            label: "(1) Cải tạo 35–40% số buồng sang chuẩn đa nhiệt độ (0–5°C / -20°C) và ký hợp đồng theo mùa với các hãng sữa, thực phẩm FMCG & nhà nhập khẩu trái cây cho riêng 8 tháng thấp điểm (+16k pallets ở mức giá ưu đãi CM 360k -> +46.1 tỷ); (2) Áp dụng hợp đồng 'Take-or-Pay' giữ chỗ + phụ phí cao điểm cho 4 tháng vụ; (3) Đầu tư hệ thống tích nhiệt Thermal Bank sạc lạnh ban đêm để giảm 1 tỷ điện/tháng (+12 tỷ/năm).",
            isCorrect: true,
            feedback: "Khuyến nghị đầy đủ cả vận hành buồng lạnh, chiến lược phân giá theo mùa (Yield Management) và kỹ thuật năng lượng!"
          },
          {
            label: "Vay vốn mua thêm đội xe container lạnh chạy tuyến Bắc – Nam.",
            isCorrect: false,
            feedback: "Không trực tiếp tăng lấp đầy kho cố định tại Cần Thơ mà lại tăng định phí lãi vay."
          },
          {
            label: "Đóng cửa vĩnh viễn kho Cần Thơ để chuyển về TP.HCM.",
            isCorrect: false,
            feedback: "Bỏ rơi lợi thế vị trí vùng nguyên liệu ĐBSCL trong khi kho có thể đạt +34.7 tỷ EBITDA nếu lấp hàng trái mùa."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Tách chiến lược theo mùa: giữ giá + ký Take-or-Pay 4 tháng cao điểm, thu hút +16k pallets hàng tiêu dùng/nhập khẩu vào 8 tháng thấp điểm (+46.1 tỷ CM) và triển khai tích nhiệt giờ thấp điểm (+12 tỷ điện) -> EBITDA đạt +34.7 tỷ/năm.",
      reasoning: [
        "Công suất bình quân năm = (4×98% + 8×38%)/12 = 58.0% < Ngưỡng hòa vốn BEP 66.7% (33,333 pallets) -> Gây lỗ -23.4 tỷ/năm.",
        "Hàng trái mùa (sữa, hàng mát, thực phẩm chế biến) chỉ cần đóng góp CM 360k/pallet trong 8 tháng cũng mang lại +46.08 tỷ mà không tranh chỗ mùa vụ cao điểm 450k/pallet.",
        "Tích nhiệt chạy máy nén giờ thấp điểm ban đêm tiết kiệm 1.0 tỷ/tháng (+12 tỷ/năm), đẩy tổng EBITDA lên +34.68 tỷ."
      ],
      risks: [
        "Đầu tư bộ điều biến dải nhiệt & hệ thống tích nhiệt tốn CapEx ban đầu: thẩm định hoàn vốn trong <12 tháng từ khoản tiết kiệm +12 tỷ/năm.",
        "Xung đột lịch giao hàng cuối tháng 4 khi chuyển giao từ hàng trái mùa sang vụ thủy sản: thiết kế điều khoản hợp đồng trống kho rõ theo tuần."
      ]
    },
    intentReveal: {
      skillTested: "Time-Weighted Seasonality Math (4/8 Weighted Average vs Naive 50/50 Mean), Fixed-Asset Yield Management & Operating Leverage.",
      commonTrap: "Lấy trung bình cộng (98%+38%)/2 = 68% tưởng trên BEP 66.7%, hoặc giảm giá đại trà làm mất doanh thu 4 tháng cao điểm đang cháy chỗ 98%.",
      whyAlternativesFail: "Giảm giá suốt năm hay chỉ tiết kiệm điện 12 tỷ đều không lấp được hố thiếu công suất -23.4 tỷ trong 8 tháng thấp điểm."
    }
  },
  {
    id: "fin-09",
    code: "FIN-09",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Tín dụng Doanh nghiệp / Banking Risk",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "Thẩm định hạn mức tín dụng 200 tỷ cho doanh nghiệp Thương mại Thép",
    hook: "Base DSCR 1.27x vừa chạm ngưỡng chuẩn, nhưng khi giá thép giảm 20% & lãi suất tăng 2%, dòng tiền trả nợ sụp về 0.41x!",
    prompt: "Ngân hàng xem xét đề nghị cấp khoản vay mới 200 tỷ VND (lãi suất 9.0%/năm, trả gốc Năm 1 là 30 tỷ) cho An Phát Steel — hiện đang có sẵn 100 tỷ nợ cũ (lãi 9%, trả gốc 10 tỷ/năm -> Tổng nợ sau vay = 300 tỷ). Doanh thu 2,000 tỷ, EBITDA Base = 100 tỷ, thuế & CapEx duy tu = 15 tỷ (CFADS Base = 85 tỷ). Tài sản đảm bảo (TSĐB) theo sổ sách/định giá gốc: 250 tỷ Tồn kho thép + 120 tỷ BĐS kho = 370 tỷ. Quy định ngân hàng: Base DSCR >= 1.25x, Stress DSCR >= 1.0x, LTV trên giá trị sau Haircut <= 100% (tối ưu <= 80%). Hãy thẩm định Stress Test (-20% giá thép, +200 bps lãi suất) và quyết định cấu trúc khoản vay.",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Khả năng trả nợ (DSCR) — Base Case vs Stress Test (-20% Thép & +2% Lãi suất)",
        headers: ["Chỉ tiêu dòng tiền (Tỷ VND)", "Kịch bản Cơ sở (Base)", "Stress Test (-20% giá thép, lãi 11%)", "Ghi chú đánh giá"],
        rows: [
          ["Doanh thu / Biên gộp", "2,000 tỷ / 9.0% (180 tỷ)", "1,600 tỷ / 7.5% (120 tỷ)", "Ép biên mạnh do giá thép giảm"],
          ["EBITDA (OpEx cứng 80 tỷ)", "100 tỷ", "40 tỷ", "Giảm -60% EBITDA!"],
          ["CFADS (trừ Thuế & Maint CapEx)", "85 tỷ (100 - 15)", "30 tỷ (40 - 10)", "Dòng tiền khả dụng trả nợ"],
          ["Nghĩa vụ nợ Năm 1 (Lãi + Gốc 40 tỷ)", "67 tỷ (27 lãi + 40 gốc)", "73 tỷ (33 lãi @11% + 40 gốc)", "Gốc giữ nguyên 40 tỷ/năm"],
          ["Tỷ lệ DSCR (CFADS / Debt Service)", "1.27x (Sát sàn 1.25x)", "0.41x (VỠ NỢ DÒNG TIỀN!)", "Độ nhạy chu kỳ thép cực cao"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Định giá Tài sản đảm bảo sau Haircut & Wrong-Way Risk",
        headers: ["Tài sản đảm bảo", "Giá trị gốc", "Haircut Ngân hàng (Base -> Stress -20% Thép)", "Giá trị cho vay tối đa"],
        rows: [
          ["Hàng tồn kho Thép cuộn/cây", "250 tỷ", "Haircut 40% (Biến động hàng hóa)", "Base: 150 tỷ -> Khi thép -20%: 120 tỷ"],
          ["Bất động sản Kho bãi", "120 tỷ", "Haircut 20%", "96 tỷ (ổn định)"],
          ["Tổng Giá trị TSĐB sau Haircut", "370 tỷ (danh nghĩa)", "Base Lending Value = 246 tỷ", "Stress Lending Value = 216 tỷ"],
          ["LTV nếu cho vay đủ 300 tỷ tổng nợ", "300 / 370 = 81% (Ảo)", "Base LTV = 300 / 246 = 122%!", "Stress LTV = 300 / 216 = 139% (Thiếu TSĐB nặng!)"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify đầu tiên của một Giám đốc Rủi ro Tín dụng khi thẩm định khoản vay ngành Thép?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận tiêu chuẩn giải ngân của Ủy ban Tín dụng: ngoài Base DSCR >= 1.25x, liệu ngân hàng có bắt buộc kiểm tra Stress DSCR >= 1.0x trong kịch bản giá thép giảm -20% và tính LTV dựa trên giá trị sau Haircut (thay vì giá sổ sách) không?",
            isCorrect: true,
            feedback: "Chuẩn mực Banking Credit! Doanh nghiệp thương mại hàng hóa chu kỳ (thép, xăng dầu, nông sản) luôn cần kiểm tra đồng thời Stress DSCR và Haircut TSĐB."
          },
          {
            label: "Hỏi công ty sử dụng thép nhập khẩu từ Nhật hay Hàn Quốc.",
            isCorrect: false,
            feedback: "Xuất xứ không thay đổi cấu trúc DSCR và LTV nếu không có hợp đồng cố định giá bán đầu ra."
          },
          {
            label: "Hỏi giám đốc tài chính của An Phát học đại học nào.",
            isCorrect: false,
            feedback: "Không thuộc thẩm định định lượng tín dụng."
          },
          {
            label: "Hỏi số lượng xe nâng thép trong kho.",
            isCorrect: false,
            feedback: "Quá chi tiết vận hành kho."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung 3 trụ cột thẩm định khoản vay doanh nghiệp thương mại Thép?",
        exhibit: null,
        choices: [
          {
            label: "Chỉ lấy tổng TSĐB 370 tỷ trừ 300 tỷ tổng nợ để thấy còn dư 70 tỷ là cho vay.",
            isCorrect: false,
            feedback: "Bỏ qua hoàn toàn Haircut (40% trên tồn kho thép), quên rủi ro mất thanh khoản dòng tiền (DSCR) và wrong-way risk khi giá thép giảm."
          },
          {
            label: "(1) Khả năng trả nợ từ dòng tiền (Base DSCR & Stress DSCR -20% giá thép/+200 bps lãi); (2) Định giá Tài sản đảm bảo sau Haircut chuẩn ngành & LTV kịch bản xấu; (3) Cấu trúc lại hạn mức, tài trợ theo hợp đồng bao tiêu & điều khoản ràng buộc (Covenants/DSRA).",
            isCorrect: true,
            feedback: "Cấu trúc thẩm định chuẩn Khối Tín dụng Doanh nghiệp & Quản trị Rủi ro!"
          },
          {
            label: "Chỉ kiểm tra Base EBITDA 100 tỷ chia cho lãi vay 27 tỷ = 3.7x rồi duyệt luôn.",
            isCorrect: false,
            feedback: "Lấy EBITDA / Interest bỏ qua gốc trả hàng năm (40 tỷ/năm!), thuế/Maint CapEx và bỏ qua chu kỳ giá thép."
          },
          {
            label: "Kiểm tra lịch sử quảng cáo thương hiệu của An Phát Steel.",
            isCorrect: false,
            feedback: "Không có giá trị bảo vệ rủi ro mất vốn cho ngân hàng."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần yêu cầu dữ liệu nào để chạy đầy đủ bài test tín dụng cho khoản vay 200 tỷ này?",
        exhibit: null,
        choices: [
          {
            label: "Xin danh sách nhân viên kinh doanh phụ trách khu vực miền Tây.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phục vụ tính DSCR hay LTV."
          },
          {
            label: "Xin mô hình CFADS & Nghĩa vụ trả nợ (gốc + lãi) trong kịch bản Base vs Stress (-20% thép, +200 bps lãi), kèm danh mục TSĐB và tỷ lệ Haircut áp dụng cho tồn kho thép & BĐS.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 phơi bày đầy đủ rủi ro kép của thương vụ."
          },
          {
            label: "Xin mức lương cơ bản của công nhân bốc xếp kho.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi phí lương đã gộp trong OpEx 80 tỷ."
          },
          {
            label: "Xin biên bản họp hội đồng quản trị về việc sơn lại văn phòng.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không liên quan tới thẩm định tín dụng."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, nhận định nào phản ánh chính xác mức độ rủi ro của khoản vay mới 200 tỷ?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Stress Test: CFADS vs Nghĩa vụ trả nợ & Giá trị TSĐB sau Haircut (Tỷ VND)",
          unit: "tỷ VND",
          labels: ["CFADS Base", "Nợ phải trả Base", "CFADS Stress", "Nợ phải trả Stress", "TSĐB Stress"],
          series: [
            { name: "Tỷ VND", data: [85, 67, 30, 73, 216] }
          ]
        },
        choices: [
          {
            label: "Khoản vay hoàn toàn an toàn vì LTV danh nghĩa = 300 / 370 = 81% và Base DSCR = 1.27x.",
            isCorrect: false,
            feedback: "Cái bẫy cực nguy hiểm! Khi giá thép -20% & lãi +2%, DSCR sập về 0.41x và giá trị TSĐB sau Haircut chỉ còn 216 tỷ (< 300 tỷ tổng nợ -> LTV 139%)."
          },
          {
            label: "Rủi ro kép 'Wrong-Way Risk': Base DSCR chỉ chạm sàn 1.27x (85/67), nhưng khi giá thép giảm -20% & lãi suất lên 11%, EBITDA sụt 60% kéo Stress DSCR sập xuống 0.41x (CFADS 30 tỷ < Debt Service 73 tỷ). Đồng thời sau Haircut 40% tồn kho thép, TSĐB thực chất chỉ còn 246 tỷ Base (216 tỷ Stress) -> Không đủ bảo đảm tổng nợ 300 tỷ (Stress LTV 139%).",
            isCorrect: true,
            feedback: "Tuyệt đỉnh thẩm định tín dụng! Chỉ rõ cả 'DSCR crash (1.27x -> 0.41x)' lẫn 'Wrong-Way Collateral Risk' (TSĐB tồn kho thép bốc hơi đúng lúc doanh nghiệp mất khả năng trả nợ)."
          },
          {
            label: "Tổng nghĩa vụ nợ Base mỗi năm chỉ là 27 tỷ tiền lãi -> DSCR = 85 / 27 = 3.15x.",
            isCorrect: false,
            feedback: "Sai công thức DSCR! Phải chia cho (Lãi 27 + Gốc trả hàng năm 40 = 67 tỷ), không chỉ chia cho lãi vay."
          },
          {
            label: "Không cần trừ Haircut tồn kho thép vì thép lúc nào cũng bán ngay được giá 100%.",
            isCorrect: false,
            feedback: "Khi thị trường thép giảm -20% và thanh khoản đóng băng, thanh lý gấp lô hàng lớn luôn chịu chiết khấu sâu 30–40%."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis đanh thép trình Ủy ban Tín dụng Ngân hàng?",
        exhibit: null,
        choices: [
          {
            label: "Không thể giải ngân nguyên trạng 200 tỷ vì dính rủi ro kép: dòng tiền phụ thuộc mạnh giá thép (Stress DSCR rơi xuống 0.41x) và tài sản tồn kho giảm giá đúng lúc xảy ra vỡ nợ (Stress LTV 139% sau Haircut); tuy nhiên khách hàng có Base EBITDA 100 tỷ và BĐS 96 tỷ sạch nên có thể tài trợ thu hẹp kèm cấu trúc tự thanh toán.",
            isCorrect: true,
            feedback: "Rất chuẩn mực: không cực đoan duyệt liều cũng không từ chối máy móc một doanh nghiệp có dòng tiền nền khá tốt nếu biết cấu trúc lại hạn mức."
          },
          {
            label: "Duyệt luôn 250 tỷ để giúp An Phát Steel mua thêm thép đầu cơ chờ giá lên.",
            isCorrect: false,
            feedback: "Cho vay đầu cơ hàng hóa chu kỳ không phòng vệ là nguyên nhân hàng đầu dẫn tới nợ xấu ngân hàng."
          },
          {
            label: "Bắt An Phát Steel bán hết nhà kho BĐS để trả nợ trước khi xem xét vay.",
            isCorrect: false,
            feedback: "Bán kho thì công ty mất cơ sở kinh doanh cốt lõi."
          },
          {
            label: "Miễn trả gốc trong cả 5 năm cho An Phát Steel mà không thêm TSĐB.",
            isCorrect: false,
            feedback: "Chỉ hoãn trả gốc làm ngân hàng gánh rủi ro dư nợ cao 300 tỷ suốt 5 năm trong khi TSĐB thực chỉ ~216–246 tỷ."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Quyết định Tín dụng & Cấu trúc Điều kiện bảo vệ (Covenants/Mitigants) tối ưu trình Ủy ban Tín dụng?",
        exhibit: null,
        choices: [
          {
            label: "Phê duyệt 100% khoản vay 200 tỷ không điều kiện ràng buộc bổ sung.",
            isCorrect: false,
            feedback: "Sẽ tạo lỗ hổng mất vốn tới ~84 tỷ nếu giá thép giảm -20% (300 tỷ nợ vs 216 tỷ Stress TSĐB)."
          },
          {
            label: "Duyệt có điều kiện — Tái cấu trúc Hạn mức: (1) Giảm hạn mức mới từ 200 tỷ xuống trần 110–120 tỷ (khóa tổng nợ <= 210–220 tỷ để vừa khớp Stress TSĐB 216 tỷ & giữ Stress DSCR an toàn hơn); (2) Chuyển phần vốn lưu động sang tài trợ thương mại theo từng hợp đồng đầu ra đã ký sẵn (Back-to-back L/C & dòng tiền thu về qua tài khoản phong tỏa tại ngân hàng — tự thanh toán, cấm vay đầu cơ tồn kho); (3) Yêu cầu ký quỹ DSRA 3 tháng trả nợ + Covenant duy trì Tỷ lệ tồn kho không phòng vệ tối đa.",
            isCorrect: true,
            feedback: "Đỉnh cao nghệ thuật cấu trúc tín dụng doanh nghiệp! Giải quyết triệt để rủi ro Wrong-Way bằng cơ chế hạn mức theo Stress TSĐB + Self-liquidating cash sweep."
          },
          {
            label: "Tăng lãi suất cho vay từ 9% lên 15%/năm và vẫn giải ngân đủ 200 tỷ.",
            isCorrect: false,
            feedback: "Lãi 15% đẩy Stress DSCR sập sâu hơn nữa xuống ~0.35x -> tăng lãi suất không thể thay thế chất lượng tín dụng và TSĐB!"
          },
          {
            label: "Từ chối vĩnh viễn và đóng toàn bộ tài khoản thanh toán của khách hàng.",
            isCorrect: false,
            feedback: "Bỏ mất nguồn thu phí dịch vụ & cho vay thương mại an toàn khi doanh nghiệp vẫn có 96 tỷ BĐS sạch và Base EBITDA 100 tỷ."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Từ chối giải ngân nguyên trạng 200 tỷ; phê duyệt có điều kiện hạ trần hạn mức mới xuống 110–120 tỷ (tổng nợ <= 216 tỷ TSĐB Stress) kèm tài trợ thương mại theo hợp đồng bao tiêu đầu ra, dòng tiền thu qua tài khoản phong tỏa & DSRA 3 tháng.",
      reasoning: [
        "Ở kịch bản cơ sở (tổng nợ 300 tỷ), DSCR mới đạt 1.27x (85 / 67) rất mỏng; khi Stress Test (-20% giá thép, lãi 11%), EBITDA tụt 60% kéo Stress DSCR về 0.41x (mất khả năng trả nợ).",
        "Tồn kho thép 250 tỷ chịu Haircut 40% còn 150 tỷ Base (120 tỷ Stress) -> cộng 96 tỷ BĐS chỉ đạt Lending Value 246 tỷ Base / 216 tỷ Stress -> vay 300 tỷ có Stress LTV = 139%.",
        "Hạ tổng dư nợ trần về <= 210–220 tỷ kết hợp L/C tự thanh toán (cấm đầu cơ tồn kho mở) khóa chặt rủi ro Wrong-Way Collateral."
      ],
      risks: [
        "Khách hàng chuyển sang ngân hàng đối thủ dễ dãi hơn: giữ khách bằng gói tài trợ L/C chiết khấu thương mại quay vòng nhanh với lãi suất cạnh tranh thay vì kỳ hạn dài 5 năm không kiểm soát.",
        "Rủi ro kiểm đếm tồn kho thép cầm cố: thuê đơn vị giám sát kho độc lập (collateral management) và định giá lại hàng quý."
      ]
    },
    intentReveal: {
      skillTested: "Corporate Credit Underwriting: DSCR (including Principal Amortization), Commodity Haircut LTV & Wrong-Way Risk Stress Testing.",
      commonTrap: "Lấy CFADS chia mỗi tiền lãi (quên gốc trả hàng năm), hoặc tin vào LTV danh nghĩa 300/370 = 81% mà quên áp Haircut 40% cho hàng tồn kho thép chu kỳ.",
      whyAlternativesFail: "Giải ngân 200 tỷ hoặc chỉ tăng lãi suất lên 15% đẩy xác suất vỡ nợ khi giá thép điều chỉnh lên cực cao; ngược lại từ chối sạch sẽ mất cơ hội tài trợ thương mại ngắn hạn an toàn."
    }
  },
  {
    id: "fin-10",
    code: "FIN-10",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Công nghệ / Data Center — Capital Structure",
    difficulty: "Trung bình",
    lang: "vi",
    title: "CloudViet — Huy động 250 tỷ mở Data Center: Vay nợ hay Phát hành Cổ phần?",
    hook: "Công ty hiện có 0 đồng nợ vay; nhiều cổ đông sợ nợ muốn phát hành cổ phần mới nhưng lại đánh mất lá chắn thuế và làm pha loãng EPS?",
    prompt: "CloudViet (hiện 0 đồng nợ vay, 50 triệu cổ phiếu lưu hành, thị giá 25,000đ/cp, Ke = 13.5%, thuế TNDN = 20%) cần huy động 250 tỷ xây Trung tâm Dữ liệu mới (hệ thống vận hành tạo khấu hao 50 tỷ/năm). Dự phóng sau mở rộng: Base Case EBIT = 180 tỷ/năm, Downside Case EBIT = 80 tỷ/năm. Ngân hàng chào vay kỳ hạn 5 năm đủ 250 tỷ ở lãi suất 9.0%/năm (lãi vay 22.5 tỷ/năm). Hoặc phát hành 10 triệu cổ phiếu mới giá 25,000đ/cp (nâng tổng lên 60M cp). Chọn phương án nào?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Chi phí vốn & Điểm bàng quan EBIT-EPS (250 tỷ Huy động)",
        headers: ["Thông số tài chính", "PA1: 100% Vay Nợ (250B @9%)", "PA2: 100% Phát hành CP (10M cp @25k)"],
        rows: [
          ["Chi phí vốn sau thuế", "Kd*(1-T) = 9.0% × 0.8 = 7.2%", "Ke = 13.5% (Đắt hơn +6.3%!)"],
          ["Số cổ phiếu & Chi phí lãi vay/năm", "50M cp · Lãi vay = 22.5 tỷ/năm", "60M cp · Lãi vay = 0 tỷ"],
          ["Lá chắn thuế hằng năm (22.5 × 20%)", "+4.5 tỷ VND / năm", "0 tỷ"],
          ["Điểm bàng quan EBIT-EPS (EBIT*)", "(EBIT - 22.5)/50 = EBIT/60 -> EBIT* = 135.0 tỷ", "Nếu EBIT > 135 tỷ -> Nợ thắng EPS!"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Mô phỏng EPS & An toàn Đòn bẩy (Base EBIT 180B vs Downside EBIT 80B)",
        headers: ["Kịch bản & Chỉ số", "PA1: 100% Vay Nợ (50M cp)", "PA2: 100% Cổ phần (60M cp)"],
        rows: [
          ["Base Case (EBIT = 180B · EBITDA = 230B)", "NI = (180-22.5)×0.8 = 126B -> EPS = 2,520đ", "NI = 180×0.8 = 144B -> EPS = 2,400đ"],
          ["Downside Case (EBIT = 80B · EBITDA = 130B)", "NI = (80-22.5)×0.8 = 46B -> EPS = 920đ", "NI = 80×0.8 = 64B -> EPS = 1,067đ"],
          ["Net Debt / EBITDA tại Downside (130B)", "250 / 130 = 1.92x (An toàn < 2.5x!)", "0.0x (Chưa tận dụng năng lực nợ)"],
          ["EBIT / Interest Coverage tại Downside", "80 / 22.5 = 3.56x (Vẫn rất khỏe)", "N/A"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Trước khi kết luận Nợ hay Vốn cổ phần, câu hỏi Clarify nào giúp đánh giá đúng khả năng chịu rủi ro của Data Center?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận tỷ lệ công suất Data Center đã ký hợp đồng thuê dài hạn (pre-lease 3–5 năm) để đánh giá xác suất xảy ra kịch bản Downside (80B EBIT), đồng thời hỏi trần đòn bẩy Net Debt/EBITDA tối đa mà HĐQT chấp nhận.",
            isCorrect: true,
            feedback: "Rất chính xác! Độ ổn định doanh thu định kỳ của Data Center quyết định mức đòn bẩy nợ tối ưu."
          },
          {
            label: "Hỏi thương hiệu máy chủ đặt bên trong Data Center.",
            isCorrect: false,
            feedback: "Không quyết định cấu trúc huy động vốn Nợ vs Cổ phần."
          },
          {
            label: "Hỏi màu sắc nhận diện cổ phiếu trên bảng điện tử.",
            isCorrect: false,
            feedback: "Không có ý nghĩa tài chính."
          },
          {
            label: "Hỏi CloudViet có bao nhiêu nhân viên bảo vệ trực ca đêm.",
            isCorrect: false,
            feedback: "Không tác động tới tính toán WACC và EBIT-EPS."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung 3 bước Tối ưu hóa Cấu trúc Vốn (Capital Structure Choice) cho CloudViet?",
        exhibit: null,
        choices: [
          {
            label: "Tránh vay nợ tuyệt đối vì giữ 0 nợ giúp doanh nghiệp không bao giờ phải trả lãi.",
            isCorrect: false,
            feedback: "Tránh nợ hoàn toàn khiến công ty phải dùng vốn cổ phần đắt 13.5% và bỏ lỡ lá chắn thuế 7.2%, làm WACC cao phi lý."
          },
          {
            label: "(1) So sánh Chi phí vốn sau thuế (Kd×(1-T) = 7.2% vs Ke = 13.5%) -> giảm WACC; (2) Tính Điểm bàng quan EBIT-EPS & so sánh EPS ở Base (180B) vs Downside (80B); (3) Kiểm tra Khả năng trả nợ (Net Debt/EBITDA & ICR) ngay ở kịch bản Downside.",
            isCorrect: true,
            feedback: "Cấu trúc chuẩn mực kinh điển Corporate Finance (Trade-off Theory + EBIT-EPS Analysis)!"
          },
          {
            label: "Chỉ tính lợi nhuận kế toán chưa trừ thuế và chia đều cho 5 năm.",
            isCorrect: false,
            feedback: "Bỏ qua lá chắn thuế lãi vay (20%) và pha loãng EPS."
          },
          {
            label: "Chọn phát hành cổ phần ngay vì thị giá 25,000đ đang chia hết cho 5.",
            isCorrect: false,
            feedback: "Không dựa trên cơ sở tài chính."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần xin dữ liệu nào để tính chính xác Điểm bàng quan EBIT-EPS và mức độ an toàn nợ ở Downside?",
        exhibit: null,
        choices: [
          {
            label: "Xin giá điện trung bình giờ cao điểm khu công nghệ cao.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chi phí điện đã phản ánh bên trong dự báo EBIT 180B / 80B."
          },
          {
            label: "Xin thông số lãi suất nợ 9%, Ke 13.5%, thuế 20%, số cổ phiếu hiện tại/phát hành mới, và dự báo EBIT + Khấu hao trong 2 kịch bản Base vs Downside.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 giúp tính ra điểm bàng quan 135.0 tỷ và năng lực chịu nợ."
          },
          {
            label: "Xin danh sách cổ đông nhỏ lẻ nắm dưới 100 cổ phiếu.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phục vụ phân tích cấu trúc vốn."
          },
          {
            label: "Xin chi phí truyền thông lễ khánh thành Data Center.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Quá nhỏ so với quyết định huy động 250 tỷ."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, kết quả tính toán Điểm bàng quan EBIT-EPS và so sánh ở Base vs Downside là gì?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "So sánh EPS (VND/cổ phiếu): 100% Nợ vs 100% Cổ phần",
          unit: "VND/cp",
          labels: ["Base Case (EBIT 180B)", "Downside Case (EBIT 80B)"],
          series: [
            { name: "100% Nợ (50M cp)", data: [2520, 920] },
            { name: "100% Cổ phần (60M cp)", data: [2400, 1067] }
          ]
        },
        choices: [
          {
            label: "Ở Base Case (EBIT 180B), Phát hành cổ phần vẫn cho EPS cao hơn (2,520đ > 2,400đ) vì không tốn 22.5 tỷ lãi vay.",
            isCorrect: false,
            feedback: "Ngược hoàn toàn! Vì thêm tới 10M cổ phiếu (mẫu số tăng +20%), 100% Cổ phần EPS chỉ đạt 2,400đ < 2,520đ của Vay Nợ."
          },
          {
            label: "Chi phí nợ sau thuế chỉ 7.2% (so với Ke 13.5%) và Điểm bàng quan EBIT* = 135.0 tỷ. Ở Base Case (EBIT 180B > 135B), Vay Nợ tạo EPS vượt trội (2,520đ vs 2,400đ). Tuy ở Downside (80B < 135B) Cổ phần thắng EPS (1,067đ vs 920đ), đòn bẩy khi vay đủ 250B ở Downside mới chỉ là 1.92x EBITDA (ICR = 3.56x) — rất an toàn.",
            isCorrect: true,
            feedback: "Xuất sắc 100%! Điểm bàng quan (EBIT - 22.5)/50 = EBIT/60 -> EBIT* = 135.0 tỷ chuẩn xác tuyệt đối và kiểm chứng luôn khả năng trả nợ ngay ở kịch bản xấu!"
          },
          {
            label: "Điểm bàng quan EBIT* là 225 tỷ nên ngay cả Base Case 180 tỷ cũng nên phát hành cổ phần.",
            isCorrect: false,
            feedback: "Kiểm tra lại phương trình: 6×(EBIT - 22.5) = 5×EBIT -> EBIT* = 6 × 22.5 = 135.0 tỷ (chứ không phải 225 tỷ!). Base EBIT 180B > 135B rõ ràng!"
          },
          {
            label: "Vay 250 tỷ đẩy Net Debt / EBITDA lên tới 5.0x khiến công ty phá sản ở Downside.",
            isCorrect: false,
            feedback: "Downside EBIT 80B + Khấu hao 50B = Downside EBITDA 130B -> Net Debt/EBITDA = 250 / 130 = 1.92x (rất lành mạnh!)."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis thuyết phục các cổ đông đang lo ngại rủi ro vay nợ?",
        exhibit: null,
        choices: [
          {
            label: "Vì CloudViet đang có 0 nợ và Data Center có dòng tiền định kỳ ổn định, phát hành cổ phần giá 25k sẽ đánh mất lá chắn thuế (7.2% vs 13.5%) và pha loãng vĩnh viễn 16.7% quyền sở hữu dù Base Case vượt xa điểm bàng quan 135 tỷ và ngay cả Downside nợ mới ở mức 1.92x EBITDA.",
            isCorrect: true,
            feedback: "Lập luận chặt chẽ, xoa dịu nỗi sợ nợ cảm tính bằng con số an toàn đòn bẩy 1.92x & ICR 3.56x ngay trong kịch bản xấu."
          },
          {
            label: "Nên vay ngân hàng rồi không trả gốc mãi mãi.",
            isCorrect: false,
            feedback: "Khoản vay kỳ hạn 5 năm có lịch trả gốc rõ ràng."
          },
          {
            label: "Nên chọn 100% Cổ phần để đảm bảo năm nào cũng có EPS trên 1,000đ ngay cả khi suy thoái nặng.",
            isCorrect: false,
            feedback: "Hy sinh giá trị cổ đông và EPS trung bình trong mọi năm bình thường chỉ để chống một rủi ro Downside vốn vẫn an toàn thanh khoản (ICR 3.56x)."
          },
          {
            label: "Chia tách cổ phiếu 1:2 để tăng số cổ phiếu lên 100 triệu trước khi gọi vốn.",
            isCorrect: false,
            feedback: "Chia tách cổ phiếu không tạo ra tiền mặt và không đổi bản chất pha loãng."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Phương án Cấu trúc Vốn & Quản trị rủi ro khuyến nghị cho CloudViet?",
        exhibit: null,
        choices: [
          {
            label: "Phát hành 100% cổ phần (10M cổ phiếu) để bảng cân đối tiếp tục duy trì 0 nợ.",
            isCorrect: false,
            feedback: "Gây WACC cao phi lý và pha loãng EPS ở Base Case."
          },
          {
            label: "Chọn tài trợ thiên Nợ — Vay 250 tỷ @9.0% (hoặc 200 tỷ Nợ + 50 tỷ tiền mặt nội bộ nếu có để tối ưu thêm chi phí lãi): (1) Khóa ngay chi phí nợ sau thuế 7.2% (rẻ hơn 6.3% so với Ke 13.5%) và tạo EPS vượt trội 2,520đ ở Base Case; (2) Ký trước hợp đồng pre-lease Data Center >= 50% công suất (nhằm giữ xác suất EBIT trên ngưỡng bàng quan 135 tỷ); (3) Cố định lãi suất vay hoặc dùng hoán đổi lãi suất (IRS) trong 3–5 năm đầu.",
            isCorrect: true,
            feedback: "Khuyến nghị tuyệt vời cả về tối ưu WACC/EPS lẫn khóa rủi ro vận hành (pre-lease >= 50%) và rủi ro lãi suất (fixed/IRS)!"
          },
          {
            label: "Dùng nợ ngắn hạn 3 tháng lãi thả nổi để xây Data Center vòng đời 15 năm.",
            isCorrect: false,
            feedback: "Sai nguyên tắc tài trợ (Maturity Mismatch): tài sản dài hạn 15 năm không thể tài trợ bằng nợ ngắn hạn 3 tháng."
          },
          {
            label: "Phát hành trái phiếu lãi suất 16%/năm cho đại chúng.",
            isCorrect: false,
            feedback: "Ngân hàng đã chào 9.0%/năm, vay 16% làm mất toàn bộ lợi ích lá chắn thuế và đẩy điểm bàng quan vượt lên."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Chọn phương án Vay Nợ (250 tỷ @9.0%, hoặc kết hợp 200 tỷ Nợ + 50 tỷ dòng tiền nội bộ) kèm ký pre-lease >=50% và cố định lãi suất; tránh phát hành cổ phần gây pha loãng 16.7% khi năng lực nợ đang hoàn toàn trống (0x).",
      reasoning: [
        "Chi phí nợ sau thuế = 9% × (1 - 20%) = 7.2%, thấp hơn tới 6.3 điểm % so với chi phí vốn chủ Ke 13.5% -> hạ mạnh WACC.",
        "Điểm bàng quan EBIT-EPS là 135.0 tỷ: Base EBIT (180 tỷ) giúp Vay Nợ đạt EPS 2,520đ > 2,400đ (+120đ/cp) và không làm loãng quyền sở hữu.",
        "Ngay ở kịch bản xấu nhất (Downside EBIT 80B / EBITDA 130B), Net Debt/EBITDA chỉ là 1.92x (<2.5x) và EBIT/Interest Coverage vẫn đạt 3.56x -> Rủi ro kiệt quệ tài chính rất thấp."
      ],
      risks: [
        "Lãi suất thị trường biến động tăng sau năm đầu: đàm phán cố định lãi suất 3 năm đầu hoặc sử dụng hợp đồng hoán đổi lãi suất.",
        "Tỷ lệ lấp đầy Data Center chậm hơn dự báo khiến EBIT < 135 tỷ: bắt buộc chốt khách hàng neo (anchor tenant / pre-lease >=50%) trước khi giải ngân toàn bộ."
      ]
    },
    intentReveal: {
      skillTested: "Capital Structure Optimization (After-tax Debt Cost 7.2% vs Ke 13.5%), EBIT-EPS Indifference Point (135B) & Downside Leverage Capacity Check.",
      commonTrap: "Sợ vay nợ vì nhìn EPS kịch bản xấu thấp hơn (920đ < 1,067đ) hoặc giải nhầm điểm bàng quan EBIT*, mà không kiểm tra Downside Net Debt/EBITDA thực tế mới chỉ 1.92x (quá an toàn trên nền 0 nợ).",
      whyAlternativesFail: "Phát hành cổ phần trên nền tảng 0 nợ lãng phí lá chắn thuế 4.5 tỷ/năm và pha loãng vĩnh viễn cổ đông; ngược lại vay ngắn hạn thả nổi gây lệch kỳ hạn tài sản dài hạn."
    }
  }
);

window.CASE_INTERVIEWS.push(
  {
    id: "gen-11",
    code: "GEN-11",
    track: "general",
    subtrack: "general",
    industry: "Bán lẻ Xăng dầu & EV",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "PetroRetail — Biên xăng dầu 2%, chuyển đổi Trạm sạc EV + Cửa hàng Tiện lợi",
    hook: "Chỉ lắp trụ sạc EV đứng một mình mất 12 năm hoàn vốn, nhưng tận dụng 28 phút chờ sạc với Cửa hàng Tiện lợi 25% biên giúp hoàn vốn chỉ sau 2.5 năm.",
    prompt: "PetroRetail vận hành 100 trạm xăng với doanh thu nhiên liệu 120 tỷ/trạm/năm, nhưng biên gộp xăng dầu chỉ 2.0% (= 2.4 tỷ GP, trừ chi phí 2.0 tỷ -> EBITDA trạm xăng chỉ đạt +0.4 tỷ/năm). Ban điều hành cân nhắc PA1: Lắp 4 trụ sạc nhanh EV ở tất cả 100 trạm (CapEx 3.0 tỷ/trạm -> EBITDA điện chỉ +0.25 tỷ/năm = hoàn vốn 12 năm!). Nhóm chiến lược đề xuất PA2: Chọn 30 điểm cửa ngõ/cao tốc rộng đầu tư Hub 4 trụ sạc nhanh + Cửa hàng Tiện lợi Cafe 25% biên gộp (tổng CapEx 4.5 tỷ/trạm). Hãy định lượng và ra quyết định.",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Kinh tế 1 Trạm Xăng vs PA1 (Chỉ gắn Trụ sạc EV thuần)",
        headers: ["Mô hình (tính trên 1 trạm / năm)", "CapEx thêm", "EBITDA gia tăng / năm", "Thời gian hoàn vốn"],
        rows: [
          ["Bán xăng dầu truyền thống (Hiện tại)", "0 (nền 120B DT @ 2% GM)", "0.40 tỷ/năm (GP 2.4B - OpEx 2.0B)", "Biên quá mỏng, rủi ro xe điện"],
          ["PA1 — Chỉ gắn 4 trụ sạc EV đơn thuần", "3.0 tỷ / trạm", "+0.25 tỷ/năm (chênh lệch điện 0.50B - phí 0.25B)", "3.0 / 0.25 = 12.0 năm (Quá chậm!)"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Mô hình Hub 30 Trạm Cao tốc/Cửa ngõ (EV + Cửa hàng Tiện lợi)",
        headers: ["Thành phần Hub (CapEx = 3.0B EV + 1.5B Store = 4.5B)", "Cơ chế chuyển đổi", "Đóng góp EBITDA / năm"],
        rows: [
          ["Thời gian dừng sạc EV vs đổ xăng", "Tăng từ 3 phút lên 28 phút/lượt", "60% tài xế EV ghé mua cà phê & đồ ăn nhẹ"],
          ["Bán lẻ Cửa hàng Tiện lợi (Doanh thu 8.0 tỷ @ 25% GM)", "GP = 2.00 tỷ - OpEx nhân sự/thuê thêm 0.80 tỷ", "+1.20 tỷ EBITDA / năm"],
          ["Trụ sạc EV tại trục cao tốc/cửa ngõ mật độ cao", "Tần suất sạc cao gấp 2.4 lần trạm nội đô lẻ", "+0.60 tỷ EBITDA / năm"],
          ["Tổng Hub (4.5 tỷ CapEx)", "1.20 tỷ + 0.60 tỷ", "+1.80 tỷ/năm -> Hoàn vốn 2.5 năm!"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify đầu tiên mở ra góc nhìn hệ sinh thái thay vì nhìn đơn lẻ giá bán điện kWh?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận tiêu chuẩn chọn phương án dựa trên Tỷ suất hoàn vốn trên toàn bộ diện tích trạm đất vàng (EBITDA tổng hợp cả bán lẻ phi xăng dầu), đồng thời hỏi diện tích mặt bằng & lưu lượng xe của 100 trạm có đồng đều không.",
            isCorrect: true,
            feedback: "Chuẩn xác! Đất trạm xăng là bất động sản vị trí vàng — thước đo phải là tổng EBITDA/trạm (Năng lượng + Tiện lợi), không phải biên bán điện riêng lẻ."
          },
          {
            label: "Hỏi công ty dùng thương hiệu ống bơm xăng nào.",
            isCorrect: false,
            feedback: "Không quyết định mô hình chuyển đổi EV + bán lẻ."
          },
          {
            label: "Hỏi màu sắc áo bảo hộ nhân viên bơm xăng.",
            isCorrect: false,
            feedback: "Không có ý nghĩa chiến lược."
          },
          {
            label: "Hỏi giá xăng thế giới tuần trước biến động bao nhiêu %.",
            isCorrect: false,
            feedback: "Biên phân phối xăng dầu trong nước bị khống chế cố định ~2%, biến động giá dầu thế giới không đổi chiến lược phi xăng dầu."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung đánh giá Chiến lược Chuyển đổi Trạm năng lượng thế hệ mới?",
        exhibit: null,
        choices: [
          {
            label: "Tính xem cần tăng giá bán điện kWh lên gấp 5 lần để thu hồi vốn trong 2 năm.",
            isCorrect: false,
            feedback: "Tài xế xe điện sẽ sạc tại nhà hoặc đối thủ nếu giá điện đắt bất thường."
          },
          {
            label: "Phân tích 3 tầng: (1) So sánh Kinh tế Đứng một mình (PA1: Sạc EV thuần) vs Kinh tế Hệ sinh thái (PA2: Sạc EV kéo 28 phút Dwell-time nuôi Cửa hàng Tiện lợi 25% GM); (2) Phân loại điểm trạm (30 Hub Cao tốc/Cửa ngõ rộng rãi vs 70 trạm nội đô hẹp); (3) Tính thời gian hoàn vốn & lộ trình nhân rộng.",
            isCorrect: true,
            feedback: "Cấu trúc hoàn mỹ kết hợp Cross-subsidy Economics & Site Tiering!"
          },
          {
            label: "Đóng cửa ngay 100 trạm xăng để chuyển thành showroom bán ô tô điện.",
            isCorrect: false,
            feedback: "Từ bỏ lưu lượng xe hiện hữu và mất toàn bộ chuyên môn vận hành hạ tầng năng lượng."
          },
          {
            label: "Chỉ tính chi phí sơn lại mái che 100 trạm xăng.",
            isCorrect: false,
            feedback: "Quá chi tiết mỹ quan."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần xin bộ dữ liệu nào để chứng minh vì sao PA2 thắng áp đảo PA1?",
        exhibit: null,
        choices: [
          {
            label: "Xin danh sách tất cả nhà máy lọc dầu trên thế giới.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không liên quan tới kinh tế bán lẻ tại trạm PetroRetail."
          },
          {
            label: "Xin P&L và CapEx so sánh giữa PA1 (Sạc EV thuần) vs PA2 (Hub Cao tốc kết hợp Cửa hàng Tiện lợi 25% GM), kèm dữ liệu thời gian dừng chân 28 phút và phân loại vị trí 100 trạm.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 chứng minh sức mạnh phi thường của việc kiếm tiền từ 28 phút chờ sạc."
          },
          {
            label: "Xin số lượng khách hàng trả tiền mặt vs chuyển khoản khi đổ xăng.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không giải quyết thời gian hoàn vốn 12 năm của trụ sạc."
          },
          {
            label: "Xin tuổi thọ trung bình của xe máy xăng tại Việt Nam.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không đủ dữ liệu để tính CapEx/EBITDA cho từng trạm."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & 2, so sánh thời gian hoàn vốn và đóng góp EBITDA giữa PA1 (Sạc thuần) và PA2 (30 Hub EV + Tiện lợi)?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "EBITDA gia tăng / trạm / năm (Tỷ VND) & Thời gian hoàn vốn",
          unit: "tỷ VND / năm",
          labels: ["Xăng dầu truyền thống", "PA1: EV Thuần (12y)", "PA2: EV Cao tốc", "PA2: Store 25% GM", "PA2: Tổng Hub (2.5y)"],
          series: [
            { name: "EBITDA (Tỷ/năm)", data: [0.4, 0.25, 0.6, 1.2, 1.8] }
          ]
        },
        choices: [
          {
            label: "PA1 (gắn 4 trụ sạc ở 100 trạm) tạo +0.25 tỷ/năm nên nên ưu tiên làm trên cả 100 trạm trước khi xây cửa hàng.",
            isCorrect: false,
            feedback: "3.0 tỷ CapEx / 0.25 tỷ = 12 năm hoàn vốn — quá rủi ro khi công nghệ pin & sạc nhanh đổi mới liên tục."
          },
          {
            label: "PA1 chỉ thu +0.25 tỷ/năm (hoàn vốn 12 năm). Ngược lại tại 30 Hub cửa ngõ/cao tốc (PA2, tổng CapEx 4.5 tỷ), thời gian chờ sạc 28 phút chuyển đổi 60% tài xế vào Cửa hàng Tiện lợi 25% biên gộp -> tạo +1.20 tỷ EBITDA bán lẻ + 0.60 tỷ từ EV = +1.80 tỷ EBITDA/năm (gấp 4.5 lần lợi nhuận bán xăng!), rút ngắn hoàn vốn xuống chỉ 2.5 năm.",
            isCorrect: true,
            feedback: "Chính xác tuyệt đối! Bạn biến trụ sạc từ thiết bị hoàn vốn 12 năm thành 'mồi thu hút lưu lượng 28 phút' sinh +1.20 tỷ/năm từ cà phê & đồ ăn nhẹ."
          },
          {
            label: "Nếu mở Cửa hàng Tiện lợi tại 30 trạm cao tốc, tổng EBITDA tăng thêm chỉ đạt +0.60 tỷ/năm.",
            isCorrect: false,
            feedback: "0.60 tỷ mới là phần trụ sạc EV cao tốc; phần Cửa hàng Tiện lợi tạo thêm tới +1.20 tỷ EBITDA -> tổng +1.80 tỷ/năm."
          },
          {
            label: "Xăng dầu có doanh thu tới 120 tỷ/trạm nên vẫn lãi nhiều hơn Cửa hàng Tiện lợi 8 tỷ/trạm.",
            isCorrect: false,
            feedback: "Cạm bẫy doanh thu ảo: 120 tỷ xăng dầu biên 2% chỉ còn 0.40 tỷ EBITDA, thua xa 8 tỷ cửa hàng tiện lợi biên 25% mang về +1.20 tỷ EBITDA!"
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis đắt giá trình HĐQT PetroRetail?",
        exhibit: null,
        choices: [
          {
            label: "Trong kỷ nguyên chuyển dịch xe điện, trụ sạc EV thuần chỉ là dịch vụ mồi hoàn vốn chậm (12 năm); giá trị thật nằm ở việc khai thác 28 phút chờ sạc của tài xế bằng chuỗi Cửa hàng Tiện lợi/Cafe 25% biên tại 30 điểm cửa ngõ rộng — tăng gấp 4.5 lần EBITDA mỗi trạm và hoàn vốn trong 2.5 năm.",
            isCorrect: true,
            feedback: "Tư duy chiến lược xuất sắc: tái định nghĩa hẳn vai trò kinh tế của trạm xăng thành Trạm Dịch vụ Di chuyển (Mobility Convenience Hub)."
          },
          {
            label: "Bỏ hoàn toàn việc bán xăng dầu trong năm nay và cắt trụ sạc vì lợi nhuận thấp.",
            isCorrect: false,
            feedback: "Xăng dầu vẫn giữ lưu lượng đều đặn và đóng góp nền 40 tỷ EBITDA/năm cho toàn chuỗi trong giai đoạn chuyển tiếp."
          },
          {
            label: "Dựng cửa hàng tiện lợi tại cả 70 trạm nội đô chật hẹp dù không có chỗ đỗ xe sạc điện.",
            isCorrect: false,
            feedback: "Trạm nội đô hẹp chỉ dừng đổ xăng 3 phút và không đủ diện tích đỗ 4 xe sạc 28 phút sẽ thất bại mô hình Dwell-time."
          },
          {
            label: "Yêu cầu tài xế xe máy vào trạm xăng phải ngồi chờ đủ 28 phút.",
            isCorrect: false,
            feedback: "Phi lý về trải nghiệm khách hàng."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Lộ trình đầu tư & triển khai chuyển đổi trạm cho PetroRetail?",
        exhibit: null,
        choices: [
          {
            label: "Dùng 300 tỷ rải đều lắp trụ sạc thuần ở toàn bộ 100 trạm xăng.",
            isCorrect: false,
            feedback: "Chôn 300 tỷ vốn vào dự án hoàn vốn 12 năm."
          },
          {
            label: "(1) Bác bỏ rải 100 trụ sạc thuần; dồn 135 tỷ CapEx đầu tư chọn lọc 30 Hub Cửa ngõ/Cao tốc có diện tích >=1,000m² (Combo 4 trụ sạc nhanh + Cửa hàng Tiện lợi Cafe 80m² -> hoàn vốn 2.5 năm, tổng +54 tỷ EBITDA/năm); (2) Với 70 trạm nội đô hẹp, chỉ hợp tác chia sẻ doanh thu (revenue-share) trạm đổi pin xe máy điện & nhận đơn hàng giao nhận không chiếm diện tích đỗ ô tô; (3) Triển khai ứng dụng Loyalty chung tặng voucher cà phê khi cắm sạc >15 phút.",
            isCorrect: true,
            feedback: "Hoàn mỹ từ lựa chọn địa điểm (30 Hub vs 70 trạm nội đô), phân bổ vốn CapEx tập trung đến cơ chế app loyalty khóa conversion 60%!"
          },
          {
            label: "Tự sản xuất ô tô điện bán tại các trạm xăng để tăng doanh thu.",
            isCorrect: false,
            feedback: "Vượt quá năng lực cốt lõi bán lẻ năng lượng & hạ tầng mặt bằng."
          },
          {
            label: "Cho thuê trắng toàn bộ đất 100 trạm xăng làm bãi giữ xe tải.",
            isCorrect: false,
            feedback: "Đánh mất biên lợi nhuận cao của hệ sinh thái EV + Tiện lợi (+1.80B + 0.40B xăng = 2.20B/trạm Hub)."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Không gắn trụ sạc EV thuần ở 100 trạm (hoàn vốn 12 năm); đầu tư chọn lọc 30 Hub Cửa ngõ/Cao tốc kết hợp Trụ sạc EV + Cửa hàng Tiện lợi 25% biên gộp (CapEx 4.5B/trạm -> +1.80B EBITDA/năm, hoàn vốn 2.5 năm), còn 70 trạm nội đô hẹp triển khai tủ đổi pin xe máy điện.",
      reasoning: [
        "120 tỷ doanh thu xăng biên 2% chỉ tạo 0.40 tỷ EBITDA/năm; nếu chỉ gắn 4 trụ sạc thuần (3.0B CapEx) chỉ thu thêm +0.25B/năm (12 năm hoàn vốn).",
        "Tại 30 điểm cao tốc/cửa ngõ, tài xế sạc EV dừng chân trung bình 28 phút -> 60% ghé Cửa hàng Tiện lợi (8.0B doanh thu @25% GM -> +1.20B EBITDA) cộng EV mật độ cao (+0.60B) = +1.80B EBITDA/năm -> Hoàn vốn 2.5 năm.",
        "Trạm nội đô chật hẹp chuyển sang tủ đổi pin xe máy điện (ít tốn chỗ đỗ ô tô) theo mô hình chia sẻ doanh thu."
      ],
      risks: [
        "Quá tải hạ tầng lưới điện trung thế & chi phí nâng cấp trạm biến áp tại điểm cao tốc: khảo sát EVN và phối hợp lắp pin đệm (BESS)/điện mặt trời mái trạm.",
        "Vận hành F&B/tiện lợi kém hiệu quả làm tồn hỏng hàng tươi: ký nhượng quyền vận hành hoặc liên doanh với chuỗi Cửa hàng Tiện lợi sẵn có."
      ]
    },
    intentReveal: {
      skillTested: "Ecosystem Cross-Subsidy Economics (Monetizing 28-Min Dwell Time), Margin vs Revenue Illusion & Geographic Site Tiering.",
      commonTrap: "Đánh giá dự án trụ sạc EV tách rời (thấy 12 năm hoàn vốn rồi hủy) hoặc nhìn doanh thu xăng 120 tỷ to hơn cửa hàng tiện lợi 8 tỷ mà quên tính EBITDA thực tế (0.4B vs 1.2B).",
      whyAlternativesFail: "Rải 100 trạm đều nhau chôn vốn 12 năm vào các điểm nội đô thiếu chỗ đỗ; ngược lại bỏ qua EV hoàn toàn sẽ tụt hậu khi xe điện phổ cập."
    }
  },
  {
    id: "gen-12",
    code: "GEN-12",
    track: "general",
    subtrack: "general",
    industry: "Hàng không Giá rẻ / Aviation",
    difficulty: "Trung bình",
    lang: "vi",
    title: "SkyViet LCC — Có nên mở đường bay đêm TP.HCM – Đài Bắc?",
    hook: "Nhìn giá vé gốc 1.60 triệu/khách cần lấp tới 93.75% ghế mới hòa vốn, nhưng thực tế mô hình LCC có khả thi nếu tính đủ doanh thu phụ trợ?",
    prompt: "Hãng hàng không giá rẻ SkyViet có 2 tàu bay A321 (200 ghế) đang đỗ qua đêm không khai thác khung 23:00–06:00 tại TP.HCM. Ban thương mại đề xuất mở đường bay đêm TP.HCM – Đài Bắc (SGN–TPE). Chi phí biến đổi/tăng thêm trực tiếp mỗi chuyến 1 chiều = 300 triệu VND (nhiên liệu Jet A1: 160M, phí sân bay/điều hành: 60M, tổ bay & bảo dưỡng theo giờ: 50M, dịch vụ/khác: 30M — không phát sinh thêm chi phí thuê tàu bay cố định). Giá vé cơ sở trung bình ròng bán được 1.60 triệu/khách, kèm doanh thu phụ trợ (Ancillary: hành lý ký gửi, chọn ghế, suất ăn) = 0.40 triệu/khách. Khảo sát Load Factor dự báo 84% (168 khách). Tuyến bay có nên mở không?",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Chi phí tăng thêm & Cấu trúc Doanh thu trên mỗi chuyến bay (200 ghế)",
        headers: ["Khoản mục (1 chuyến một chiều)", "Giá trị", "Ghi chú Kinh tế Hàng không LCC"],
        rows: [
          ["Chi phí tăng thêm trực tiếp / chuyến", "300.0 triệu VND", "Nhiên liệu 160M + Sân bay 60M + Tổ bay/BD 50M + Khác 30M"],
          ["Chi phí thuê tàu bay cố định tăng thêm", "0 triệu (Sunk/Idle)", "Tận dụng tàu bay đang nằm bãi rảnh khung 23:00–06:00"],
          ["Giá vé cơ sở ròng (Base Fare) / khách", "1.60 triệu VND", "Nếu chỉ tính Base Fare: BELF = 300 / 1.60 = 187.5 khách (93.75%!)"],
          ["Doanh thu phụ trợ (Ancillary) / khách", "+0.40 triệu VND", "Hành lý 20kg, chọn chỗ, suất ăn -> Tổng thu = 2.00M/khách"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Tính toán BELF & Độ nhạy Cú sốc Giá xăng (+15% Jet A1)",
        headers: ["Kịch bản vận hành (Tổng ghế = 200)", "Số khách hòa vốn & BELF", "Lãi đóng góp / chuyến ở LF dự báo 84% (168 khách)"],
        rows: [
          ["Cơ sở Base Fare ONLY (1.60M/khách)", "187.5 khách -> BELF = 93.75%", "Lỗ nếu chỉ bán vé trơn (vì 168 < 187.5)!"],
          ["LCC Chuẩn Base + Ancillary (2.00M/khách)", "150.0 khách -> BELF = 75.0%", "(168 × 2.00M) - 300M = +36 triệu/chuyến (~+25.9 tỷ/năm!)"],
          ["Stress Test Giá xăng +15% (+24M -> Cost 324M)", "162.0 khách -> BELF = 81.0%", "Lãi mỏng xuống còn +12 triệu/chuyến (biên an toàn chỉ 3% LF)"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify cốt lõi của kinh tế hàng không trước khi đặt bút tính điểm hòa vốn tuyến SGN–TPE?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận việc mở chuyến bay đêm sử dụng tàu bay đang đỗ nhàn rỗi qua đêm (do đó chi phí thuê máy bay là chi phí chìm, chỉ tính chi phí biến đổi tăng thêm 300M) và kiểm tra xem slot giờ đêm tại sân bay Đào Viên (Đài Bắc) có sẵn sàng không.",
            isCorrect: true,
            feedback: "Chuẩn xác tuyệt đối! Phân biệt Incremental Operating Cost vs Fully Allocated Aircraft Lease Cost là nền tảng định giá đường bay tăng tần suất/đêm."
          },
          {
            label: "Hỏi màu đồng phục của tiếp viên hàng không trên chuyến bay đêm.",
            isCorrect: false,
            feedback: "Không tác động tới Load Factor hòa vốn."
          },
          {
            label: "Hỏi xem phi công thích bay ban ngày hay ban đêm hơn.",
            isCorrect: false,
            feedback: "Phụ cấp bay đêm đã được tính vào 50M chi phí tổ bay."
          },
          {
            label: "Hỏi năm sản xuất của ghế ngồi trong khoang máy bay.",
            isCorrect: false,
            feedback: "Không liên quan tới phân tích RASK/CASK của tuyến bay mới."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung đánh giá Đường bay mới của Hàng không Giá rẻ (LCC) gồm những trụ cột nào?",
        exhibit: null,
        choices: [
          {
            label: "Chỉ lấy Giá vé cơ sở 1.60M nhân 200 ghế rồi trừ 300M.",
            isCorrect: false,
            feedback: "Nhân với 200 ghế (100% Load Factor) là giả định phi thực tế và lại bỏ sót doanh thu phụ trợ Ancillary."
          },
          {
            label: "(1) Xác định Chi phí tăng thêm/chuyến (300M); (2) Tính Break-even Load Factor (BELF) trong 2 trường hợp (chỉ Vé gốc vs Vé gốc + Ancillary); (3) So sánh với Load Factor dự báo (84%) & chạy Stress Test biến động giá nhiên liệu Jet A1 (+15%).",
            isCorrect: true,
            feedback: "Cấu trúc Airline Economics cực kỳ gọn, chuẩn và thực chiến!"
          },
          {
            label: "Phỏng vấn khách du lịch xem họ có thích ăn mì gói trên máy bay không.",
            isCorrect: false,
            feedback: "Quá chi tiết sản phẩm phụ trước khi biết tuyến bay có hòa vốn hay không."
          },
          {
            label: "Tính lại toàn bộ vốn hóa thị trường của các sân bay Đài Loan.",
            isCorrect: false,
            feedback: "Không liên quan tới tuyến SGN–TPE."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bộ dữ liệu nào giúp bạn giải mã vì sao ban Kế hoạch tưởng cần tới 93.75% ghế, trong khi đường bay thực chất có lãi?",
        exhibit: null,
        choices: [
          {
            label: "Xin danh sách tất cả các hãng taxi đứng đón ngoài sân bay Tân Sơn Nhất.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phục vụ tính BELF của chuyến bay."
          },
          {
            label: "Xin bảng bóc tách Chi phí tăng thêm/chuyến (nhiên liệu, sân bay, tổ bay), doanh thu trên mỗi hành khách gồm Base Fare + Ancillary, dự báo Load Factor và Stress Test giá xăng.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 cho thấy tác động xoay chuyển cục diện của 0.40M Ancillary trên tàu bay nhàn rỗi."
          },
          {
            label: "Xin lịch sử giá cổ phiếu Boeing 10 năm qua.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Tàu bay là A321 và không ảnh hưởng tới biến phí từng chuyến bay."
          },
          {
            label: "Xin kích thước vali xách tay tiêu chuẩn tại châu Âu.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không giúp tính toán BELF."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & 2, các chỉ số Break-even Load Factor (BELF) chính xác và mức độ nhạy với giá dầu là gì?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "Hệ số Lấp đầy Hòa vốn (BELF %) vs Dự báo Thực tế",
          unit: "% Ghế",
          labels: ["BELF Vé gốc (93.8%)", "BELF LCC + Ancillary (75%)", "BELF Xăng +15% (81%)", "LF Dự báo (84%)"],
          series: [
            { name: "Load Factor (%)", data: [93.75, 75.0, 81.0, 84.0] }
          ]
        },
        choices: [
          {
            label: "BELF chỉ có 60% ngay cả khi không bán hành lý ký gửi.",
            isCorrect: false,
            feedback: "300M / 1.60M = 187.5 khách / 200 ghế = 93.75%, hoàn toàn không phải 60%!"
          },
          {
            label: "Chỉ tính vé gốc (1.60M) đòi hỏi BELF bất khả thi 93.75% (187.5/200 ghế). Nhưng khi cộng +0.40M Ancillary (2.00M/khách), BELF hạ xuống 75.0% (150 ghế) -> Tại dự báo 84% LF (168 khách), mỗi chuyến lãi +36 triệu (~+25.9 tỷ/năm từ tàu bay nhàn rỗi). Nếu giá Jet A1 tăng +15% (chi phí 324M), BELF nâng lên 81.0%.",
            isCorrect: true,
            feedback: "Tính toán chuẩn chỉnh tuyệt đối! Mọi con số 93.75%, 75.0%, +36M/chuyến và 81.0% khi xăng +15% đều chính xác 100%."
          },
          {
            label: "Khi giá xăng tăng +15%, tổng chi phí tăng lên 345M và BELF vọt qua 90%.",
            isCorrect: false,
            feedback: "Kiểm tra lại: 15% chỉ tính trên phần Nhiên liệu 160M (= +24M -> 324M), chứ không nhân +15% lên cả phí sân bay & tổ bay! 324M / 2.00M = 162 ghế = 81.0%."
          },
          {
            label: "Lãi mỗi chuyến ở LF 84% là +72 triệu VND một chiều.",
            isCorrect: false,
            feedback: "36 triệu là cho 1 chiều (168×2.00 - 300 = +36M); 72 triệu là cho cả cặp khứ hồi!"
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis đắt giá trình Ban điều hành SkyViet?",
        exhibit: null,
        choices: [
          {
            label: "Bác bỏ tuyến bay vì nhìn vé gốc 1.60M (BELF 93.75%) là rơi vào bẫy kế toán hàng không truyền thống; với tàu bay nhàn rỗi đêm + doanh thu phụ trợ 20% (2.00M/khách), BELF thực tế chỉ còn 75.0% giúp sinh +25.9 tỷ/năm — nhưng cần phòng vệ trước độ nhạy giá dầu (+15% kéo BELF lên 81%).",
            isCorrect: true,
            feedback: "Tóm tắt rất bản lĩnh: nắm vững bản chất kinh tế LCC và cảnh báo rủi ro nhạy cảm giá xăng."
          },
          {
            label: "Mua thêm 2 máy bay A321 mới tinh để chuyên bay chuyến đêm TP.HCM – Đài Bắc.",
            isCorrect: false,
            feedback: "Mua tàu bay mới phát sinh định phí thuê/khấu hao cực lớn, phá vỡ hoàn toàn bài toán chi phí tăng thêm 300M."
          },
          {
            label: "Cấm hành khách mang hành lý để tiết kiệm nhiên liệu và nâng vé lên 3 triệu.",
            isCorrect: false,
            feedback: "Hành lý ký gửi (Ancillary) chính là thứ kéo BELF từ 93.75% xuống 75.0%, đồng thời vé 3 triệu mất sức cạnh tranh trên đường bay đêm."
          },
          {
            label: "Chỉ bay 1 tuần 1 chuyến cho đỡ tốn tiền sân bay.",
            isCorrect: false,
            feedback: "Tần suất quá thấp không giữ được khách công vụ/lao động thường xuyên và khó đàm phán slot cố định."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Khuyến nghị vận hành & quản trị rủi ro tuyến bay SGN–TPE?",
        exhibit: null,
        choices: [
          {
            label: "Từ chối mở đường bay và tiếp tục để 2 tàu bay A321 đỗ bãi qua đêm.",
            isCorrect: false,
            feedback: "Bỏ phí +25.9 tỷ/năm lợi nhuận đóng góp tăng thêm từ tài sản cố định đang nằm im."
          },
          {
            label: "(1) Chấp thuận mở tuyến bay đêm SGN–TPE (BELF 75% vs dự báo 84% -> +36M/chuyến); (2) Đẩy gói bán kèm hành lý 20–30kg + chọn chỗ hướng tới nhóm lao động/du lịch Đài Loan để nâng Ancillary từ 0.40M lên >= 0.50M (hạ tiếp BELF về ~71.4%); (3) Ký hợp đồng bao tiêu 25% ghế mùa thấp điểm với các công ty du lịch/xuất khẩu lao động + đặt cơ chế Stop-Loss nếu LF 3 tháng liên tiếp <78% hoặc giá dầu tăng >20%.",
            isCorrect: true,
            feedback: "Hoàn hảo: tối đa hóa Utilization, đẩy Ancillary tăng thêm biên an toàn, bao tiêu mùa thấp điểm và khóa rủi ro Stop-Loss."
          },
          {
            label: "Bán toàn bộ ghế ở mức giá 1.00 triệu để chắc chắn đạt 100% Load Factor.",
            isCorrect: false,
            feedback: "Kể cả đầy 200 ghế (1.40M tổng thu/khách), 200 × 1.40M = 280M vẫn lỗ -20M/chuyến!"
          },
          {
            label: "Chuyển sang dùng máy bay nhỏ 50 chỗ để giảm chi phí nhiên liệu.",
            isCorrect: false,
            feedback: "Chi phí thuê thêm dòng máy bay khác (mất tính đồng bộ đội tàu A321 của LCC) phá vỡ kinh tế bảo dưỡng."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Phê duyệt mở đường bay đêm SGN–TPE tận dụng tàu bay nhàn rỗi (BELF 75.0% khi tính đủ Ancillary vs LF dự báo 84% -> +25.9 tỷ/năm), kết hợp đẩy Ancillary >=0.50M, bao tiêu 25% ghế với đối tác du lịch/lao động và đặt ngưỡng Stop-Loss giá dầu.",
      reasoning: [
        "Nếu chỉ nhìn vé gốc 1.60M, BELF = 300M / 1.60M = 187.5 ghế (93.75%) bất khả thi; nhưng LCC có +0.40M Ancillary (hành lý/chỗ/ăn) nâng thu/khách lên 2.00M -> BELF chỉ còn 150 ghế = 75.0%.",
        "Tàu bay đang nằm bãi qua đêm nên không đội định phí thuê tàu; ở 84% LF (168 khách), mỗi chuyến đóng góp +36 triệu (+72M khứ hồi ~ 25.9 tỷ/năm).",
        "Stress Test +15% giá xăng Jet A1 (+24M trên nền 160M xăng -> tổng 324M) đẩy BELF lên 81.0%, chỉ còn biên an toàn 3 điểm % so với 84% nên cần tăng Ancillary & hợp đồng bao tiêu."
      ],
      risks: [
        "Sức cạnh tranh giá thấp điểm mùa tháng 9–11 kéo LF xuống dưới 78%: ký cam kết block-seat 25% với công ty xuất khẩu lao động & lữ hành từ trước.",
        "Giá nhiên liệu tăng sốc >20%: dùng cơ chế phụ phí nhiên liệu (nếu cạnh tranh cho phép) hoặc rà soát cắt tần suất khung ngày giữa tuần (Thứ 3–4)."
      ]
    },
    intentReveal: {
      skillTested: "Aviation LCC Economics: Break-even Load Factor (Base Fare vs Total Revenue w/ Ancillary), Sunk Aircraft Lease vs Incremental Utilization & Fuel Sensitivity.",
      commonTrap: "Loại bỏ tuyến bay vì nhẩm BELF theo mỗi Base Fare (93.75%), hoặc nhân +15% cú sốc giá xăng lên toàn bộ chi phí 300M thay vì chỉ phần nhiên liệu 160M.",
      whyAlternativesFail: "Để tàu bay nằm không mất cơ hội +25.9 tỷ/năm; ngược lại mua tàu bay mới hoặc giảm giá vé trơn xuống 1.0M đều dẫn đến lỗ ròng."
    }
  },
  {
    id: "fin-11",
    code: "FIN-11",
    track: "functional-finance",
    subtrack: "finance",
    industry: "FMCG / Commercial Brand P&L",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "PureCare — Xây dựng Brand P&L 3 năm: API Index, Trade Term & Front-loaded A&P",
    hook: "Quên trừ Trade Term theo kênh hoặc cắt A&P năm đầu để ép 'có lãi ngay Năm 1' sẽ làm sai lệch hoàn toàn Brand P&L.",
    prompt: "Hãng FMCG PureCare tung dòng sữa rửa mặt mới. Đối thủ dẫn đầu bán lẻ (chưa VAT) 200,000đ/tuýp; PureCare chọn chỉ số giá API = 90 (RSP = 180,000đ/tuýp) bán qua 3 kênh: Modern Trade (50% sản lượng, Trade Term 26%), E-commerce (25%, Trade Term 18%) và General Trade (25%, Trade Term 10%). Giá vốn COGS = 54,000đ/tuýp; chi phí bán hàng & vận chuyển biến đổi = 18,000đ/tuýp. Ngân sách A&P đổ nặng năm ra mắt (Front-loaded): Năm 1 = 34.8 tỷ, Năm 2 = 22.4 tỷ, Năm 3 = 20.8 tỷ cho sản lượng [400k, 700k, 900k] tuýp. Thuế TNDN 20% (tính riêng từng năm có EBIT dương, bỏ qua chuyển lỗ). Hãy lập Brand P&L 3 năm và đánh giá ROI.",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Cầu giá bán lẻ (RSP via API) -> Doanh thu thuần (NTO) & Biên đóng góp",
        headers: ["Khoản mục (đồng / tuýp)", "Giá trị / Công thức", "Tỷ lệ / Ghi chú"],
        rows: [
          ["Giá bán lẻ PureCare (API = 90 vs 200k)", "180,000đ", "180k / 200k = API Index 90"],
          ["Trade Term gia quyền 3 kênh", "(50%×26%) + (25%×18%) + (25%×10%) = 20.0%", "MT chiết khấu cao nhất (26%)"],
          ["Doanh thu thuần NSX (NTO / tuýp)", "180,000 × (1 - 20%) = 144,000đ", "Không bao giờ lấy RSP nhân thẳng ra doanh thu!"],
          ["COGS & Gross Profit / tuýp", "144k - 54k = 90,000đ", "Gross Margin = 62.5% trên NTO"],
          ["Sales & Logistics trừ tiếp (-18k)", "90k - 18k = 72,000đ / tuýp", "Đóng góp trước A&P = 50.0% NTO!"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Brand P&L 3 năm (Tỷ VND) & Kịch bản Cắt A&P Năm 1",
        headers: ["Chỉ tiêu (Tỷ VND)", "Năm 1 (400k)", "Năm 2 (700k)", "Năm 3 (900k)", "Tổng 3 năm (2.0M)"],
        rows: [
          ["Doanh thu thuần (NTO @144k)", "57.6", "100.8", "129.6", "288.0"],
          ["Đóng góp trước A&P (@72k/tuýp)", "28.8", "50.4", "64.8", "144.0"],
          ["Ngân sách A&P (Front-loaded)", "-34.8", "-22.4", "-20.8", "-78.0"],
          ["EBIT Thương hiệu", "-6.0 (Lỗ đầu tư)", "+28.0", "+44.0", "+66.0"],
          ["Thuế TNDN 20% & NOP 3 năm", "0.0 -> NOP -6.0", "-5.6 -> NOP +22.4", "-8.8 -> NOP +35.2", "Lũy kế NOP = +51.6 tỷ (ROI 66.2%)"]
        ],
        note: "Nếu ép cắt A&P Năm 1 xuống 26 tỷ để 'lãi +2.8 tỷ năm đầu', nhận diện sụt khiến sản lượng Y2-Y3 tụt 40% -> Tổng NOP 3 năm rơi xuống dưới 25 tỷ!"
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify thương mại & kế toán đầu tiên khi lập Brand P&L ngành FMCG?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận giá bán lẻ (RSP) có tính chưa VAT không, toàn bộ Trade Term kênh MT/E-com/GT được trừ thẳng khỏi giá niêm yết để tính Doanh thu thuần (NTO), và ban lãnh đạo chấp nhận lỗ năm đầu theo chuẩn đầu tư A&P đa năm.",
            isCorrect: true,
            feedback: "Chuẩn FMCG Commercial Finance (Unilever/P&G)! Khẳng định RSP -> Trade Term -> NTO và khung thời gian đánh giá 3 năm ngay từ đầu."
          },
          {
            label: "Hỏi màu sắc bao bì tuýp sữa rửa mặt có in tiếng Anh không.",
            isCorrect: false,
            feedback: "Không thuộc tham số tài chính Brand P&L."
          },
          {
            label: "Hỏi số lượng nhân viên lễ tân ở nhà máy sản xuất.",
            isCorrect: false,
            feedback: "Chi phí gián tiếp nhà máy đã phân bổ vào COGS 54,000đ/tuýp."
          },
          {
            label: "Hỏi tổng tài sản của công ty đối thủ.",
            isCorrect: false,
            feedback: "Với định giá API, chỉ cần RSP dẫn đầu (200k) của đối thủ."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Thứ tự thác đổ (Brand P&L Waterfall) chuẩn xác từ thị trường bán lẻ về Lợi nhuận ròng 3 năm?",
        exhibit: null,
        choices: [
          {
            label: "Lấy Sản lượng × Giá bán lẻ (180k) trừ luôn A&P.",
            isCorrect: false,
            feedback: "Lỗi nặng: quên trừ 20% Trade Term cho nhà phân phối/siêu thị, quên COGS 54k, quên Sales/Logistics 18k và quên thuế TNDN 20%."
          },
          {
            label: "(1) Competitor RSP × API Index -> PureCare RSP; (2) Trừ Trade Term gia quyền theo kênh (MT/E-com/GT) -> NTO/đơn vị; (3) Trừ COGS & Sales/Logistics -> Đóng góp trước A&P; (4) Nhân sản lượng 3 năm trừ Front-loaded A&P -> EBIT -> Thuế 20% -> NOP lũy kế & Marketing ROI (NOP / A&P).",
            isCorrect: true,
            feedback: "Thác đổ chuẩn mực tuyệt đối của Brand Finance FMCG!"
          },
          {
            label: "Chỉ cộng tổng Doanh thu NTO 3 năm rồi chia cho 3 để xem tốc độ tăng trưởng.",
            isCorrect: false,
            feedback: "Thiếu toàn bộ cấu trúc chi phí biến đổi, A&P và lợi nhuận sau thuế."
          },
          {
            label: "Lấy trung bình cộng giản đơn Trade Term (26%+18%+10%)/3 = 18%.",
            isCorrect: false,
            feedback: "Sai phương pháp: phải lấy trung bình GIA QUYỀN theo tỷ trọng kênh (50% MT, 25% E-com, 25% GT)!"
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần xin những thông số nào để điền đầy đủ bảng Brand P&L 3 năm và đánh giá chiến lược đầu tư A&P?",
        exhibit: null,
        choices: [
          {
            label: "Xin danh sách tất cả tiệm tạp hóa tại 63 tỉnh thành.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không cần chi tiết danh bạ cửa hàng để lập mô hình Brand P&L."
          },
          {
            label: "Xin giá đối thủ & chỉ số API, cơ cấu sản lượng & Trade Term 3 kênh, giá thành COGS/Sales, và lịch sản lượng kèm ngân sách A&P 3 năm + tác động nếu cắt A&P năm đầu.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Tuyệt vời! Exhibit 1 & Exhibit 2 chứa đủ toàn bộ dữ liệu tính chính xác NTO 144k và NOP +51.6 tỷ."
          },
          {
            label: "Xin hóa đơn tiền nước của dây chuyền chiết rót tuýp.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Đã nằm trong COGS 54,000đ/tuýp."
          },
          {
            label: "Xin số lượng bài đăng Facebook năm ngoái của hãng.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phục vụ tính NOP và ROI 3 năm."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, giá NTO/tuýp, Brand EBIT từng năm và Lũy kế NOP / Marketing ROI 3 năm là bao nhiêu?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "PureCare Brand P&L 3 năm (Tỷ VND): Đóng góp sau Sales, A&P & NOP",
          unit: "tỷ VND",
          labels: ["Năm 1 EBIT (-6B)", "Năm 2 NOP (+22.4B)", "Năm 3 NOP (+35.2B)", "Tổng NOP 3 năm (+51.6B)"],
          series: [
            { name: "Tỷ VND", data: [-6.0, 22.4, 35.2, 51.6] }
          ]
        },
        choices: [
          {
            label: "NTO = 144k/tuýp, nhưng tổng NOP 3 năm chỉ khoảng +20 tỷ vì Năm 1 lỗ quá nặng.",
            isCorrect: false,
            feedback: "Kiểm tra lại: Năm 2 (+22.4B) + Năm 3 (+35.2B) trừ Năm 1 (-6.0B) = +51.6 tỷ NOP (ROI 51.6 / 78.0 = 66.2%!)."
          },
          {
            label: "Trade Term gia quyền = 20.0% -> NTO = 144k/tuýp, đóng góp trước A&P = 72k/tuýp (50% NTO). Brand P&L đạt EBIT = [-6.0B, +28.0B, +44.0B]; sau thuế 20% ra NOP = [-6.0B, +22.4B, +35.2B] -> Lũy kế 3 năm đạt +51.6 tỷ NOP trên 78.0 tỷ A&P (ROI = 66.2%).",
            isCorrect: true,
            feedback: "Tính toán chuẩn chỉnh từng con số từ tỷ trọng kênh 20.0%, NTO 144k, 72k/tuýp cho tới +51.6 tỷ NOP (66.2% ROI)!"
          },
          {
            label: "Lấy RSP 180k trừ COGS 54k trừ Sales 18k ra đóng góp 108k/tuýp -> tổng NOP > 100 tỷ.",
            isCorrect: false,
            feedback: "Sai lầm kinh điển trong FMCG! Bạn quên trừ 20% Trade Term (= 36k/tuýp trả chiết khấu cho siêu thị/sàn/đại lý)!"
          },
          {
            label: "Trade Term trung bình cộng là 18%, NTO = 147.6k/tuýp.",
            isCorrect: false,
            feedback: "MT chiếm tới 50% sản lượng với Trade Term 26%, nên gia quyền đúng phải là 20.0% (0.5×26 + 0.25×18 + 0.25×10 = 20.0%)."
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis bảo vệ ngân sách Front-loaded A&P 34.8 tỷ Năm 1 trước câu hỏi 'tại sao năm đầu lại âm -6 tỷ?'?",
        exhibit: null,
        choices: [
          {
            label: "Khoản âm -6.0 tỷ ở Năm 1 là khoản đầu tư xây nhận diện & thử dùng có chủ đích (Front-loaded A&P), giúp đẩy sản lượng gấp 2.25x lên 900k tuýp ở Năm 3 và sinh tổng +51.6 tỷ NOP sau thuế trong 3 năm (ROI 66.2%); cắt A&P năm đầu để ép hòa vốn sớm sẽ làm gãy đà tăng trưởng Năm 2–3.",
            isCorrect: true,
            feedback: "Trả lời chuẩn phong thái Brand Finance Manager: nhìn theo vòng đời 3 năm thay vì tối ưu ngắn hạn Năm 1."
          },
          {
            label: "Đề nghị nâng giá bán lẻ lên 250k/tuýp (API = 125) cho năm đầu có lãi ngay.",
            isCorrect: false,
            feedback: "Nhãn hàng mới định giá đắt hơn đối thủ dẫn đầu 25% mà chưa có độ nhận diện sẽ không đạt nổi sản lượng 400k–900k tuýp."
          },
          {
            label: "Bỏ hoàn toàn kênh Modern Trade vì Trade Term tới 26%, chỉ bán ở General Trade.",
            isCorrect: false,
            feedback: "Bỏ MT mất 50% quy mô sản lượng và khả năng xây uy tín hình ảnh thương hiệu mỹ phẩm."
          },
          {
            label: "Giấu khoản chi 34.8 tỷ A&P vào tài sản cố định dài hạn 10 năm cho Năm 1 thành lãi.",
            isCorrect: false,
            feedback: "Vi phạm chuẩn mực kế toán VAS/IFRS: chi phí quảng cáo tiếp thị phải ghi nhận chi phí trong kỳ."
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Khuyến nghị phê duyệt & các điều kiện kiểm soát thương mại cho chiến dịch tung PureCare?",
        exhibit: null,
        choices: [
          {
            label: "Cắt giảm A&P Năm 1 xuống còn 26.0 tỷ để báo cáo P&L năm đầu lãi dương +2.8 tỷ.",
            isCorrect: false,
            feedback: "Thiếu đầu tư nhận diện năm đầu làm sụp đổ phễu tái mua, kéo tụt NOP lũy kế 3 năm xuống dưới 25 tỷ."
          },
          {
            label: "Phê duyệt chiến lược tung hàng API=90 & Front-loaded A&P (lũy kế 3 năm +51.6 tỷ NOP, ROI 66.2%) kèm 3 rào chắn quản trị: (1) Khóa trần Trade Term MT <= 26% (ưu tiên dồn tăng trưởng E-com 18% & GT 10% để giữ NTO >= 144k); (2) Chia giải ngân A&P 34.8 tỷ theo cổng kiểm soát độ phủ điểm bán & tỷ lệ mua lại >=35% sau 6 tháng; (3) Đàm phán chốt giá nguyên liệu bao bì cho lô Năm 2 bảo vệ COGS 54k.",
            isCorrect: true,
            feedback: "Khuyến nghị quá xuất sắc: dung hòa giữa sự táo bạo tăng trưởng thương hiệu và kỷ luật kiểm soát Trade Term/Stage-gate!"
          },
          {
            label: "Tăng Trade Term lên 40% ở cả 3 kênh để nhân viên siêu thị đẩy hàng thay cho quảng cáo A&P.",
            isCorrect: false,
            feedback: "Trade Term 40% đẩy NTO rơi xuống còn 108k (CM trước A&P chỉ còn 36k — cắt đôi lợi nhuận gộp) mà khách hàng cuối vẫn không biết tới thương hiệu."
          },
          {
            label: "Chỉ sản xuất 100k tuýp/năm và không chi đồng nào cho A&P.",
            isCorrect: false,
            feedback: "Không tạo được quy mô thương hiệu."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Phê duyệt đầu tư Front-loaded A&P (34.8 tỷ Năm 1) ở định vị giá API=90 để đạt +51.6 tỷ NOP lũy kế 3 năm (ROI 66.2%), đi kèm khóa trần Trade Term MT <= 26% và chia cổng giải ngân A&P theo milestone tỷ lệ tái mua.",
      reasoning: [
        "Từ RSP 180k, trừ Trade Term gia quyền 20.0% (50% MT×26% + 25% Ecom×18% + 25% GT×10%) cho NTO = 144k/tuýp; sau COGS (54k) và Sales/Log (18k) còn Đóng góp trước A&P = 72k/tuýp (50% NTO).",
        "Theo đà sản lượng [400k, 700k, 900k], Đóng góp đạt [28.8B, 50.4B, 64.8B] -> trừ A&P [34.8B, 22.4B, 20.8B] ra EBIT [-6.0B, +28.0B, +44.0B] -> Sau thuế 20% đạt NOP = +51.6 tỷ VND (ROI 66.2% trên 78B A&P).",
        "Cắt A&P Năm 1 để ép lãi ngắn hạn sẽ làm gãy độ nhận diện và sản lượng Năm 2–3."
      ],
      risks: [
        "Siêu thị MT đòi tăng phí trưng bày/chiết khấu vượt 26%: thiết kế SKU kích cỡ/bundle riêng cho kênh E-com (18%) & GT (10%) giữ Trade Term tổng không vượt 20%.",
        "Hiệu quả chuyển đổi chiến dịch A&P Năm 1 thấp hơn kỳ vọng: áp Stage-gate giữ lại 35% ngân sách A&P nửa cuối Năm 1 gắn với KPI phân phối & repeat rate."
      ]
    },
    intentReveal: {
      skillTested: "FMCG Brand P&L Waterfall (API -> RSP -> Channel-Weighted Trade Term -> NTO -> Front-loaded A&P -> NOP ROI).",
      commonTrap: "Nhầm RSP với Doanh thu NSX (quên trừ Trade Term), lấy trung bình cộng Trade Term 18% thay vì gia quyền 20%, hoặc đòi cắt A&P năm đầu để ép EBIT dương ngay Năm 1.",
      whyAlternativesFail: "Ép Năm 1 dương bằng cách cắt A&P phá hủy tăng trưởng Năm 2–3; còn buông lỏng Trade Term lên 40% triệt tiêu hẳn biên lợi nhuận NSX."
    }
  },
  {
    id: "fin-12",
    code: "FIN-12",
    track: "functional-finance",
    subtrack: "finance",
    industry: "Tập đoàn Đa ngành / Portfolio Divestiture",
    difficulty: "Nâng cao",
    lang: "vi",
    title: "VinaGroup Holdings — Thoái vốn mảng doanh thu 50% nhưng phá hủy giá trị (EVA & SOTP)",
    hook: "Unit C đóng góp 50% doanh thu (1,200 tỷ) và vẫn có lãi kế toán +60 tỷ NOPAT, nhưng CEO có biết nó đang đốt -40 tỷ giá trị kinh tế mỗi năm?",
    prompt: "Tập đoàn đa ngành VinaGroup Holdings (WACC = 10.0%) có tổng doanh thu 2,400 tỷ và NOPAT 210 tỷ, đang giao dịch ở bội số chiết khấu tập đoàn 8.5x EV/NOPAT = 1,785 tỷ VND. Gồm 3 mảng: Unit A (Cloud: DT 400B, NOPAT 80B, Vốn đầu tư IC 400B -> định giá độc lập 12x = 960B); Unit B (Logistics: DT 800B, NOPAT 70B, IC 500B -> 10x = 700B); Unit C (Vật liệu cũ: DT 1,200B = 50% tập đoàn, NOPAT 60B, IC 1,000B). Một nhà đầu tư trả mua đứt Unit C giá 650 tỷ tiền mặt. Tuy nhiên CEO phản đối vì 'Unit C đóng góp nửa doanh thu và vẫn lãi +60 tỷ!', ngoài ra bán Unit C sẽ làm lộ ra 20 tỷ/năm chi phí trụ sở kẹt lại (Stranded Overhead sau thuế). Hãy phân tích ROIC/EVA, Stranded Overhead & SOTP.",
    exhibits: {
      ex1: {
        type: "table",
        title: "Exhibit 1: Đánh giá Hiệu quả Sử dụng Vốn (ROIC vs WACC 10%) & Giá trị kinh tế tăng thêm EVA",
        headers: ["Mảng kinh doanh", "Doanh thu / IC", "NOPAT / ROIC", "EVA = (ROIC - 10%) × IC", "Định giá độc lập SOTP"],
        rows: [
          ["Unit A (Cloud / Tech)", "400B / 400B", "80B / 20.0% (>10%)", "+40 tỷ / năm", "12x NOPAT = 960 tỷ"],
          ["Unit B (Logistics)", "800B / 500B", "70B / 14.0% (>10%)", "+20 tỷ / năm", "10x NOPAT = 700 tỷ"],
          ["Unit C (Vật liệu cũ)", "1,200B / 1,000B", "60B / 6.0% (<10%!)", "-40 tỷ / năm (PHÁ HỦY!)", "Giá chào mua = 650 tỷ cash"],
          ["Tổng Tập đoàn hiện tại", "2,400B / 1,900B", "210B / 11.1%", "+20 tỷ (bị Unit C kéo tụt!)", "Định giá 8.5x = 1,785 tỷ"]
        ]
      },
      ex2: {
        type: "table",
        title: "Exhibit 2: Cầu giá trị SOTP & Xử lý Stranded Overhead sau khi bán Unit C",
        headers: ["Thành phần Sum-of-the-Parts (SOTP)", "Giá trị (Tỷ VND)", "Ghi chú tái cấu trúc"],
        rows: [
          ["Unit A & Unit B định giá độc lập (Pure-play)", "960 + 700 = 1,660 tỷ", "Xóa chiết khấu tập đoàn đa ngành"],
          ["(+) Tiền mặt thu về từ bán Unit C", "+650 tỷ", "Chưa kể dùng tái đầu tư vào Unit A (ROIC 20%)"],
          ["(-) PV Stranded Overhead nếu cắt từ 20B -> 5B/năm", "-50 tỷ (= 5B / 10%)", "Bắt buộc tái cấu trúc HQ trong 12T (nếu không cắt sẽ mất -200B!)"],
          ["Tổng SOTP hậu thoái vốn vs Hiện tại", "2,260 tỷ vs 1,785 tỷ", "Tăng giá trị cổ đông +475 tỷ (+26.6%)!"]
        ]
      }
    },
    steps: [
      {
        stage: "clarify",
        prompt: "Câu hỏi Clarify cốt lõi của chiến lược danh mục đầu tư giúp phá bỏ tư duy 'bám doanh thu 50%' của CEO?",
        exhibit: null,
        choices: [
          {
            label: "Xác nhận mục tiêu HĐQT là tối đa hóa Giá trị Kinh tế tăng thêm (EVA) và Vốn hóa cổ đông (SOTP) vượt chi phí vốn WACC 10%, thay vì duy trì quy mô doanh thu danh nghĩa 2,400 tỷ; đồng thời làm rõ phần chi phí tập đoàn kẹt lại (Stranded Overhead) có thể tái cấu trúc cắt giảm không.",
            isCorrect: true,
            feedback: "Chuẩn mực Corporate Strategy Finance (BCG/McKinsey Portfolio Strategy)! Chỉ ra ngay thước đo thật là ROIC vs WACC và xử lý Stranded Overhead."
          },
          {
            label: "Hỏi năm thành lập của nhà máy gạch đá Unit C.",
            isCorrect: false,
            feedback: "Lịch sử không thay đổi bài toán phân bổ 1,000 tỷ vốn hiện tại."
          },
          {
            label: "Hỏi trụ sở tập đoàn đặt ở quận nào.",
            isCorrect: false,
            feedback: "Không quyết định EVA và định giá SOTP."
          },
          {
            label: "Hỏi liệu đối tác mua Unit C có đổi tên thương hiệu không.",
            isCorrect: false,
            feedback: "Không phải yếu tố định giá chính của thương vụ thoái vốn."
          }
        ]
      },
      {
        stage: "structure",
        prompt: "Khung đánh giá Portfolio Divestiture chuẩn M&A Tập đoàn gồm 3 bước nào?",
        exhibit: null,
        choices: [
          {
            label: "Lập bảng so sánh Doanh thu từng mảng — mảng nào lớn nhất (1,200 tỷ) thì tuyệt đối không bán.",
            isCorrect: false,
            feedback: "Rơi thẳng vào bẫy 'Doanh thu lớn = Mảng tốt' bất chấp ROIC dưới WACC."
          },
          {
            label: "(1) Đo lường Tạo hay Phá hủy giá trị bằng ROIC vs WACC & EVA từng đơn vị; (2) Kiểm tra tác động Stranded Overhead khi tách bán Unit C; (3) Định giá Sum-of-the-Parts (SOTP) hậu thoái vốn và kế hoạch tái phân bổ 650 tỷ tiền mặt.",
            isCorrect: true,
            feedback: "Khung đánh giá Portfolio Review đẳng cấp Partner tư vấn!"
          },
          {
            label: "Chỉ lấy giá bán 650 tỷ chia cho doanh thu 1,200 tỷ rồi kết luận bán bị lỗ.",
            isCorrect: false,
            feedback: "Định giá theo giá trị dòng tiền kinh tế & tài sản vốn (IC 1,000B chỉ sinh 6% ROIC), không thể lấy EV/Sales thô giữa các ngành biên khác nhau."
          },
          {
            label: "Tính xem nếu cắt giảm cổ tức của cổ đông thì giữ Unit C có sao không.",
            isCorrect: false,
            feedback: "Không giải quyết nguyên nhân gốc phá hủy -40 tỷ EVA/năm trên 1,000 tỷ vốn bị chôn."
          }
        ]
      },
      {
        stage: "data",
        prompt: "Bạn cần yêu cầu dữ liệu tài chính nào để chứng minh với CEO rằng giữ Unit C đang làm cổ đông nghèo đi?",
        exhibit: null,
        choices: [
          {
            label: "Xin số lượng nhân viên hành chính của từng công ty con trong 10 năm qua.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Chưa đủ để tính ROIC, EVA và SOTP."
          },
          {
            label: "Xin Doanh thu, NOPAT, Vốn đầu tư (Invested Capital) & Bội số định giá độc lập của 3 mảng (đối chiếu WACC 10%), kèm giá chào mua 650 tỷ và cấu trúc Stranded Corporate Overhead.",
            isCorrect: true,
            dataUnlocked: "ex1,ex2",
            feedback: "Chính xác! Exhibit 1 & Exhibit 2 phơi bày sự thật: Unit C đang đốt -40 tỷ EVA/năm và kìm hãm tới +475 tỷ SOTP."
          },
          {
            label: "Xin hợp đồng vận tải biển nội địa của Unit B.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Không phục vụ bài toán thoái vốn Unit C."
          },
          {
            label: "Xin báo cáo chi phí tiếp khách của Ban giám đốc.",
            isCorrect: false,
            dataUnlocked: null,
            feedback: "Quá nhỏ nhặt so với 1,000 tỷ vốn đầu tư."
          }
        ]
      },
      {
        stage: "analysis",
        prompt: "Từ Exhibit 1 & Exhibit 2, tính EVA của Unit C và giá trị tăng thêm SOTP ròng nếu bán Unit C & cắt Stranded Overhead xuống còn 5 tỷ/năm?",
        exhibit: {
          type: "chart",
          chartType: "bar",
          title: "EVA từng mảng (Tỷ VND/năm) & Bước nhảy Định giá SOTP (Tỷ VND)",
          unit: "tỷ VND",
          labels: ["Unit A EVA (+40B)", "Unit B EVA (+20B)", "Unit C EVA (-40B)", "EV Hiện tại (1785B)", "SOTP Mới (2260B)"],
          series: [
            { name: "Tỷ VND", data: [40, 20, -40, 1785, 2260] }
          ]
        },
        choices: [
          {
            label: "Unit C vẫn tạo ra +60 tỷ NOPAT (ROIC 6%) nên EVA là +60 tỷ/năm — bán đi sẽ mất lợi nhuận.",
            isCorrect: false,
            feedback: "Lỗ hổng lớn nhất về Lợi nhuận Kế toán vs Lợi nhuận Kinh tế (EVA): chôn 1,000 tỷ vốn có chi phí vốn 10% tốn 100 tỷ/năm, chỉ thu về 60 tỷ -> EVA = (6% - 10%) × 1,000 = -40 tỷ/năm!"
          },
          {
            label: "Unit C có ROIC chỉ 6.0% (< WACC 10%) -> Phá hủy EVA = -40 tỷ/năm dù lãi kế toán +60 tỷ và chiếm 50% doanh thu! Bán Unit C giá 650 tỷ kèm cắt Stranded Overhead từ 20 tỷ xuống <=5 tỷ/năm (PV -50 tỷ) giúp SOTP Pure-Play (960 + 700 + 650 - 50) đạt 2,260 tỷ vs 1,785 tỷ hiện tại -> Tăng giá trị cổ đông tới +475 tỷ (+26.6%).",
            isCorrect: true,
            feedback: "Xuất sắc 100%! Phân biệt hoàn hảo giữa lợi nhuận kế toán vs EVA, đồng thời định lượng chuẩn xác Stranded Overhead (PV 50B) và Pure-Play SOTP Uplift (+475 tỷ = +26.6%)."
          },
          {
            label: "SOTP sau bán chỉ là 960 + 700 = 1,660 tỷ, thấp hơn 1,785 tỷ hiện tại nên không nên bán.",
            isCorrect: false,
            feedback: "Bạn quên cộng +650 tỷ tiền mặt thu về từ người mua Unit C!"
          },
          {
            label: "Không cần cắt 20 tỷ Stranded Overhead vì chi phí trụ sở không ảnh hưởng tới SOTP.",
            isCorrect: false,
            feedback: "20 tỷ Stranded Overhead nếu để nguyên không cắt sẽ bị định giá âm -20 / 10% = -200 tỷ trong SOTP (triệt tiêu một phần lớn lợi ích thương vụ)!"
          }
        ]
      },
      {
        stage: "synthesis",
        prompt: "Thông điệp Synthesis đanh thép nhất giúp thay đổi tư duy CEO về 'Lãi kế toán dương vs Phá hủy giá trị kinh tế'?",
        exhibit: null,
        choices: [
          {
            label: "Doanh thu 1,200 tỷ và lãi kế toán +60 tỷ của Unit C là ảo giác 'size over value': thực chất mảng này chôn 1,000 tỷ vốn ở suất sinh lời 6% dưới WACC 10%, phá hủy -40 tỷ EVA/năm và buộc cả tập đoàn chịu chiết khấu 8.5x. Thoái vốn giá 650 tỷ + tinh gọn Stranded Overhead giải phóng ngay +475 tỷ giá trị (+26.6%).",
            isCorrect: true,
            feedback: "Lập luận sắc bén bậc nhất của tư vấn chiến lược cấp HĐQT!"
          },
          {
            label: "Giữ nguyên Unit C và chỉ vay thêm nợ cho Unit C để giảm vốn chủ sở hữu.",
            isCorrect: false,
            feedback: "Hiệu quả tài sản gốc (ROIC trên Invested Capital 1,000B = 6%) không tự cải thiện nhờ đòn bẩy nợ."
          },
          {
            label: "Bán luôn Unit A (Cloud) lấy 960 tỷ về nuôi Unit C cho doanh thu vượt 3,000 tỷ.",
            isCorrect: false,
            feedback: "Tự sát chiến lược: bán gà đẻ trứng vàng ROIC 20% để bơm tiền vào mảng ROIC 6%."
          },
          {
            label: "Đặt giá chào bán Unit C tối thiểu 1,500 tỷ và từ chối mọi thương lượng.",
            isCorrect: false,
            feedback: "Tài sản ROIC 6% (<WACC 10%) không người mua lý trí nào trả 1.5x Invested Capital; giá 650 tỷ (~10.8x NOPAT) đã là mức giá rất tốt để thoát vốn!"
          }
        ]
      },
      {
        stage: "recommend",
        prompt: "Khuyến nghị Quyết định Thoái vốn & Tái phân bổ Vốn (Capital Allocation) trình HĐQT VinaGroup Holdings?",
        exhibit: null,
        choices: [
          {
            label: "Từ chối bán Unit C để bảo toàn vị thế tập đoàn doanh thu 2,400 tỷ đồng.",
            isCorrect: false,
            feedback: "Tiếp tục đánh mất -40 tỷ EVA/năm và kẹt ở định giá 1,785 tỷ."
          },
          {
            label: "(1) Chấp thuận thoái vốn Unit C ở mức giá 650 tỷ (~10.8x NOPAT của mảng ROIC 6%); (2) Khởi động song song chương trình cắt giảm >=75% Stranded Corporate Overhead trong 12 tháng (từ 20 tỷ xuống <=5 tỷ/năm via chuyển giao nhân sự HQ sang bên mua & tinh gọn shared-service) để bảo toàn +475 tỷ SOTP Uplift; (3) Tái phân bổ ~400–500 tỷ tiền mặt mở rộng Unit A (Cloud/Tech ROIC 20%) và trả cổ tức đặc biệt/mua lại cổ phiếu bằng phần vốn dư để thị trường định giá lại tập đoàn (Pure-play Rerating).",
            isCorrect: true,
            feedback: "Hoàn mỹ đến từng mảnh ghép: vừa chốt thoái vốn, xử lý Stranded Cost, vừa hoàn thiện vòng lặp tái phân bổ vốn vào Unit A (20% ROIC)!"
          },
          {
            label: "Dùng 650 tỷ thu được mua lại một nhà máy xi măng khác cũng có ROIC 6%.",
            isCorrect: false,
            feedback: "Lặp lại đúng sai lầm phân bổ vốn dưới WACC 10%."
          },
          {
            label: "Giữ Unit C thêm 5 năm rồi mới tính chuyện cắt giảm nhân sự.",
            isCorrect: false,
            feedback: "Mỗi năm trì hoãn cổ đông tiếp tục mất thêm -40 tỷ EVA và lỡ thời cơ mở rộng Unit A."
          }
        ]
      }
    ],
    finalAnswer: {
      recommendation: "Phê duyệt thoái vốn Unit C thu 650 tỷ, kết hợp tinh gọn Stranded Overhead từ 20 tỷ -> <=5 tỷ/năm và tái phân bổ vốn vào Unit A (20% ROIC) để mở khóa +475 tỷ SOTP Uplift (+26.6% giá trị tập đoàn).",
      reasoning: [
        "Unit C chiếm 50% doanh thu (1,200B) và lãi kế toán +60B NOPAT, nhưng chôn 1,000B Invested Capital -> ROIC = 6.0% < WACC 10% -> EVA = -40 tỷ/năm phá hủy giá trị.",
        "Giá chào mua 650 tỷ (~10.8x NOPAT của mảng 6% ROIC) cao hơn giá trị nội tại đứng yên và cho phép chuyển sang tái đầu tư ở 20% ROIC.",
        "Sau thoái vốn, tái cấu trúc Stranded Overhead xuống <=5 tỷ (PV = 50B) đưa SOTP Pure-Play (960 + 700 + 650 - 50) đạt 2,260 tỷ vs 1,785 tỷ hiện tại (+475 tỷ = +26.6%)."
      ],
      risks: [
        "Stranded Overhead 20 tỷ không tự mất sau ngày bán: đàm phán chuyển giao trực tiếp nhân sự chức năng sang bên mua và đóng/ghép phòng ban dùng chung trong 12 tháng.",
        "Rủi ro phân bổ lại 650 tỷ tiền mặt kém hiệu quả ('cash burn'): khóa trần chuẩn đầu tư tái phân bổ bắt buộc ROIC >= 15% (ưu tiên Unit A), phần dư chia cổ tức đặc biệt."
      ]
    },
    intentReveal: {
      skillTested: "Economic Value Added (EVA = (ROIC - WACC) × IC), Sum-of-the-Parts (SOTP) Valuation & Stranded Corporate Overhead Management.",
      commonTrap: "Nhầm lẫn giữa Lãi kế toán dương (+60B) và Quy mô doanh thu lớn (50%) với Tạo giá trị kinh tế; hoặc quên trừ PV của Stranded Overhead khi tính SOTP hậu thoái vốn.",
      whyAlternativesFail: "Giữ Unit C tiếp tục làm mất -40 tỷ/năm; ngược lại bán Unit C mà bỏ quên xử lý 20 tỷ Stranded Overhead hoặc đem 650 tỷ mua tài sản 6% ROIC sẽ không tạo được tăng trưởng giá trị ròng."
    }
  }
);
