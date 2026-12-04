/**
 * Module 7: Case Interview Thực Chiến (Engine Only — Phase D Refactored)
 * Reads case bank from window.CASE_INTERVIEWS (defined in data/cases.js).
 *
 * Features:
 * - Track segmentation (General vs Functional -> Finance) + Bilingual toggle (VI / Native EN)
 * - 6-stage walkthrough (Clarify -> Structure -> Data Request -> Analysis -> Synthesis -> Recommend)
 * - Progressive comma-safe Exhibit unlocking + Persistent right-column Dossier Binder
 * - Persistent Floating Calculator (#ci-calc-dock) that survives step confirms & stage transitions
 * - Deep-linking (#case/GEN-05), Copy Link button, Source Citations (.src-cite), and Related Cases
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
      featuredTag: "Case tiêu biểu",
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
      calcPillPrefix: "Máy tính",
      stepPrefix: "Bước",
      stagesUnit: "6 bước",
      bestPrefix: "Cao nhất:",
      emptyList: "Chưa có case nào trong mục này.",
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
      badgeOptimal: "Chuẩn",
      badgeWrong: "Lệch",
      yourChoice: "Bạn chọn:",
      optimalPath: "Hướng tối ưu:",
      redoCase: "Làm lại case này",
      noEnHint: "Lọc các case có bản tiếng Anh gốc (Native English).",
      allCountPrefix: "Tổng số case:",
      fbOk: "Đúng hướng phân tích",
      fbBad: "Chưa tối ưu",
      sourcePrefix: "Nguồn:",
      copyLink: "Sao chép link",
      copiedLink: "Đã chép ✓",
      relatedTitle: "Case liên quan nên luyện tiếp",
      relatedResourcesTitle: "Tài liệu gốc & Module lý thuyết liên quan",
      binderDocsSummary: "Tài liệu liên quan từ Kho docs/",
      viewDocBtn: "Xem",
      downloadOrigTitle: "Tải về file gốc"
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
      featuredTag: "Featured case",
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
      calcPillPrefix: "Calc",
      stepPrefix: "Stage",
      stagesUnit: "6 stages",
      bestPrefix: "Best:",
      emptyList: "No cases available in this category yet.",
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
      badgeOptimal: "Optimal",
      badgeWrong: "Off-track",
      yourChoice: "Your choice:",
      optimalPath: "Optimal path:",
      redoCase: "Restart This Case",
      noEnHint: "Showing cases authored in native idiomatic English.",
      allCountPrefix: "Cases available:",
      fbOk: "Strong Consulting Judgment",
      fbBad: "Suboptimal Choice",
      sourcePrefix: "Source:",
      copyLink: "Copy link",
      copiedLink: "Copied ✓",
      relatedTitle: "Related Cases to Practice Next",
      relatedResourcesTitle: "Related Theory Modules & Reading Assets",
      binderDocsSummary: "Related Reading from Docs Library",
      viewDocBtn: "View",
      downloadOrigTitle: "Download original file"
    }
  };

  let mountEl = null;
  let uiTrack = "general"; // "general" | "functional-finance"
  let uiLang = "vi";       // "vi" | "en"
  let activeSession = null;

  // Persistent Floating Calculator State (D2) — survives step confirms & transitions
  let calcState = "hidden"; // "hidden" | "expanded" | "minimized"
  let calcDisplayVal = "0";
  let calcDockEl = null;
  let calcPanelEl = null;
  let calcPillEl = null;
  let calcPos = null; // { left, top } once dragged on desktop

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function getCases() {
    return Array.isArray(global.CASE_INTERVIEWS) ? global.CASE_INTERVIEWS : [];
  }

  function getCaseById(idOrCode) {
    const target = String(idOrCode || "").trim().toLowerCase();
    if (!target) return null;
    return getCases().find(function (c) {
      return (c.id && c.id.toLowerCase() === target) || (c.code && c.code.toLowerCase() === target);
    }) || null;
  }

  function parseUnlockedKeys(raw) {
    if (!raw) return [];
    const arr = Array.isArray(raw) ? raw : String(raw).split(",");
    const out = [];
    arr.forEach(function (item) {
      const k = String(item || "").trim();
      if (k && out.indexOf(k) === -1) out.push(k);
    });
    return out;
  }

  function getLocalizedCase(rawCase, lang) {
    if (!rawCase) return null;
    if (lang === "en" && rawCase.en) {
      return Object.assign({}, rawCase, rawCase.en, {
        id: rawCase.id,
        code: rawCase.code,
        track: rawCase.track,
        subtrack: rawCase.subtrack,
        tags: rawCase.tags || [],
        source: rawCase.source || null,
        hasEn: true,
        activeLang: "en"
      });
    }
    return Object.assign({}, rawCase, {
      tags: rawCase.tags || [],
      source: rawCase.source || null,
      hasEn: Boolean(rawCase.en),
      activeLang: "vi"
    });
  }

  function renderSourceCitationHTML(source, lang) {
    if (!source || !source.label) return "";
    const prefix = (UI_COPY[lang] || UI_COPY.vi).sourcePrefix;
    if (source.url) {
      return '<div class="src-cite"><span>' + esc(prefix) + '</span> <a href="' + esc(source.url) + '" target="_blank" rel="noopener">' + esc(source.label) + " ↗</a></div>";
    }
    return '<div class="src-cite"><span>' + esc(prefix) + " " + esc(source.label) + "</span></div>";
  }

  function resolveCaseDocs(rawCase, limit) {
    if (global.BCMContentIndex && global.BCMContentIndex.getRelatedDocsFor) {
      return global.BCMContentIndex.getRelatedDocsFor(rawCase.id, limit);
    }
    if (global.BCMData && global.BCMData.getRelatedForCase) {
      const list = global.BCMData.getRelatedForCase(rawCase.id).assets || [];
      return limit ? list.slice(0, limit) : list;
    }
    return [];
  }

  function renderDocFileRowHTML(a, t) {
    if (!a) return "";
    const metaParts = [];
    if (a.type) metaParts.push(a.type);
    if (a.category) metaParts.push(a.category);
    const sz = a.sizeMb != null ? a.sizeMb : a.mb;
    if (sz != null) metaParts.push(Number(sz).toFixed(2) + " MB");
    if (a.ext) metaParts.push("." + a.ext);
    const srcText = (a.source && a.source.label) ? " · Nguồn: " + a.source.label : "";
    return '<div class="file" data-asset-track="' + esc(a.id) + '">' +
      '<div class="meta"><div class="t">' + esc(a.title) + '</div><div class="d">' + esc(metaParts.join(" · ") + srcText) + "</div></div>" +
      '<div class="file-actions">' +
        '<button type="button" class="go" data-doc-view="' + esc(a.id) + '">' + esc(t.viewDocBtn) + "</button>" +
        '<a class="go-ext" href="' + esc(a.url) + '" download title="' + esc(t.downloadOrigTitle) + '">⬇</a>' +
      "</div>" +
    "</div>";
  }

  function renderExhibitHTML(exhibit) {
    if (!exhibit) return "";
    if ((exhibit.type === "chart" || exhibit.type === "bar" || exhibit.type === "line") && global.BCMAptitude && global.BCMAptitude.renderQuizChart) {
      const chartObj = exhibit.type === "chart" ? Object.assign({}, exhibit, { type: exhibit.chartType || "bar" }) : exhibit;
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

  function updateHashQuietly(newHash) {
    if (global.history && global.history.replaceState && global.location.hash !== newHash) {
      try {
        global.history.replaceState(null, "", newHash);
      } catch (e) {}
    }
  }

  function getRelatedCases(currentRaw, limit) {
    const all = getCases();
    const curTags = Array.isArray(currentRaw.tags) ? currentRaw.tags : [];
    const curInd = String(currentRaw.industry || "").toLowerCase().split("/")[0].trim();
    return all.filter(function (c) {
      return c.id !== currentRaw.id;
    }).map(function (c) {
      let score = 0;
      const cTags = Array.isArray(c.tags) ? c.tags : [];
      cTags.forEach(function (tg) {
        if (curTags.indexOf(tg) !== -1) score += 3;
      });
      if (c.track === currentRaw.track) score += 2;
      const cInd = String(c.industry || "").toLowerCase();
      if (curInd && cInd.indexOf(curInd) !== -1) score += 2;
      return { item: c, score: score };
    }).sort(function (a, b) {
      return b.score - a.score;
    }).slice(0, limit || 3).map(function (entry) {
      return entry.item;
    });
  }

  /* ============================================================
     D2: PERSISTENT FLOATING CALCULATOR DOCK
     ============================================================ */
  function ensureCalcDock() {
    if (calcDockEl || !global.BCMAptitude || !global.document || !global.document.body) return;

    calcDockEl = document.createElement("div");
    calcDockEl.id = "ci-calc-dock";
    calcDockEl.setAttribute("aria-live", "polite");

    calcPanelEl = document.createElement("div");
    calcPanelEl.className = "ci-calc-panel";
    calcPanelEl.innerHTML = global.BCMAptitude.renderCalculatorHTML({ floating: true });

    calcPillEl = document.createElement("button");
    calcPillEl.type = "button";
    calcPillEl.className = "ci-calc-pill";
    calcPillEl.id = "ci-calc-pill";
    calcPillEl.innerHTML = '<span class="ci-calc-pill-lbl">Máy tính:</span> <span class="mono" id="ci-calc-pill-val">0</span>';

    calcDockEl.appendChild(calcPanelEl);
    calcDockEl.appendChild(calcPillEl);
    document.body.appendChild(calcDockEl);

    global.BCMAptitude.wireCalculator(calcPanelEl, {
      onChange: function (val) {
        calcDisplayVal = String(val || "0");
        const pv = document.getElementById("ci-calc-pill-val");
        if (pv) pv.textContent = calcDisplayVal;
      }
    });

    const minBtn = document.getElementById("ci-calc-min-btn");
    const closeBtn = document.getElementById("ci-calc-close-btn");
    if (minBtn) {
      minBtn.addEventListener("click", function () {
        setCalcState("minimized");
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setCalcState("hidden");
      });
    }
    calcPillEl.addEventListener("click", function () {
      setCalcState("expanded");
    });

    // Optional smooth dragging on desktop viewports via header handle
    const head = document.getElementById("ci-calc-drag-head");
    if (head) {
      let dragging = false;
      let startX = 0, startY = 0, origLeft = 0, origTop = 0;

      head.addEventListener("pointerdown", function (e) {
        if (e.target && e.target.closest("button")) return;
        if (window.innerWidth < 768) return;
        dragging = true;
        const rect = calcPanelEl.getBoundingClientRect();
        startX = e.clientX;
        startY = e.clientY;
        origLeft = rect.left;
        origTop = rect.top;
        calcPanelEl.style.left = origLeft + "px";
        calcPanelEl.style.top = origTop + "px";
        calcPanelEl.style.right = "auto";
        calcPanelEl.style.bottom = "auto";
        calcPanelEl.classList.add("is-dragged");
        try { head.setPointerCapture(e.pointerId); } catch (err) {}
      });

      head.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const w = calcPanelEl.offsetWidth || 256;
        const h = calcPanelEl.offsetHeight || 320;
        const nextLeft = Math.max(10, Math.min(window.innerWidth - w - 10, origLeft + dx));
        const nextTop = Math.max(10, Math.min(window.innerHeight - h - 10, origTop + dy));
        calcPanelEl.style.left = nextLeft + "px";
        calcPanelEl.style.top = nextTop + "px";
        calcPos = { left: nextLeft, top: nextTop };
      });

      function endDrag() { dragging = false; }
      head.addEventListener("pointerup", endDrag);
      head.addEventListener("pointercancel", endDrag);
    }

    window.addEventListener("resize", function () {
      if (!calcPanelEl) return;
      if (window.innerWidth < 768 && calcPanelEl.classList.contains("is-dragged")) {
        calcPanelEl.classList.remove("is-dragged");
        calcPanelEl.style.left = "";
        calcPanelEl.style.top = "";
        calcPanelEl.style.right = "";
        calcPanelEl.style.bottom = "";
        calcPos = null;
      } else if (calcPos && calcPanelEl.classList.contains("is-dragged")) {
        const w = calcPanelEl.offsetWidth || 256;
        const h = calcPanelEl.offsetHeight || 320;
        calcPos.left = Math.max(10, Math.min(window.innerWidth - w - 10, calcPos.left));
        calcPos.top = Math.max(10, Math.min(window.innerHeight - h - 10, calcPos.top));
        calcPanelEl.style.left = calcPos.left + "px";
        calcPanelEl.style.top = calcPos.top + "px";
      }
    });
  }

  function syncCalcUI() {
    if (mountEl) {
      mountEl.classList.toggle("ci-calc-active", calcState === "expanded");
    }
    const topBtn = document.getElementById("ci-calc-btn");
    if (topBtn) {
      topBtn.classList.toggle("on", calcState === "expanded" || calcState === "minimized");
    }
    if (!calcDockEl) return;

    const showDock = Boolean(activeSession && !activeSession.finished && calcState !== "hidden");
    calcDockEl.style.display = showDock ? "block" : "none";
    if (!showDock) return;

    calcPanelEl.style.display = calcState === "expanded" ? "block" : "none";
    calcPillEl.style.display = calcState === "minimized" ? "inline-flex" : "none";

    const pillLbl = calcPillEl.querySelector(".ci-calc-pill-lbl");
    if (pillLbl) {
      const lang = activeSession ? activeSession.lang : uiLang;
      pillLbl.textContent = (UI_COPY[lang] || UI_COPY.vi).calcPillPrefix + ":";
    }
  }

  function setCalcState(nextState) {
    if (nextState !== "hidden") ensureCalcDock();
    calcState = nextState;
    syncCalcUI();
  }

  function hideFloatingCalc() {
    calcState = "hidden";
    syncCalcUI();
  }

  /* ============================================================
     HUB VIEW (Segmentation + Featured + Ledger)
     ============================================================ */
  function renderHub() {
    if (!mountEl) return;
    calcState = "hidden";
    syncCalcUI();

    const t = UI_COPY[uiLang] || UI_COPY.vi;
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
    html += '<div class="ci-track-row">';
    html += '<button type="button" class="ci-track-btn ' + (uiTrack === "general" ? "on" : "") + '" data-ci-track="general">' +
      '<span class="ci-track-kicker">' + genCount + ' case</span>' +
      "<strong>" + esc(t.trackGeneral) + "</strong>" +
      "<span>" + esc(t.trackGeneralSub) + "</span>" +
      "</button>";
    html += '<button type="button" class="ci-track-btn ' + (uiTrack === "functional-finance" ? "on" : "") + '" data-ci-track="functional-finance">' +
      '<span class="ci-track-kicker">' + finCount + ' case</span>' +
      "<strong>" + esc(t.trackFunc) + "</strong>" +
      "<span>" + esc(t.trackFuncSub) + "</span>" +
      "</button>";
    html += "</div>";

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
      html += '<div class="card"><p>' + esc(t.emptyList) + "</p></div>";
      mountEl.innerHTML = html;
      wireHubEvents();
      return;
    }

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
        '<div class="ci-diff">' + esc(featured.difficulty) + " · " + esc(t.stagesUnit) + "</div>" +
        (fProg ? '<div class="ci-score-pill">' + esc(t.bestPrefix) + " " + fProg.bestScore + "/" + fProg.totalSteps + "</div>" : "") +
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
  function startCase(caseId, opts) {
    const raw = getCaseById(caseId);
    if (!raw) return;
    const lang = (uiLang === "en" && raw.en) ? "en" : "vi";
    uiTrack = raw.track || uiTrack;

    // Reset calculator dock state only when opening a new case session
    calcState = "hidden";
    activeSession = {
      caseId: raw.id,
      code: raw.code || raw.id.toUpperCase(),
      lang: lang,
      stepIdx: 0,
      selections: new Array(raw.steps.length).fill(null),
      lockedSteps: new Array(raw.steps.length).fill(false),
      unlockedKeys: [],
      serverStepResults: {},
      serverDebrief: {},
      submitting: false,
      finished: false
    };
    if (global.BCMAnalytics) {
      global.BCMAnalytics.track("case_start", "#case/" + activeSession.code, raw.id);
    }

    if (!opts || !opts.skipHistoryUpdate) {
      updateHashQuietly("#case/" + activeSession.code);
    }

    renderRunner();
    if (mountEl) mountEl.scrollIntoView({ behavior: "auto", block: "start" });
  }

  function openCaseByHash(slug) {
    const raw = getCaseById(slug);
    if (!raw) {
      activeSession = null;
      if (mountEl) renderHub();
      return false;
    }
    if (!activeSession || activeSession.caseId !== raw.id) {
      startCase(raw.id, { skipHistoryUpdate: true });
    } else if (mountEl) {
      renderRunner();
    }
    return true;
  }

  function shuffled(n) {
    const a = Array.from({ length: n }, function (_, i) { return i; });
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function langSwitchHTML() {
    return '<span class="ci-langseg" role="group" aria-label="Ngôn ngữ đề bài">' + [["vi", "Tiếng Việt"], ["en", "English"]].map(function (l) {
      return '<button type="button" data-ci-runlang="' + l[0] + '" aria-pressed="' + (activeSession.lang === l[0]) + '">' + l[1] + "</button>";
    }).join("") + "</span>";
  }

  function renderRunner() {
    if (!mountEl || !activeSession) return;
    const raw = getCaseById(activeSession.caseId);
    if (!raw) { activeSession = null; renderHub(); return; }
    const c = getLocalizedCase(raw, activeSession.lang);
    const t = UI_COPY[activeSession.lang] || UI_COPY.vi;

    if (activeSession.finished) {
      calcState = "hidden";
      syncCalcUI();
      renderDebrief(c, raw, t);
      return;
    }

    const sIdx = activeSession.stepIdx;
    const step = c.steps[sIdx];
    const isLocked = activeSession.lockedSteps[sIdx];
    const selIdx = activeSession.selections[sIdx];
    const stMeta = STAGES[sIdx] || { num: "0" + (sIdx + 1), vi: step.stage, en: step.stage };
    const stLabel = activeSession.lang === "en" ? stMeta.en : stMeta.vi;

    let html = "";
    html += '<div class="qr-bar">' +
      '<div class="qr-bar-row">' +
        '<button type="button" class="qr-back" id="ci-back-btn" style="background:none;border:none;padding:0;">' + esc(t.backToList) + "</button>" +
        '<div class="qr-bar-right">' +
          '<span class="ci-code">' + esc(c.code || c.id.toUpperCase()) + "</span>" +
          '<span class="qr-mode-tag">' + esc(c.industry) + "</span>" +
          '<button type="button" class="pill-btn" id="ci-copy-link">' + esc(t.copyLink) + "</button>" +
          (c.hasEn ? langSwitchHTML() : "") +
          (global.BCMAptitude ? '<button type="button" class="pill-btn ' + (calcState !== "hidden" ? "on" : "") + '" id="ci-calc-btn">' + esc(t.calcBtn) + "</button>" : "") +
        "</div>" +
      "</div>" +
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

    // Right Binder Column: Brief + All Unlocked Exhibits (NEVER cluttered by inline calculator)
    const totalExhibitCount = Object.keys(c.exhibits || {}).length;
    let binderHTML = '<div class="ci-binder-card">' +
      '<div class="ci-binder-head"><strong>' + esc(t.binderTitle) + '</strong><span class="mono">' + activeSession.unlockedKeys.length + "/" + totalExhibitCount + "</span></div>" +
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
    const binderDocs = resolveCaseDocs(raw, 4);
    if (binderDocs.length) {
      binderHTML += '<details class="ci-binder-docs"><summary>' + esc(t.binderDocsSummary) + " (" + binderDocs.length + ')</summary><div class="ci-binder-docs-list">';
      binderDocs.forEach(function (doc) {
        binderHTML += renderDocFileRowHTML(doc, t);
      });
      binderHTML += "</div></details>";
    }
    binderHTML += "</div>";

    // Left Step Column
    let stepHTML = '<div class="ci-step-card">' +
      '<div class="ci-step-eyebrow">' + esc(t.stepPrefix) + " " + esc(stMeta.num) + "/06 · " + esc(stLabel) + "</div>" +
      '<div class="ci-step-prompt">' + esc(step.prompt) + "</div>";

    if (step.exhibit) {
      stepHTML += '<div style="margin:14px 0;">' + renderExhibitHTML(step.exhibit) + "</div>";
    }

    stepHTML += '<div class="ci-choices" id="ci-choices">';
    const letters = ["A", "B", "C", "D"];
    const srvStep = activeSession.serverStepResults && activeSession.serverStepResults[activeSession.lang]
      ? activeSession.serverStepResults[activeSession.lang][sIdx]
      : null;
    const optIdx = srvStep && typeof srvStep.optimalChoiceIndex === "number"
      ? srvStep.optimalChoiceIndex
      : step.choices.findIndex(function (x) { return Boolean(x && x.isCorrect); });

    activeSession.order = activeSession.order || {};
    const order = activeSession.order[sIdx] || (activeSession.order[sIdx] = shuffled(step.choices.length));
    order.forEach(function (ci, pos) {
      const ch = step.choices[ci];
      const isSelected = selIdx === ci;
      let cls = "ci-choice";
      if (isSelected) cls += " sel";
      if (isLocked) {
        cls += " locked";
        if (ci === optIdx || ch.isCorrect) cls += " correct";
        else if (isSelected) cls += " wrong";
      }
      stepHTML += '<button type="button" class="' + cls + '" data-ci-choice="' + ci + '"' + (isLocked ? " disabled" : "") + ">" +
        '<span class="ci-choice-let mono">' + (letters[pos] || (pos + 1)) + "</span>" +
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
      const ok = srvStep ? Boolean(srvStep.isCorrect) : Boolean(picked && picked.isCorrect);
      const fbText = (srvStep && srvStep.feedback != null) ? srvStep.feedback : (picked ? picked.feedback : "");
      stepHTML += '<div class="ci-feedback ' + (ok ? "ok" : "bad") + '">' +
        '<div class="ci-fb-head">' + esc(ok ? t.fbOk : t.fbBad) + "</div>" +
        "<p>" + esc(fbText) + "</p>" +
        "</div>";

      const unlockSource = (srvStep && srvStep.dataUnlocked !== undefined)
        ? srvStep.dataUnlocked
        : (picked ? picked.dataUnlocked : null);
      const unlockedHere = unlockSource ? parseUnlockedKeys(unlockSource) : [];
      if (unlockedHere.length > 0 && c.exhibits) {
        let unlockedHTML = "";
        unlockedHere.forEach(function (ek) {
          if (c.exhibits[ek]) unlockedHTML += renderExhibitHTML(c.exhibits[ek]);
        });
        if (unlockedHTML) {
          stepHTML += '<div class="ci-unlocked-wrap"><div class="ci-unlocked-tag">' + esc(t.unlockedBadge) + " (" + unlockedHere.length + ")</div>" + unlockedHTML + "</div>";
        }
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
    syncCalcUI();
    wireRunnerEvents(c, t);
  }

  function wireCopyButton(btn, c, t) {
    if (!btn) return;
    btn.addEventListener("click", function () {
      const shareUrl = global.location.origin + global.location.pathname + "#case/" + (c.code || c.id.toUpperCase());
      if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
        global.navigator.clipboard.writeText(shareUrl).catch(function () {});
      }
      btn.textContent = t.copiedLink;
      setTimeout(function () { btn.textContent = t.copyLink; }, 1600);
    });
  }

  function wireRunnerEvents(c, t) {
    document.getElementById("ci-back-btn").addEventListener("click", function () {
      activeSession = null;
      updateHashQuietly("#caseinterview");
      renderHub();
    });

    wireCopyButton(document.getElementById("ci-copy-link"), c, t);

    mountEl.querySelectorAll("[data-ci-runlang]").forEach(function (langBtn) {
      langBtn.addEventListener("click", async function () {
        const nextLang = langBtn.getAttribute("data-ci-runlang");
        if (nextLang === activeSession.lang) return;
        activeSession.lang = nextLang;
        uiLang = nextLang;
        const curIdx = activeSession.stepIdx;
        if (
          activeSession.lockedSteps[curIdx] &&
          activeSession.selections[curIdx] !== null &&
          global.BCMBackend && global.BCMBackend.isConfigured() &&
          !(activeSession.serverStepResults && activeSession.serverStepResults[nextLang] && activeSession.serverStepResults[nextLang][curIdx])
        ) {
          try {
            const res = await global.BCMBackend.gradeCaseStep(c.id, curIdx, activeSession.selections[curIdx], nextLang);
            if (res) {
              activeSession.serverStepResults = activeSession.serverStepResults || {};
              activeSession.serverStepResults[nextLang] = activeSession.serverStepResults[nextLang] || {};
              activeSession.serverStepResults[nextLang][curIdx] = res;
            }
          } catch (e) {}
        }
        renderRunner();
      });
    });

    const calcBtn = document.getElementById("ci-calc-btn");
    if (calcBtn) {
      calcBtn.addEventListener("click", function () {
        if (calcState === "hidden") setCalcState("expanded");
        else if (calcState === "minimized") setCalcState("expanded");
        else setCalcState("hidden");
      });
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
        confirmBtn.addEventListener("click", async function () {
          const chosenIdx = activeSession.selections[sIdx];
          if (chosenIdx === null || activeSession.submitting) return;
          // Case da viet lai: feedback tren server con ban cu nen cham tung buoc bang du lieu cuc bo.
          const useServer = Boolean(global.BCMBackend && global.BCMBackend.isConfigured()) && !isPatched(c);
          if (useServer) {
            activeSession.submitting = true;
            confirmBtn.disabled = true;
            confirmBtn.textContent = activeSession.lang === "en" ? "Grading..." : "Đang chấm...";
            try {
              const res = await global.BCMBackend.gradeCaseStep(c.id, sIdx, chosenIdx, activeSession.lang);
              if (res) {
                activeSession.serverStepResults = activeSession.serverStepResults || {};
                activeSession.serverStepResults[activeSession.lang] = activeSession.serverStepResults[activeSession.lang] || {};
                activeSession.serverStepResults[activeSession.lang][sIdx] = res;
              }
            } catch (e) {
              // Fallback to local answer bank if network fails
            } finally {
              activeSession.submitting = false;
            }
          }
          activeSession.lockedSteps[sIdx] = true;
          const srvRes = activeSession.serverStepResults && activeSession.serverStepResults[activeSession.lang]
            ? activeSession.serverStepResults[activeSession.lang][sIdx]
            : null;
          const choice = c.steps[sIdx].choices[chosenIdx];
          const unlockVal = (srvRes && srvRes.dataUnlocked !== undefined) ? srvRes.dataUnlocked : (choice ? choice.dataUnlocked : null);
          if (unlockVal) {
            parseUnlockedKeys(unlockVal).forEach(function (ek) {
              if (activeSession.unlockedKeys.indexOf(ek) === -1) {
                activeSession.unlockedKeys.push(ek);
              }
            });
          }
          renderRunner();
        });
      }
    } else {
      const nextBtn = document.getElementById("ci-next-step");
      if (nextBtn) {
        nextBtn.addEventListener("click", async function () {
          if (sIdx < c.steps.length - 1) {
            activeSession.stepIdx++;
            renderRunner();
            mountEl.scrollIntoView({ behavior: "auto", block: "start" });
            return;
          }
          if (activeSession.submitting) return;
          const useServer = Boolean(global.BCMBackend && global.BCMBackend.isConfigured());
          let score = 0;
          let debriefPayload = null;
          if (useServer) {
            activeSession.submitting = true;
            nextBtn.disabled = true;
            nextBtn.textContent = activeSession.lang === "en" ? "Evaluating..." : "Đang tổng kết...";
            try {
              debriefPayload = await global.BCMBackend.completeCaseAttempt(c.id, activeSession.selections, activeSession.lang);
              if (debriefPayload && typeof debriefPayload.score === "number") {
                score = debriefPayload.score;
                activeSession.serverDebrief = activeSession.serverDebrief || {};
                activeSession.serverDebrief[activeSession.lang] = debriefPayload;
              }
            } catch (e) {
              debriefPayload = null;
            } finally {
              activeSession.submitting = false;
            }
          }
          if (!debriefPayload) {
            c.steps.forEach(function (st, idx) {
              const si = activeSession.selections[idx];
              const srvS = activeSession.serverStepResults && activeSession.serverStepResults[activeSession.lang]
                ? activeSession.serverStepResults[activeSession.lang][idx]
                : null;
              if (srvS ? srvS.isCorrect : (si !== null && st.choices[si] && st.choices[si].isCorrect)) score++;
            });
          }
          if (global.BCMSync && global.BCMSync.recordCaseResult) {
            global.BCMSync.recordCaseResult(c.id, score, c.steps.length);
          }
          if (global.BCMAnalytics) {
            global.BCMAnalytics.track("case_finish", "#case/" + (c.code || c.id.toUpperCase()), c.id);
          }
          activeSession.finished = true;
          renderRunner();
          mountEl.scrollIntoView({ behavior: "auto", block: "start" });
        });
      }
    }
  }

  function isPatched(c) {
    return Boolean(global.BCM_CASE_PATCHED && global.BCM_CASE_PATCHED[c.id]);
  }

  /* ============================================================
     EXECUTIVE DEBRIEF (Pyramid + Intent + Citation + Log + Related)
     ============================================================ */
  function renderDebrief(c, raw, t) {
    const srvDb = activeSession.serverDebrief && activeSession.serverDebrief[activeSession.lang]
      ? activeSession.serverDebrief[activeSession.lang]
      : null;
    let score = 0;
    if (srvDb && typeof srvDb.score === "number") {
      score = srvDb.score;
    } else {
      c.steps.forEach(function (st, idx) {
        const si = activeSession.selections[idx];
        const srvS = activeSession.serverStepResults && activeSession.serverStepResults[activeSession.lang]
          ? activeSession.serverStepResults[activeSession.lang][idx]
          : null;
        if (srvS ? srvS.isCorrect : (si !== null && st.choices[si] && st.choices[si].isCorrect)) score++;
      });
    }
    const pct = Math.round((score / c.steps.length) * 100);
    const totalExhibits = Object.keys(c.exhibits || {}).length;

    let html = '<div class="qr-bar"><div class="qr-bar-row">' +
      '<button type="button" class="qr-back" id="ci-back-btn" style="background:none;border:none;padding:0;">' + esc(t.backToList) + "</button>" +
      '<div class="qr-bar-right">' +
        '<span class="ci-code">' + esc(c.code || c.id.toUpperCase()) + "</span>" +
        '<button type="button" class="pill-btn" id="ci-copy-link">' + esc(t.copyLink) + "</button>" +
        (c.hasEn ? langSwitchHTML() : "") +
      "</div>" +
      "</div></div>";

    html += '<div id="ci-debrief">';
    html += '<h3 class="ci-case-title">' + esc(c.title) + "</h3>";

    html += '<div class="qr-score">' +
      '<div class="big">' + score + "/" + c.steps.length + "</div>" +
      '<div class="sub"><b>' + esc(t.scoreTitle) + ": " + pct + "%</b> · " + esc(t.exhibitsStat) + ": " + activeSession.unlockedKeys.length + "/" + totalExhibits + "</div>" +
      '<button type="button" class="btn ghost" id="ci-redo-btn">' + esc(t.redoCase) + "</button>" +
      "</div>";

    const fa = (srvDb && srvDb.finalAnswer) ? srvDb.finalAnswer : (c.finalAnswer || {});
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

    const ir = (srvDb && srvDb.intentReveal) ? srvDb.intentReveal : (c.intentReveal || {});
    html += '<div class="ci-intent">' +
      '<div class="ci-intent-head">' + esc(t.intentTitle) + "</div>" +
      '<div class="ci-intent-grid">' +
        '<div><div class="ci-mini-label">' + esc(t.skillLabel) + "</div><p>" + esc(ir.skillTested || "") + "</p></div>" +
        '<div><div class="ci-mini-label">' + esc(t.trapLabel) + "</div><p>" + esc(ir.commonTrap || "") + "</p></div>" +
        '<div><div class="ci-mini-label">' + esc(t.altLabel) + "</div><p>" + esc(ir.whyAlternativesFail || "") + "</p></div>" +
      "</div>" +
      renderSourceCitationHTML(c.source, activeSession.lang) +
    "</div>";

    html += '<div class="ci-debrief-block"><h4 style="font-size:15px;margin-bottom:10px;">' + esc(t.logTitle) + "</h4>";
    c.steps.forEach(function (st, idx) {
      const si = activeSession.selections[idx];
      const picked = si !== null ? st.choices[si] : null;
      const rev = (srvDb && Array.isArray(srvDb.stepReviews))
        ? srvDb.stepReviews.find(function (r) { return Number(r.stepIndex) === idx; })
        : null;
      const optIdx = rev && typeof rev.optimalChoiceIndex === "number" ? rev.optimalChoiceIndex : -1;
      const optimal = optIdx >= 0 ? st.choices[optIdx] : st.choices.find(function (ch) { return ch.isCorrect; });
      const ok = rev ? Boolean(rev.isCorrect) : Boolean(picked && picked.isCorrect);
      const fbText = (rev && rev.feedback && !isPatched(c)) ? rev.feedback : (picked && picked.feedback ? picked.feedback : "");
      const m = STAGES[idx] || { num: String(idx + 1), vi: st.stage, en: st.stage };
      html += '<details class="ci-log-item"' + (!ok ? " open" : "") + ">" +
        "<summary>" +
          '<span class="mono">' + esc(m.num) + "</span>" +
          "<span>" + esc(activeSession.lang === "en" ? m.en : m.vi) + ": " + esc(st.prompt.slice(0, 95)) + (st.prompt.length > 95 ? "..." : "") + "</span>" +
          '<span class="qr-badge ' + (ok ? "correct" : "wrong") + '">' + esc(ok ? t.badgeOptimal : t.badgeWrong) + "</span>" +
        "</summary>" +
        '<div class="ci-log-body">' +
          "<p><b>" + esc(t.yourChoice) + "</b> " + esc(picked ? picked.label : "—") + "</p>" +
          (!ok && optimal ? "<p style='margin-top:6px;color:var(--good);'><b>" + esc(t.optimalPath) + "</b> " + esc(optimal.label) + "</p>" : "") +
          (fbText ? "<p style='margin-top:6px;color:var(--ink-soft);'>" + esc(fbText) + "</p>" : "") +
        "</div>" +
      "</details>";
    });
    html += "</div>";

    // D5: Related Cases suggestions ("Case liên quan")
    const related = getRelatedCases(raw, 3);
    if (related.length > 0) {
      html += '<div class="ci-related">' +
        '<div class="ci-step-eyebrow" style="margin-bottom:10px;">' + esc(t.relatedTitle) + "</div>" +
        '<div class="ci-ledger">';
      related.forEach(function (rc) {
        const locRc = getLocalizedCase(rc, activeSession.lang);
        html += '<div class="ci-row">' +
          '<div class="ci-row-code mono">' + esc(locRc.code || locRc.id.toUpperCase()) + "</div>" +
          '<div class="ci-row-body">' +
            '<div class="ci-row-top"><h4>' + esc(locRc.title) + "</h4></div>" +
            '<div class="ci-row-sub">' + esc(locRc.industry) + " · " + esc(locRc.difficulty) +
              (Array.isArray(locRc.tags) && locRc.tags.length ? ' · <span class="mono" style="font-size:11px;">' + esc(locRc.tags.slice(0, 3).join(", ")) + "</span>" : "") +
            "</div>" +
          "</div>" +
          '<div class="ci-row-act"><button type="button" class="btn ghost" data-ci-related="' + esc(locRc.id) + '">' + esc(t.startBtn) + "</button></div>" +
        "</div>";
      });
      html += "</div></div>";
    }

    // E4 + E6: Cross-Module & Document References via window.BCMContentIndex / BCMData
    const debriefDocs = resolveCaseDocs(raw);
    const debriefMods = (global.BCMData && global.BCMData.getRelatedForCase)
      ? (global.BCMData.getRelatedForCase(raw.id).modules || [])
      : [];
    if (debriefMods.length || debriefDocs.length) {
      html += '<div class="ci-related">' +
        '<div class="ci-step-eyebrow" style="margin-bottom:10px;">' + esc(t.relatedResourcesTitle) + "</div>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">';
      debriefMods.forEach(function (m) {
        html += '<a class="pill-btn" href="#' + esc(m.slug || m.id) + '">' + esc(m.title) + " →</a>";
      });
      html += "</div>";
      if (debriefDocs.length) {
        html += '<div style="display:flex;flex-direction:column;gap:8px;">';
        debriefDocs.forEach(function (a) {
          html += renderDocFileRowHTML(a, t);
        });
        html += "</div>";
      }
      html += "</div>";
    }

    html += "</div>";

    mountEl.innerHTML = html;

    document.getElementById("ci-back-btn").addEventListener("click", function () {
      activeSession = null;
      updateHashQuietly("#caseinterview");
      renderHub();
    });
    wireCopyButton(document.getElementById("ci-copy-link"), c, t);
    document.getElementById("ci-redo-btn").addEventListener("click", function () {
      startCase(c.id);
    });
    mountEl.querySelectorAll("[data-ci-runlang]").forEach(function (langBtn) {
      langBtn.addEventListener("click", async function () {
        const nextLang = langBtn.getAttribute("data-ci-runlang");
        if (nextLang === activeSession.lang) return;
        activeSession.lang = nextLang;
        uiLang = nextLang;
        if (global.BCMBackend && global.BCMBackend.isConfigured() && (!activeSession.serverDebrief || !activeSession.serverDebrief[nextLang])) {
          try {
            const db = await global.BCMBackend.completeCaseAttempt(c.id, activeSession.selections, nextLang);
            if (db) {
              activeSession.serverDebrief = activeSession.serverDebrief || {};
              activeSession.serverDebrief[nextLang] = db;
            }
          } catch (e) {}
        }
        renderRunner();
      });
    });
    mountEl.querySelectorAll("[data-ci-related]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        startCase(btn.getAttribute("data-ci-related"));
      });
    });
  }

  function mount(containerId) {
    mountEl = typeof containerId === "string" ? document.getElementById(containerId) : containerId;
    if (!mountEl) return;
    if (activeSession) renderRunner();
    else renderHub();
  }

  function backToHub() {
    if (!activeSession) return;
    activeSession = null;
    calcState = "hidden";
    syncCalcUI();
    if (mountEl) renderHub();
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
    getCaseById: getCaseById,
    openCaseByHash: openCaseByHash,
    backToHub: backToHub,
    hideFloatingCalc: hideFloatingCalc
  };
})(window);
