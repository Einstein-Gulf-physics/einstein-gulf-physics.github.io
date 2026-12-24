/* سؤال وزارة 2019-2020، السؤال الرابع: س21 وس22 وس23. الخيار الأول صحيح ويتغير ترتيب العرض */
(function () {
  function $(i) { return document.getElementById(i); }
  function m(s) { return '<span class="m">' + s + "</span>"; }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eq() { return '<div class="eq"><span>' + [].join.call(arguments, "</span><span>=</span><span>") + "</span></div>"; }
  function res(s) { return '<span class="res">' + s + "</span>"; }
  function C(n) { return "<i>C</i><sub>" + n + "</sub>"; }
  function p10(a, n) { return a + " × 10<sup>−" + n + "</sup>"; }
  var DV = "Δ<i>V</i>", QT = "<i>q</i><sub>tot</sub>", Q1 = "<i>q</i><sub>1</sub>", V1 = "Δ<i>V</i><sub>1</sub>", U3 = "<i>U</i><sub>3</sub>";
  var BOX = { 1: [1, 29, 20, 18], 2: [43, 29, 20, 20], 3: [71.5, 29, 26, 21.5] };

  var X = window.EGC ? window.EGC({ m: m, fr: fr, eq: eq, res: res, p10: p10 }) : null;
  if (X) BOX = X.box;
  var Q = X ? X.q : [
    { no: 21, mk: 6, t: "احسب السعة الكهربائية المكافئة للدائرة.", s: [
      { h: [2, 3], q: "كيف وُصّل المكثفان " + m(C(2)) + " و" + m(C(3)) + "؟", o: ["على التوازي", "على التوالي"],
        w: "<p>طرفا " + m(C(2)) + " متصلان مباشرة بطرفي " + m(C(3)) + "، فالتوصيل على التوازي.</p>" + eq(C("2,3"), C(2) + " + " + C(3)) + eq(C("2,3"), "6.0 + 9.0") + eq(C("2,3"), res("15 μF")) },
      { h: [1], q: "كيف وُصّل " + m(C(1)) + " مع " + m(C("2,3")) + "؟", o: ["على التوالي", "على التوازي"],
        w: "<p>المسار الخارج من البطارية يمر بالمكثف " + m(C(1)) + " وحده، ثم يتفرع إلى " + m(C(2)) + " و" + m(C(3)) + "، فالتوصيل على التوالي.</p>" + eq(fr("1", C("eq")), fr("1", C("2,3")) + " + " + fr("1", C(1))) + eq(fr("1", C("eq")), fr("1", "15") + " + " + fr("1", "5.0")) },
      { h: [], q: "ما قيمة " + m(C("eq")) + "؟", o: ["3.75 μF", "20 μF", "2.1 μF", "0.27 μF"].map(m),
        w: eq(fr("1", C("eq")), fr("1", "15") + " + " + fr("3", "15"), fr("4", "15")) + eq(C("eq"), fr("15", "4"), res("3.75 μF")) }] },
    { no: 22, mk: 4, t: "احسب الشحنة الكهربائية للمكثف " + m("(" + C(1) + ")") + ".", s: [
      { h: [1], q: "ما العلاقة بين شحنة " + m(C(1)) + " والشحنة الكلية " + m(QT) + "؟", o: [m(Q1 + " = " + QT), m(Q1 + " &lt; " + QT), m(Q1 + " &gt; " + QT)],
        w: "<p>" + m(C(1)) + " موصول على التوالي مع البطارية، فشحنته تساوي الشحنة الكلية.</p>" + eq(DV, fr(QT, C("eq"))) + eq(QT, DV + "&nbsp;" + C("eq")) },
      { h: [1], q: "ما قيمة " + m(Q1) + "؟", o: [p10("45", 6) + " C", p10("60", 6) + " C", p10("180", 6) + " C", p10("3.2", 6) + " C"].map(m),
        w: "<p>نحوّل السعة: " + m("3.75 μF = 3.75 × 10<sup>−6</sup> F") + "</p>" + eq(QT, "12 × " + p10("3.75", 6)) + eq(Q1, QT, res(p10("45", 6) + " C")) }] },
    { no: 23, mk: 5, t: "احسب الطاقة الكهربائية المختزنة في المكثف " + m("(" + C(3) + " = 9.0 μF)") + ".", s: [
      { h: [3], q: "ما فرق الجهد بين طرفي " + m(C(3)) + "؟", o: ["3 V", "12 V", "9 V", "4 V"].map(m),
        w: "<p>جهد البطارية يتوزع على " + m(C(1)) + " وعلى مجموعة التوازي " + m(C("2,3")) + ":</p>" + eq(V1, fr(Q1, C(1)), fr(p10("45", 6), p10("5.0", 6)), "9 V") + eq("Δ<i>V</i><sub>3</sub>", "12 − " + V1, "12 − 9", res("3 V")) },
      { h: [3], q: "ما الطاقة المختزنة في " + m(C(3)) + "؟", o: [p10("4.05", 5) + " J", p10("6.48", 4) + " J", p10("1.35", 5) + " J", p10("3.65", 4) + " J"].map(m),
        w: eq("<i>U</i>", fr("1", "2") + "&nbsp;<i>C</i>&nbsp;(" + DV + ")<sup>2</sup>") + eq(U3, fr("1", "2") + "&nbsp;" + C(3) + "&nbsp;(12 − " + V1 + ")<sup>2</sup>") + eq(U3, fr("1", "2") + " × " + p10("9.0", 6) + " × (12 − " + fr(p10("45", 6), p10("5.0", 6)) + ")<sup>2</sup>") + eq(U3, fr("1", "2") + " × " + p10("9.0", 6) + " × (3)<sup>2</sup>") + eq(U3, res(p10("4.05", 5) + " J")) }] }
  ];
  var cur = 0, st = 0, D = {};
  function hl(a) { $("hl").innerHTML = a.map(function (k) { var b = BOX[k]; return '<i style="left:' + b[0] + "%;top:" + b[1] + "%;width:" + b[2] + "%;height:" + b[3] + '%"></i>'; }).join(""); }
  function tabs() {
    $("tabs").innerHTML = Q.map(function (q, i) { return '<button type="button" class="' + (i === cur ? "on " : "") + (D[i] ? "done" : "") + '" data-i="' + i + '">' + (X ? "المطلوب " : "س") + q.no + "</button>"; }).join("");
    [].forEach.call($("tabs").children, function (b) { b.onclick = function () { go(+b.dataset.i); }; });
  }
  function go(i) { cur = i; st = 0; tabs(); ask(""); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ask(done) {
    var q = Q[cur], s = q.s[st], b = $("box"), tries = 0;
    hl(s.h);
    b.innerHTML = '<p class="q">' + q.no + "- " + q.t + (q.mk ? ' <span class="e2" style="display:inline">(' + q.mk + " درجات)</span>" : "") + "</p>" + done + '<div class="st"><p><b class="n">' + s.q + "</b></p>" +
      shuffle(s.o.map(function (o, i) { return '<button type="button" class="op" data-k="' + i + '"><span>' + o + "</span></button>"; })).join("") + '<p class="say" id="say"></p><div id="why"></div></div>';
    var ops = [].slice.call(b.querySelectorAll(".op"));
    ops.forEach(function (o) {
      o.onclick = function () {
        var ok = o.dataset.k === "0", e = $("say"); tries++;
        if (!ok) { o.classList.add("no"); o.disabled = true; }
        e.className = "say " + (ok ? "ok" : "bad");
        if (!ok && tries < 2 && s.o.length > 2) { e.textContent = "خطأ، حاول مرة ثانية"; return; }
        ops.forEach(function (z) { z.disabled = true; if (z.dataset.k === "0") z.classList.add("good"); });
        e.textContent = ok ? "صح" : "الإجابة الصحيحة باللون الأخضر.";
        var last = st === q.s.length - 1;
        if (last) { D[cur] = 1; tabs(); }
        $("why").innerHTML = s.w + (last ? '<p class="say ok">' + (X ? "انتهى المطلوب " : "انتهى السؤال ") + '' + q.no + ".</p>" + (cur < Q.length - 1 ? '<button class="btn" id="nx">' + (X ? "المطلوب التالي" : "السؤال التالي") + '</button>' : '<button class="lnk" id="nx">أعد المسألة من البداية</button>') : '<button class="btn" id="nx">الخطوة التالية</button>');
        $("nx").onclick = function () {
          if (!last) { st++; ask(done + '<div class="st">' + s.w + "</div>"); $("say").parentNode.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
          else { go(cur < Q.length - 1 ? cur + 1 : 0); window.scrollTo(0, 0); }
        };
      };
    });
  }
  go(0);
})();
