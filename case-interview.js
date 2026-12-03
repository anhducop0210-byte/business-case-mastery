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
