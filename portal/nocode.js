/* المحتوى للطلبة اللي معاهم حساب بس: لو الطالب مش داخل، يروح لصفحة الدخول */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbwBFsTNVFggIouRn-4CEC03PIBEmkcp_sFdsfON97besBRYvymoEonDYd-p8qS4ZwcLqA/exec';
  var LOGIN = '/portal/?back=' + encodeURIComponent(location.pathname);
  var tok = null; try { tok = localStorage.getItem('eg_token'); } catch (e) {}
  if (!tok) { location.replace(LOGIN); return; }
  var hide = document.createElement('style'); hide.id = 'eg-hide';
  hide.textContent = 'body{visibility:hidden!important}';
  document.head.appendChild(hide);
  var ok = false;
  try { ok = sessionStorage.getItem('eg_ok') === tok; } catch (e) {}
  if (ok) { hide.remove(); return; }
  fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'me', token: tok }) })
    .then(function (r) { return r.json(); })
    .then(function (r) {
      if (r && r.ok) { try { sessionStorage.setItem('eg_ok', tok); } catch (e) {} hide.remove(); }
      else { try { localStorage.removeItem('eg_token'); } catch (e) {} location.replace(LOGIN); }
    })
    .catch(function () { hide.remove(); });
})();
/* إلغاء أكواد الدخول لمحتوى الفصل الدراسي الأول (الكود بيتكتب لوحده ومش بيظهر للطالب) */
(function () {
  var s = document.currentScript, C = s && s.getAttribute('data-c');
  var css = document.createElement('style');
  css.textContent = 'label[for=entryCode],#entryCode,label[for=cd]{display:none!important}';
  document.head.appendChild(css);
  var done = false;
  function run() {
    var i = document.getElementById('cd');
    if (!i || done || !C) return;
    done = true;
    i.value = C; i.style.display = 'none';
    if (!document.getElementById('nm')) {
      var clickGo = function () { var g = document.getElementById('go'); if (g) g.click(); };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(clickGo, 0); });
      else setTimeout(clickGo, 0);
    }
  }
  run();
  if (!done) {
    var mo = new MutationObserver(function () { run(); if (done) mo.disconnect(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
