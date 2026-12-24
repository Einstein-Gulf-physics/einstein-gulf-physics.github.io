/* تجربة المكثف: غلق المفتاح، ثم إزاحة B لأسفل، ثم تقريبها، والبطارية متصلة طوال الوقت */
(function () {
  function $(i) { return document.getElementById(i); }
  function m(s) { return '<span class="m">' + s + "</span>"; }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eq() { return '<div class="eq"><span>' + [].join.call(arguments, "</span><span>=</span><span>") + "</span></div>"; }
  var NS = "http://www.w3.org/2000/svg", svg = $("v"), S, E0 = 8.85e-12, SIDE = 10, VB = 12;
  /* s: إزاحة B لأسفل (cm)، d: المسافة (mm). اللوح 10 × 10 cm */
  function area() { return SIDE * (SIDE - S.s); }
  function cap() { return E0 * area() * 1e-4 / (S.d * 1e-3); }
  function el(t, a, p, tx) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (tx != null) e.textContent = tx; (p || svg).appendChild(e); return e; }
  var H = 120, W = 50, SK = 26, AX = 74, AY = 44;
  function plate(x, y, a, b, f, st) { /* الجزء من الارتفاع a إلى b */
    var t = y + H * a, u = y + H * b;
    return el("path", { d: "M" + x + " " + (t + SK) + "L" + (x + W) + " " + t + "V" + u + "L" + x + " " + (u + SK) + "z", fill: f, stroke: st || "none", "stroke-width": 1.6, "stroke-linejoin": "round" });
  }
  function draw() {
    svg.innerHTML = "";
    var o = S.s / SIDE, bx = AX + W + 14 + S.d * 27, by, wire = { fill: "none", stroke: "#a8401f", "stroke-width": 2.6, "stroke-linecap": "round" }, k;
    function w(d) { var a = { d: d }; for (k in wire) a[k] = wire[k]; el("path", a); }
    by = AY + o * H;
    w("M" + (AX + 4) + " " + (AY + H / 2 + 14) + "C20 " + (AY + H / 2) + " 24 210 24 318H98");
    w("M146 318H176"); w("M252 318H334C348 230 344 " + (by + 60) + " " + (bx + W - 4) + " " + (by + H / 2 + 8));
    el("path", { d: S.on ? "M98 318H146" : "M98 318L138 290", stroke: "#16241e", "stroke-width": 4.5, "stroke-linecap": "round" });
    [98, 146].forEach(function (x) { el("circle", { cx: x, cy: 318, r: 4.5, fill: "#16241e" }); });
    el("rect", { x: 176, y: 304, width: 68, height: 28, rx: 3, fill: "#2e3b35" }); el("rect", { x: 220, y: 304, width: 24, height: 28, fill: "#d4ab5a" }); el("rect", { x: 244, y: 312, width: 8, height: 12, fill: "#7d7d78" });
    function t(x, y, s, a) { var z = { x: x, y: y, "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#16241e", direction: "ltr" }; for (k in a || {}) z[k] = a[k]; el("text", z, null, s); }
    t(188, 324, "−", { fill: "#fff" }); t(232, 324, "+"); t(212, 298, "12 V", { "font-size": 14 });
    plate(AX, AY, 0, 1, "#eebfa6", "#a86a4c"); plate(bx, by, 0, 1, "#eebfa6", "#a86a4c");
    plate(AX, AY, o, 1, "#f3d27e", "#8a6414"); plate(bx, by, 0, 1 - o, "#f3d27e", "#8a6414");
    /* خطان يبيّنان حدود الجزء المتقابل */
    [o, 1].forEach(function (v) { var y = AY + H * v; el("path", { d: "M" + (AX + W + 3) + " " + y + "L" + (bx - 3) + " " + (y + SK), stroke: "#8a6414", "stroke-width": 1.2, "stroke-dasharray": "4 4" }); });
    if (S.on) {
      var n = Math.max(1, Math.round(24 * cap() / (E0 * 0.01 / 1e-3))), rows = Math.ceil(n / 3), h = H * (1 - o), i;
      for (i = 0; i < n; i++) {
        var c = i % 3, r = Math.floor(i / 3), dx = 9 + c * 16, dy = h * (r + 0.5) / rows + SK - dx * SK / W + 5.5;
        t(AX + dx, AY + H * o + dy, "−", { "font-size": 17, fill: "#123f86" }); t(bx + dx, by + dy, "+", { "font-size": 16, fill: "#a11616" });
      }
    }
    t(AX + W / 2, AY - 6, "A", { "font-style": "italic", "font-size": 18 }); t(bx + W / 2, by - 6 < 14 ? 14 : by - 6, "B", { "font-style": "italic", "font-size": 18 });
    var ya = 24; el("path", { d: "M" + (AX + W + 2) + " " + ya + "H" + (bx - 2), stroke: "#16241e", "stroke-width": 1.4 });
    [[AX + W + 2, 1], [bx - 2, -1]].forEach(function (a) { el("path", { d: "M" + a[0] + " " + ya + "l" + 7 * a[1] + " -4v8z", fill: "#16241e" }); });
    t((AX + W + bx) / 2, ya - 6, "d", { "font-style": "italic" });
    meter();
  }
  function meter() {
    var a = area(), c = cap(), cm = E0 * 0.01 / 1e-3;
    function r(n, v, x, k) { return '<div class="mr2 ' + (k || "") + '"><span>' + n + "</span><u><i style=\"width:" + (100 * v).toFixed(1) + '%"></i></u>' + m(x) + "</div>"; }
    $("mt").innerHTML = r("المساحة المشتركة", a / 100, a.toFixed(0) + " cm²") + r("المسافة " + m("<i>d</i>"), S.d / 4, S.d.toFixed(1) + " mm") + r("السعة " + m("<i>C</i>"), c / cm, (c * 1e12).toFixed(1) + " pF") + r("فرق الجهد " + m("Δ<i>V</i>"), S.on ? 1 : 0, S.on ? "12 V" : "0 V") + r("الشحنة " + m("<i>q</i>"), S.on ? c / cm : 0, S.on ? (c * VB * 1e12).toFixed(0) + " pC" : "0 pC", "q");
  }
  function ctl(v, h) {
    $("ctl").innerHTML = '<div class="sld' + (v ? "" : " off") + '"><b>إزاحة الصفيحة B إلى أعلى أو أسفل</b><input id="sv" type="range" min="0" max="8" step="0.5" value="' + S.s + '"' + (v ? "" : " disabled") + ' aria-label="إزاحة الصفيحة B إلى أعلى أو أسفل"><div><span>أعلى</span><span>أسفل</span></div></div>' +
      '<div class="sld' + (h ? "" : " off") + '"><b>إزاحة الصفيحة B إلى اليسار أو اليمين</b><input id="sh" type="range" min="1" max="4" step="0.1" value="' + S.d + '"' + (h ? "" : " disabled") + ' aria-label="إزاحة الصفيحة B إلى اليسار أو اليمين"><div><span dir="rtl">يسار: تقترب من A</span><span>يمين: تبتعد</span></div></div>';
    $("sv").oninput = function () { S.s = +this.value; draw(); if (S.f) S.f(); };
    $("sh").oninput = function () { S.d = +this.value; draw(); if (S.f) S.f(); };
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function opts(o, f) {
    [].forEach.call($("box").querySelectorAll(".op"), function (b) { b.onclick = function () { f(b); }; });
  }
  function ob(a) { return a.map(function (x, i) { return '<button type="button" class="op" data-k="' + i + '"><span>' + x + "</span></button>"; }); }

  function start() {
    S = { s: 3, d: 2.5, on: false, f: null }; ctl(false, false); draw();
    $("box").innerHTML = "<p><b>صفيحتان فلزيتان غير مشحونتين ومتساويتان في المساحة، متصلتان بقطبي بطارية.</b></p><p>الجزء الملوّن بالأصفر هو <b>المساحة المشتركة</b>: الجزء من كل صفيحة الذي يقابل الصفيحة الأخرى.</p><button class=\"btn\" id=\"nx\">أغلق المفتاح</button>";
    $("nx").onclick = function () { S.on = true; draw(); charge(); };
  }
  function charge() {
    var b = $("box");
    b.innerHTML = "<p><b>شُحنت الصفيحتان. لماذا أصبحت شحنة الصفيحة B موجبة؟</b></p>" + shuffle(ob(["لأنها متصلة بالقطب الموجب للبطارية", "لأنها متصلة بالقطب السالب للبطارية", "لأنها أكبر مساحة من الصفيحة A"])).join("") + '<p class="say" id="say"></p><div id="why"></div>';
    var tr = 0;
    opts(0, function (x) {
      var ok = x.dataset.k === "0"; tr++;
      $("say").className = "say " + (ok ? "ok" : "bad");
      if (!ok) { x.classList.add("no"); x.disabled = true; if (tr < 2) { $("say").textContent = "خطأ، حاول مرة ثانية"; return; } }
      [].forEach.call(b.querySelectorAll(".op"), function (z) { z.disabled = true; if (z.dataset.k === "0") z.classList.add("good"); });
      $("say").textContent = ok ? "صح" : "الإجابة الصحيحة باللون الأخضر.";
      $("why").innerHTML = "<p>A متصلة بالقطب السالب فشحنتها سالبة، والشحنتان متساويتان في المقدار. وتتركز الشحنات في الجزأين المتقابلين.</p><button class=\"btn\" id=\"nx\">التالي</button>";
      $("nx").onclick = function () { predict(0); };
    });
  }
  var T = [
    { q: "إذا أُزيحت الصفيحة B نحو <u>الأسفل</u>، ماذا يحدث لشحنة كل من الصفيحتين؟", a: 1, go: "حرّك المؤشر الأول نحو <b>أسفل</b>، وراقب المساحة المشتركة والشحنة.", ok: function () { return S.s >= 6; },
      w: "<p>المساحة المشتركة <b>تقل</b>، فتقل السعة، فتقل الشحنة. فرق الجهد ثابت لأن البطارية متصلة.</p>" + eq("<i>C</i>", fr("<i>ε</i><sub>0</sub>&nbsp;<i>A</i>", "<i>d</i>")) + eq("<i>q</i>", "<i>C</i>&nbsp;Δ<i>V</i>"), r: "تنقص" },
    { q: "إذا أُزيحت الصفيحة B نحو <u>اليسار</u>، ماذا يحدث لشحنة كل من الصفيحتين؟", a: 0, go: "حرّك المؤشر الثاني نحو <b>اليسار</b>، وراقب المسافة والشحنة.", ok: function () { return S.d <= 1.5; },
      w: "<p>المسافة " + m("<i>d</i>") + " بين الصفيحتين <b>تقل</b>، فتزداد السعة، فتزداد الشحنة. فرق الجهد ثابت لأن البطارية متصلة.</p>" + eq("<i>C</i>", fr("<i>ε</i><sub>0</sub>&nbsp;<i>A</i>", "<i>d</i>")) + eq("<i>q</i>", "<i>C</i>&nbsp;Δ<i>V</i>"), r: "تزداد" }
  ];
  function predict(i) {
    var t = T[i], b = $("box");
    S.s = 3; S.d = 2.5; S.f = null; ctl(false, false); draw();
    b.innerHTML = "<p><b>" + t.q + "</b></p><p>اختر توقعك أولًا، ثم جرّب بنفسك.</p>" + ob(["تزداد", "تنقص", "لا تتغير"]).join("");
    opts(0, function (x) {
      var k = +x.dataset.k;
      b.innerHTML = "<p><b>" + t.q + "</b></p><p>توقعك: <b>" + ["تزداد", "تنقص", "لا تتغير"][k] + '</b></p><p class="how">' + t.go + '</p><div id="why"></div>';
      ctl(i === 0, i === 1);
      S.f = function () {
        if (!t.ok()) return; S.f = null;
        $("why").innerHTML = '<p class="say ' + (k === t.a ? "ok" : "bad") + '">' + (k === t.a ? "توقعك صحيح: الشحنة " : "توقعك غير صحيح: الشحنة ") + t.r + ".</p>" + t.w + '<button class="btn" id="nx">التالي</button>';
        $("nx").onclick = function () { if (i) end(); else predict(1); window.scrollTo(0, 0); };
      };
    });
  }
  function end() {
    S.f = null; ctl(true, true);
    $("box").innerHTML = '<p><b class="n">الخلاصة</b></p><div class="cmp"><table><tr><th>إزاحة B</th><th>ما يتغير</th><th>السعة</th><th>الشحنة</th></tr><tr><td>إلى أسفل</td><td>المساحة المشتركة تقل</td><td>تقل</td><td>تقل</td></tr><tr><td>إلى اليسار</td><td>المسافة تقل</td><td>تزداد</td><td>تزداد</td></tr></table></div><p>هذا والبطارية متصلة، ففرق الجهد ثابت.</p><p>حرّك المؤشرين الآن كما تريد، وابحث عن الوضع الذي يعطي <b>أكبر شحنة</b>.</p><p class="say" id="say"></p><button class="lnk" id="nx">أعد التجربة من البداية</button>';
    $("nx").onclick = function () { start(); window.scrollTo(0, 0); };
    S.f = function () { if (S.s === 0 && S.d === 1) { $("say").className = "say ok"; $("say").textContent = "صح. أكبر شحنة عند أكبر مساحة مشتركة وأصغر مسافة."; } };
  }
  start();
})();
