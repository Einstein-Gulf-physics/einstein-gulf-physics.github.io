/* سؤال وزارة 2019-2020، السؤال الرابع: س21 وس22 وس23 */
(function () {
  function $(i) { return document.getElementById(i); }
  function m(s) { return '<span class="m">' + s + "</span>"; }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eq() { return '<div class="eq"><span>' + [].join.call(arguments, "</span><span>=</span><span>") + "</span></div>"; }
  function res(s) { return '<span class="res">' + s + "</span>"; }
  function C(n) { return "<i>C</i><sub>" + n + "</sub>"; }
  function p10(a, n) { return a + " × 10<sup>−" + n + "</sup>"; }
  var DV = "Δ<i>V</i>", QT = "<i>q</i><sub>tot</sub>", Q1 = "<i>q</i><sub>1</sub>", V1 = "Δ<i>V</i><sub>1</sub>", U3 = "<i>U</i><sub>3</sub>";

  var X = window.EGC ? window.EGC({ m: m, fr: fr, eq: eq, res: res, p10: p10 }) : null;
  var Q = X ? X.q : [
    { no: 21, mk: 6, t: "احسب السعة الكهربائية المكافئة للدائرة.", s: [
      { w: "<p>طرفا " + m(C(2)) + " متصلان مباشرة بطرفي " + m(C(3)) + "، فالتوصيل على التوازي.</p>" + eq(C("2,3"), C(2) + " + " + C(3)) + eq(C("2,3"), "6.0 + 9.0") + eq(C("2,3"), res("15 μF")) },
      { w: "<p>المسار الخارج من البطارية يمر بالمكثف " + m(C(1)) + " وحده، ثم يتفرع إلى " + m(C(2)) + " و" + m(C(3)) + "، فالتوصيل على التوالي.</p>" + eq(fr("1", C("eq")), fr("1", C("2,3")) + " + " + fr("1", C(1))) + eq(fr("1", C("eq")), fr("1", "15") + " + " + fr("1", "5.0")) },
      { w: eq(fr("1", C("eq")), fr("1", "15") + " + " + fr("3", "15"), fr("4", "15")) + eq(C("eq"), fr("15", "4"), res("3.75 μF")) }] },
    { no: 22, mk: 4, t: "احسب الشحنة الكهربائية للمكثف " + m("(" + C(1) + ")") + ".", s: [
      { w: "<p>" + m(C(1)) + " موصول على التوالي مع البطارية، فشحنته تساوي الشحنة الكلية.</p>" + eq(DV, fr(QT, C("eq"))) + eq(QT, DV + "&nbsp;" + C("eq")) },
      { w: "<p>نحوّل السعة: " + m("3.75 μF = 3.75 × 10<sup>−6</sup> F") + "</p>" + eq(QT, "12 × " + p10("3.75", 6)) + eq(Q1, QT, res(p10("45", 6) + " C")) }] },
    { no: 23, mk: 5, t: "احسب الطاقة الكهربائية المختزنة في المكثف " + m("(" + C(3) + " = 9.0 μF)") + ".", s: [
      { w: "<p>جهد البطارية يتوزع على " + m(C(1)) + " وعلى مجموعة التوازي " + m(C("2,3")) + ":</p>" + eq(V1, fr(Q1, C(1)), fr(p10("45", 6), p10("5.0", 6)), "9 V") + eq("Δ<i>V</i><sub>3</sub>", "12 − " + V1, "12 − 9", res("3 V")) },
      { w: eq("<i>U</i>", fr("1", "2") + "&nbsp;<i>C</i>&nbsp;(" + DV + ")<sup>2</sup>") + eq(U3, fr("1", "2") + "&nbsp;" + C(3) + "&nbsp;(12 − " + V1 + ")<sup>2</sup>") + eq(U3, fr("1", "2") + " × " + p10("9.0", 6) + " × (12 − " + fr(p10("45", 6), p10("5.0", 6)) + ")<sup>2</sup>") + eq(U3, fr("1", "2") + " × " + p10("9.0", 6) + " × (3)<sup>2</sup>") + eq(U3, res(p10("4.05", 5) + " J")) }] }
  ];
  var cur = 0, st = 0, D = {};
  function tabs() {
    if (Q.length < 2) return;
    $("tabs").innerHTML = Q.map(function (q, i) { return '<button type="button" class="' + (i === cur ? "on " : "") + (D[i] ? "done" : "") + '" data-i="' + i + '">' + (X ? "المطلوب " : "س") + q.no + "</button>"; }).join("");
    [].forEach.call($("tabs").children, function (b) { b.onclick = function () { go(+b.dataset.i); }; });
  }
  function go(i) { cur = i; st = 0; tabs(); ask(""); }
  /* كل ضغطة تُظهر الخطوة التالية من الحل */
  function ask(h) {
    var q = Q[cur], b = $("box"), end = st === q.s.length;
    if (end) { D[cur] = 1; tabs(); }
    b.innerHTML = '<p class="q">' + q.no + "- " + q.t + (q.mk ? ' <span class="e2" style="display:inline">(' + q.mk + " درجات)</span>" : "") + "</p>" + h +
      (!end ? '<button class="btn" id="nx">' + (st ? "الخطوة التالية" : "ابدأ الحل") + "</button>" : cur < Q.length - 1 ? '<button class="btn" id="nx">' + (X ? "المطلوب التالي" : "السؤال التالي") + "</button>" : '<button class="lnk" id="nx">أعد المسألة من البداية</button>');
    $("nx").onclick = function () {
      if (end) { go(cur < Q.length - 1 ? cur + 1 : 0); window.scrollTo(0, 0); return; }
      ask(h + '<div class="st">' + q.s[st++].w + "</div>"); $("nx").scrollIntoView({ block: "nearest", behavior: "smooth" });
    };
  }
  go(0);
})();
