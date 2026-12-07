/* ============================================================
   DATA BINDINGS (loaded from data/*.js)
   ============================================================ */
const ASSETS = window.BCM_ASSETS || [];
const CATS = window.BCM_CATS || {};
const A = id => ASSETS.find(a=>a.id===id);
const { MODULES, ROADMAP, MT_FUNNEL, MT_SKILLS, FAQ, PROCESS, FRAMEWORKS, CASETYPES, MKT_4P, BRAND_FUNNEL } = window.BCM_CONTENT || {};
const QUIZZES = window.BCM_QUIZZES || { numerical:[], verbal:[], logical:[] };

/* ============================================================
   HELPERS — escaping & file card renderer
   ============================================================ */
function esc(s){
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function renderSourceCite(src){
  if(!src || !src.label) return "";
  if(src.url){
    return `<div class="src-cite"><span>Nguồn:</span> <a href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.label)} ↗</a></div>`;
  }
  return `<div class="src-cite"><span>Nguồn: ${esc(src.label)}</span></div>`;
}
function fileIcon(ext){
  if(ext==="pptx") return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9h5a2 2 0 0 1 0 4H8z"/><path d="M8 13v4"/></svg>';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>';
}
function fileCardHTML(a){
  if(!a) return "";
  const readMap = (window.BCMSync && BCMSync.getAssetsRead) ? BCMSync.getAssetsRead() : {};
  const isRead = Boolean(readMap[a.id]);
  const readBadge = isRead ? '<span class="file-read-tag">✓ Đã đọc</span>' : '';
  const sz = a.sizeMb != null ? a.sizeMb : a.mb;
  const subType = a.type || CATS[a.cat] || a.cat;
  return `<div class="file" data-asset-track="${esc(a.id)}">
    <div class="ico">${fileIcon(a.ext)}</div>
    <div class="meta">
      <div class="t">${esc(a.title)}</div>
      <div class="d">${esc(subType)} · ${Number(sz).toFixed(2)} MB · .${a.ext}${readBadge}</div>
    </div>
    <div class="file-actions">
      <button type="button" class="go" data-doc-view="${esc(a.id)}">Xem</button>
      <a class="go-ext" href="${esc(a.url)}" download title="Tải về file gốc (.${esc(a.ext)})">⬇</a>
    </div>
  </div>`;
}
function mount(id, html){ const el=document.getElementById(id); if(el) el.innerHTML = html; }

/* ============================================================
   RENDER STATIC DATA SECTIONS
   ============================================================ */
function renderRoadmap(){
  const stepHTML = (n, key, title, desc, meta) => `
    <div class="rstep" data-goto="${key}">
      <div class="rn">${n}</div>
      <div class="rc"><h4>${esc(title)}</h4><p>${esc(desc)}</p></div>
      <div class="rgo">${esc(meta)}</div>
    </div>`;
  const group = (head, rows) => `<div class="roadmap-group-head">${head}</div>${rows}`;
  const metas = ["", "", "", "", "PDF", "24 đề", "24 case"];
  const rows = (from, to) => ROADMAP.slice(from, to).map((r,i)=>stepHTML(r.n, r.k, r.t, r.d, metas[from+i])).join("");
  mount("roadmap-list",
    group("Lý thuyết", rows(0, 4)) +
    group("Tự giải", rows(4, 5)) +
    group("Luyện có chấm điểm", rows(5, 7)) +
    group("Tra cứu", stepHTML("", "library", "Tài liệu", "Lọc theo mảng và loại, đọc PDF và slide ngay trên trang.", "48 file")));
  document.querySelectorAll("[data-goto]").forEach(el=>{
    el.addEventListener("click", ()=>{ location.hash = "#"+el.getAttribute("data-goto"); });
  });
}
// Mỗi ngày giới thiệu một case, lần lượt hết danh sách rồi quay vòng
function renderTodayCase(){
  const list = window.CASE_INTERVIEWS || [];
  if(!list.length) return;
  const now = new Date();
  const day = Math.floor((now.getTime() - now.getTimezoneOffset()*60000) / 86400000);
  let c = list[day % list.length];
  let en = false;
  try{ en = localStorage.getItem("bcm_lang") === "en"; }catch(e){}
  if(en){
    // chỉ một số case có bản tiếng Anh, nên chọn trong nhóm đó
    const bi = list.filter(x=>x.en && x.en.title);
    if(bi.length){ const b = bi[day % bi.length]; c = Object.assign({}, b, {title:b.en.title, hook:b.en.hook||b.hook, industry:b.en.industry||b.industry, difficulty:b.en.difficulty||""}); }
  }
  mount("today-case", `<div class="today">
    <div class="today-kicker"><b>Case hôm nay</b><span>${esc(c.industry)}</span><span>${esc(c.difficulty)}</span></div>
    <div><h3>${esc(c.title)}</h3><p>${esc(c.hook)}</p></div>
    <a href="#case/${esc(c.code)}">Giải case này</a>
  </div>`);
}
function renderFunnel(){
  mount("mt-funnel", MT_FUNNEL.map((s,i)=>`
    <div class="fstep">
      <div class="fl"><div class="fdot">${i+1}</div><div class="fline"></div></div>
      <div class="fbody"><h4>${esc(s.t)}</h4><p>${esc(s.d)}</p></div>
    </div>`).join(""));
}
function renderSkills(){
  mount("mt-skills", MT_SKILLS.map(s=>`
    <div class="card"><h4>${esc(s.t)}</h4><p>${esc(s.d)}</p></div>`).join(""));
}
function renderFAQ(){
  mount("faq-list", FAQ.map((f,i)=>`
    <div class="acc-item" data-acc="${i}">
      <div class="acc-head"><span>${esc(f.q)}</span><span class="plus">+</span></div>
      <div class="acc-body">${esc(f.a)}</div>
    </div>`).join(""));
  document.querySelectorAll("[data-acc]").forEach(el=>{
    el.querySelector(".acc-head").addEventListener("click", ()=> el.classList.toggle("open"));
  });
}
function renderProcess(){
  mount("process-flow", PROCESS.map((s,i)=>`
    <div class="fstep">
      <div class="fl"><div class="fdot">${s.n}</div><div class="fline"></div></div>
      <div class="fbody">
        <h4>${esc(s.t)}</h4><p>${esc(s.d)}</p>
        <div class="ex"><b>Ví dụ (case LOCA):</b> ${esc(s.ex)}</div>
      </div>
    </div>`).join(""));
}
function renderFrameworks(){
  mount("frameworks-grid", FRAMEWORKS.map((f,i)=>`
    <div class="fw-card" data-fw="${i}">
      <div class="fwh"><div class="em">${i+1}</div><div><h4>${esc(f.t)}</h4><div class="short">${esc(f.s)}</div></div></div>
      <div class="long">${esc(f.l)}${renderSourceCite(f.source)}</div>
      <div class="toggle">Xem giải thích ▾</div>
    </div>`).join(""));
  document.querySelectorAll("[data-fw]").forEach(el=> el.addEventListener("click", e=>{
    if(e.target && e.target.closest("a")) return;
    el.classList.toggle("open");
  }));
}
function renderToolkitFiles(){
  mount("toolkit-files", ["cm1","cmref","book-cip","book-mci","book-ci"].map(id=>fileCardHTML(A(id))).join(""));
  mount("toolkit-templates", ["tpl-case","tpl-toolkit"].map(id=>fileCardHTML(A(id))).join(""));
}
function renderMkt4P(){
  mount("mkt-4p", MKT_4P.map(p=>`<div class="card"><h4>${esc(p.t)}</h4><p>${esc(p.d)}</p></div>`).join(""));
}
function renderBrandFunnel(){
  mount("brand-funnel", BRAND_FUNNEL.map((s,i,arr)=>`
    <div class="fstep">
      <div class="fl"><div class="fdot">${s.n}</div><div class="fline"></div></div>
      <div class="fbody"><h4>${esc(s.t)}</h4><p>${esc(s.d)}</p><div class="ex"><b>Ví dụ:</b> ${esc(s.ex)}</div></div>
    </div>`).join(""));
}
function renderMarketingFiles(){
  mount("marketing-files", ["mkt0","mkt1","mkt3","mkt4","mkt5","cm4","cm5"].map(id=>fileCardHTML(A(id))).join(""));
}
function renderCaseTypes(){
  mount("casetype-grid", CASETYPES.map(c=>`
    <div class="ct-card">
      <div class="ct-top"><h4>${esc(c.t)}</h4><span class="ct-pill">${esc(c.pill)}</span></div>
      <div><div class="ct-label">Khi nào gặp</div><p style="font-size:12.8px;color:var(--ink-soft);">${esc(c.when)}</p></div>
      <div><div class="ct-label">Vào bài bằng</div><p style="font-size:12.8px;color:var(--ink-soft);">${esc(c.frame)}</p></div>
      <div><div class="ct-label">Lỗi thường gặp</div><p style="font-size:12.8px;color:var(--bad);">${esc(c.pit)}</p></div>
      ${fileCardHTML(A(c.doc))}
      ${renderSourceCite(c.source)}
    </div>`).join(""));
  mount("industry-files", ["ind-fmcg","ind-bank","ind-ecom","ind-ewallet","ind-fnb","ind-cos"].map(id=>fileCardHTML(A(id))).join(""));
}
function pairRow(leftId, rightId, leftLabel, rightLabel){
  const l=A(leftId), r=A(rightId);
  return `<div class="pair-row">
    <div>${l?('<div style="font-size:11px;font-weight:800;color:var(--ink-faint);margin-bottom:5px;">'+esc(leftLabel)+'</div>'+fileCardHTML(l)):""}</div>
    <div>${r?('<div style="font-size:11px;font-weight:800;color:var(--ink-faint);margin-bottom:5px;">'+esc(rightLabel)+'</div>'+fileCardHTML(r)):""}</div>
  </div>`;
}
function renderPractice(){
  mount("harvard-list", [["hv23-case","hv23-win","2023"],["hv24-case","hv24-win","2024"],["hv25-case","hv25-win","2025"]].map(([c,w,y])=>`
    <div class="practice-group"><div class="pg-head"><h4>Harvard ${y}</h4><span>Đề bài + đáp án vô địch</span></div>
    ${pairRow(c,w,"Đề bài","Đáp án vô địch")}</div>`).join(""));
  mount("hsbc-list", `<div class="practice-group"><div class="pg-head"><h4>Teamwork Case 01–03</h4><span>Case nhóm</span></div>
    <div style="display:flex;flex-direction:column;gap:8px;">${["hsbc-c1","hsbc-c2","hsbc-c3"].map(id=>fileCardHTML(A(id))).join("")}</div></div>
    <div class="practice-group"><div class="pg-head"><h4>Individual Test</h4><span>Case cá nhân</span></div>
    ${fileCardHTML(A("hsbc-ind"))}</div>`);
  mount("uvtn-list", `<div class="practice-group">${pairRow("uvtn-de","uvtn-t1","Đề bài","Lời giải — Team 1")}
    <div style="margin-top:8px;">${pairRow("uvtn-de","uvtn-t2","(đề bài, xem lại ở trên)","Lời giải — Team 2")}</div></div>`);
  mount("cbs-list", fileCardHTML(A("cbs-case")));
}
function renderAptitude(){
  mount("aptitude-files", ["apt-guide","apt-real","func-case","iq-numeracy","iq-verbal","iq-num1-q","iq-num1-s","big4-ey","big4-kpmg"].map(id=>fileCardHTML(A(id))).join(""));
}
function wireAptTabs(){
  document.querySelectorAll(".apt-tab").forEach(b=>{
    b.addEventListener("click", ()=>{
      document.querySelectorAll(".apt-tab").forEach(x=>x.classList.remove("on"));
      b.classList.add("on");
      const tab = b.getAttribute("data-apttab");
      document.getElementById("apt-pane-interactive").style.display = tab==="interactive" ? "" : "none";
      document.getElementById("apt-pane-files").style.display = tab==="files" ? "" : "none";
    });
  });
}

/* ============================================================
   QUIZ ENGINE (Pro — Timer, Charts, Calc, Shuffle, Mock, Dashboard, Print)
   ============================================================ */
const QUIZ_TYPE_LABEL = {numerical:"Numerical", verbal:"Verbal", logical:"Logical"};
let quizType = "numerical";
let quizMode = "practice"; // "practice" | "exam"
let quizSession = null;
let quizActive = false;
let quizTimerId = null;
let quizElapsedSec = 0;
let quizRemainingSec = 0;
let quizSubmitted = false;
let calcOpen = false;

function getQuizScores(){ return window.BCMSync ? BCMSync.getQuizScores() : {}; }
function setQuizScore(id, pct){ if(window.BCMSync) BCMSync.setQuizScore(id, pct); }
function getQuizHistory(){ return window.BCMSync ? BCMSync.getQuizHistory() : []; }

function stopQuizTimer(){
  if(quizTimerId){ clearInterval(quizTimerId); quizTimerId = null; }
}

function renderStimTableHTML(stim){
  let h = `<div class="qr-table-wrap">`;
  if(stim.tableTitle) h += `<div class="qr-table-title">${esc(stim.tableTitle)}</div>`;
  h += `<table class="qr-table"><thead><tr>${stim.headers.map(x=>`<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>`;
  h += stim.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  h += `</tbody></table>`;
  if(stim.tableNote) h += `<div class="qr-table-note">${esc(stim.tableNote)}</div>`;
  return h + `</div>`;
}

function renderStimulusHTML(stim){
  if(!stim) return "";
  if(stim.kind === "passage"){
    return `<div class="qr-passage"><b>Đoạn văn (${esc(stim.setTitle||"")}):</b><br>${esc(stim.passage)}</div>
      <p style="font-size:12.5px;color:var(--ink-faint);margin-bottom:14px;">Với mỗi nhận định, chọn: <b>Đúng</b> (suy ra chắc chắn 100% từ đoạn văn) · <b>Sai</b> (trái với đoạn văn) · <b>Không đủ dữ kiện</b> (không đủ thông tin để khẳng định hay bác bỏ — không suy diễn kiến thức ngoài đoạn văn).</p>`;
  }
  if(stim.kind === "combo"){
    const tbl = renderStimTableHTML(stim);
    const ch = (window.BCMAptitude && stim.chart) ? BCMAptitude.renderQuizChart(stim.chart) : "";
    return tbl + ch;
  }
  if(stim.kind === "chart" && window.BCMAptitude){
    const note = stim.tableNote ? `<p style="font-size:12px;color:var(--ink-faint);margin:-10px 0 16px;">${esc(stim.tableNote)}</p>` : "";
    return BCMAptitude.renderQuizChart(stim.chart) + note;
  }
  if(stim.kind === "table"){
    return renderStimTableHTML(stim);
  }
  return "";
}

function renderQuizRoot(){
  if(quizSession){ renderQuizRunner(); return; }
  stopQuizTimer();
  const scores = getQuizScores();
  const history = getQuizHistory();
  const mockBest = scores.mock;

  const mockBanner = `<div class="mock-banner">
    <div>
      <h4>Thi thử tổng hợp</h4>
      <p>15 câu (5 Numerical + 5 Verbal + 5 Logical lấy ngẫu nhiên từ 24 đề) · 15 phút đếm ngược liên tục · Có máy tính · Chấm điểm từng mảng.</p>
      ${mockBest!=null ? `<div style="font-size:12px;font-weight:800;color:var(--good);margin-top:4px;">Điểm Mock Exam cao nhất: ${mockBest}%</div>` : ""}
    </div>
    <button class="btn" id="start-mock-exam">Thi thử Mock Exam →</button>
  </div>`;

  const modeBar = `<div class="quiz-mode-bar">
    <span class="lbl">Chế độ làm bài:</span>
    <div class="quiz-mode-pills">
      <button class="pill-btn ${quizMode==='practice'?'on':''}" data-qmode="practice">Luyện, không giới hạn giờ</button>
      <button class="pill-btn ${quizMode==='exam'?'on':''}" data-qmode="exam">Thi, đếm ngược và nộp một lần</button>
    </div>
  </div>`;

  const typeTabs = Object.keys(QUIZ_TYPE_LABEL).map(t=>{
    const cnt = (QUIZZES[t]||[]).length;
    return `<button class="pill-btn ${t===quizType?'on':''}" data-qtype="${t}">${esc(QUIZ_TYPE_LABEL[t])} (${cnt})</button>`;
  }).join("");

  const sets = (QUIZZES[quizType]||[]).map(set=>{
    const best = scores[set.id];
    let kindTag = "";
    if(set.tableRows && set.chart) kindTag = " · Bảng + Biểu đồ SVG";
    else if(set.chart) kindTag = " · Biểu đồ SVG";
    else if(set.tableRows) kindTag = " · Bảng số liệu";
    else if(set.kindLabel) kindTag = " · " + set.kindLabel;
    else if(set.passage) kindTag = " · True/False/Cannot Say";
    const diffBadge = set.difficulty ? `<span class="qset-diff ${set.difficulty==='Khó'?'hard':''}">${esc(set.difficulty)}</span>` : "";
    return `<div class="qset-card">
      <div class="qset-head"><h4>${esc(set.title)}</h4>${diffBadge}</div>
      <div class="meta">${set.questions.length} câu · ${esc(set.time)}${esc(kindTag)}</div>
      ${best!=null ? `<div class="best">Điểm cao nhất: ${best}%</div>` : `<div class="meta">Chưa làm lần nào</div>`}
      <button class="btn" data-startquiz="${set.id}" style="align-self:flex-start;">Bắt đầu →</button>
    </div>`;
  }).join("");

  const dashHTML = window.BCMAptitude ? BCMAptitude.renderAptitudeDashboard(history) : "";

  mount("quiz-root", mockBanner + modeBar + `<div class="quiz-type-tabs">${typeTabs}</div><div class="qset-grid">${sets}</div>` + dashHTML);

  document.getElementById("start-mock-exam").addEventListener("click", ()=>{
    quizSession = BCMAptitude.buildMockExamSession(QUIZZES);
    quizActive = true;
    calcOpen = window.innerWidth >= 960;
    renderQuizRunner();
  });
  document.querySelectorAll("[data-qmode]").forEach(b=> b.addEventListener("click", ()=>{
    quizMode = b.getAttribute("data-qmode");
    renderQuizRoot();
  }));
  document.querySelectorAll("[data-qtype]").forEach(b=> b.addEventListener("click", ()=>{
    quizType = b.getAttribute("data-qtype");
    renderQuizRoot();
  }));
  document.querySelectorAll("[data-startquiz]").forEach(b=> b.addEventListener("click", ()=>{
    const id = b.getAttribute("data-startquiz");
    quizSession = BCMAptitude.buildQuizSession(QUIZZES, quizType, id, quizMode);
    quizActive = true;
    calcOpen = quizSession.hasCalculator && window.innerWidth >= 960;
    renderQuizRunner();
  }));
}

function updateTimerUI(){
  const timerEl = document.getElementById("qr-timer");
  const fillEl = document.getElementById("qr-timer-fill");
  if(!timerEl || !quizSession) return;
  if(quizSession.mode === "exam"){
    timerEl.textContent = BCMAptitude.formatMMSS(quizRemainingSec);
    const pct = quizSession.limitSec > 0 ? Math.max(0, (quizRemainingSec / quizSession.limitSec) * 100) : 0;
    const isDanger = quizRemainingSec <= 60;
    const isWarn = !isDanger && pct <= 25;
    timerEl.classList.toggle("danger", isDanger);
    timerEl.classList.toggle("warn", isWarn);
    if(fillEl){
      fillEl.style.width = pct.toFixed(1) + "%";
      fillEl.classList.toggle("danger", isDanger);
      fillEl.classList.toggle("warn", isWarn);
    }
  } else {
    timerEl.textContent = BCMAptitude.formatMMSS(quizElapsedSec);
    timerEl.classList.remove("warn","danger");
  }
}

function renderQuizRunner(){
  if(!quizSession) return;
  stopQuizTimer();
  quizSubmitted = false;
  let quizSubmitting = false;
  quizElapsedSec = 0;
  quizRemainingSec = quizSession.limitSec || 0;

  const isExam = quizSession.mode === "exam";
  const showCalcDesktop = quizSession.hasCalculator && (window.innerWidth >= 960 ? calcOpen : false);
  const modeLabel = quizSession.isRetry ? "Ôn câu sai" : (isExam ? "Thi thật" : "Chế độ luyện");

  let html = `<div id="qr-print-header"></div>`;
  html += `<div class="qr-bar">
    <div class="qr-bar-row">
      <div class="qr-back" data-qback>← Quay lại danh sách đề</div>
      <div class="qr-bar-right">
        <span class="qr-mode-tag ${isExam?'exam':''}">${esc(modeLabel)} · Đã xáo đề</span>
        <span class="qr-timer" id="qr-timer">${isExam ? BCMAptitude.formatMMSS(quizRemainingSec) : "00:00"}</span>
        ${quizSession.hasCalculator ? `<button type="button" class="pill-btn ${calcOpen?'on':''}" id="qr-calc-toggle">Máy tính</button>` : ""}
      </div>
    </div>
    ${isExam ? `<div class="qr-timer-track"><div class="qr-timer-fill" id="qr-timer-fill" style="width:100%;"></div></div>` : ""}
  </div>`;

  html += `<h3 style="margin-bottom:12px;" data-quiz-id="${esc(quizSession.id || "mock")}">${esc(quizSession.title)}</h3>`;

  let mainHTML = "";
  let lastStimKey = null;
  let lastMockSection = null;
  const MOCK_SEC_NAME = {
    numerical: "Phần 1/3 — Numerical Reasoning",
    verbal: "Phần 2/3 — Verbal Reasoning",
    logical: "Phần 3/3 — Logical Reasoning"
  };

  quizSession.items.forEach((item, i)=>{
    if(quizSession.isMock && !quizSession.isRetry && item.type !== lastMockSection){
      lastMockSection = item.type;
      mainHTML += `<div class="qr-sec-head"><span>${esc(MOCK_SEC_NAME[item.type] || item.type)}</span><span>5 câu</span></div>`;
    }
    if(item.stimulus && item.stimulusKey !== lastStimKey){
      lastStimKey = item.stimulusKey;
      mainHTML += renderStimulusHTML(item.stimulus);
    }
    mainHTML += `<div class="qr-q" data-qidx="${i}">`;
    if(item.tag){
      const isDs = item.tag.toLowerCase().indexOf("sufficiency") !== -1;
      mainHTML += `<span class="qr-qtag${isDs?' ds':''}">${esc(item.tag)}</span>`;
    }
    if(item.matrix && window.BCMAptitude){
      mainHTML += `<div class="qn">Câu ${i+1}. ${esc(item.q || "Chọn hình thích hợp điền vào ô ? của ma trận 3×3:")}</div>`;
      mainHTML += BCMAptitude.renderLogicMatrixSVG(item.matrix);
    } else if(item.grid){
      mainHTML += `<div class="qn">Câu ${i+1}. ${esc(item.q || "Tìm số thích hợp thay cho dấu ? trong bảng:")}</div>`;
      mainHTML += `<table class="qr-numgrid"><tbody>` +
        item.grid.map(row => `<tr>` + row.map(c => `<td class="${String(c)==='?'?'qmark':''}">${esc(c)}</td>`).join("") + `</tr>`).join("") +
        `</tbody></table>`;
    } else if(item.seq){
      mainHTML += `<div class="qr-seq-wrap"><div class="qr-seq">${esc(item.seq)}</div><span class="qr-seq-status"></span></div>`;
      mainHTML += `<div class="qn" style="font-size:12.5px;color:var(--ink-faint);margin-bottom:8px;">Câu ${i+1}. ${esc(item.q || "Tìm số/chữ cái tiếp theo điền vào dấu ?")}</div>`;
    } else {
      mainHTML += `<div class="qn">Câu ${i+1}. ${esc(item.q)}</div>`;
    }
    if(Array.isArray(item.dsStatements) && item.dsStatements.length){
      mainHTML += `<div class="qr-ds-box">` +
        item.dsStatements.map((st, si) => `<div><b>Dữ kiện (${si+1}):</b> ${esc(st)}</div>`).join("") +
        `</div>`;
    }
    const hasTileOpts = item.options.some(o => o && o.tile);
    mainHTML += `<div class="qr-opts${hasTileOpts ? ' matrix-opts' : ''}">`;
    const letters = ["A","B","C","D","E"];
    item.options.forEach((opt, oi)=>{
      if(opt && opt.tile && window.BCMAptitude){
        mainHTML += `<label class="qr-opt matrix-opt" data-oi="${oi}"><input type="radio" name="q${i}" value="${oi}"><span class="qr-opt-letter">${letters[oi]||oi+1}</span>${BCMAptitude.renderMatrixTileSVG(opt.tile)}</label>`;
      } else {
        mainHTML += `<label class="qr-opt" data-oi="${oi}"><input type="radio" name="q${i}" value="${oi}"><span>${esc(opt.text)}</span></label>`;
      }
    });
    mainHTML += `</div><div class="qr-explain"></div></div>`;
  });

  mainHTML += `<div class="qr-submit-row">
    <button class="btn gold" id="qr-submit">Nộp bài</button>
    <button class="btn ghost" id="qr-redo" style="display:none;">Làm lại (đề xáo mới)</button>
    <button class="btn" id="qr-retry-wrong" style="display:none;">Luyện lại các câu sai</button>
    <button class="btn ghost" id="qr-print" style="display:none;">In kết quả</button>
    <span id="qr-warn" style="font-size:12.5px;color:var(--ink-faint);"></span>
  </div>`;
  mainHTML += `<div id="qr-result"></div>`;
  const curQuizSet = (!quizSession.isMock && QUIZZES[quizSession.type])
    ? QUIZZES[quizSession.type].find(s=>s.id===quizSession.id)
    : null;
  const quizSource = (curQuizSet && curQuizSet.source)
    ? curQuizSet.source
    : { label: "Tự biên soạn · format Aptitude Test Guideline", url: "docs/aptitude-test-guideline.pdf" };
  mainHTML += renderSourceCite(quizSource);

  const calcColHTML = quizSession.hasCalculator
    ? `<aside class="calc-col ${calcOpen?'open':''}" id="qr-calc-col">${BCMAptitude.renderCalculatorHTML()}</aside>`
    : "";

  html += `<div class="qr-layout ${showCalcDesktop || (quizSession.hasCalculator && calcOpen) ? 'has-calc' : ''}" id="qr-layout">
    <div class="qr-main">${mainHTML}</div>
    ${calcColHTML}
  </div>`;

  mount("quiz-root", html);
  const qRootEl = document.getElementById("quiz-root");
  if(qRootEl) qRootEl.scrollIntoView({ behavior:"auto", block:"start" });

  if(quizSession.hasCalculator){
    const calcCol = document.getElementById("qr-calc-col");
    BCMAptitude.wireCalculator(calcCol);
    const toggleBtn = document.getElementById("qr-calc-toggle");
    toggleBtn.addEventListener("click", ()=>{
      calcOpen = !calcOpen;
      toggleBtn.classList.toggle("on", calcOpen);
      calcCol.classList.toggle("open", calcOpen);
      const layout = document.getElementById("qr-layout");
      if(window.innerWidth >= 960){
        layout.classList.toggle("has-calc", calcOpen);
        calcCol.style.display = calcOpen ? "" : "none";
      } else {
        layout.classList.toggle("has-calc", true);
        calcCol.style.display = "";
      }
    });
    if(window.innerWidth >= 960 && !calcOpen){
      calcCol.style.display = "none";
    }
  }

  document.querySelector("[data-qback]").addEventListener("click", ()=>{
    stopQuizTimer();
    quizSession = null;
    quizActive = false;
    renderQuizRoot();
  });

  document.querySelectorAll(".qr-opt").forEach(label=>{
    label.addEventListener("click", ()=>{
      if(quizSubmitted) return;
      const qdiv = label.closest(".qr-q");
      if(qdiv.classList.contains("graded")) return;
      qdiv.querySelectorAll(".qr-opt").forEach(o=>o.classList.remove("sel"));
      label.classList.add("sel");
    });
  });

  async function gradeActiveQuiz(opts){
    if(quizSubmitted || quizSubmitting || !quizSession) return;
    const autoSubmitted = Boolean(opts && opts.autoSubmitted);
    quizSubmitting = true;
    stopQuizTimer();

    const submitBtn = document.getElementById("qr-submit");
    if(submitBtn){
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang chấm điểm...";
    }

    const qdivs = document.querySelectorAll(".qr-q");
    const answersPayload = [];
    const selList = [];
    qdivs.forEach((d, i)=>{
      const item = quizSession.items[i];
      const selEl = d.querySelector(".qr-opt.sel");
      const selIdx = selEl ? +selEl.getAttribute("data-oi") : -1;
      const optObj = (selIdx >= 0 && item.options[selIdx]) ? item.options[selIdx] : null;
      const chosenOrig = (optObj && typeof optObj.origIdx === "number") ? optObj.origIdx : selIdx;
      selList.push(selIdx);
      answersPayload.push({
        quiz_id: item.sourceId,
        question_index: typeof item.sourceQuestionIdx === "number" ? item.sourceQuestionIdx : i,
        chosen_index: chosenOrig
      });
    });

    let serverGrade = null;
    if(window.BCMBackend && BCMBackend.isConfigured()){
      try {
        serverGrade = await BCMBackend.gradeQuizAttempt(
          quizSession.id,
          quizSession.isRetry ? "retry" : quizSession.mode,
          answersPayload,
          quizElapsedSec
        );
      } catch(e) {
        serverGrade = null;
      }
    }

    quizSubmitting = false;
    quizSubmitted = true;

    let correctCount = 0;
    const wrongItems = [];
    const bd = {
      numerical: {correct:0, total:0},
      verbal: {correct:0, total:0},
      logical: {correct:0, total:0}
    };

    qdivs.forEach((d, i)=>{
      const item = quizSession.items[i];
      const selIdx = selList[i];
      const srvRow = (serverGrade && Array.isArray(serverGrade.results))
        ? (serverGrade.results[i] || serverGrade.results.find(r => r && r.quiz_id === item.sourceId && Number(r.question_index) === item.sourceQuestionIdx))
        : null;
      const correctDispPos = srvRow && typeof srvRow.correct_index === "number"
        ? item.options.findIndex(o => o && o.origIdx === Number(srvRow.correct_index))
        : item.correctPos;
      const effCorrectPos = correctDispPos >= 0 ? correctDispPos : item.correctPos;
      const isCorrect = srvRow ? Boolean(srvRow.is_correct) : (selIdx === effCorrectPos);
      const explainText = (srvRow && srvRow.explain) ? srvRow.explain : item.explain;

      if(isCorrect) correctCount++;
      else wrongItems.push(item);

      if(bd[item.type]){
        bd[item.type].total++;
        if(isCorrect) bd[item.type].correct++;
      }

      d.classList.add("graded");
      d.querySelectorAll("input[type='radio']").forEach(inp=>{ inp.disabled = true; });
      d.querySelectorAll(".qr-opt").forEach(o=>{
        const oi = +o.getAttribute("data-oi");
        if(oi === effCorrectPos) o.classList.add("correct");
        else if(oi === selIdx) o.classList.add("wrong");
      });

      const badge = `<span class="qr-badge ${isCorrect?'correct':'wrong'}">${isCorrect?'Đúng':'Sai'}</span>`;
      const qn = d.querySelector(".qn");
      if(item.seq){
        const st = d.querySelector(".qr-seq-status");
        if(st) st.innerHTML = badge;
      } else if(qn){
        const fallbackPrompt = item.matrix
          ? "Chọn hình thích hợp điền vào ô ? của ma trận 3×3:"
          : (item.grid ? "Tìm số thích hợp thay cho dấu ? trong bảng:" : "");
        qn.innerHTML = `Câu ${i+1}. ${esc(item.q || fallbackPrompt)} ${badge}`;
      }
      d.querySelector(".qr-explain").innerHTML = `<b>Giải thích:</b> ${esc(explainText)}`;
    });

    const total = qdivs.length || 1;
    let answeredCount = 0;
    qdivs.forEach(d=>{ if(d.querySelector(".qr-opt.sel")) answeredCount++; });
    const unansweredCount = total - answeredCount;
    const pct = serverGrade && typeof serverGrade.pct === "number"
      ? serverGrade.pct
      : Math.round((correctCount / total) * 100);
    if(serverGrade && typeof serverGrade.correct === "number"){
      correctCount = serverGrade.correct;
    }
    const attempt = {
      attemptId: (serverGrade && serverGrade.attemptId) ? serverGrade.attemptId : quizSession.sessionKey,
      id: quizSession.id,
      type: quizSession.type,
      title: quizSession.title,
      mode: quizSession.isRetry ? "retry" : quizSession.mode,
      correct: correctCount,
      total: total,
      pct: pct,
      durationSec: quizElapsedSec,
      ts: Date.now()
    };
    if(quizSession.isMock && !quizSession.isRetry){
      attempt.breakdown = (serverGrade && serverGrade.breakdown) ? serverGrade.breakdown : bd;
    }

    if(!quizSession.isRetry){
      setQuizScore(quizSession.id, Math.max(pct, getQuizScores()[quizSession.id] || 0));
    }
    const updatedHistory = window.BCMSync ? BCMSync.addQuizAttempt(attempt) : [];
    if(window.BCMAnalytics){
      BCMAnalytics.track("quiz_finish", "#aptitude/" + quizSession.id, quizSession.id);
    }

    // Print header metadata
    const nowStr = new Date().toLocaleString("vi-VN");
    const printHead = document.getElementById("qr-print-header");
    if(printHead){
      printHead.innerHTML = `<h3>Business Case Mastery — Báo cáo kết quả Aptitude Test</h3>
        <div class="meta"><b>Đề:</b> ${esc(quizSession.title)} · <b>Chế độ:</b> ${esc(modeLabel)} · <b>Điểm:</b> ${correctCount}/${total} (${pct}%) · <b>Thời gian làm:</b> ${BCMAptitude.formatMMSS(quizElapsedSec)} · <b>Ngày:</b> ${esc(nowStr)}</div>`;
    }

    const timeNote = autoSubmitted ? `<div class="callout gold" style="margin-bottom:14px;"><b>Hết giờ.</b> Hệ thống tự động nộp bài của bạn.</div>` : "";
    const unansweredNote = unansweredCount > 0 ? ` · Chưa chọn ${unansweredCount} câu (tính sai)` : "";
    const bdHTML = (quizSession.isMock && !quizSession.isRetry)
      ? `<div class="qr-breakdown">
          <div class="qr-bd-card"><div class="l">Numerical</div><div class="v">${bd.numerical.correct}/${bd.numerical.total}</div></div>
          <div class="qr-bd-card"><div class="l">Verbal</div><div class="v">${bd.verbal.correct}/${bd.verbal.total}</div></div>
          <div class="qr-bd-card"><div class="l">Logical</div><div class="v">${bd.logical.correct}/${bd.logical.total}</div></div>
        </div>`
      : "";
    const dashAfter = BCMAptitude.renderAptitudeDashboard(updatedHistory);

    mount("qr-result", `${timeNote}<div class="qr-score"><div class="big">${correctCount}/${total}</div><div class="sub">Đúng <b>${pct}%</b> (Thời gian: ${BCMAptitude.formatMMSS(quizElapsedSec)}${unansweredNote}) — ${pct>=75?'Rất tốt, giữ phong độ này!':pct>=50?'Khá ổn, xem lại các câu sai bên dưới.':'Cần luyện thêm — đọc kỹ phần giải thích từng câu.'}</div></div>${bdHTML}${dashAfter}`);

    document.getElementById("qr-submit").style.display = "none";
    document.getElementById("qr-redo").style.display = "";
    document.getElementById("qr-print").style.display = "";
    document.getElementById("qr-warn").textContent = "";

    const retryBtn = document.getElementById("qr-retry-wrong");
    if(wrongItems.length > 0){
      retryBtn.style.display = "";
      retryBtn.textContent = `Luyện lại các câu sai (${wrongItems.length} câu)`;
      retryBtn.onclick = ()=>{
        quizSession = BCMAptitude.buildRetryWrongSession(quizSession, wrongItems);
        calcOpen = quizSession.hasCalculator && window.innerWidth >= 960;
        renderQuizRunner();
      };
    }
    const resEl = document.getElementById("qr-result");
    if(resEl) resEl.scrollIntoView({ behavior:"smooth", block:"nearest" });
  }

  document.getElementById("qr-submit").addEventListener("click", ()=> gradeActiveQuiz({autoSubmitted:false}));
  document.getElementById("qr-redo").addEventListener("click", ()=>{
    if(quizSession.isMock){
      quizSession = BCMAptitude.buildMockExamSession(QUIZZES);
    } else if(quizSession.isRetry){
      quizSession = BCMAptitude.buildRetryWrongSession(quizSession, quizSession.items);
    } else {
      quizSession = BCMAptitude.buildQuizSession(QUIZZES, quizSession.type, quizSession.id, quizSession.mode);
    }
    calcOpen = quizSession.hasCalculator && window.innerWidth >= 960;
    renderQuizRunner();
  });
  document.getElementById("qr-print").addEventListener("click", ()=> window.print());

  // Start timer
  updateTimerUI();
  quizTimerId = setInterval(()=>{
    if(quizSubmitted || !quizSession){ stopQuizTimer(); return; }
    quizElapsedSec++;
    if(quizSession.mode === "exam"){
      quizRemainingSec = Math.max(0, quizRemainingSec - 1);
      updateTimerUI();
      if(quizRemainingSec <= 0){
        gradeActiveQuiz({autoSubmitted:true});
      }
    } else {
      updateTimerUI();
    }
  }, 1000);
}

/* ============================================================
   LIBRARY (BCMContentIndex dual filter + Split-Screen & Modal PDF.js)
   ============================================================ */
let libGroup = "all";
let libCollapsed = Object.create(null);
let libStatus = "all";
let libViewingId = null;
let prevLibMobileState = null;

function isAdminProgressEnabled(){
  return Boolean(window.BCMPdfProgress && BCMPdfProgress.isEnabled && BCMPdfProgress.isEnabled());
}
function formatReadDuration(sec){
  const s = Math.max(0, Math.round(Number(sec) || 0));
  if(s <= 0) return "0 phút";
  if(s < 60) return "< 1 phút";
  const mins = Math.round(s / 60);
  if(mins < 60) return mins + " phút";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? (h + "g " + m + "p") : (h + " giờ");
}
function relativeTimeVi(ts){
  if(!ts) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - Number(ts)) / 1000));
  if(diffSec < 60) return "Vừa xong";
  if(diffSec < 3600) return Math.floor(diffSec / 60) + " phút trước";
  if(diffSec < 86400) return Math.floor(diffSec / 3600) + " giờ trước";
  return Math.floor(diffSec / 86400) + " ngày trước";
}
function wireDocPrefetch(rootEl){
  if(!rootEl) return;
  rootEl.querySelectorAll("[data-lib-open]").forEach(btn=>{
    let timer = null;
    btn.addEventListener("pointerenter", ()=>{
      const id = btn.getAttribute("data-lib-open");
      if(!id) return;
      timer = setTimeout(()=>{
        if(window.BCMDocViewer && BCMDocViewer.prefetchEngine) BCMDocViewer.prefetchEngine();
        if(window.BCMDocGate && BCMDocGate.prefetchSign) BCMDocGate.prefetchSign(id);
      }, 150);
    });
    btn.addEventListener("pointerleave", ()=>{
      if(timer){ clearTimeout(timer); timer = null; }
    });
  });
}

function isTouchIPadOrMobile(){
  if(window.innerWidth < 1024) return true;
  const ua = navigator.userAgent || "";
  if(/iPad|iPhone|iPod/i.test(ua)) return true;
  if(navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) return true;
  if(window.matchMedia && window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(any-pointer: fine)").matches) return true;
  return false;
}
function closeLibViewer(){
  libViewingId = null;
  const ws = document.getElementById("lib-workspace");
  const vc = document.getElementById("lib-viewer-col");
  const mainEl = document.querySelector("main");
  if(window.BCMDocViewer && BCMDocViewer.destroyContainer && vc){
    BCMDocViewer.destroyContainer(vc);
  }
  if(ws) ws.classList.remove("split-open");
  if(vc){ vc.style.display = "none"; vc.innerHTML = ""; }
  if(mainEl) mainEl.classList.remove("lib-split-wide");
  document.querySelectorAll("#lib-list .file.viewing").forEach(el=> el.classList.remove("viewing"));
}
function openLibViewer(assetId){
  const a = (window.BCMContentIndex && BCMContentIndex.getById(assetId)) || A(assetId);
  if(!a) return;
  if(isTouchIPadOrMobile()){
    if(window.BCMDocViewer) BCMDocViewer.openModal(a);
    return;
  }
  libViewingId = a.id;
  const ws = document.getElementById("lib-workspace");
  const vc = document.getElementById("lib-viewer-col");
  const mainEl = document.querySelector("main");
  if(!ws || !vc) return;

  ws.classList.add("split-open");
  vc.style.display = "flex";
  if(mainEl) mainEl.classList.add("lib-split-wide");

  if(window.BCMDocViewer && BCMDocViewer.mountInline){
    BCMDocViewer.mountInline(vc, a, { onClose: closeLibViewer });
  }
  document.querySelectorAll("#lib-list .file").forEach(el=> el.classList.toggle("viewing", el.getAttribute("data-asset-id") === a.id));
}
function renderLibReadBadge(assetId){
  document.querySelectorAll('.file[data-asset-track="'+assetId+'"] .meta .d').forEach(el=>{
    if(!el.querySelector(".file-read-tag")){
      el.insertAdjacentHTML("beforeend", '<span class="file-read-tag">✓ Đã đọc</span>');
    }
  });
}
function libRowHTML(a){
  if(!a) return "";
  const adminProg = isAdminProgressEnabled();
  const prog = adminProg ? BCMPdfProgress.get(a.id) : null;
  const readMap = (window.BCMSync && BCMSync.getAssetsRead) ? BCMSync.getAssetsRead() : {};
  const isRead = Boolean(readMap[a.id]);
  const activeCls = (!isTouchIPadOrMobile() && libViewingId === a.id) ? " viewing" : "";
  let readBadge = "";
  let progBarHTML = "";
  let openLabel = "Xem";

  if(adminProg){
    if(prog && prog.status === "completed"){
      const totStr = prog.totalPages ? (" · " + prog.totalPages + "/" + prog.totalPages + " trang") : "";
      readBadge = `<span class="lib-file-done-txt">Đã đọc xong${totStr}</span>`;
      openLabel = "Xem lại";
    } else if(prog && prog.status === "reading"){
      const pageStr = prog.totalPages ? (prog.page + "/" + prog.totalPages) : String(prog.page);
      progBarHTML = `<div class="lib-file-prog">
        <div class="lib-prog-track"><div class="lib-prog-fill" style="width:${prog.pct}%"></div></div>
        <span class="lib-file-prog-txt">Đang đọc · Trang ${pageStr} (${prog.pct}%)</span>
      </div>`;
      openLabel = "Đọc tiếp";
    }
  } else {
    readBadge = isRead ? '<span class="file-read-tag">✓ Đã đọc</span>' : '';
  }

  const sz = a.sizeMb != null ? a.sizeMb : a.mb;
  const relItems = (window.BCMContentIndex && BCMContentIndex.getRelatedContentForDoc)
    ? BCMContentIndex.getRelatedContentForDoc(a.id).slice(0, 3)
    : [];
  const relHTML = relItems.length
    ? `<div class="lib-rel-row">${relItems.map(r=>`<a class="lib-rel-pill" href="${esc(r.hash)}" title="${esc(r.title)}">${esc(r.label)}</a>`).join("")}</div>`
    : "";
  const pagesStr = a.pages ? `${a.pages} trang · ` : "";
  const srcLine = (a.source && a.source.label) ? ` · Nguồn: ${esc(a.source.label)}` : "";
  const roleLabel = a.roleLabel || a.type || (CATS[a.cat] || a.cat);
  const roleCls = a.copyrightOnly ? "lib-role-tag copy" : "lib-role-tag";
  const actionsHTML = a.copyrightOnly
    ? `<button type="button" class="lib-copyright-btn" data-lib-open="${esc(a.id)}">Sách bản quyền</button>`
    : `<button type="button" class="go" data-lib-open="${esc(a.id)}">${openLabel}</button>
       <a class="go-ext" href="${esc(a.url)}" download title="Tải về file gốc (.${esc(a.ext)})">⬇</a>`;

  return `<div class="file${activeCls}" data-asset-id="${esc(a.id)}" data-asset-track="${esc(a.id)}">
    <div class="ico">${fileIcon(a.ext)}</div>
    <div class="meta">
      <div class="lib-doc-badges">
        <span class="${roleCls}">${esc(roleLabel)}</span>
      </div>
      <div class="t">${esc(a.title)}</div>
      <div class="d">${pagesStr}${Number(sz).toFixed(2)} MB · .${a.ext}${a.viewerType==="converted-pdf"?" (xem bản PDF)":""}${srcLine}${readBadge}</div>
      ${progBarHTML}
      ${relHTML}
    </div>
    <div class="file-actions">
      ${actionsHTML}
    </div>
  </div>`;
}
function renderLibAdminPanel(){
  const host = document.getElementById("lib-admin-reader");
  if(!host) return;
  if(!isAdminProgressEnabled()){
    host.hidden = true;
    host.className = "";
    host.innerHTML = "";
    return;
  }
  const stats = BCMPdfProgress.getStats(ASSETS);
  const inProg = BCMPdfProgress.getInProgressList(ASSETS);
  const inProgHTML = inProg.length
    ? `<div class="lib-inprog-list">${inProg.map(item => {
        const d = item.doc, p = item.progress;
        const pageStr = p.totalPages ? (`Trang ${p.page} / ${p.totalPages} (${p.pct}%)`) : (`Trang ${p.page}`);
        const ago = relativeTimeVi(p.updatedAt);
        return `<div class="lib-inprog-item">
          <div class="lib-inprog-main">
            <div class="lib-inprog-title" title="${esc(d.title)}">${esc(d.title)}</div>
            <div class="lib-inprog-meta">
              <span>${esc(d.category || "General")}</span>
              <span class="mono">${esc(pageStr)}</span>
              ${ago ? `<span>· ${esc(ago)}</span>` : ""}
            </div>
            <div class="lib-prog-track"><div class="lib-prog-fill" style="width:${p.pct}%"></div></div>
          </div>
          <div class="lib-inprog-acts">
            <button type="button" class="go" data-lib-open="${esc(d.id)}">Đọc tiếp</button>
            <button type="button" class="pill-btn" data-lib-complete="${esc(d.id)}" data-lib-total="${p.totalPages || 0}">Xong</button>
          </div>
        </div>`;
      }).join("")}</div>`
    : `<p style="font-size:13px;color:var(--ink-faint);">Chưa có tài liệu nào đang đọc dở. Mở một file PDF bất kỳ để tự lưu vị trí trang.</p>`;

  host.hidden = false;
  host.className = "lib-admin-panel";
  host.innerHTML = `<div class="lib-stats-head">
      <h3>Thống kê đọc tài liệu</h3>
      <span class="lib-stats-sub">Tự lưu trang đang đọc cho tài khoản quản trị</span>
    </div>
    <div class="lib-stats-grid">
      <div class="lib-stat-card"><div class="lib-stat-val">${stats.inProgressCount}</div><div class="lib-stat-lbl">Đang đọc dở</div></div>
      <div class="lib-stat-card"><div class="lib-stat-val">${stats.completedCount} / ${stats.totalDocs}</div><div class="lib-stat-lbl">Đã đọc xong</div></div>
      <div class="lib-stat-card"><div class="lib-stat-val">${stats.totalPagesRead}</div><div class="lib-stat-lbl">Trang đã đọc</div></div>
      <div class="lib-stat-card"><div class="lib-stat-val">${esc(formatReadDuration(stats.totalReadSeconds))}</div><div class="lib-stat-lbl">Thời gian đọc · TB ${stats.avgProgressPct}%</div></div>
    </div>
    <div class="lib-inprog-head">
      <h4>Các file đang đọc dở (${inProg.length})</h4>
    </div>
    ${inProgHTML}`;

  host.querySelectorAll("[data-lib-open]").forEach(btn => {
    btn.addEventListener("click", () => openLibViewer(btn.getAttribute("data-lib-open")));
  });
  host.querySelectorAll("[data-lib-complete]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-lib-complete");
      const tot = Number(btn.getAttribute("data-lib-total")) || 0;
      if(id && window.BCMPdfProgress) BCMPdfProgress.markCompleted(id, tot);
    });
  });
  wireDocPrefetch(host);
}
function renderLibPills(){
  const groups = window.BCM_DOC_GROUPS || [];
  const counts = Object.create(null);
  ASSETS.forEach(a => { const g = a.group || "other"; counts[g] = (counts[g] || 0) + 1; });
  mount("lib-group-pills", `<span class="lib-filter-lbl">Nhóm:</span>` +
    `<button type="button" class="pill-btn ${libGroup==='all'?'on':''}" data-libgroup="all">Tất cả (${ASSETS.length})</button>` +
    groups.map(g=>`<button type="button" class="pill-btn ${g.id===libGroup?'on':''}" data-libgroup="${esc(g.id)}">${esc(g.shortTitle || g.title)} (${counts[g.id] || 0})</button>`).join(""));
  document.querySelectorAll("[data-libgroup]").forEach(b=> b.addEventListener("click", ()=>{
    libGroup = b.getAttribute("data-libgroup");
    renderLibPills();
    renderLibList();
  }));

  const statusRow = document.getElementById("lib-status-pills");
  if(statusRow){
    if(isAdminProgressEnabled()){
      const statuses = [
        ["all", "Tất cả"],
        ["reading", "Đang đọc dở"],
        ["completed", "Đã xong"],
        ["unread", "Chưa đọc"]
      ];
      statusRow.style.display = "flex";
      statusRow.innerHTML = `<span class="lib-filter-lbl">Trạng thái:</span>` +
        statuses.map(s=>`<button type="button" class="pill-btn ${s[0]===libStatus?'on':''}" data-libstatus="${s[0]}">${s[1]}</button>`).join("");
      statusRow.querySelectorAll("[data-libstatus]").forEach(b=>{
        b.addEventListener("click", ()=>{ libStatus=b.getAttribute("data-libstatus"); renderLibPills(); renderLibList(); });
      });
    } else {
      libStatus = "all";
      statusRow.style.display = "none";
      statusRow.innerHTML = "";
    }
  }
}
function renderLibList(){
  prevLibMobileState = isTouchIPadOrMobile();
  if(prevLibMobileState && libViewingId) closeLibViewer();
  const q = (document.getElementById("lib-search").value||"").trim();
  let items = (window.BCMContentIndex && BCMContentIndex.getDocs)
    ? BCMContentIndex.getDocs({ group: libGroup, query: q })
    : ASSETS.filter(a => (libGroup==="all"||a.group===libGroup) && a.title.toLowerCase().includes(q.toLowerCase()));
  if(isAdminProgressEnabled() && libStatus !== "all"){
    items = items.filter(a => {
      const p = BCMPdfProgress.get(a.id);
      if(libStatus === "reading") return Boolean(p && p.status === "reading");
      if(libStatus === "completed") return Boolean(p && p.status === "completed");
      if(libStatus === "unread") return !p;
      return true;
    });
  }
  const listEl = document.getElementById("lib-list");
  const prevScroll = listEl ? listEl.scrollTop : 0;
  const groups = window.BCM_DOC_GROUPS || [];
  const isUnfiltered = libGroup === "all" && !q && (!isAdminProgressEnabled() || libStatus === "all");
  document.getElementById("lib-count").textContent = isUnfiltered
    ? `${ASSETS.length} tài liệu trong ${groups.length} nhóm`
    : `${items.length} / ${ASSETS.length} tài liệu`;

  if(!items.length){
    mount("lib-list", '<p style="color:var(--ink-faint);font-size:13px;">Không tìm thấy tài liệu phù hợp bộ lọc hiện tại.</p>');
    return;
  }

  const autoExpand = Boolean(q || libGroup !== "all" || (isAdminProgressEnabled() && libStatus !== "all"));
  const html = groups.map(g => {
    const gItems = items.filter(a => a.group === g.id);
    if(!gItems.length) return "";
    const collapsed = !autoExpand && Boolean(libCollapsed[g.id]);
    const subgroups = [];
    const subMap = Object.create(null);
    gItems.forEach(a => {
      const sg = a.subgroup || "";
      if(!subMap[sg]){ subMap[sg] = []; subgroups.push({ name: sg, items: subMap[sg] }); }
      subMap[sg].push(a);
    });
    const showSubheads = subgroups.length > 1 || (g.id === "casebooks" && subgroups.length === 1 && subgroups[0].name);
    const bodyHTML = subgroups.map(sg =>
      (showSubheads && sg.name ? `<div class="lib-subhead">${esc(sg.name)}</div>` : "") +
      `<div class="lib-group-items">${sg.items.map(libRowHTML).join("")}</div>`
    ).join("");
    const toggleBtn = autoExpand ? "" : `<button type="button" class="lib-group-toggle" data-lib-toggle="${esc(g.id)}" aria-expanded="${String(!collapsed)}">${collapsed ? "Mở rộng" : "Thu gọn"}</button>`;
    return `<section class="lib-group${collapsed ? " collapsed" : ""}" data-lib-group-sec="${esc(g.id)}">
      <div class="lib-group-head">
        <div class="lib-group-title-wrap">
          <h3>${esc(g.title)}</h3>
          <span class="lib-group-count">${gItems.length} tài liệu</span>
        </div>
        ${toggleBtn}
      </div>
      <p class="lib-group-desc">${esc(g.desc)}</p>
      <div class="lib-group-body">${bodyHTML}</div>
    </section>`;
  }).join("");

  mount("lib-list", html);
  if(listEl && prevScroll) listEl.scrollTop = prevScroll;
  document.querySelectorAll("#lib-list [data-lib-open]").forEach(btn=>{
    btn.addEventListener("click", ()=> openLibViewer(btn.getAttribute("data-lib-open")));
  });
  document.querySelectorAll("#lib-list [data-lib-toggle]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const gid = btn.getAttribute("data-lib-toggle");
      libCollapsed[gid] = !libCollapsed[gid];
      renderLibList();
    });
  });
  wireDocPrefetch(document.getElementById("lib-list"));
}

/* ============================================================
   ROUTER + PROGRESS + THEME
   ============================================================ */
const ROUTE_ALIASES = { whatis:"whatiscase", framework:"toolkit", industries:"casetypes" };
const SECTION_LABEL = {
  overview:"Trang chủ",
  whatiscase:"1. Business Case là gì",
  toolkit:"2. Khung tư duy giải case",
  marketing:"3. Marketing chuyên sâu",
  casetypes:"4. Các dạng case & ngành",
  practice:"5. Đề case thật (PDF + đáp án)",
  aptitude:"6. Thi thử Aptitude Test",
  caseinterview:"7. Case Interview tương tác",
  contests:"Cuộc thi",
  library:"Tủ tài liệu gốc"
};
const MOBILE_GROUP_META = {
  learn: {
    head: "Lý thuyết",
    items: [
      { id:"whatiscase", n:"1", t:"Business Case là gì", sub:"Khái niệm & vòng tuyển MT" },
      { id:"toolkit",    n:"2", t:"Khung tư duy giải case", sub:"Quy trình 6 bước & framework" },
      { id:"marketing",  n:"3", t:"Marketing chuyên sâu", sub:"STP, 4P, Brand Funnel & P&L" },
      { id:"casetypes",  n:"4", t:"Các dạng case & ngành", sub:"7 dạng case · 6 playbook" }
    ]
  },
  interactive: {
    head: "Luyện có chấm điểm",
    items: [
      { id:"aptitude",      n:"6", t:"Thi thử Aptitude Test", sub:"Trắc nghiệm 24 đề + Mock Exam" },
      { id:"caseinterview", n:"7", t:"Case Interview tương tác", sub:"24 case mô phỏng 6 bước" }
    ]
  }
};
let activeTargetId = "overview";
let activeMobileSheetGroup = null;

function closeMobileSheet(){
  activeMobileSheetGroup = null;
  const sh = document.getElementById("mobile-group-sheet");
  if(sh) sh.classList.remove("open");
}
function openMobileSheet(groupKey){
  const sh = document.getElementById("mobile-group-sheet");
  const meta = MOBILE_GROUP_META[groupKey];
  if(!sh || !meta) return;
  if(activeMobileSheetGroup === groupKey && sh.classList.contains("open")){
    closeMobileSheet();
    return;
  }
  activeMobileSheetGroup = groupKey;
  const done = getDone();
  sh.innerHTML = `<div class="mgs-head"><span>${esc(meta.head)}</span><button type="button" id="mgs-close-btn" style="background:none;border:none;font-weight:800;font-size:14px;color:var(--ink-soft);">✕</button></div>
    <div class="mgs-list">${meta.items.map(it=>`<a href="#${it.id}" class="mgs-item ${activeTargetId===it.id?'active':''} ${done[it.id]?'done':''}" data-mgs-link="${it.id}">
      <span class="mgs-num">${it.n}</span>
      <div><div class="mgs-title">${esc(it.t)}</div><div class="mgs-sub">${esc(it.sub)}</div></div>
    </a>`).join("")}</div>`;
  sh.classList.add("open");
  const cb = document.getElementById("mgs-close-btn");
  if(cb) cb.addEventListener("click", closeMobileSheet);
  sh.querySelectorAll("[data-mgs-link]").forEach(a=> a.addEventListener("click", closeMobileSheet));
}
function updateMobileTabActive(target){
  let group = "overview";
  if(["whatiscase","toolkit","marketing","casetypes"].includes(target)) group = "learn";
  else if(target === "practice") group = "selfstudy";
  else if(["aptitude","caseinterview"].includes(target)) group = "interactive";
  else if(target === "library") group = "library";
  document.querySelectorAll("#mobile-tabbar .mtab-btn").forEach(b=>{
    b.classList.toggle("active", b.getAttribute("data-mtab") === group);
  });
}
function closeSidebar(){
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebar-backdrop").classList.remove("open");
}
function openSidebar(){
  closeMobileSheet();
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebar-backdrop").classList.add("open");
}
function go(hash, fromUser){
  const rawFull = (hash||"#overview").replace(/^#/,"").trim();
  const qIdx = rawFull.indexOf("?");
  const raw = qIdx === -1 ? rawFull : rawFull.slice(0, qIdx).trim();
  const queryStr = qIdx === -1 ? "" : rawFull.slice(qIdx + 1);
  let target = "overview";
  let deepCaseSlug = null;
  let deepQuizId = null;

  if(raw.indexOf("case/") === 0){
    target = "caseinterview";
    deepCaseSlug = raw.slice(5).trim();
  } else if(raw.indexOf("aptitude/") === 0){
    target = "aptitude";
    deepQuizId = raw.slice(9).trim();
  } else {
    const mapped = ROUTE_ALIASES[raw] || raw;
    target = document.getElementById("sec-"+mapped) ? mapped : "overview";
  }
  activeTargetId = target;

  if(window.BCMDocViewer) BCMDocViewer.closeModal();

  if(target !== "aptitude" && quizSession){
    stopQuizTimer();
    quizSession = null;
    quizActive = false;
    renderQuizRoot();
  }
  if(target !== "caseinterview" && window.BCMCaseInterview && BCMCaseInterview.hideFloatingCalc){
    BCMCaseInterview.hideFloatingCalc();
  }
  if(target === "library" || target === "practice"){
    if(window.BCMDocViewer && BCMDocViewer.warmPdfJs) BCMDocViewer.warmPdfJs();
  }
  if(target !== "library"){
    closeLibViewer();
  } else {
    if(queryStr){
      const sp = new URLSearchParams(queryStr);
      const legacyCatMap = { Aptitude: "aptitude", "Real Case": "real-cases", Industry: "industry", Marketing: "foundation", General: "foundation", Finance: "foundation" };
      if(sp.has("group")) libGroup = sp.get("group") || "all";
      else if(sp.has("cat")) libGroup = legacyCatMap[sp.get("cat")] || "all";
      else if(sp.get("type") === "tài liệu tham khảo") libGroup = "casebooks";
      else libGroup = "all";
    } else {
      libGroup = "all";
    }
    renderLibAdminPanel();
    renderLibPills();
    renderLibList();
  }

  document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
  const sec = document.getElementById("sec-"+target);
  if(sec) sec.classList.add("active");
  document.querySelectorAll("#navlist a").forEach(a=> a.classList.toggle("active", a.getAttribute("data-id")===target));
  updateMobileTabActive(target);
  closeMobileSheet();

  if(deepCaseSlug && window.BCMCaseInterview && BCMCaseInterview.openCaseByHash){
    BCMCaseInterview.openCaseByHash(deepCaseSlug);
  } else if(fromUser && raw === "caseinterview" && window.BCMCaseInterview && BCMCaseInterview.backToHub){
    BCMCaseInterview.backToHub();
  } else if(deepQuizId && window.BCMAptitude){
    const foundType = Object.keys(QUIZZES).find(t => (QUIZZES[t]||[]).some(q=>q.id===deepQuizId));
    if(foundType){
      quizType = foundType;
      quizSession = BCMAptitude.buildQuizSession(QUIZZES, foundType, deepQuizId, quizMode);
      quizActive = true;
      calcOpen = quizSession.hasCalculator && window.innerWidth >= 960;
      renderQuizRunner();
    }
  }

  if(raw === "industries"){
    const indEl = document.getElementById("industry-playbook-block");
    if(indEl) indEl.scrollIntoView({ behavior:"smooth", block:"start" });
  } else if(!deepCaseSlug){
    window.scrollTo({top:0});
  }
  closeSidebar();
  if(target !== "library" && target !== "overview" && window.BCMSync){
    BCMSync.setLastSection(target);
  }
  if(window.BCMAnalytics){
    BCMAnalytics.track("pageview", "#" + target, deepCaseSlug || deepQuizId || null);
  }
  if(fromUser) renderContinueBanner();
}
window.addEventListener("hashchange", ()=> go(location.hash, true));
window.addEventListener("resize", ()=>{
  const libSec = document.getElementById("sec-library");
  if(libSec && libSec.classList.contains("active") && isTouchIPadOrMobile() !== prevLibMobileState){
    renderLibList();
  }
});

function renderContinueBanner(){
  const el = document.getElementById("continue-banner");
  if(!el) return;
  const last = window.BCMSync ? BCMSync.getLastSection() : null;
  if(!last || last === "overview" || !SECTION_LABEL[last]){ el.innerHTML = ""; return; }
  el.innerHTML = `<div class="callout" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:24px;">
    <span><b>Tiếp tục học:</b> lần trước bạn đang ở "${esc(SECTION_LABEL[last])}".</span>
    <a class="btn" href="#${last}">Vào tiếp →</a>
  </div>`;
}

function getDone(){ return window.BCMSync ? BCMSync.getDone() : {}; }
function setDone(obj){ if(window.BCMSync) BCMSync.setDone(obj); }
function refreshProgress(){
  const done = getDone();
  const n = MODULES.filter(m=>done[m]).length;
  const pct = Math.round(n/MODULES.length*100);
  document.getElementById("progress-fill").style.width = pct+"%";
  document.getElementById("progress-pct").textContent = pct+"%";
  const topPct = document.getElementById("topbar-pct");
  if(topPct) topPct.textContent = pct+"%";
  MODULES.forEach(m=>{
    const navEl = document.querySelector('#navlist a[data-id="'+m+'"]');
    if(navEl) navEl.classList.toggle("done", !!done[m]);
    const cb = document.getElementById("done-"+m);
    if(cb) cb.checked = !!done[m];
    const rstep = document.querySelector('.rstep[data-goto="'+m+'"]');
    if(rstep) rstep.classList.toggle("done", !!done[m]);
  });
}
function wireCheckboxes(){
  MODULES.forEach(m=>{
    const cb = document.getElementById("done-"+m);
    if(cb) cb.addEventListener("change", ()=>{
      const done = getDone(); done[m] = cb.checked; setDone(done); refreshProgress();
    });
  });
}
function applyTheme(mode){
  const root = document.documentElement;
  if(mode==="light"){ root.setAttribute("data-theme","light"); }
  else if(mode==="dark"){ root.setAttribute("data-theme","dark"); }
  else { root.removeAttribute("data-theme"); }
  document.getElementById("theme-label").textContent = mode==="light"?"Sáng":mode==="dark"?"Tối":"Theo hệ thống";
  try{ localStorage.setItem("bcm_theme", mode); }catch(e){}
}
function wireTheme(){
  let mode = "system";
  try{ mode = localStorage.getItem("bcm_theme") || "system"; }catch(e){}
  applyTheme(mode);
  document.getElementById("theme-toggle").addEventListener("click", ()=>{
    mode = mode==="system" ? "dark" : mode==="dark" ? "light" : "system";
    applyTheme(mode);
  });
}
function wireMobile(){
  document.getElementById("hamburger").addEventListener("click", ()=>{
    const sb = document.getElementById("sidebar");
    if(sb.classList.contains("open")) closeSidebar(); else openSidebar();
  });
  document.getElementById("sidebar-close").addEventListener("click", closeSidebar);
  document.getElementById("sidebar-backdrop").addEventListener("click", closeSidebar);
  document.querySelectorAll("#navlist a").forEach(a=> a.addEventListener("click", closeSidebar));
  const topSync = document.getElementById("topbar-sync");
  if(topSync){
    topSync.addEventListener("click", ()=>{
      const st = window.BCMSync ? BCMSync.getState() : {user:null};
      if(!st.user && window.BCMSync) BCMSync.signIn();
      else openSidebar();
    });
  }
  document.querySelectorAll("#mobile-tabbar .mtab-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const grp = btn.getAttribute("data-mtab");
      if(grp === "overview"){ closeMobileSheet(); location.hash = "#overview"; }
      else if(grp === "selfstudy"){ closeMobileSheet(); location.hash = "#practice"; }
      else if(grp === "library"){ closeMobileSheet(); location.hash = "#library"; }
      else { openMobileSheet(grp); }
    });
  });
  document.addEventListener("click", e=>{
    const sh = document.getElementById("mobile-group-sheet");
    if(!sh || !sh.classList.contains("open")) return;
    if(e.target.closest && (e.target.closest("#mobile-group-sheet") || e.target.closest("#mobile-tabbar"))) return;
    closeMobileSheet();
  });
}

/* ============================================================
   AUTH & CLOUD SYNC UI
   ============================================================ */
function getInitials(name){
  const parts = String(name||"?").trim().split(/\s+/).filter(Boolean);
  if(parts.length >= 2) return (parts[0][0] + parts[parts.length-1][0]).toUpperCase();
  return (parts[0]||"?").slice(0,2).toUpperCase();
}
function renderAuthUI(authState){
  const box = document.getElementById("auth-box");
  if(!box) return;
  const st = authState || (window.BCMSync ? BCMSync.getState() : {user:null,status:"guest",configured:false});
  const sbReady = Boolean(window.BCMBackend && BCMBackend.isConfigured());
  const topSync = document.getElementById("topbar-sync");
  if(!st.user){
    const hint = st.lastError ? esc(st.lastError) : (sbReady ? "Để giữ tiến độ trên mọi thiết bị" : (st.configured ? "Lưu trên máy này · Google Sync sẵn sàng" : "Lưu trên máy này"));
    box.innerHTML = `<button class="auth-login-btn" id="auth-login-btn" type="button">Đăng nhập bằng Google</button>
      <div class="auth-hint">${hint}</div>`;
    document.getElementById("auth-login-btn").addEventListener("click", ()=>{ if(window.BCMSync) BCMSync.signIn(); });
    if(topSync){
      topSync.classList.remove("signed");
      topSync.textContent = "Đăng nhập";
      topSync.title = "Đăng nhập để đồng bộ";
    }
    return;
  }
  const u = st.user;
  if(topSync){
    topSync.classList.add("signed");
    topSync.textContent = "✓ " + getInitials(u.displayName);
    topSync.title = u.displayName + " (bấm mở menu)";
  }
  const isSupabase = u.authType === "supabase";
  const statusMap = {
    syncing: {text:"Đang đồng bộ...", cls:""},
    synced:  {text: isSupabase ? "Đã đồng bộ" : "Đã đồng bộ Google", cls:"ok"},
    phone:   {text:"✓ Đồng bộ " + (u.phoneMasked || "SĐT"), cls:"ok"},
    offline: {text:"Offline — lưu tạm trên máy", cls:"warn"},
    demo:    {text:"Demo cục bộ · Đã đồng bộ", cls:"ok"}
  };
  const sm = statusMap[st.status] || {text:"✓ Đã đồng bộ", cls:"ok"};
  const avatarHTML = u.photoURL
    ? `<img class="auth-avatar" src="${esc(u.photoURL)}" alt="" referrerpolicy="no-referrer"><div class="auth-initials" style="display:none;">${esc(getInitials(u.displayName))}</div>`
    : `<div class="auth-initials">${esc(getInitials(u.displayName))}</div>`;
  box.innerHTML = `<div class="auth-card">
    <div class="auth-user">
      ${avatarHTML}
      <div class="auth-meta">
        <div class="auth-name" title="${esc(u.email || u.phoneMasked || u.displayName)}">${esc(u.displayName)}</div>
        <div class="auth-status ${sm.cls}">${esc(sm.text)}</div>
      </div>
    </div>
    <button class="auth-logout-btn" id="auth-logout-btn" type="button">Đăng xuất</button>
  </div>`;
  const avatarImg = box.querySelector("img.auth-avatar");
  if(avatarImg) avatarImg.addEventListener("error", ()=>{
    avatarImg.style.display = "none";
    avatarImg.nextElementSibling.style.display = "flex";
  });
  // Link quản trị chỉ hiện với tài khoản admin (dữ liệu vẫn được chặn ở database)
  if(isSupabase && window.BCMBackend){
    BCMBackend.selectRows("profiles?select=role&id=eq."+encodeURIComponent(u.uid)).then(rows=>{
      const card = box.querySelector(".auth-card");
      if(card && rows && rows[0] && rows[0].role === "admin" && !card.querySelector(".admin-link")){
        card.insertAdjacentHTML("beforeend", '<a class="admin-link btn" href="admin.html" style="justify-content:center;">Dashboard admin</a>');
      }
    }).catch(()=>{});
  }
  document.getElementById("auth-logout-btn").addEventListener("click", ()=>{ if(window.BCMSync) BCMSync.signOut(); });
}
function switchAuthTab(tab){
  document.querySelectorAll("[data-authtab]").forEach(b=> b.classList.toggle("on", b.getAttribute("data-authtab")===tab));
  const pPhone = document.getElementById("auth-panel-phone");
  const pSb = document.getElementById("auth-panel-supabase");
  const pGoogle = document.getElementById("auth-panel-google");
  if(pPhone) pPhone.style.display = tab==="phone" ? "" : "none";
  if(pSb) pSb.style.display = tab==="supabase" ? "" : "none";
  if(pGoogle) pGoogle.style.display = tab==="google" ? "" : "none";
}
function openAuthModal(){
  const modal = document.getElementById("auth-modal");
  if(!modal) return;
  document.getElementById("demo-err").textContent = "";
  document.getElementById("phone-err").textContent = "";
  const sbErr = document.getElementById("sb-err");
  if(sbErr){ sbErr.textContent = ""; sbErr.style.color = ""; }
  document.getElementById("auth-modal-msg").textContent = "";
  const cfgReady = window.BCMSync ? BCMSync.getState().configured : false;
  document.getElementById("google-ready-box").style.display = cfgReady ? "" : "none";
  document.getElementById("google-setup-steps").style.display = cfgReady ? "none" : "";
  const sbReady = Boolean(window.BCMBackend && BCMBackend.isConfigured());
  const sbReadyBox = document.getElementById("sb-ready-box");
  const sbSetupSteps = document.getElementById("sb-setup-steps");
  if(sbReadyBox) sbReadyBox.style.display = sbReady ? "flex" : "none";
  if(sbSetupSteps) sbSetupSteps.style.display = sbReady ? "none" : "";
  // Có backend thật thì chỉ còn đăng nhập Google: ẩn các tab SĐT / Firebase / demo
  const authTabs = document.querySelector("#auth-modal .auth-tabs");
  if(authTabs) authTabs.style.display = sbReady ? "none" : "";
  const sbGoogle = document.getElementById("sb-google-btn");
  if(sbGoogle) sbGoogle.style.display = (window.BCM_SUPABASE_CONFIG && BCM_SUPABASE_CONFIG.googleEnabled) ? "" : "none";
  switchAuthTab(sbReady ? "supabase" : "phone");
  modal.classList.add("open");
}
function closeAuthModal(){
  const modal = document.getElementById("auth-modal");
  if(modal) modal.classList.remove("open");
}
function wireAuthModal(){
  const modal = document.getElementById("auth-modal");
  document.getElementById("auth-modal-close").addEventListener("click", closeAuthModal);
  modal.addEventListener("click", e=>{ if(e.target === modal) closeAuthModal(); });
  document.addEventListener("keydown", e=>{ if(e.key === "Escape" && modal.classList.contains("open")) closeAuthModal(); });
  document.querySelectorAll("[data-authtab]").forEach(b=> b.addEventListener("click", ()=>{
    switchAuthTab(b.getAttribute("data-authtab"));
  }));
  const sbGoogleBtn = document.getElementById("sb-google-btn");
  if(sbGoogleBtn){
    sbGoogleBtn.addEventListener("click", ()=>{
      if(window.BCMBackend) BCMBackend.signInGoogle();
    });
  }
  document.getElementById("phone-submit").addEventListener("click", async ()=>{
    if(!window.BCMSync) return;
    const name = document.getElementById("phone-name").value;
    const phone = document.getElementById("phone-number").value;
    const res = await BCMSync.signInPhone(name, phone);
    if(res && res.ok){
      closeAuthModal();
    } else {
      document.getElementById("phone-err").textContent = (res && res.error) || "Thông tin chưa hợp lệ.";
    }
  });
  document.getElementById("google-signin-btn").addEventListener("click", ()=>{
    if(window.BCMSync) BCMSync.signInGoogle();
  });
  document.getElementById("demo-submit").addEventListener("click", ()=>{
    const name = document.getElementById("demo-name").value;
    const email = document.getElementById("demo-email").value;
    if(!window.BCMSync) return;
    const ok = BCMSync.signInDemo(name, email);
    if(ok) closeAuthModal();
  });
}

/* ============================================================
   INIT
   ============================================================ */
function init(){
  if(window.BCMAnalytics) BCMAnalytics.init();
  wireAuthModal();
  if(window.BCMSync){
    BCMSync.init({
      onAuthChange: function(st){
        renderAuthUI(st);
        renderLibAdminPanel();
        renderLibPills();
        renderLibList();
      },
      onDataChange: function(){
        refreshProgress();
        renderContinueBanner();
        if(!quizActive) renderQuizRoot();
        if(window.BCMCaseInterview) BCMCaseInterview.refresh();
      },
      onStatusMessage: function(msg, isError){
        const errEl = document.getElementById("demo-err");
        const modal = document.getElementById("auth-modal");
        if(modal && modal.classList.contains("open") && isError && errEl){
          errEl.textContent = msg;
        } else {
          const hint = document.querySelector("#auth-box .auth-hint");
          if(hint) hint.textContent = msg;
        }
      },
      onOpenConfigModal: openAuthModal
    });
  }
  if(window.BCMPdfProgress && BCMPdfProgress.onChange){
    BCMPdfProgress.onChange(function(){
      renderLibAdminPanel();
      renderLibPills();
      renderLibList();
    });
  }
  renderRoadmap(); renderTodayCase(); renderFunnel(); renderSkills(); renderFAQ();
  renderProcess(); renderFrameworks(); renderToolkitFiles();
  renderMkt4P(); renderBrandFunnel(); renderMarketingFiles();
  renderCaseTypes(); renderPractice(); renderAptitude(); wireAptTabs(); renderQuizRoot();
  if(window.BCMCaseInterview) BCMCaseInterview.mount("case-root");
  renderLibAdminPanel(); renderLibPills(); renderLibList();
  document.getElementById("lib-search").addEventListener("input", renderLibList);
  document.addEventListener("click", e=>{
    const viewBtn = e.target && e.target.closest ? e.target.closest("[data-doc-view]") : null;
    if(viewBtn && window.BCMDocViewer){
      e.preventDefault();
      const did = viewBtn.getAttribute("data-doc-view");
      if(did) BCMDocViewer.openModal(did);
      return;
    }
    const link = e.target && e.target.closest ? e.target.closest(".file[data-asset-track] a.go, .file[data-asset-track] a.go-ext") : null;
    if(link && window.BCMSync && BCMSync.recordAssetRead){
      const card = link.closest(".file[data-asset-track]");
      const aid = card && card.getAttribute("data-asset-track");
      if(aid){
        BCMSync.recordAssetRead(aid);
        renderLibReadBadge(aid);
        if(window.BCMAnalytics) BCMAnalytics.track("doc_download", location.hash || "#library", aid);
      }
    }
  });
  wireCheckboxes(); refreshProgress(); renderAuthUI(); wireTheme(); wireMobile();
  go(location.hash);
  renderContinueBanner();
  // Bộ đọc PDF chỉ được tải khi người dùng mở tài liệu
  if("serviceWorker" in navigator && location.protocol === "https:"){
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  }
}
init();
