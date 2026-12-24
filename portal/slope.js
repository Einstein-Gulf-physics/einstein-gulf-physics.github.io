/* الوحدة 5: سلكان x وy من النحاس. الميل = tan θ = ρ/A، وθ مع المحور الأفقي */
(function () {
  function $(i) { return document.getElementById(i); }
  var NS = "http://www.w3.org/2000/svg", svg = $("v"), X = 46, Y = 256, CX = "#c8693c", CY = "#2f7d9c", K = "#16241e", on = "";
  function el(t, a, tx) { var e = document.createElementNS(NS, t); for (var i in a) e.setAttribute(i, a[i]); if (tx != null) e.textContent = tx; svg.appendChild(e); return e; }
  function P(r, d) { d *= Math.PI / 180; return (X + r * Math.cos(d)).toFixed(1) + " " + (Y - r * Math.sin(d)).toFixed(1); }
  function txt(r, d, s, c, z) { var p = P(r, d).split(" "); el("text", { x: p[0], y: +p[1] + 6, "text-anchor": "middle", "font-size": z || 17, "font-weight": 700, fill: c || K, stroke: "#fff", "stroke-width": 4, "paint-order": "stroke" }, s); }
  function arc(r, a, b, c, w) { el("path", { d: "M" + P(r, a) + "A" + r + " " + r + " 0 0 0 " + P(r, b), fill: "none", stroke: c || K, "stroke-width": w || 1.8 }); }
  function wedge(r, b, c) { el("path", { d: "M" + X + " " + Y + "L" + P(r, 0) + "A" + r + " " + r + " 0 0 0 " + P(r, b) + "z", fill: c, opacity: 0.22 }); }
  function draw() {
    svg.innerHTML = "";
    if (on === "x") wedge(150, 45, CX); if (on === "y") wedge(150, 30, CY);
    el("path", { d: "M" + X + " " + Y + "V30M" + X + " " + Y + "H338", stroke: K, "stroke-width": 2.4, fill: "none" });
    el("path", { d: "M" + X + " 20l-6 12h12zM348 " + Y + "l-12-6v12z", fill: K });
    el("path", { d: "M" + X + " " + Y + "L" + P(290, 45), stroke: CX, "stroke-width": on === "x" ? 5 : 3, "stroke-linecap": "round" });
    el("path", { d: "M" + X + " " + Y + "L" + P(290, 30), stroke: CY, "stroke-width": on === "y" ? 5 : 3, "stroke-linecap": "round" });
    txt(306, 45, "x", CX, 21); txt(306, 30, "y", CY, 21);
    arc(74, 0, 30); txt(98, 14, "30°"); arc(104, 30, 45); txt(128, 37.5, "15°");
    if (on === "x") { arc(150, 0, 45, CX, 3); txt(182, 14, "45°", CX, 21); }
    if (on === "y") { arc(150, 0, 30, CY, 3); txt(182, 14, "30°", CY, 21); }
    el("text", { x: X + 14, y: 26, "font-size": 17, "font-weight": 700, fill: K }, "R (Ω)");
    el("text", { x: 346, y: 284, "text-anchor": "end", "font-size": 17, "font-weight": 700, fill: K }, "L (m)");
    $("kx").className = on === "x" ? "on" : ""; $("ky").className = on === "y" ? "on" : "";
  }
  function pick(k) { on = on === k ? "" : k; draw(); }
  $("kx").onclick = function () { pick("x"); }; $("ky").onclick = function () { pick("y"); };
  draw();
  var s = [].slice.call(document.querySelectorAll(".stp")), b = $("nx"), n = 0;
  b.onclick = function () {
    if (n === s.length) { s.forEach(function (e) { e.hidden = true; }); n = 0; on = ""; draw(); b.textContent = "الخطوة التالية"; b.className = "btn"; $("prob").scrollIntoView({ behavior: "smooth" }); return; }
    var e = s[n++]; e.hidden = false; on = e.getAttribute("data-k") || ""; draw();
    if (n === s.length) { b.textContent = "أعد الحل من البداية"; b.className = "btn alt"; }
    b.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
})();
