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
      var g = document.getElementById('go');
      if (g) g.click();
    }
  }
  run();
  if (!done) {
    var mo = new MutationObserver(function () { run(); if (done) mo.disconnect(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
