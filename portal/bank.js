(function() {
 var P = window.EGPortal, L = null, BACK = '<a class="btn alt" href="/portal/">رجوع لصفحتي</a>';
 function call(b) {
  b.token = P.token();
  return P.post(b);
 }
 function day(t) {
  return new Date(t + 4 * 36e5).toISOString().slice(0, 10).split("-").reverse().map(Number).join("-");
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
    return '<button class="row" data-a="' + a + '" data-i="' + i + '"' + (x.next ? " disabled" : "") + "><span>السؤال " + Q.esc(x.k) + "<small>" + Q.esc(x.title) + (x.lesson ? " · " + Q.esc(x.lesson) : "") + "</small></span><i>" + (x.next ? "يرجعلك يوم " + day(x.next) : x.pct ? "غلط فيه " + x.pct + "٪ من الصف" : "حلّه") + "</i></button>";
   };
   Q.$("m").innerHTML = '<div class="card"><h2>أسئلتي اللي غلطت فيها</h2>' + (r.mine.length ? '<div class="dim">السؤال بيخرج من هنا لما تحله صح مرتين في يومين مختلفين من غير تلميح.</div>' + r.mine.map(function(x, i) {
    return row(x, i, "mine");
   }).join("") : '<div class="dim">مفيش أسئلة هنا دلوقتي.</div>') + (r.done ? '<div class="note n-ok">خلّصت ' + r.done + (r.done > 10 ? " سؤال" : r.done > 2 ? " أسئلة" : r.done === 2 ? " سؤالين" : " سؤال") + "</div>" : "").replace("خلّصت 2 سؤالين", "خلّصت سؤالين").replace("خلّصت 1 سؤال", "خلّصت سؤال واحد") + '</div><div class="card"><h2>بنك الصف</h2>' + (r.cls.length ? r.cls.map(function(x, i) {
    return row(x, i, "cls");
   }).join("") : '<div class="dim">هنا هتظهر الأسئلة اللي طلاب كتير غلطوا فيها.</div>') + "</div>" + BACK;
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
   }).join("") + Q.html(r.q, r.q.fix ? ks : Q.shuffle(ks)) + '</div><div id="fb"></div><div id="pt"></div><button class="btn" id="ck" disabled>تأكيد الإجابة</button><button class="btn alt" id="bk">رجوع للبنك</button>');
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
     if (a.right) f.innerHTML = '<div class="note n-ok">إجابة صحيحة' + (a.done ? ". السؤال ده خرج من بنكك." : a.next ? ". هيرجعلك مرة كمان يوم " + day(a.next) + "." : ".") + "</div>"; else if (a.final) {
      ops.forEach(function(o) {
       if (String(o.getAttribute("data-o")).toUpperCase() === a.answer) o.classList.add("good");
      });
      f.innerHTML = '<div class="note n-bad">الإجابة الصحيحة معلّمة بالأخضر' + (a.next ? ". السؤال هيرجعلك يوم " + day(a.next) + "." : ".") + "</div>";
     } else f.innerHTML = '<div class="note n-bad">مش صح، حاول مرة ثانية</div>' + (a.hint ? '<div class="note n-hint">تلميح: ' + Q.esc(a.hint) + "</div>" : "");
     if (a.right || a.final) {
      Q.$("ck").dataset.end = 1;
      Q.$("ck").classList.add("hide");
      Q.$("ck").style.display = "none";
     }
     if (!a.right && r.part && !Q.$("pt").firstChild) {
      Q.$("pt").innerHTML = '<button class="btn alt">راجع الجزء ده: ' + Q.esc(r.part.t) + "</button>";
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
