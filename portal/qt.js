/* الوحدة 5: ميل منحنى q-t يساوي i. النقطتان (2 s, 6 C) و(4 s, 12 C) → 3 A */
(function () {
  function $(i) { return document.getElementById(i); }
  var NS = "http://www.w3.org/2000/svg", K = "#16241e", C = ["#c8693c", "#2f7d9c"], L = "#b4436c", svg, on = "";
  function el(t, a, tx) { var e = document.createElementNS(NS, t); for (var i in a) e.setAttribute(i, a[i]); if (tx != null) e.textContent = tx; svg.appendChild(e); return e; }
  function txt(x, y, s, a) { var z = { x: x, y: y, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: K }, i; for (i in a || {}) z[i] = a[i]; return el("text", z, s); }
  function sub(x, y, s, n, c, z) { var t = txt(x, y, "", { fill: c, "font-size": z || 16 }), a = document.createElementNS(NS, "tspan"), b = document.createElementNS(NS, "tspan"); a.textContent = s; a.setAttribute("font-style", "italic"); b.textContent = n; b.setAttribute("dy", 4); b.setAttribute("font-size", (z || 16) * 0.7); t.appendChild(a); t.appendChild(b); }
  function axes(x, y, w, h) { el("path", { d: "M" + x + " " + (y - h) + "V" + y + "H" + (x + w), fill: "none", stroke: K, "stroke-width": 2.2 }); el("path", { d: "M" + x + " " + (y - h - 8) + "l-5 10h10zM" + (x + w + 8) + " " + y + "l-10-5v10z", fill: K }); }
  /* سهمان من النقطة إلى المحورين */
  function toAxes(x, y, x0, y0, c, w) {
    el("path", { d: "M" + x + " " + y + "H" + (x0 + 8) + "M" + x + " " + y + "V" + (y0 - 8), stroke: c, "stroke-width": w, "stroke-dasharray": "6 4", fill: "none" });
    el("path", { d: "M" + (x0 + 1) + " " + y + "l9-5v10zM" + x + " " + (y0 - 1) + "l-5-9h10z", fill: c });
  }
  function small(id, two) {
    svg = $(id); axes(34, 112, 116, 88);
    txt(34 + 24, 20, "q (C)", { "font-size": 13 }); txt(146, 132, "t (s)", { "font-size": 13 });
    if (two) { toAxes(66, 84, 34, 112, C[0], 1.8); toAxes(108, 48, 34, 112, C[1], 1.8); }
    el("path", { d: "M34 112L128 31", stroke: L, "stroke-width": 2.6 });
    if (two) { el("circle", { cx: 66, cy: 84, r: 4, fill: C[0] }); el("circle", { cx: 108, cy: 48, r: 4, fill: C[1] }); sub(18, 88, "q", 1, C[0], 15); sub(18, 52, "q", 2, C[1], 15); sub(66, 130, "t", 1, C[0], 15); sub(104, 130, "t", 2, C[1], 15); }
    else { el("path", { d: "M70 112A36 36 0 0 0 61.3 88.5", fill: "none", stroke: K, "stroke-width": 1.8 }); txt(84, 104, "θ", { "font-style": "italic", "font-size": 17 }); }
  }
  function X(t) { return 56 + 54 * t; } function Y(q) { return 262 - 14.8 * q; }
  function draw() {
    svg = $("v"); svg.innerHTML = ""; var i, k, p = [[2, 6], [4, 12]];
    for (i = 1; i <= 5; i++) { el("path", { d: "M" + X(i) + " " + Y(0) + "V" + Y(15) + "M" + X(0) + " " + Y(3 * i) + "H" + X(5), stroke: "#cfe3ea", "stroke-width": 1.2 }); }
    axes(X(0), Y(0), 282, 230);
    for (i = 1; i <= 5; i++) { txt(X(i), Y(0) + 20, i); txt(X(0) - 9, Y(3 * i) + 5, 3 * i, { "text-anchor": "end" }); }
    txt(X(0) + 28, 20, "q (C)", { "font-size": 17 }); txt(334, 306, "t (s)", { "font-size": 17 });
    for (k = 0; k < 2; k++) if (on.indexOf(k + 1) >= 0) toAxes(X(p[k][0]), Y(p[k][1]), X(0), Y(0), C[k], 2.6);
    el("path", { d: "M" + X(0) + " " + Y(0) + "L" + X(5) + " " + Y(15), stroke: L, "stroke-width": 3 });
    for (k = 0; k < 2; k++) {
      var o = on.indexOf(k + 1) >= 0; el("circle", { cx: X(p[k][0]), cy: Y(p[k][1]), r: o ? 7 : 5.5, fill: o ? C[k] : K });
      if (o) { sub(X(p[k][0]), Y(0) + 38, "t", k + 1, C[k], 17); sub(16, Y(p[k][1]) + 5, "q", k + 1, C[k], 17); }
      $("k" + (k + 1)).className = o ? "on" : "";
    }
  }
  small("g1", 0); small("g2", 1); draw();
  function pick(k) { on = on.indexOf(k) >= 0 ? on.replace(k, "") : on + k; draw(); }
  $("k1").onclick = function () { pick("1"); }; $("k2").onclick = function () { pick("2"); };
  var s = [].slice.call(document.querySelectorAll(".stp")), b = $("nx"), n = 0;
  b.onclick = function () {
    if (n === s.length) { s.forEach(function (e) { e.hidden = true; }); n = 0; on = ""; draw(); b.textContent = "الخطوة التالية"; b.className = "btn"; $("prob").scrollIntoView({ behavior: "smooth" }); return; }
    var e = s[n++]; e.hidden = false; on = e.getAttribute("data-k") || ""; draw();
    if (n === s.length) { b.textContent = "أعد الحل من البداية"; b.className = "btn alt"; }
    b.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
})();
