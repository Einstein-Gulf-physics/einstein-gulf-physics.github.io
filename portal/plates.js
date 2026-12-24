/* تجربة المكثف: يحرّك الطالب الصفيحة B مباشرة ويرى أثر ذلك، والحل مكتوب تحت التجربة. المفتاح غير مغلق في البداية، وبعد أن يغلقه الطالب تبقى البطارية متصلة */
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
    /* المسافة d بين اللوحين نفسيهما، عند منتصف الجزء المتقابل */
    var xa = AX + W, xb = bx, ya = AY + H * (1 + o) / 2 + SK / 2;
    el("path", { d: "M" + (xa + 3) + " " + ya + "H" + (xb - 3), stroke: "#b83a2b", "stroke-width": 2.4 });
    [[xa + 1, 1], [xb - 1, -1]].forEach(function (a) { el("path", { d: "M" + a[0] + " " + ya + "l" + 10 * a[1] + " -5.5v11z", fill: "#b83a2b" }); });
    t((xa + xb) / 2, ya - 9, "d", { "font-style": "italic", "font-size": 22, fill: "#b83a2b", stroke: "#fff", "stroke-width": 4, "paint-order": "stroke" });
    el("rect", { x: 172, y: 254, width: 20, height: 16, fill: "#f3d27e", stroke: "#8a6414" }); t(164, 268, "المساحة المشتركة", { "text-anchor": "start", direction: "rtl", "font-size": 15 });
    if (!S.on) el("rect", { x: 80, y: 272, width: 84, height: 66, fill: "transparent", style: "cursor:pointer" }).onclick = shut;
    meter();
  }
  function meter() {
    var a = area(), c = cap(), cm = E0 * 0.01 / 1e-3;
    function r(n, v, x, k) { return '<div class="mr2 ' + (k || "") + '"><span>' + n + "</span><u><i style=\"width:" + (100 * v).toFixed(1) + '%"></i></u>' + m(x) + "</div>"; }
    $("mt").innerHTML = r("المساحة المشتركة", a / 100, a.toFixed(0) + " cm²") + r("المسافة " + m("<i>d</i>"), S.d / 4, S.d.toFixed(1) + " mm") + r("السعة " + m("<i>C</i>"), c / cm, (c * 1e12).toFixed(1) + " pF") + r("فرق الجهد " + m("Δ<i>V</i>"), S.on ? 1 : 0, S.on ? "12 V" : "0 V") + r("الشحنة " + m("<i>q</i>"), S.on ? c / cm : 0, S.on ? (c * VB * 1e12).toFixed(0) + " pC" : "0 pC", "q");
  }
  /* كل مؤشر يبدأ من الوضع الأصلي، وتحريك أحدهما يعيد الآخر إلى مكانه ليظهر أثر تغيير واحد فقط */
  function shut() { if (S.on) return; S.on = true; draw(); ctl(); }
  function ctl() {
    if (!S.on) { $("ctl").innerHTML = '<p style="margin:10px 0 0;font-weight:700">المكثف غير مشحون. أغلق المفتاح أولًا.</p><button type="button" class="btn" id="sw">أغلق المفتاح</button>'; $("sw").onclick = shut; return; }
    function sl(id, t, a, b, mn, mx, st, v) { return '<div class="sld"><b>' + t + '</b><input id="' + id + '" type="range" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + v + '" aria-label="' + t + '"><div><span dir="rtl">' + a + '</span><span dir="rtl">' + b + '</span></div></div><p class="efx" id="' + id + 'e"></p>'; }
    $("ctl").innerHTML = sl("sv", "حرّك الصفيحة B إلى أسفل", "الوضع الأصلي", "أسفل", 0, 8, 0.5, 0) + sl("sh", "حرّك الصفيحة B إلى اليسار أو اليمين", "يسار: تقترب من A", "يمين: تبتعد", 1, 4, 0.1, 2.5);
    $("sv").oninput = function () { S.s = +this.value; S.d = 2.5; $("sh").value = 2.5; draw(); tell(); };
    $("sh").oninput = function () { S.d = +this.value; S.s = 0; $("sv").value = 0; draw(); tell(); };
  }
  function tell() {
    var U = '<b class="u">▲ ', N = '<b class="d">▼ ', near = S.d < 2.45, far = S.d > 2.55;
    $("sve").innerHTML = S.s ? N + "المساحة المشتركة تقل</b> ← " + N + "السعة تقل</b> ← " + N + "الشحنة تقل</b>" : "";
    $("she").innerHTML = near ? N + "المسافة تقل</b> ← " + U + "السعة تزداد</b> ← " + U + "الشحنة تزداد</b>" : far ? U + "المسافة تزداد</b> ← " + N + "السعة تقل</b> ← " + N + "الشحنة تقل</b>" : "";
  }
  S = { s: 0, d: 2.5, on: false }; ctl(); draw();
  $("box").innerHTML = '<p><b class="n">الحل</b></p><p>البطارية متصلة، ففرق الجهد ' + m("Δ<i>V</i>") + " ثابت.</p>" + eq("<i>C</i>", fr("<i>ε</i><sub>0</sub>&nbsp;<i>A</i>", "<i>d</i>")) + eq("<i>q</i>", "<i>C</i>&nbsp;Δ<i>V</i>") +
    '<div class="st"><p><b>إزاحة الصفيحة B نحو الأسفل</b></p><p>المساحة المشتركة تقل، فتقل السعة، <b>فتقل الشحنة</b>.</p></div><div class="st"><p><b>إزاحة الصفيحة B نحو اليسار</b></p><p>المسافة ' + m("<i>d</i>") + " تقل، فتزداد السعة، <b>فتزداد الشحنة</b>.</p></div>";
})();
