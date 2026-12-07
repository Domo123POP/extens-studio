/* 曜影工作室 The Extens Studio — 全站共用腳本（不需建置） */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- 頁首：捲動後變成黑底 ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-solid', window.scrollY > 40 || !document.querySelector('.banner'));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 手機版選單 ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  /* ---------- 頁尾年份 ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 捲動進場動畫 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 作品分類篩選 ---------- */
  var filterBar = document.querySelector('.filters');
  if (filterBar) {
    var buttons = filterBar.querySelectorAll('button[data-filter]');
    var items = document.querySelectorAll('.works .work');
    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      var f = btn.getAttribute('data-filter');
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      items.forEach(function (item) {
        var cats = (item.getAttribute('data-category') || '').split(/\s+/);
        item.hidden = !(f === 'all' || cats.indexOf(f) !== -1);
      });
    });
  }

  /* ---------- 表單（Formspree） ----------
     action 只放 Formspree 表單網址，不含任何密鑰。
     有 JS 時用 fetch 送出並留在本頁；沒有 JS 時照一般表單送出。 */
  document.querySelectorAll('form[data-form]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var submitBtn = form.querySelector('button[type="submit"]');
    var setStatus = function (msg, type) {
      status.textContent = msg;
      status.className = 'form-status' + (type ? ' is-' + type : '');
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        setStatus('（雛形）表單尚未串接：請到 Formspree 取得表單 ID 後填入。', 'error');
        return;
      }
      submitBtn.disabled = true;
      setStatus('傳送中…');
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            setStatus('已收到您的訊息，我們會盡快與您聯繫。', 'ok');
          } else {
            return res.json().then(function (data) {
              setStatus(data && data.errors ? data.errors.map(function (er) { return er.message; }).join('、') : '送出失敗，請稍後再試。', 'error');
            });
          }
        })
        .catch(function () { setStatus('網路連線異常，請稍後再試，或直接來電 0988 515 901。', 'error'); })
        .then(function () { submitBtn.disabled = false; });
    });
  });
})();
