/**
 * Universal In-Page Document Viewer (Phase E6)
 * Routes purely by entry.viewerType ("pdf-js" | "converted-pdf" | "office-embed"):
 *   - "pdf-js":        Local Mozilla PDF.js 3.11.174 (zero external servers)
 *   - "converted-pdf": Local Mozilla PDF.js on pre-converted PDF + banner linking original PPTX
 *   - "office-embed":  Microsoft Office Online / Google Docs fallback on public HTTPS,
 *                      with instant localhost notice + download fallback (never hangs blank)
 */
(function (global) {
  "use strict";

  const PDFJS_SCRIPT_URL = "vendor/pdfjs/pdf.min.js";
  const PDFJS_WORKER_URL = "vendor/pdfjs/pdf.worker.min.js";
  const PDF_CACHE_NAME = "bcm-pdf-cache-v1";
  const MAX_MEM_BYTES = 12 * 1024 * 1024;
  const MAX_DISK_BYTES = 15 * 1024 * 1024;
  const MAX_MEM_ENTRIES = 6;
  const LOAD_TIMEOUT_MS = 25000;

  let pdfJsPromise = null;
  let prefetched = false;
  let memBufCache = []; // LRU up to 6 entries: { key, buf }
  let activeModalEl = null;
  let activeController = null;
  let prevBodyOverflow = "";

  function absDocUrl(relOrAbs) {
    try {
      return new URL(relOrAbs, global.location.href).href;
    } catch (e) {
      return relOrAbs;
    }
  }

  function rememberMemBuf(cacheKey, buf) {
    if (!cacheKey || !buf || buf.byteLength > MAX_MEM_BYTES) return;
    memBufCache = memBufCache.filter(function (x) { return x.key !== cacheKey; });
    memBufCache.unshift({ key: cacheKey, buf: buf });
    if (memBufCache.length > MAX_MEM_ENTRIES) memBufCache.pop();
  }

  async function tryGetCachedPdfBuffer(url, cacheKey, isPrivate) {
    const memHit = cacheKey ? memBufCache.find(function (x) { return x.key === cacheKey; }) : null;
    if (memHit && memHit.buf) return memHit.buf.slice(0);
    if (!isPrivate && global.caches && global.caches.open) {
      const abs = absDocUrl(url);
      try {
        const cache = await global.caches.open(PDF_CACHE_NAME);
        const match = await cache.match(abs);
        if (match && match.ok) {
          const buf = await match.arrayBuffer();
          rememberMemBuf(cacheKey || abs, buf);
          return buf.slice(0);
        }
      } catch (e) {}
    }
    return null;
  }

  function warmPdfCacheInBackground(url, cacheKey, isPrivate, sizeMb) {
    if (!global.fetch) return;
    if (isPrivate && sizeMb != null && sizeMb > 12.0) return;
    if (!isPrivate && sizeMb != null && sizeMb > 15.0) return;
    const abs = absDocUrl(url);
    const key = cacheKey || abs;
    setTimeout(function () {
      try {
        if (memBufCache.some(function (x) { return x.key === key; })) return;
        global.fetch(abs).then(function (resp) {
          if (!resp || !resp.ok) return null;
          const cl = Number(resp.headers.get("Content-Length") || 0);
          if (cl > MAX_DISK_BYTES) return null;
          if (!isPrivate && global.caches && global.caches.open) {
            const clone = resp.clone();
            global.caches.open(PDF_CACHE_NAME).then(function (cache) {
              cache.put(abs, clone).catch(function () {});
            }).catch(function () {});
          }
          if (cl > MAX_MEM_BYTES) return null;
          return resp.arrayBuffer();
        }).then(function (buf) {
          if (buf) rememberMemBuf(key, buf);
        }).catch(function () {});
      } catch (e) {}
    }, 600);
  }

  function prefetchEngine() {
    if (prefetched || !document.head) return;
    prefetched = true;
    [PDFJS_SCRIPT_URL, PDFJS_WORKER_URL].forEach(function (u) {
      try {
        const lk = document.createElement("link");
        lk.rel = "prefetch";
        lk.as = "script";
        lk.href = u;
        document.head.appendChild(lk);
      } catch (e) {}
    });
  }

  function warmPdfJs() {
    prefetchEngine();
    if (global.pdfjsLib || pdfJsPromise) return;
    const run = function () { loadPdfJs().catch(function () {}); };
    if (typeof global.requestIdleCallback === "function") {
      global.requestIdleCallback(run, { timeout: 1200 });
    } else {
      setTimeout(run, 350);
    }
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isLocalEnvironment() {
    const proto = global.location && global.location.protocol;
    const host = (global.location && global.location.hostname) || "";
    if (proto === "file:" || !host) return true;
    if (host === "localhost" || host === "127.0.0.1" || host === "::1" || host.endsWith(".local")) return true;
    if (/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)) return true;
    return false;
  }

  function resolveDoc(docOrId) {
    if (!docOrId) return null;
    if (typeof docOrId === "string") {
      if (global.BCMContentIndex && global.BCMContentIndex.getById) {
        const d = global.BCMContentIndex.getById(docOrId);
        if (d) return d;
      }
      const arr = global.BCM_ASSETS || [];
      return arr.find(function (x) { return x.id === docOrId; }) || null;
    }
    return docOrId;
  }

  function inferViewerType(doc) {
    if (doc && doc.viewerType) return doc.viewerType;
    const ext = String((doc && doc.ext) || "").toLowerCase();
    if (ext === "pdf") return "pdf-js";
    if (ext === "pptx" && doc && doc.previewUrl && /\.pdf(\?|$)/i.test(doc.previewUrl)) return "converted-pdf";
    return "office-embed";
  }

  function loadPdfJs() {
    if (global.pdfjsLib && global.pdfjsLib.getDocument) {
      global.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
      return Promise.resolve(global.pdfjsLib);
    }
    if (pdfJsPromise) return pdfJsPromise;

    pdfJsPromise = new Promise(function (resolve, reject) {
      const existing = document.querySelector('script[data-bcm-pdfjs="1"]');
      if (existing && global.pdfjsLib) {
        global.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
        resolve(global.pdfjsLib);
        return;
      }
      const timer = setTimeout(function () {
        pdfJsPromise = null;
        reject(new Error("Quá thời gian tải thư viện PDF.js."));
      }, 15000);

      const script = document.createElement("script");
      script.src = PDFJS_SCRIPT_URL;
      script.async = true;
      script.setAttribute("data-bcm-pdfjs", "1");
      script.onload = function () {
        clearTimeout(timer);
        if (global.pdfjsLib && global.pdfjsLib.getDocument) {
          global.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
          resolve(global.pdfjsLib);
        } else {
          pdfJsPromise = null;
          reject(new Error("PDF.js đã tải nhưng không khởi tạo được engine."));
        }
      };
      script.onerror = function () {
        clearTimeout(timer);
        pdfJsPromise = null;
        reject(new Error("Không tải được tệp thư viện vendor/pdfjs/pdf.min.js."));
      };
      document.head.appendChild(script);
    });
    return pdfJsPromise;
  }

  function markDocRead(doc) {
    if (!doc || !doc.id || String(doc.id).indexOf("__") === 0) return;
    if (global.BCMSync && global.BCMSync.recordAssetRead) {
      global.BCMSync.recordAssetRead(doc.id);
    }
    if (global.BCMAnalytics && global.BCMAnalytics.track) {
      global.BCMAnalytics.track("doc_view", (global.location && global.location.hash) || "#library", doc.id);
    }
    if (global.BCMPdfProgress && global.BCMPdfProgress.isEnabled && global.BCMPdfProgress.isEnabled()) return;
    document.querySelectorAll('.file[data-asset-track="' + CSS.escape(doc.id) + '"] .meta .d').forEach(function (el) {
      if (!el.querySelector(".file-read-tag")) {
        el.insertAdjacentHTML("beforeend", '<span class="file-read-tag">✓ Đã đọc</span>');
      }
    });
  }

  function buildErrorCardHTML(doc, reason, showRetry, showGoogleToggle) {
    const dlUrl = esc(doc.url || doc.previewUrl || "#");
    const extUpper = esc(String(doc.ext || "file").toUpperCase());
    return '<div class="dv-error" role="alert">' +
      '<div class="dv-err-ico">⚠</div>' +
      '<h4>Không thể hiển thị trực tiếp tài liệu này</h4>' +
      '<p>' + esc(reason) + "</p>" +
      '<div class="dv-err-actions">' +
        (showRetry ? '<button type="button" class="btn" data-dv-retry="1">↻ Thử tải lại</button>' : "") +
        (showGoogleToggle ? '<button type="button" class="btn ghost" data-dv-gdocs="1">Thử Google Docs Viewer</button>' : "") +
        '<a class="btn ' + (showRetry ? "ghost" : "") + '" href="' + dlUrl + '" download>⬇ Tải về file gốc (' + extUpper + ")</a>" +
        '<a class="btn ghost" href="' + dlUrl + '" target="_blank" rel="noopener">↗ Mở tab mới</a>' +
      "</div>" +
    "</div>";
  }

  /* ============================================================
     STRATEGY 1 & 2: LOCAL PDF.JS VIEWER ("pdf-js" & "converted-pdf")
     ============================================================ */
  function renderPdfStrategy(container, doc, opts) {
    const isConverted = opts.viewerType === "converted-pdf";
    const pdfUrl = doc.previewUrl || doc.url;
    const origUrl = doc.url || pdfUrl;
    const extUpper = String(doc.ext || "pdf").toUpperCase();
    const showConvertedBanner = isConverted;
    const isPrivate = Boolean(doc.isPrivate || /^docs\//i.test(String(doc.url || "")));
    const cacheKey = doc.cacheKey || doc.id || absDocUrl(pdfUrl);
    const progApi = global.BCMPdfProgress;
    const trackProgress = Boolean(progApi && progApi.isEnabled && progApi.isEnabled() && doc && doc.id && String(doc.id).indexOf("__") !== 0);

    let destroyed = false;
    let pdfDoc = null;
    let loadingTask = null;
    let pageStates = [];
    let currentPage = 1;
    let zoomMode = "fit"; // "fit" | "fixed"
    let fixedScale = 1.0;
    let observer = null;
    let resizeObs = null;
    let searchOpen = false;
    let searchTextCache = null; // Array<{ pageNum, items, fullText }>
    let searchMatches = [];     // Array<{ pageNum, itemIdx, queryLen, snippet }>
    let searchActiveIdx = -1;
    let lastQuery = "";
    let watchdogTimer = null;
    let progThrottleTimer = null;
    let readTickerTimer = null;
    let lastReadTickAt = Date.now();
    let readyToSaveProgress = false;

    container.innerHTML =
      '<div class="dv-shell">' +
        '<div class="dv-head">' +
          '<div class="dv-title-wrap">' +
            '<span class="dv-mode-badge ' + (isConverted ? "conv" : "pdf") + '">' + (isConverted ? "Slide" : "PDF") + "</span>" +
            '<div class="dv-title" title="' + esc(doc.title) + '">' + esc(doc.title) + "</div>" +
          "</div>" +
          '<div class="dv-head-actions">' +
            '<a class="pill-btn" href="' + esc(origUrl) + '" download title="Tải về file gốc ' + esc(extUpper) + '">⬇ Tải gốc</a>' +
            '<a class="pill-btn" href="' + esc(pdfUrl) + '" target="_blank" rel="noopener" title="Mở trong tab mới">↗ Tab mới</a>' +
            (opts.onClose ? '<button type="button" class="pill-btn dv-close-btn" data-dv-close="1" aria-label="Đóng trình xem">✕ Đóng</button>' : "") +
          "</div>" +
        "</div>" +
        '<div class="dv-toolbar" role="toolbar" aria-label="Điều khiển xem PDF">' +
          '<div class="dv-tb-group">' +
            '<button type="button" class="dv-tb-btn" data-dv-prev title="Trang trước">‹</button>' +
            '<span class="dv-page-ind mono"><input type="number" class="dv-page-inp mono" data-dv-cur-inp min="1" value="1" aria-label="Trang hiện tại"> / <span data-dv-tot>…</span></span>' +
            '<button type="button" class="dv-tb-btn" data-dv-next title="Trang sau">›</button>' +
          "</div>" +
          '<div class="dv-tb-group">' +
            '<button type="button" class="dv-tb-btn" data-dv-zout title="Thu nhỏ">−</button>' +
            '<button type="button" class="dv-tb-btn dv-zoom-lbl mono" data-dv-zfit title="Vừa khung chiều ngang">Vừa khung</button>' +
            '<button type="button" class="dv-tb-btn" data-dv-zin title="Phóng to">+</button>' +
          "</div>" +
          '<div class="dv-tb-group">' +
            '<button type="button" class="dv-tb-btn" data-dv-search-toggle title="Tìm chữ trong PDF">Tìm chữ</button>' +
            (trackProgress ? '<button type="button" class="dv-tb-btn" data-dv-done-toggle title="Đánh dấu đã đọc xong">Đánh dấu xong</button>' : "") +
          "</div>" +
        "</div>" +
        '<div class="dv-searchbar" data-dv-searchbar style="display:none;">' +
          '<input type="search" class="dv-search-inp" data-dv-q placeholder="Nhập từ khóa cần tìm trong PDF...">' +
          '<button type="button" class="dv-tb-btn" data-dv-find-btn>Tìm</button>' +
          '<span class="dv-find-count mono" data-dv-find-count></span>' +
          '<button type="button" class="dv-tb-btn" data-dv-find-prev title="Kết quả trước">‹</button>' +
          '<button type="button" class="dv-tb-btn" data-dv-find-next title="Kết quả tiếp">›</button>' +
        "</div>" +
        '<div class="dv-resume-bar" data-dv-resume style="display:none;"></div>' +
        (showConvertedBanner
          ? '<div class="dv-info-strip"><span>Bản xem trực tuyến dạng PDF (chuyển sẵn từ slide gốc <b>.pptx</b> — không phụ thuộc server ngoài). Dùng nút <b>⬇ Tải gốc</b> ở góc phải nếu bạn cần chỉnh sửa PowerPoint.</span></div>'
          : "") +
        '<div class="dv-stage" data-dv-stage>' +
          '<div class="dv-loading" data-dv-loading>' +
            '<div class="dv-spinner"></div>' +
            '<div class="dv-load-msg" data-dv-load-msg>Đang khởi tạo trình đọc PDF…</div>' +
          "</div>" +
        "</div>" +
      "</div>";

    const stageEl = container.querySelector("[data-dv-stage]");
    const curInp = container.querySelector("[data-dv-cur-inp]");
    const totEl = container.querySelector("[data-dv-tot]");
    const zoomLbl = container.querySelector(".dv-zoom-lbl");
    const searchBar = container.querySelector("[data-dv-searchbar]");
    const searchInp = container.querySelector("[data-dv-q]");
    const findCountEl = container.querySelector("[data-dv-find-count]");
    const loadingMsgEl = container.querySelector("[data-dv-load-msg]");
    const resumeBar = container.querySelector("[data-dv-resume]");
    const doneToggleBtn = container.querySelector("[data-dv-done-toggle]");

    function setCurPageUI(p) {
      if (curInp && global.document && global.document.activeElement !== curInp) {
        curInp.value = String(p);
      }
    }

    function syncDoneToggleUI() {
      if (!doneToggleBtn || !trackProgress) return;
      const cur = progApi.get(doc.id);
      const isDone = Boolean(cur && cur.status === "completed");
      doneToggleBtn.classList.toggle("on", isDone);
      doneToggleBtn.textContent = isDone ? "Đã xong" : "Đánh dấu xong";
    }

    function consumeElapsedSeconds() {
      const now = Date.now();
      if (global.document && global.document.visibilityState === "hidden") {
        lastReadTickAt = now;
        return 0;
      }
      const sec = Math.max(0, Math.min(30, Math.round((now - lastReadTickAt) / 1000)));
      lastReadTickAt = now;
      return sec;
    }

    function flushProgressNow() {
      if (!trackProgress || !readyToSaveProgress || !pdfDoc) return;
      if (progThrottleTimer) {
        clearTimeout(progThrottleTimer);
        progThrottleTimer = null;
      }
      progApi.recordProgress(doc.id, {
        page: currentPage,
        totalPages: pdfDoc.numPages,
        addSeconds: consumeElapsedSeconds()
      });
      syncDoneToggleUI();
    }

    function scheduleProgressSave() {
      if (!trackProgress || !readyToSaveProgress || !pdfDoc) return;
      if (progThrottleTimer) return;
      progThrottleTimer = setTimeout(function () {
        progThrottleTimer = null;
        if (destroyed || !pdfDoc) return;
        progApi.recordProgress(doc.id, {
          page: currentPage,
          totalPages: pdfDoc.numPages,
          addSeconds: consumeElapsedSeconds()
        });
        syncDoneToggleUI();
      }, 1200);
    }

    if (opts.onClose) {
      const closeBtn = container.querySelector("[data-dv-close]");
      if (closeBtn) closeBtn.addEventListener("click", opts.onClose);
    }

    function clearWatchdog() {
      if (watchdogTimer) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
      }
    }

    function armWatchdog(msg) {
      clearWatchdog();
      watchdogTimer = setTimeout(function () {
        if (destroyed || pdfDoc) return;
        if (loadingTask && loadingTask.destroy) {
          try { loadingTask.destroy(); } catch (e) {}
        }
        stageEl.innerHTML = buildErrorCardHTML(doc, msg || "Hết thời gian tải tài liệu (timeout). Hãy kiểm tra mạng hoặc tải file gốc.", true, false);
        wireErrorButtons();
      }, LOAD_TIMEOUT_MS);
    }

    function wireErrorButtons() {
      const retry = container.querySelector("[data-dv-retry]");
      if (retry) {
        retry.addEventListener("click", function () {
          cleanup();
          renderPdfStrategy(container, doc, opts);
        });
      }
    }

    function computeScaleForPage(baseViewport) {
      const pad = global.innerWidth < 600 ? 16 : 32;
      const availW = Math.max(220, (stageEl.clientWidth || 640) - pad);
      if (zoomMode === "fit") {
        return Math.max(0.28, Math.min(2.2, availW / baseViewport.width));
      }
      return Math.max(0.28, Math.min(3.0, fixedScale));
    }

    function updateZoomLabel() {
      if (zoomMode === "fit") {
        zoomLbl.textContent = "Vừa khung";
        zoomLbl.classList.add("on");
      } else {
        zoomLbl.textContent = Math.round(fixedScale * 100) + "%";
        zoomLbl.classList.remove("on");
      }
    }

    function renderMatchHighlights(state) {
      if (!state || !state.hlEl) return;
      state.hlEl.innerHTML = "";
      if (!state.viewport || !lastQuery || !searchMatches.length || !searchTextCache) return;
      const cached = searchTextCache[state.pageNum - 1];
      if (!cached) return;
      const pageHits = searchMatches.filter(function (m) { return m.pageNum === state.pageNum; });
      if (!pageHits.length) return;

      const vp = state.viewport;
      pageHits.forEach(function (hit) {
        const item = cached.items[hit.itemIdx];
        if (!item || !item.str) return;
        const tx = global.pdfjsLib.Util.transform(vp.transform, item.transform);
        const fontHeight = Math.hypot(tx[2], tx[3]) || 12;
        const x = tx[4];
        const y = tx[5] - fontHeight;
        const totalChars = Math.max(1, item.str.length);
        const charRatioStart = hit.offset / totalChars;
        const charRatioLen = Math.min(1, hit.queryLen / totalChars);
        const fullW = (item.width || 40) * vp.scale;
        const boxX = Math.max(0, x + fullW * charRatioStart);
        const boxW = Math.max(10, fullW * charRatioLen);

        const mark = document.createElement("div");
        mark.className = "dv-hl-box" + (searchMatches[searchActiveIdx] === hit ? " active" : "");
        mark.style.left = boxX.toFixed(1) + "px";
        mark.style.top = Math.max(0, y).toFixed(1) + "px";
        mark.style.width = boxW.toFixed(1) + "px";
        mark.style.height = Math.max(12, fontHeight * 1.15).toFixed(1) + "px";
        state.hlEl.appendChild(mark);
      });
    }

    function recycleDistantCanvases(anchorPage) {
      let renderedCount = 0;
      for (let i = 0; i < pageStates.length; i++) {
        if (pageStates[i].renderedScale > 0) renderedCount++;
      }
      if (renderedCount <= 18) return;
      for (let i = 0; i < pageStates.length; i++) {
        const st = pageStates[i];
        if (st.renderedScale > 0 && !st.rendering && Math.abs(st.pageNum - anchorPage) > 12) {
          if (st.renderTask && st.renderTask.cancel) {
            try { st.renderTask.cancel(); } catch (e) {}
          }
          st.canvas.width = 0;
          st.canvas.height = 0;
          st.renderedScale = 0;
          st.viewport = null;
          st.wrap.classList.remove("ready");
        }
      }
    }

    async function renderSinglePage(state) {
      if (destroyed || !pdfDoc || state.renderedScale === state.targetScale || state.rendering) return;
      state.rendering = true;
      let scaleNow = state.targetScale;
      try {
        const page = await pdfDoc.getPage(state.pageNum);
        if (destroyed) return;
        const baseVp = page.getViewport({ scale: 1 });
        if (Math.abs(baseVp.width - state.baseViewport.width) > 2 || Math.abs(baseVp.height - state.baseViewport.height) > 2) {
          state.baseViewport = baseVp;
          scaleNow = computeScaleForPage(baseVp);
          state.targetScale = scaleNow;
        }
        const vp = page.getViewport({ scale: scaleNow });
        state.viewport = vp;

        const dpr = Math.min(global.devicePixelRatio || 1, 2);
        const canvas = state.canvas;
        canvas.width = Math.max(1, Math.floor(vp.width * dpr));
        canvas.height = Math.max(1, Math.floor(vp.height * dpr));
        canvas.style.width = Math.floor(vp.width) + "px";
        canvas.style.height = Math.floor(vp.height) + "px";
        state.wrap.style.width = Math.floor(vp.width) + "px";
        state.wrap.style.height = Math.floor(vp.height) + "px";

        const ctx = canvas.getContext("2d", { alpha: false });
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (state.renderTask && state.renderTask.cancel) {
          try { state.renderTask.cancel(); } catch (e) {}
        }
        state.renderTask = page.render({ canvasContext: ctx, viewport: vp });
        await state.renderTask.promise;
        if (destroyed) return;
        state.renderedScale = scaleNow;
        state.wrap.classList.add("ready");
        renderMatchHighlights(state);
        recycleDistantCanvases(currentPage);
      } catch (err) {
        if (err && err.name === "RenderingCancelledException") return;
      } finally {
        state.rendering = false;
        if (!destroyed && state.renderedScale !== state.targetScale) {
          renderSinglePage(state);
        }
      }
    }

    function updatePageSlotsSize() {
      pageStates.forEach(function (st) {
        const sc = computeScaleForPage(st.baseViewport);
        st.targetScale = sc;
        const w = Math.floor(st.baseViewport.width * sc);
        const h = Math.floor(st.baseViewport.height * sc);
        st.wrap.style.width = w + "px";
        st.wrap.style.height = h + "px";
        st.canvas.style.width = w + "px";
        st.canvas.style.height = h + "px";
      });
    }

    function renderVisibleNow() {
      const stageRect = stageEl.getBoundingClientRect();
      pageStates.forEach(function (st) {
        const r = st.wrap.getBoundingClientRect();
        if (r.bottom >= stageRect.top - 450 && r.top <= stageRect.bottom + 450) {
          renderSinglePage(st);
        }
      });
    }

    function syncScrollPageIndicator() {
      if (!pageStates.length) return;
      const midY = stageEl.scrollTop + stageEl.clientHeight * 0.35;
      let best = 1;
      for (let i = 0; i < pageStates.length; i++) {
        if (pageStates[i].wrap.offsetTop <= midY + 40) {
          best = pageStates[i].pageNum;
        } else {
          break;
        }
      }
      if (best !== currentPage) {
        currentPage = best;
        setCurPageUI(currentPage);
        scheduleProgressSave();
      }
    }

    function scrollToPage(pageNum, instant) {
      if (!pageStates.length) return;
      const idx = Math.max(1, Math.min(pageStates.length, pageNum)) - 1;
      const st = pageStates[idx];
      if (!st) return;
      currentPage = st.pageNum;
      setCurPageUI(currentPage);
      const top = Math.max(0, st.wrap.offsetTop - 10);
      if (instant) {
        stageEl.scrollTop = top;
      } else {
        stageEl.scrollTo({ top: top, behavior: "smooth" });
      }
      renderSinglePage(st);
      scheduleProgressSave();
    }

    async function ensureTextExtracted() {
      if (searchTextCache || !pdfDoc) return searchTextCache;
      findCountEl.textContent = "Đang quét chữ…";
      const out = [];
      for (let p = 1; p <= pdfDoc.numPages; p++) {
        if (destroyed) return null;
        const page = await pdfDoc.getPage(p);
        const tc = await page.getTextContent();
        out.push({ pageNum: p, items: tc.items || [] });
      }
      searchTextCache = out;
      return searchTextCache;
    }

    async function runSearch(query) {
      const q = String(query || "").trim();
      lastQuery = q;
      searchMatches = [];
      searchActiveIdx = -1;
      if (!q) {
        findCountEl.textContent = "";
        pageStates.forEach(renderMatchHighlights);
        return;
      }
      const cache = await ensureTextExtracted();
      if (destroyed || !cache) return;
      const ql = q.toLowerCase();
      let totalChars = 0;
      cache.forEach(function (pg) {
        pg.items.forEach(function (it, idx) {
          if (!it || !it.str) return;
          totalChars += it.str.trim().length;
          const low = it.str.toLowerCase();
          let pos = low.indexOf(ql);
          while (pos !== -1) {
            searchMatches.push({ pageNum: pg.pageNum, itemIdx: idx, offset: pos, queryLen: q.length });
            pos = low.indexOf(ql, pos + ql.length);
          }
        });
      });
      if (!searchMatches.length) {
        findCountEl.textContent = totalChars === 0 ? "PDF ảnh (không có lớp chữ)" : "0 kết quả";
        pageStates.forEach(renderMatchHighlights);
        return;
      }
      jumpSearchMatch(0);
    }

    function jumpSearchMatch(nextIdx) {
      if (!searchMatches.length) return;
      searchActiveIdx = ((nextIdx % searchMatches.length) + searchMatches.length) % searchMatches.length;
      findCountEl.textContent = (searchActiveIdx + 1) + "/" + searchMatches.length;
      const hit = searchMatches[searchActiveIdx];
      scrollToPage(hit.pageNum);
      pageStates.forEach(renderMatchHighlights);
    }

    // Bind toolbar actions
    container.querySelector("[data-dv-prev]").addEventListener("click", function () { scrollToPage(currentPage - 1); });
    container.querySelector("[data-dv-next]").addEventListener("click", function () { scrollToPage(currentPage + 1); });
    if (curInp) {
      const commitPageInput = function () {
        const val = parseInt(curInp.value, 10);
        if (Number.isFinite(val) && pageStates.length) {
          scrollToPage(val, true);
          curInp.value = String(currentPage);
        } else {
          curInp.value = String(currentPage);
        }
      };
      curInp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          commitPageInput();
          curInp.blur();
        }
      });
      curInp.addEventListener("change", commitPageInput);
    }
    if (doneToggleBtn && trackProgress) {
      doneToggleBtn.addEventListener("click", function () {
        const cur = progApi.get(doc.id);
        if (cur && cur.status === "completed") {
          progApi.markReading(doc.id, currentPage);
        } else {
          progApi.markCompleted(doc.id, pdfDoc ? pdfDoc.numPages : 0);
        }
        syncDoneToggleUI();
      });
    }
    container.querySelector("[data-dv-zout]").addEventListener("click", function () {
      const base = zoomMode === "fit" && pageStates[0] ? pageStates[0].targetScale : fixedScale;
      zoomMode = "fixed";
      fixedScale = Math.max(0.35, Number((base * 0.85).toFixed(2)));
      updateZoomLabel();
      updatePageSlotsSize();
      renderVisibleNow();
    });
    container.querySelector("[data-dv-zin]").addEventListener("click", function () {
      const base = zoomMode === "fit" && pageStates[0] ? pageStates[0].targetScale : fixedScale;
      zoomMode = "fixed";
      fixedScale = Math.min(2.6, Number((base * 1.18).toFixed(2)));
      updateZoomLabel();
      updatePageSlotsSize();
      renderVisibleNow();
    });
    container.querySelector("[data-dv-zfit]").addEventListener("click", function () {
      zoomMode = "fit";
      updateZoomLabel();
      updatePageSlotsSize();
      renderVisibleNow();
    });
    container.querySelector("[data-dv-search-toggle]").addEventListener("click", function () {
      searchOpen = !searchOpen;
      searchBar.style.display = searchOpen ? "flex" : "none";
      if (searchOpen) searchInp.focus();
    });
    container.querySelector("[data-dv-find-btn]").addEventListener("click", function () {
      if (searchInp.value.trim() === lastQuery && searchMatches.length) {
        jumpSearchMatch(searchActiveIdx + 1);
      } else {
        runSearch(searchInp.value);
      }
    });
    searchInp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        if (searchInp.value.trim() === lastQuery && searchMatches.length) {
          jumpSearchMatch(searchActiveIdx + 1);
        } else {
          runSearch(searchInp.value);
        }
      }
    });
    container.querySelector("[data-dv-find-prev]").addEventListener("click", function () { jumpSearchMatch(searchActiveIdx - 1); });
    container.querySelector("[data-dv-find-next]").addEventListener("click", function () { jumpSearchMatch(searchActiveIdx + 1); });

    stageEl.addEventListener("scroll", syncScrollPageIndicator, { passive: true });

    // Load PDF.js & Stream Document (Range HTTP 206 + Cache API fast-path)
    const tOpenStart = (global.performance && global.performance.now) ? global.performance.now() : Date.now();
    let cacheHit = false;
    armWatchdog("Không khởi tạo được PDF.js trong thời gian cho phép.");
    Promise.all([loadPdfJs(), tryGetCachedPdfBuffer(pdfUrl, cacheKey, isPrivate)]).then(function (pair) {
      if (destroyed) return;
      const pdfjs = pair[0];
      const cachedBuf = pair[1];
      if (cachedBuf) {
        cacheHit = true;
        loadingMsgEl.textContent = "Đang mở từ bộ nhớ đệm trình duyệt…";
        loadingTask = pdfjs.getDocument({ data: cachedBuf, isEvalSupported: false });
      } else {
        loadingMsgEl.textContent = "Đang tải nhanh trang đầu PDF (Fast Web View)…";
        armWatchdog("Hết thời gian tải tệp PDF. Kiểm tra mạng hoặc tải file gốc.");
        loadingTask = pdfjs.getDocument({
          url: pdfUrl,
          isEvalSupported: false,
          withCredentials: false,
          disableRange: false,
          disableStream: false,
          disableAutoFetch: Boolean(doc.sizeMb && doc.sizeMb > 6.0),
          rangeChunkSize: 262144
        });
        loadingTask.onProgress = function (prog) {
          if (destroyed) return;
          armWatchdog("Kết nối tải PDF bị gián đoạn quá lâu.");
          if (prog && prog.total > 0) {
            const pct = Math.min(100, Math.round((prog.loaded / prog.total) * 100));
            loadingMsgEl.textContent = "Đang tải PDF (" + pct + "%)…";
          }
        };
      }
      return loadingTask.promise;
    }).then(async function (docObj) {
      if (destroyed || !docObj) return;
      clearWatchdog();
      pdfDoc = docObj;
      totEl.textContent = String(pdfDoc.numPages);
      if (curInp) curInp.max = String(pdfDoc.numPages);
      stageEl.innerHTML = "";
      pageStates = [];

      const savedProg = trackProgress ? progApi.get(doc.id) : null;
      let initialPage = 1;
      if (opts && opts.startPage) {
        initialPage = Math.max(1, Math.min(pdfDoc.numPages, Math.floor(Number(opts.startPage) || 1)));
      } else if (savedProg && savedProg.status !== "completed" && savedProg.page > 1 && savedProg.page <= pdfDoc.numPages) {
        initialPage = savedProg.page;
      }

      const firstPage = await pdfDoc.getPage(1);
      if (destroyed) return;
      const defaultBaseVp = firstPage.getViewport({ scale: 1 });

      const frag = document.createDocumentFragment();
      for (let p = 1; p <= pdfDoc.numPages; p++) {
        const wrap = document.createElement("div");
        wrap.className = "dv-page";
        wrap.setAttribute("data-page", String(p));

        const canvas = document.createElement("canvas");
        const hlEl = document.createElement("div");
        hlEl.className = "dv-hl-layer";
        const numBadge = document.createElement("span");
        numBadge.className = "dv-page-num mono";
        numBadge.textContent = String(p);

        wrap.appendChild(canvas);
        wrap.appendChild(hlEl);
        wrap.appendChild(numBadge);
        frag.appendChild(wrap);

        const st = {
          pageNum: p,
          wrap: wrap,
          canvas: canvas,
          hlEl: hlEl,
          baseViewport: defaultBaseVp,
          targetScale: computeScaleForPage(defaultBaseVp),
          renderedScale: 0,
          rendering: false,
          renderTask: null,
          viewport: null
        };
        const w = Math.floor(defaultBaseVp.width * st.targetScale);
        const h = Math.floor(defaultBaseVp.height * st.targetScale);
        wrap.style.width = w + "px";
        wrap.style.height = h + "px";
        pageStates.push(st);
      }
      stageEl.appendChild(frag);
      updateZoomLabel();

      currentPage = initialPage;
      setCurPageUI(initialPage);
      if (initialPage > 1 && pageStates[initialPage - 1]) {
        stageEl.scrollTop = Math.max(0, pageStates[initialPage - 1].wrap.offsetTop - 10);
        if (resumeBar) {
          resumeBar.innerHTML =
            '<span>Đã mở lại từ trang <b>' + initialPage + ' / ' + pdfDoc.numPages + '</b></span>' +
            '<div class="dv-resume-actions">' +
              '<button type="button" class="dv-tb-btn" data-dv-go-start>Về trang 1</button>' +
              '<button type="button" class="dv-tb-btn" data-dv-dismiss-resume aria-label="Ẩn thông báo">✕</button>' +
            '</div>';
          resumeBar.style.display = "flex";
          const goStartBtn = resumeBar.querySelector("[data-dv-go-start]");
          const dismissBtn = resumeBar.querySelector("[data-dv-dismiss-resume]");
          if (goStartBtn) goStartBtn.addEventListener("click", function () {
            resumeBar.style.display = "none";
            scrollToPage(1, true);
          });
          if (dismissBtn) dismissBtn.addEventListener("click", function () {
            resumeBar.style.display = "none";
          });
        }
      }

      if (global.IntersectionObserver) {
        observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            const pNum = Number(en.target.getAttribute("data-page"));
            const st = pageStates[pNum - 1];
            if (st) renderSinglePage(st);
          });
        }, { root: stageEl, rootMargin: "420px 0px" });
        pageStates.forEach(function (st) { observer.observe(st.wrap); });
      }

      if (global.ResizeObserver) {
        resizeObs = new ResizeObserver(function () {
          if (zoomMode === "fit" && !destroyed) {
            updatePageSlotsSize();
            renderVisibleNow();
          }
        });
        resizeObs.observe(stageEl);
      }

      // Render target page first (page 1 or resumed page), then adjacent pages
      const startIdx = Math.max(0, initialPage - 1);
      if (pageStates[startIdx]) await renderSinglePage(pageStates[startIdx]);
      if (destroyed) return;
      const tFirstMs = Math.round(((global.performance && global.performance.now) ? global.performance.now() : Date.now()) - tOpenStart);
      const shellEl = container.querySelector(".dv-shell");
      if (shellEl) {
        shellEl.setAttribute("data-dv-first-ms", String(tFirstMs));
        shellEl.setAttribute("data-dv-cache", cacheHit ? "hit" : "stream");
      }
      if (pageStates[startIdx + 1]) renderSinglePage(pageStates[startIdx + 1]);
      if (startIdx > 0 && pageStates[startIdx - 1]) renderSinglePage(pageStates[startIdx - 1]);

      if (!cacheHit) {
        warmPdfCacheInBackground(pdfUrl, cacheKey, isPrivate, doc.sizeMb);
      }

      if (trackProgress) {
        lastReadTickAt = Date.now();
        readyToSaveProgress = true;
        progApi.recordProgress(doc.id, { page: currentPage, totalPages: pdfDoc.numPages, addSeconds: 0 });
        syncDoneToggleUI();
        readTickerTimer = setInterval(function () {
          if (destroyed || !pdfDoc) return;
          const sec = consumeElapsedSeconds();
          if (sec > 0) {
            progApi.recordProgress(doc.id, { page: currentPage, totalPages: pdfDoc.numPages, addSeconds: sec });
            syncDoneToggleUI();
          }
        }, 5000);
      }

      markDocRead(doc);
    }).catch(function (err) {
      if (destroyed) return;
      clearWatchdog();
      const msg = (err && err.message) ? err.message : "Không thể giải mã tệp PDF.";
      stageEl.innerHTML = buildErrorCardHTML(doc, "Lỗi tải PDF: " + msg, true, false);
      wireErrorButtons();
    });

    function cleanup() {
      if (trackProgress && readyToSaveProgress && pdfDoc) {
        flushProgressNow();
        if (progApi.flushNow) progApi.flushNow(true);
      }
      destroyed = true;
      clearWatchdog();
      if (progThrottleTimer) { clearTimeout(progThrottleTimer); progThrottleTimer = null; }
      if (readTickerTimer) { clearInterval(readTickerTimer); readTickerTimer = null; }
      if (observer) { try { observer.disconnect(); } catch (e) {} observer = null; }
      if (resizeObs) { try { resizeObs.disconnect(); } catch (e) {} resizeObs = null; }
      pageStates.forEach(function (st) {
        if (st.renderTask && st.renderTask.cancel) { try { st.renderTask.cancel(); } catch (e) {} }
      });
      if (loadingTask && loadingTask.destroy) { try { loadingTask.destroy(); } catch (e) {} }
      if (pdfDoc && pdfDoc.destroy) { try { pdfDoc.destroy(); } catch (e) {} }
      pdfDoc = null;
    }

    return {
      destroy: cleanup,
      getState: function () {
        return {
          viewerType: opts.viewerType,
          numPages: pdfDoc ? pdfDoc.numPages : 0,
          currentPage: currentPage,
          searchMatches: searchMatches.length
        };
      }
    };
  }

  /* ============================================================
     STRATEGY 3: EXTERNAL OFFICE VIEWER ("office-embed")
     Fallback cho .docx / .xlsx khi không có bản PDF chuyển sẵn
     ============================================================ */
  function renderOfficeEmbedStrategy(container, doc, opts) {
    const fileUrl = doc.previewUrl || doc.url;
    const origUrl = doc.url || fileUrl;
    const extUpper = String(doc.ext || "file").toUpperCase();
    let provider = "microsoft"; // "microsoft" | "google"
    let timeoutId = null;
    let destroyed = false;

    function buildHeaderHTML() {
      return '<div class="dv-head">' +
        '<div class="dv-title-wrap">' +
          '<span class="dv-mode-badge office">Office Viewer</span>' +
          '<div class="dv-title" title="' + esc(doc.title) + '">' + esc(doc.title) + "</div>" +
        "</div>" +
        '<div class="dv-head-actions">' +
          '<a class="pill-btn" href="' + esc(origUrl) + '" download>⬇ Tải gốc</a>' +
          '<a class="pill-btn" href="' + esc(origUrl) + '" target="_blank" rel="noopener">↗ Tab mới</a>' +
          (opts.onClose ? '<button type="button" class="pill-btn dv-close-btn" data-dv-close="1" aria-label="Đóng">✕ Đóng</button>' : "") +
        "</div>" +
      "</div>";
    }

    if (isLocalEnvironment()) {
      container.innerHTML =
        '<div class="dv-shell">' +
          buildHeaderHTML() +
          '<div class="dv-stage">' +
            buildErrorCardHTML(
              doc,
              "Trình xem Office Online (Microsoft / Google Docs Viewer) cần link công khai HTTPS trên Internet (như GitHub Pages) và không thể truy cập tệp đang chạy ở môi trường localhost / ngoại tuyến. Với tài liệu định dạng " + extUpper + ", hãy mở trên bản live hoặc tải về máy.",
              false,
              false
            ) +
          "</div>" +
        "</div>";
      if (opts.onClose) {
        const cb = container.querySelector("[data-dv-close]");
        if (cb) cb.addEventListener("click", opts.onClose);
      }
      return { destroy: function () { destroyed = true; } };
    }

    const absUrl = new URL(fileUrl, global.location.href).href;

    function renderFrame() {
      if (destroyed) return;
      if (timeoutId) clearTimeout(timeoutId);
      const embedSrc = provider === "google"
        ? "https://docs.google.com/gview?embedded=true&url=" + encodeURIComponent(absUrl)
        : "https://view.officeapps.live.com/op/embed.aspx?src=" + encodeURIComponent(absUrl);

      container.innerHTML =
        '<div class="dv-shell">' +
          buildHeaderHTML() +
          '<div class="dv-info-strip"><span>Đang nhúng qua <b>' + (provider === "google" ? "Google Docs Viewer" : "Microsoft Office Online") + "</b> (dịch vụ bên ngoài — chỉ chạy khi có mạng &amp; file public).</span></div>" +
          '<div class="dv-stage dv-iframe-stage">' +
            '<iframe class="dv-iframe" src="' + esc(embedSrc) + '" title="' + esc(doc.title) + '"></iframe>' +
          "</div>" +
        "</div>";

      if (opts.onClose) {
        const cb = container.querySelector("[data-dv-close]");
        if (cb) cb.addEventListener("click", opts.onClose);
      }
      const iframe = container.querySelector("iframe");
      timeoutId = setTimeout(function () {
        if (destroyed) return;
        const stg = container.querySelector("[data-dv-stage], .dv-stage");
        if (stg) {
          stg.innerHTML = buildErrorCardHTML(doc, "Dịch vụ xem Office ngoài phản hồi quá lâu (timeout 15s).", true, provider === "microsoft");
          const retry = stg.querySelector("[data-dv-retry]");
          if (retry) retry.addEventListener("click", renderFrame);
          const gbtn = stg.querySelector("[data-dv-gdocs]");
          if (gbtn) gbtn.addEventListener("click", function () { provider = "google"; renderFrame(); });
        }
      }, 15000);

      iframe.addEventListener("load", function () {
        clearTimeout(timeoutId);
        markDocRead(doc);
      });
    }

    renderFrame();
    return {
      destroy: function () {
        destroyed = true;
        if (timeoutId) clearTimeout(timeoutId);
      }
    };
  }

  /* ============================================================
     UNIFIED VIEWER DISPATCHER (NO SCATTERED EXT IF/ELSE)
     ============================================================ */
  const VIEWER_STRATEGIES = {
    "pdf-js": renderPdfStrategy,
    "converted-pdf": renderPdfStrategy,
    "office-embed": renderOfficeEmbedStrategy
  };

  function destroyContainer(containerEl) {
    if (!containerEl) return;
    if (containerEl._dvCtrl && containerEl._dvCtrl.destroy) {
      try { containerEl._dvCtrl.destroy(); } catch (e) {}
    }
    containerEl._dvCtrl = null;
    if (activeController && activeController.targetEl === containerEl) {
      activeController = null;
    }
  }

  function mountInline(containerEl, docOrId, opts) {
    if (!containerEl) return null;
    const doc = resolveDoc(docOrId);
    if (!doc) return null;
    const vt = inferViewerType(doc);
    const fn = VIEWER_STRATEGIES[vt] || VIEWER_STRATEGIES["office-embed"];
    destroyContainer(containerEl);
    const inst = fn(containerEl, doc, Object.assign({}, opts || {}, { viewerType: vt }));
    containerEl._dvCtrl = inst;
    activeController = { targetEl: containerEl, inst: inst };
    return inst;
  }

  function ensureModal() {
    let el = document.getElementById("doc-viewer-modal");
    if (!el) {
      el = document.createElement("div");
      el.id = "doc-viewer-modal";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.setAttribute("aria-label", "Trình xem tài liệu trực tuyến");
      el.innerHTML = '<div class="dv-modal-box" id="doc-viewer-modal-box"></div>';
      document.body.appendChild(el);
    }
    if (!el._wired) {
      el._wired = true;
      el.addEventListener("click", function (e) {
        if (e.target === el) closeModal();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && el.classList.contains("open")) {
          closeModal();
        }
      });
    }
    activeModalEl = el;
    return el;
  }

  function openModal(docOrId, opts) {
    const doc = resolveDoc(docOrId);
    if (!doc) return null;
    const modal = ensureModal();
    const box = modal.querySelector("#doc-viewer-modal-box");
    prevBodyOverflow = document.body.style.overflow || "";
    document.body.style.overflow = "hidden";
    modal.classList.add("open");
    return mountInline(box, doc, Object.assign({}, opts || {}, { onClose: closeModal }));
  }

  function closeModal() {
    const modal = activeModalEl || document.getElementById("doc-viewer-modal");
    if (modal) {
      modal.classList.remove("open");
      const box = modal.querySelector("#doc-viewer-modal-box");
      destroyContainer(box);
      if (box) box.innerHTML = "";
    }
    document.body.style.overflow = prevBodyOverflow || "";
  }

  global.BCMDocViewer = {
    STRATEGIES: VIEWER_STRATEGIES,
    prefetchEngine: prefetchEngine,
    warmPdfJs: warmPdfJs,
    mountInline: mountInline,
    destroyContainer: destroyContainer,
    openModal: openModal,
    closeModal: closeModal,
    getActiveController: function () { return activeController ? activeController.inst : null; }
  };
})(window);
