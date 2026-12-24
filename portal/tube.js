/* الوحدة 5: الأسطوانة الجوفاء. A = π r² الخارجي − π r² الداخلي، وR تتناسب عكسيًا مع A */
(function () {
  function $(i) { return document.getElementById(i); }
  var NS = "http://www.w3.org/2000/svg", svg = $("v"), RO = 3, U = 30, F = "#8fd6ea", C = "#17647f", OUT = "#2f7d9c", IN = "#b83a2b";
  function el(t, a, tx) { var e = document.createElementNS(NS, t); for (var i in a) e.setAttribute(i, a[i]); if (tx != null) e.textContent = tx; svg.appendChild(e); return e; }
  function txt(x, y, s, a) { var z = { x: x, y: y, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: "#16241e" }, i; for (i in a || {}) z[i] = a[i]; return el("text", z, s); }
  function ring(x, y, a, b, f) { el("circle", { cx: x, cy: y, r: a, fill: f, stroke: C, "stroke-width": 1.8 }); if (b) el("circle", { cx: x, cy: y, r: b, fill: "#fff", stroke: C, "stroke-width": 1.8 }); }
  function draw() {
    var r = +$("s").value, A = RO * RO - r * r, x = 112, y = 98, k = 25 / RO, b = r * U, a;
    svg.innerHTML = "";
    /* الأسطوانة: الوجه الأمامي حلقة، وخلفه الجسم */
    el("path", { d: "M" + x + " 8H262A34 90 0 0 1 262 188H" + x + "z", fill: "#bfe7f2", stroke: C, "stroke-width": 1.8 });
    ring(x, y, RO * U, b, F);
    el("path", { d: "M" + x + " " + y + "H" + (x + RO * U), stroke: OUT, "stroke-width": 2.6 }); el("path", { d: "M" + (x + RO * U) + " " + y + "l-10-5v10z", fill: OUT });
    a = b * 0.7071; el("path", { d: "M" + x + " " + y + "L" + (x - a) + " " + (y - a), stroke: IN, "stroke-width": 2.6 }); el("circle", { cx: x - a, cy: y - a, r: 4, fill: IN }); el("circle", { cx: x, cy: y, r: 3.4, fill: "#16241e" });
    function lab(px, py, s, c) { var t = txt(px, py, "", { fill: c, "font-size": 15, stroke: "#fff", "stroke-width": 4, "paint-order": "stroke", direction: "rtl", "text-anchor": "middle" }); t.textContent = s; }
    lab(250, 94, "نصف القطر", OUT); lab(250, 114, "الخارجي", OUT); lab(94, 211, "نصف القطر الداخلي", IN);
    el("path", { d: "M" + (x - a - 1) + " " + (y - a + 6) + "L70 195", stroke: IN, "stroke-width": 1.2, "stroke-dasharray": "4 4" });
    /* الخارجية − الداخلية = A */
    ring(60, 250, 25, 0, F); txt(120, 257, "−", { "font-size": 26 }); ring(182, 250, r * k, 0, "#f3c3b9"); txt(244, 257, "=", { "font-size": 26 }); ring(304, 250, 25, r * k, F);
    txt(60, 294, "الخارجية", { direction: "rtl" }); txt(182, 294, "الداخلية", { direction: "rtl" }); txt(304, 294, "A", { "font-style": "italic", "font-size": 17 });
    function row(n, w, col, t) { return '<div class="mw"><span>' + n + '</span><u><i style="width:' + (100 * w).toFixed(1) + "%;background:" + col + '"></i></u><b></b><em style="color:' + col + '">' + t + "</em></div>"; }
    var d = r > 1.55 ? 1 : r < 1.45 ? -1 : 0, w = ["▼ تقل", "", "▲ تزيد"];
    $("mt").innerHTML = row('المساحة <span class="m"><i>A</i></span>', A / 8.75, "#2f7d9c", w[1 - d]) + row('المقاومة <span class="m"><i>R</i></span>', 2.75 / A, "#c8693c", w[1 + d]);
  }
  $("s").oninput = draw; draw();
  var s = [].slice.call(document.querySelectorAll(".stp")), b = $("nx"), n = 0;
  b.onclick = function () {
    if (n === s.length) { s.forEach(function (e) { e.hidden = true; }); n = 0; b.textContent = "الخطوة التالية"; b.className = "btn"; $("prob").scrollIntoView({ behavior: "smooth" }); return; }
    s[n++].hidden = false;
    if (n === s.length) { b.textContent = "أعد الحل من البداية"; b.className = "btn alt"; }
    b.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
})();
