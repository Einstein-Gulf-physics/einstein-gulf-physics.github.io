/* مساعد الأستاذ رامي عبد الفتاح — دليل للطالب جوه المنصة (بدون إنترنت إضافي وبدون اشتراك) */
(function () {
  var css = '' +
    '#egA{position:absolute;top:10px;left:10px;z-index:50;width:56px;height:56px;border-radius:50%;border:3px solid #f6b21a;background:#0e2a5c;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;animation:egBob 2.6s ease-in-out infinite}' +
    '#egA svg{width:42px;height:42px}body>header{padding-left:72px!important;padding-right:72px!important}' +
    '@keyframes egBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}' +
    '#egHi{position:absolute;top:70px;left:4px;width:68px;text-align:center;z-index:50;color:#f6b21a;font:800 12px "Arimo","Tajawal",sans-serif;cursor:pointer;line-height:1.3}' +
    '#egP{position:fixed;inset:auto 0 0 0;z-index:60;max-height:78vh;overflow:auto;background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -8px 30px rgba(0,0,0,.25);padding:16px 16px 22px;font-family:"Arimo","Tajawal",sans-serif;direction:rtl}' +
    '#egP .hd{display:flex;align-items:center;gap:10px;margin-bottom:10px}#egP .hd svg{width:44px;height:44px;flex:none;background:#0e2a5c;border-radius:50%;border:2px solid #f6b21a}' +
    '#egP .hd b{font-size:17px;color:#0e2a5c;flex:1}#egP .x{border:0;background:#eef2fa;border-radius:50%;width:34px;height:34px;font-size:18px;cursor:pointer}' +
    '#egP .q{display:block;width:100%;text-align:right;border:1.5px solid #dde3f0;background:#f5f7fc;border-radius:12px;padding:11px 12px;margin:6px 0;font:700 16px "Arimo","Tajawal",sans-serif;color:#0f1d3a;cursor:pointer}' +
    '#egP .ans{background:#fffaf0;border:1.5px solid #f6b21a;border-radius:14px;padding:12px 14px;line-height:1.9;font-size:16px;font-weight:700;color:#0f1d3a}' +
    '#egP .ans ol{margin:4px 0;padding-inline-start:20px}' +
    '#egP .row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}#egP .row button{flex:1;min-width:110px;border:0;border-radius:11px;padding:10px;font:800 15px "Arimo","Tajawal",sans-serif;cursor:pointer}' +
    '#egP .b1{background:#f6b21a;color:#0e2a5c}#egP .b2{background:#0e2a5c;color:#fff}#egP .b3{background:#eef2fa;color:#0e2a5c}' +
    '.egShow{outline:4px solid #f6b21a!important;outline-offset:3px;border-radius:10px;animation:egPulse 1s ease-in-out 4}' +
    '@keyframes egPulse{50%{outline-color:#ffdf80}}' +
    '.viewbar~#egA,.viewbar~#egHi{display:none}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var FACE = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="26" r="15" fill="#fff"/>' +
    '<rect x="22.5" y="5" width="3" height="7" rx="1.5" fill="#f6b21a"/><circle cx="24" cy="5" r="3" fill="#f6b21a"/>' +
    '<circle cx="18.5" cy="24" r="2.6" fill="#0e2a5c"/><circle cx="29.5" cy="24" r="2.6" fill="#0e2a5c"/>' +
    '<path d="M18 30.5q6 5 12 0" stroke="#0e2a5c" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<circle cx="14.5" cy="29" r="2" fill="#f6b21a" opacity=".55"/><circle cx="33.5" cy="29" r="2" fill="#f6b21a" opacity=".55"/></svg>';

  function $(i) { return document.getElementById(i); }
  function vis(id) { var e = $(id); return e && !e.classList.contains('hide'); }
  function openTermOf(el) {
    var t = el && el.closest ? el.closest('.term') : null;
    if (t) { var tb = t.querySelector('.tb'), th = t.querySelector('.th'); if (tb && tb.classList.contains('hide')) th.click(); }
  }
  function show(el) {
    if (!el) return;
    openTermOf(el);
    close();
    setTimeout(function () {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('egShow');
      setTimeout(function () { el.classList.remove('egShow'); }, 4200);
    }, 250);
  }

  /* الأسئلة: نص للعرض + خطوات + إيه اللي نوريه */
  var LOGIN = [
    { q: 'إزاي أعمل حساب جديد؟', a: ['دوس على «حساب جديد» فوق.', 'اكتب اسمك الثلاثي، ورقم موبايلك، ورقم موبايل الأب والأم.', 'اختار صفك ومسارك.', 'اكتب باسورد 6 حروف أو أرقام على الأقل، ونفس الباسورد مرة تانية.', 'دوس «سجّل»، واستنى موافقة الأستاذ رامي عبد الفتاح.'],
      go: function () { if ($('tReg')) $('tReg').click(); return $('fReg'); } },
    { q: 'إزاي أدخل المنصة؟', a: ['دوس على «تسجيل الدخول».', 'اكتب رقم موبايلك اللي سجّلت بيه.', 'اكتب الباسورد، ودوس «دخول».'],
      go: function () { if ($('tLogin')) $('tLogin').click(); return $('fLogin'); } },
    { q: 'مكتوب «بانتظار موافقة الأستاذ»؟', a: ['ده طبيعي: حسابك اتعمل، والأستاذ رامي عبد الفتاح لازم يوافق عليه الأول.', 'جرّب تدخل تاني بعد شوية.'] },
    { q: 'نسيت الباسورد؟', a: ['كلّم الأستاذ رامي عبد الفتاح على الواتساب.', 'هيعملك باسورد جديد، وتدخل بيه على طول.'] },
    { q: 'مكتوب إن حسابي مفتوح على جهازين؟', a: ['حسابك مسموح يفتح على جهازين بس.', 'لو غيّرت موبايلك، كلّم الأستاذ رامي عبد الفتاح يسمحلك بالجهاز الجديد.'] }
  ];
  var HOME = [
    { q: 'إزاي أحل الواجب أو الامتحان؟', a: ['افتح «الفصل الدراسي الثاني».', 'دوس على «الواجبات» أو «الامتحانات».', 'دوس «افتح» قدام الواجب، وحلّه.', 'سلّم قبل آخر موعد علشان ما ياخدش إنذار.'],
      go: function () { return $('t2box') && !$('t2box').classList.contains('hide') ? $('t2box') : $('t2'); } },
    { q: 'إزاي أرفع صورة حل السؤال الكتابي؟', a: ['افتح الواجب الكتابي من «الواجبات».', 'تحت كل سؤال دوس «📷 ارفع صورة الحل».', 'صوّر حلّك واضح، والصورة هترتفع لوحدها.', 'هتلاقي «بانتظار التصحيح» لحد ما الأستاذ يحط الدرجة من 10.'],
      go: function () { return $('t2box') && !$('t2box').classList.contains('hide') ? $('t2box') : $('t2'); } },
    { q: 'إزاي أسأل الأستاذ عن سؤال مش فاهمه؟', a: ['افتح «📷 اسأل الأستاذ رامي عبد الفتاح».', 'دوس «صوّر السؤال اللي مش فاهمه».', 'اكتب رقم السؤال وإيه اللي مش فاهمه بالظبط.', 'دوس «ابعت السؤال للأستاذ»، والرد هيظهر تحت في «أسئلتك».'],
      go: function () { return $('askForm'); } },
    { q: 'يعني إيه الإنذار؟', a: ['الإنذار معناه إن فيه واجب عدّى آخر موعد لتسليمه وانت لسه ما سلّمتوش.', 'سلّم الواجب في أسرع وقت.', 'ولي أمرك بيشوف الإنذارات كمان.'],
      go: function () { return vis('warnBox') ? $('warnBox') : null; } },
    { q: 'فين درجاتي؟', a: ['افتح «الفصل الدراسي الثاني».', 'دوس على «درجاتي».'],
      go: function () { var t = document.querySelector('.tile[data-k="درجاتي"]'); if (t && $('t2box') && !$('t2box').classList.contains('hide')) { openTermOf(t); t.click(); return t; } return $('t2'); } },
    { q: 'فين ملفات الفصل الأول؟', a: ['افتح «الفصل الدراسي الأول».', 'هتلاقي كل الملفات والمراجعات والامتحانات بتاعة صفك، تفتحها على طول.'],
      go: function () { return $('t1'); } },
    { q: 'إزاي أخرج من حسابي؟', a: ['انزل لآخر الصفحة.', 'دوس «تسجيل الخروج».'],
      go: function () { return document.querySelector('.out'); } }
  ];

  function list() { return vis('homeBox') ? HOME : LOGIN; }
  function hello() { return vis('homeBox') ? 'أهلاً بيك! أنا مساعد الأستاذ رامي عبد الفتاح. محتاج مساعدة في إيه؟' : 'أهلاً بيك! أنا مساعد الأستاذ رامي عبد الفتاح. أقدر أوريك تعمل حساب أو تدخل إزاي.'; }

  /* الصوت */
  var voice = null;
  function pickVoice() {
    try {
      var vs = speechSynthesis.getVoices() || [];
      voice = vs.filter(function (v) { return /^ar/i.test(v.lang); })[0] || null;
    } catch (e) { voice = null; }
  }
  if ('speechSynthesis' in window) { pickVoice(); try { speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {} }
  function say(t) {
    if (!('speechSynthesis' in window)) return alert('موبايلك مش بيدعم الصوت، اقرا الخطوات المكتوبة.');
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t);
      u.lang = voice ? voice.lang : 'ar-SA'; if (voice) u.voice = voice; u.rate = 0.95;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function hush() { try { speechSynthesis.cancel(); } catch (e) {} }

  var panel = null;
  function close() { hush(); if (panel) { panel.remove(); panel = null; } }
  function head() { return '<div class="hd">' + FACE + '<b>مساعد الأستاذ رامي عبد الفتاح</b><button class="x" aria-label="إغلاق">✕</button></div>'; }
  function open() {
    close();
    panel = document.createElement('div'); panel.id = 'egP';
    var L = list();
    panel.innerHTML = head() + '<div class="ans" style="margin-bottom:8px">' + hello() + '</div>' +
      L.map(function (x, i) { return '<button class="q" data-i="' + i + '">' + x.q + '</button>'; }).join('');
    document.body.appendChild(panel);
    panel.querySelector('.x').onclick = close;
    [].forEach.call(panel.querySelectorAll('.q'), function (b) { b.onclick = function () { answer(L[+b.getAttribute('data-i')]); }; });
    say(hello());
  }
  function answer(x) {
    panel.innerHTML = head() + '<div class="ans"><div style="color:#0e2a5c;margin-bottom:4px">' + x.q + '</div><ol>' +
      x.a.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol></div>' +
      '<div class="row"><button class="b1 sp">🔊 اسمعها</button>' + (x.go ? '<button class="b2 sh">👀 وريني فين</button>' : '') +
      '<button class="b3 bk">↩ رجوع</button></div>';
    panel.querySelector('.x').onclick = close;
    panel.querySelector('.sp').onclick = function () { say(x.q + '. ' + x.a.join('. ')); };
    panel.querySelector('.bk').onclick = open;
    var sh = panel.querySelector('.sh');
    if (sh) sh.onclick = function () { var el = x.go(); if (el) show(el); else alert('مفيش حاجة هنا دلوقتي.'); };
    say(x.a.join('. '));
  }

  function mount() {
    if (location.hash === '#view') return;
    var b = document.createElement('button'); b.id = 'egA'; b.setAttribute('aria-label', 'مساعد الأستاذ رامي عبد الفتاح');
    b.innerHTML = FACE; b.onclick = open; document.body.appendChild(b);
    var h = document.createElement('div'); h.id = 'egHi'; h.textContent = 'محتاج مساعدة؟';
    h.onclick = open; document.body.appendChild(h);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
