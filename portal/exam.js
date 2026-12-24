(function() {
 var ID = (location.search.match(/[?&]id=([^&]+)/) || [])[1] || "", P = window.EGPortal, D = null, EX = null, S = null, TM = null, SKEW = 0, SENT = false, EXAM = true;
 ID = decodeURIComponent(ID);
 var BACK = '<a class="btn alt" href="/portal/">العودة إلى صفحتي</a>';
 function call(b) {
  b.token = P.token();
  b.id = ID;
  b.device = P.device();
  return P.post(b);
 }
 function mmss(s) {
  s = Math.max(0, Math.ceil(s));
  return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + s % 60).slice(-2);
 }
 function now() {
  return Date.now() + SKEW;
 }
 function stop(r) {
  if (r.code === "auth") {
   location.href = "/portal/?back=" + encodeURIComponent(location.pathname + location.search);
   return;
  }
  if (r.code === "early") {
   var d = new Date(r.at + 4 * 36e5).toISOString();
   SKEW = r.now - Date.now();
   var hh = +d.slice(11, 13), wd = [ "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت" ][new Date(r.at + 4 * 36e5).getUTCDay()];
   Q.card("<h2>لم يبدأ الامتحان بعد</h2><p class=\"dim\">يبدأ الامتحان يوم " + wd + " " + d.slice(0, 10).split("-").reverse().map(Number).join("-") + "<br>الساعة " + (hh % 12 || 12) + d.slice(13, 16) + (hh < 12 ? " صباحًا" : " مساءً") + ' بتوقيت الإمارات</p><div class="big ltr" id="cd"></div>' + BACK, "c");
   var t = setInterval(function() {
    var s = (r.at - now()) / 1e3, h = Math.floor(s / 3600);
    if (s <= 0) {
     clearInterval(t);
     setTimeout(peek, Math.random() * 4e3);
     return;
    }
    Q.$("cd").textContent = h > 48 ? Math.ceil(h / 24) + " يوم" : (h ? h + ":" : "") + mmss(s % 3600);
   }, 500);
   return;
  }
  if (r.code === "over") {
   var dr = P.loadDraft(ID);
   if (dr && dr.ans) {
    S = dr;
    return finish();
   }
  }
  Q.card("<h2>" + Q.esc(r.msg || "حصل خطأ") + "</h2>" + (r.code === "done" ? '<div class="big">' + Q.esc(r.score) + " من " + Q.esc(r.total) + "</div>" : "") + BACK, "c");
 }
 function peek() {
  if (!P.token()) return stop({
   code: "auth"
  });
  if (P.pending(ID)) {
   P.flush();
   return Q.card("<h2>جارٍ إرسال إجاباتك المحفوظة</h2><p class=\"dim\">انتظر دقيقة ولا تغلق الصفحة، ثم عد إلى صفحتك لترى درجتك.</p>" + BACK, "c");
  }
  call({
   action: "exam",
   peek: 1
  }).then(function(r) {
   if (!r.ok) return stop(r);
   EXAM = r.type === "امتحان";
   if (!EXAM) document.title = document.title.replace("الامتحان", "الواجب");
   Q.card("<h2>" + Q.esc(r.title) + "</h2><p class=\"dim\">الطالب/ة: <b>" + Q.esc(r.name) + "</b></p>" + (EXAM ? '<ul class="ins"><li>استخدم متصفح كروم أو سفاري العادي، وليس الوضع الخفي.</li>' + (r.mins ? "<li>مدة الامتحان كاملًا: <b>" + r.mins + (r.mins > 2 && r.mins < 11 ? " دقائق" : " دقيقة") + "</b>، والوقت يُحسب على المنصة.</li>" : "") + "<li>لكل سؤال وقت محدد، وعند انتهائه ينتقل الامتحان تلقائيًا إلى السؤال التالي.</li><li>لا يمكنك الرجوع إلى السؤال السابق.</li><li>الخروج من صفحة الامتحان يُسجَّل ويظهر للأستاذ رامي عبد الفتاح.</li><li>محاولة واحدة فقط، ومن الجهاز نفسه.</li><li>إذا انقطع الإنترنت، فعُد إلى صفحة الامتحان من الجهاز نفسه وأكمل.</li></ul>" : '<ul class="ins"><li>لا يوجد وقت محدد لحل الواجب.</li><li>اضغط على رقم أي سؤال للانتقال إليه، ويمكنك تغيير إجابتك قبل التسليم.</li><li>التسليم مرة واحدة فقط.</li></ul>') + '<div class="note n-hint">لا تحاول الإجابة بالحظ أو بطريقة عشوائية، ولا تحاول الغش. إذا أخطأت في سؤال، فسينتقل إلى بنك أسئلتك بعد انتهاء موعد ' + (EXAM ? "الامتحان" : "التسليم") + '، وتستفيد منه مرة أخرى بمراجعته حتى تتقنه. أما إذا أصبت بالحظ أو بالغش، فلن يظهر لك السؤال مرة أخرى، ولن تستفيد منه.</div><button class="btn" id="go">' + (r.resume ? "متابعة " : "بدء ") + (EXAM ? "الامتحان" : "الواجب") + "</button>" + BACK);
   if (EXAM && !r.resume) {
    Q.$("go").onclick = function() {
     Q.$("go").disabled = true;
     Q.$("go").textContent = "يبدأ الامتحان بعد انتهاء الكلمة…";
     EGSound.play("full", begin, 18e3);
    };
   } else Q.$("go").onclick = begin;
  });
 }
 function begin() {
  Q.$("go").disabled = true;
  Q.$("go").textContent = "جارٍ تجهيز الأسئلة…";
  call({
   action: "exam"
  }).then(function(r) {
   if (!r.ok) return stop(r);
   D = r;
   EX = r.exam;
   SKEW = r.now - Date.now();
   var d = P.loadDraft(ID);
   if (d && d.start === r.start) S = d; else {
    var g = [], by = {};
    EX.q.forEach(function(q) {
     if (q.g && by[q.g]) return by[q.g].push(q.k);
     var a = [ q.k ];
     if (q.g) by[q.g] = a;
     g.push(a);
    });
    var o = {};
    EX.q.forEach(function(q) {
     var ks = q.opts.map(function(x) {
      return x.k;
     });
     o[q.k] = q.fix ? ks : Q.shuffle(ks);
    });
    S = {
     start: r.start,
     scr: EX.fix ? g : Q.shuffle(g),
     o: o,
     i: 0,
     ans: {},
     x: 0,
     t: {},
     at: now()
    };
   }
   document.body.classList.add("run");
   document.body.classList.add("lock");
   guard();
   draw();
   clearInterval(TM);
   TM = setInterval(tick, 500);
  });
 }
 function save() {
  P.saveDraft(ID, S);
 }
 function qOf(k) {
  return EX.q.filter(function(q) {
   return q.k === k;
  })[0];
 }
 function secs() {
  return EXAM ? S.scr[S.i].reduce(function(a, k) {
   return a + (qOf(k).secs || EX.secs || 70);
  }, 0) : 0;
 }
 function draw() {
  if (S.i >= S.scr.length) return finish();
  var ks = S.scr[S.i], n = "";
  for (var j = 0; j < 14; j++) n += "<span>" + Q.esc(D.name) + "</span>";
  Q.$("m").innerHTML = '<div class="card"' + (EX.lang === "en" ? ' dir="ltr"' : "") + '><div class="wm">' + n + '</div><div class="top"><span>' + (EX.lang === "en" ? "Question " + (S.i + 1) + " of " : "السؤال " + (S.i + 1) + " من ") + S.scr.length + "</span>" + (EXAM ? '<span class="clk" id="clk"></span>' : "") + "</div>" + (EXAM ? "" : nums()) + ks.map(function(k) {
   return Q.html(qOf(k), S.o[k], S.ans[k]);
  }).join("") + '<div class="nav">' + (!EXAM && S.i ? '<button class="btn alt" id="pv">السابق</button>' : "") + '<button class="btn" id="nx">' + (S.i === S.scr.length - 1 ? EX.lang === "en" ? "Submit" : EXAM ? "تسليم" : "تسليم الواجب" : EX.lang === "en" ? "Next" : "التالي") + "</button></div></div>";
  [].forEach.call(document.querySelectorAll(".op"), function(b) {
   b.onclick = function() {
    var q = b.closest(".q");
    S.ans[q.getAttribute("data-k")] = b.getAttribute("data-o");
    [].forEach.call(q.querySelectorAll(".op"), function(x) {
     x.classList.toggle("on", x === b);
    });
    save();
    if (!EXAM) document.querySelector(".nums .on").classList.add("ok");
   };
  });
  [].forEach.call(document.querySelectorAll(".nums button"), function(b) {
   b.onclick = function() {
    next(b.getAttribute("data-i") - S.i);
   };
  });
  Q.$("nx").onclick = function() {
   var miss = ks.some(function(k) {
    return !S.ans[k];
   });
   if (EXAM && miss && !confirm("لم تجب عن هذا السؤال. هل تريد الانتقال دون إجابة؟ لن تتمكن من الرجوع إليه.")) return;
   if (!EXAM && S.i === S.scr.length - 1) {
    var left = EX.q.filter(function(q) {
     return !S.ans[q.k];
    }).length;
    if (!confirm(left ? "عدد الأسئلة التي لم تجب عنها: " + left + ". هل تريد التسليم؟" : "هل تريد تسليم الواجب؟")) return;
   }
   next(1);
  };
  if (Q.$("pv")) Q.$("pv").onclick = function() {
   next(-1);
  };
  window.scrollTo(0, 0);
  save();
  tick();
 }
 /* مربعات أرقام الأسئلة في الواجب: الأخضر تمت الإجابة عنه */
 function nums() {
  return '<div class="nums">' + S.scr.map(function(ks, i) {
   var ok = ks.every(function(k) {
    return S.ans[k];
   });
   return '<button type="button" data-i="' + i + '" class="' + (i === S.i ? "on " : "") + (ok ? "ok" : "") + '" aria-label="السؤال ' + (i + 1) + (ok ? "، تمت الإجابة" : "") + '">' + (i + 1) + "</button>";
  }).join("") + "</div>";
 }
 function next(d) {
  var el = (now() - S.at) / 1e3, ks = S.scr[S.i];
  if (EXAM) el = Math.min(el, secs());
  ks.forEach(function(k) {
   S.t[k] = Math.round((S.t[k] || 0) + el / ks.length);
  });
  S.i = Math.max(0, S.i + d);
  S.at = now();
  draw();
 }
 function tick() {
  if (SENT || !S || !EXAM || S.i >= S.scr.length) return;
  if (D.mins && now() > D.start + D.mins * 6e4) return finish();
  var left = secs() - (now() - S.at) / 1e3, c = Q.$("clk");
  if (left <= 0) return next(1);
  if (c) {
   c.textContent = mmss(left);
   c.classList.toggle("low", left <= 10);
  }
 }
 function finish() {
  if (SENT) return;
  SENT = true;
  clearInterval(TM);
  document.body.classList.remove("run");
  Q.card("<h2>جارٍ التسليم…</h2>", "c");
  P.sendExam(ID, S.ans, function(st) {
   if (st.state === "done") Q.card("<h2>تم التسليم</h2>" + (st.score != null ? '<div class="big">' + Q.esc(st.score) + " من " + Q.esc(st.total) + "</div>" : "") + '<p class="dim">' + (EXAM ? "ستظهر الأسئلة التي أخطأت فيها في بنك الأسئلة بعد انتهاء موعد الامتحان لجميع الطلاب." : "ستظهر الأسئلة التي أخطأت فيها في بنك الأسئلة بعد آخر موعد للتسليم.") + "</p>" + BACK, "c"); else if (st.state === "saved" || st.state === "auth" || st.state === "error") Q.card("<h2>لم يتم التسليم بعد</h2>" + BACK, "c");
  }, {
   x: S.x,
   t: S.t
  });
 }
 function guard() {
  if (guard.on) return;
  guard.on = true;
  [ "copy", "cut", "contextmenu", "selectstart", "dragstart" ].forEach(function(e) {
   document.addEventListener(e, function(v) {
    v.preventDefault();
   });
  });
  document.addEventListener("visibilitychange", function() {
   if (document.hidden && EXAM && !SENT) {
    S.x++;
    save();
   }
  });
 }
 peek();
})();
