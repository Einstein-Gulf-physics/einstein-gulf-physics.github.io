(function() {
 var P = window.EGPortal, L = null, BACK = '<a class="btn alt" href="/portal/">العودة إلى صفحتي</a>';
 function call(b) {
  b.token = P.token();
  return P.post(b);
 }
 function day(t) {
  return '<span style="white-space:nowrap">' + new Date(t + 4 * 36e5).toISOString().slice(0, 10).split("-").reverse().map(Number).join("-") + "</span>";
 }
 function err(r) {
  if (r.code === "auth") location.href = "/portal/?back=" + encodeURIComponent(location.pathname);
  Q.card("<h2>" + Q.esc(r.msg || "حصل خطأ") + "</h2>" + BACK, "c");
 }
 function list() {
  Q.card("لحظة…", "c");
  call({
   action: "bank"
  }).then(function(r) {
   if (!r.ok) return err(r);
   L = r;
   var row = function(x, i, a) {
    return '<button class="row" data-a="' + a + '" data-i="' + i + '"' + (x.next ? " disabled" : "") + "><span>السؤال " + Q.esc(x.k) + "<small>" + Q.esc(x.title) + (x.lesson ? " · " + Q.esc(x.lesson) : "") + "</small></span><i>" + (x.next ? "يعود إليك يوم " + day(x.next) : x.pct ? "أخطأ فيه " + x.pct + "٪ من الصف" : "حل السؤال") + "</i></button>";
   };
   Q.$("m").innerHTML = '<div class="card"><h2>أسئلتي التي أخطأت فيها</h2>' + (r.mine.length ? '<div class="dim">يخرج السؤال من هنا عندما تحله حلًا صحيحًا مرتين في يومين مختلفين دون تلميح.</div>' + r.mine.map(function(x, i) {
    return row(x, i, "mine");
   }).join("") : '<div class="dim">لا توجد أسئلة هنا الآن.</div>') + (r.done ? '<div class="note n-ok">عدد الأسئلة التي أتقنتها: ' + r.done + "</div>" : "") + '</div><div class="card"><h2>بنك الصف</h2>' + (r.cls.length ? r.cls.map(function(x, i) {
    return row(x, i, "cls");
   }).join("") : '<div class="dim">تظهر هنا الأسئلة التي أخطأ فيها عدد كبير من طلاب الصف.</div>') + "</div>" + BACK;
   [].forEach.call(document.querySelectorAll(".row"), function(b) {
    b.onclick = function() {
     open(L[b.getAttribute("data-a")][+b.getAttribute("data-i")]);
    };
   });
  });
 }
 function open(x) {
  Q.card("لحظة…", "c");
  call({
   action: "bankQ",
   id: x.id,
   k: x.k
  }).then(function(r) {
   if (!r.ok) return err(r);
   var ks = r.q.opts.map(function(o) {
    return o.k;
   });
   Q.card('<div class="top"><span>' + Q.esc(x.title) + " · السؤال " + Q.esc(x.k) + "</span></div><div" + (r.lang === "en" ? ' dir="ltr"' : "") + ">" + r.before.map(function(b) {
    return '<div class="q"><div>' + b.html + "</div>" + Q.imgs(b.img) + "</div>";
   }).join("") + Q.html(r.q, r.q.fix ? ks : Q.shuffle(ks)) + '</div><div id="fb"></div><div id="pt"></div><button class="btn" id="ck" disabled>تأكيد الإجابة</button><button class="btn alt" id="bk">العودة إلى البنك</button>');
   var pick = "";
   Q.$("bk").onclick = list;
   var ops = [].slice.call(document.querySelectorAll(".op"));
   ops.forEach(function(b) {
    b.onclick = function() {
     if (b.classList.contains("bad") || Q.$("ck").dataset.end) return;
     pick = b.getAttribute("data-o");
     ops.forEach(function(o) {
      o.classList.toggle("on", o === b);
     });
     Q.$("ck").disabled = false;
    };
   });
   Q.$("ck").onclick = function() {
    Q.$("ck").disabled = true;
    call({
     action: "bankA",
     id: x.id,
     k: x.k,
     ans: pick
    }).then(function(a) {
     var f = Q.$("fb");
     if (!a.ok) {
      f.innerHTML = '<div class="note n-bad">' + Q.esc(a.msg) + "</div>";
      Q.$("ck").disabled = false;
      return;
     }
     var cur = ops.filter(function(o) {
      return o.getAttribute("data-o") === pick;
     })[0];
     cur.classList.remove("on");
     cur.classList.add(a.right ? "good" : "bad");
     if (a.right) f.innerHTML = '<div class="note n-ok">إجابة صحيحة' + (a.done ? ". خرج هذا السؤال من بنك أسئلتك." : a.next ? ". سيعود إليك مرة أخرى يوم " + day(a.next) + "." : ".") + "</div>"; else if (a.final) {
      ops.forEach(function(o) {
       if (String(o.getAttribute("data-o")).toUpperCase() === a.answer) o.classList.add("good");
      });
      f.innerHTML = '<div class="note n-bad">الإجابة الصحيحة باللون الأخضر' + (a.next ? ". سيعود إليك السؤال يوم " + day(a.next) + "." : ".") + "</div>";
     } else f.innerHTML = '<div class="note n-bad">إجابة خاطئة، حاول مرة ثانية</div>' + (a.hint ? '<div class="note n-hint">تلميح: ' + Q.esc(a.hint) + "</div>" : "");
     if (a.right || a.final) {
      Q.$("ck").dataset.end = 1;
      Q.$("ck").classList.add("hide");
      Q.$("ck").style.display = "none";
     }
     if (!a.right && r.part && !Q.$("pt").firstChild) {
      Q.$("pt").innerHTML = '<button class="btn alt">راجع هذا الجزء: ' + Q.esc(r.part.t) + "</button>";
      Q.$("pt").firstChild.onclick = function() {
       Q.part({
        token: P.token()
       }, x.id, x.k, Q.$("pt"));
      };
     }
    });
   };
  });
 }
 P.token() ? list() : err({
  code: "auth"
 });
})();
