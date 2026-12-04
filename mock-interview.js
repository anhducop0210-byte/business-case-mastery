/* Phong van thu: tu tra loi truoc khi xem lua chon. Chi bo sung len giao dien case, khong doi cach cham diem. */
(function () {
  'use strict';
  var KEY = 'bcm-mock-interview';
  var answers = {};
  var timer = null;

  function enabled() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function setEnabled(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function clock(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }

  function decorate(card) {
    var choices = card.querySelector('#ci-choices');
    var eyebrow = card.querySelector('.ci-step-eyebrow');
    var prompt = card.querySelector('.ci-step-prompt');
    if (!choices || !eyebrow || !prompt) return;
    card.setAttribute('data-mock', '1');
    clearInterval(timer);

    var en = /^\s*step/i.test(eyebrow.textContent);
    var key = prompt.textContent;
    var confirm = card.querySelector('#ci-confirm-step');
    var actions = confirm && confirm.parentNode;

    if (!confirm) { // buoc da chot: hien lai cau tra loi de doi chieu
      if (enabled() && answers[key] && answers[key].text) {
        var mine = el('div', 'mi-mine');
        mine.appendChild(el('b', '', en ? 'Your own answer' : 'Câu bạn tự trả lời'));
        mine.appendChild(el('p', '', answers[key].text));
        mine.appendChild(el('small', '', en
          ? 'Compare: did you lead with the conclusion, cite figures, and name a risk or next step?'
          : 'Tự chấm: bạn có nêu kết luận trước, dẫn số liệu, và chỉ ra rủi ro hoặc bước tiếp theo không?'));
        choices.parentNode.insertBefore(mine, choices);
      }
      return;
    }

    var toggle = el('label', 'mi-toggle');
    var box = el('input');
    box.type = 'checkbox';
    box.checked = enabled();
    toggle.appendChild(box);
    toggle.appendChild(document.createTextNode(en ? ' Mock interview: answer before seeing the options' : ' Phỏng vấn thử: tự trả lời trước khi xem lựa chọn'));
    card.insertBefore(toggle, eyebrow);

    var panel = el('div', 'mi-panel');
    var area = el('textarea');
    area.rows = 5;
    area.placeholder = en ? 'Say it out loud, then note your answer here' : 'Nói thành tiếng, rồi ghi ý chính câu trả lời vào đây';
    var row = el('div', 'mi-row');
    var time = el('span', 'mono');
    var show = el('button', 'btn ghost', en ? 'Show the options' : 'Xem các lựa chọn');
    show.type = 'button';
    row.appendChild(time);
    row.appendChild(show);
    panel.appendChild(area);
    panel.appendChild(row);
    choices.parentNode.insertBefore(panel, choices);

    var state = answers[key] || (answers[key] = { text: '', seconds: 0, shown: false });
    area.value = state.text;
    area.addEventListener('input', function () { state.text = area.value; });

    function paint() {
      var hide = box.checked && !state.shown;
      panel.style.display = box.checked ? '' : 'none';
      show.style.display = state.shown ? 'none' : '';
      choices.style.display = hide ? 'none' : '';
      actions.style.display = hide ? 'none' : '';
      time.textContent = clock(state.seconds) + (en ? ' (aim for under 2:00)' : ' (nên dưới 2:00)');
      clearInterval(timer);
      if (hide) {
        timer = setInterval(function () {
          if (!document.body.contains(card)) return clearInterval(timer);
          state.seconds++;
          time.textContent = clock(state.seconds) + (en ? ' (aim for under 2:00)' : ' (nên dưới 2:00)');
        }, 1000);
      }
    }
    box.addEventListener('change', function () { setEnabled(box.checked); paint(); });
    show.addEventListener('click', function () { state.shown = true; paint(); });
    paint();
  }

  function scan() {
    var card = document.querySelector('.ci-step-card:not([data-mock])');
    if (card) decorate(card);
  }
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();
})();
