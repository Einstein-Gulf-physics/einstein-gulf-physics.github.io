/* منحنى الموقع والزمن: 0-2 s سرعة ثابتة 0.50، ثم تسارع ثابت حتى تصبح السرعة 1.14 عند 9 s (إجابات الوزارة) */
(function () {
  function $(i) { return document.getElementById(i); }
  function m(s) { return '<span class="m">' + s + "</span>"; }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eq() { return '<div class="eq"><span>' + [].join.call(arguments, "</span><span>=</span><span>") + "</span></div>"; }
  var NS = "http://www.w3.org/2000/svg", svg = $("v"), still = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  var V0 = 0.5, V9 = 4 / 3.5, A = (V9 - V0) / 7, END = 10;
  function pos(t) { var s = t - 2; return t <= 2 ? V0 * t : 1 + V0 * s + A * s * s / 2; }
  function vel(t) { return t <= 2 ? V0 : V0 + A * (t - 2); }
  function el(t, a, p, tx) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (tx != null) e.textContent = tx; (p || svg).appendChild(e); return e; }
  function tx(x, y, s, a, p) { var z = { x: x, y: y, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#16241e" }; for (var k in a || {}) z[k] = a[k]; return el("text", z, p, s); }
  function iu(x, y, q, u, a) { var e = tx(x, y, "", a); el("tspan", { "font-style": "italic" }, e, q); el("tspan", {}, e, " (" + u + ")"); return e; }
  var L = 40, R = 340, T = 100, B = 372, i, T6 = 6, now = T6, raf = 0, step = 0, C1 = "#22688a", C2 = "#b4500f", RED = "#a11616", GR = "#1b4535";
  function X(t) { return L + (R - L) * t / 12; }
  function Y(p) { return B - (B - T) * p / 8; }
  function K(p) { return 26 + 284 * p / 8; }

  /* الجسم على خط مستقيم */
  el("rect", { x: 0, y: 0, width: 360, height: 62, fill: "#e4eff1" });
  el("path", { d: "M12 38H350", stroke: "#4c5a53", "stroke-width": 3 });
  for (i = 0; i <= 8; i++) { el("path", { d: "M" + K(i) + " 38v6", stroke: "#4c5a53", "stroke-width": 1.6 }); tx(K(i), 56, i, { "font-size": 12 }); }
  iu(340, 56, "x", "m", { "font-size": 11.5 });
  var car = el("g", {}); el("path", { d: "M-15 31v-9h6l4-8h9l5 8h6v9z", fill: "#c22a5b", stroke: "#8d1a40", "stroke-linejoin": "round" }, car); el("path", { d: "M-4 21l3-5h4l3 5z", fill: "#fff" }, car);
  [-8, 8].forEach(function (x) { el("circle", { cx: x, cy: 32, r: 5, fill: "#2e3b35", stroke: "#fff", "stroke-width": 1.4 }, car); });
  /* الشبكة: كل مربع صغير 0.5 */
  el("rect", { x: L, y: T, width: R - L, height: B - T, fill: "#fff" });
  for (i = 0; i <= 24; i++) el("path", { d: "M" + X(i / 2) + " " + T + "V" + B, stroke: i % 4 ? i % 2 ? "#edf1ee" : "#dfe6e1" : "#b9c6be", "stroke-width": 1 });
  for (i = 0; i <= 16; i++) el("path", { d: "M" + L + " " + Y(i / 2) + "H" + R, stroke: i % 2 ? "#edf1ee" : "#b9c6be", "stroke-width": 1 });
  el("path", { d: "M" + L + " " + T + "V" + B + "H" + R, fill: "none", stroke: "#16241e", "stroke-width": 2.4 });
  for (i = 0; i <= 8; i++) tx(L - 7, Y(i) + 4.5, i + ".0", { "text-anchor": "end", "font-size": 12.5 });
  for (i = 0; i <= 12; i += 2) tx(X(i), B + 17, i + ".0", { "font-size": 12.5 });
  iu(L + 2, T - 12, "x", "m", { "font-size": 14 }); iu((L + R) / 2, B + 35, "t", "s", { "font-size": 14 });
  var d = "M" + X(0) + " " + Y(0) + "L" + X(2) + " " + Y(1);
  for (i = 21; i <= END * 10; i++) d += "L" + X(i / 10).toFixed(2) + " " + Y(pos(i / 10)).toFixed(2);
  var gA = el("g", {}); /* أسهم النقطتين */
  el("path", { d: d, fill: "none", stroke: GR, "stroke-width": 3.6, "stroke-linejoin": "round", "stroke-linecap": "round" });
  var tg = el("path", { stroke: RED, "stroke-width": 3, "stroke-linecap": "round" });
  var nm = el("g", {}), hal = { "text-anchor": "start", fill: RED, stroke: "#fff", "stroke-width": 4, "paint-order": "stroke" };
  tx(0, 0, "المماس", Object.assign({ "font-size": 15, "font-family": "Plex Arabic,Arimo" }, hal), nm); tx(1, 14, "Tangent", Object.assign({}, hal, { "font-size": 12 }), nm);
  var pt = el("g", { id: "pt" }); el("circle", { r: 26, fill: "transparent" }, pt); el("circle", { r: 7.5, fill: RED, stroke: "#fff", "stroke-width": 2.4 }, pt);

  var gP = el("g", { "pointer-events": "none" });

  function tan(t) { /* المماس داخل حدود الرسم */
    var v = vel(t), x = pos(t), a = Math.max(0, t - x / v, t - 4), b = Math.min(12, t + (8 - x) / v, t + 3);
    if (t <= 2) { a = 0; b = Math.min(5, b); }
    nm.setAttribute("transform", "translate(" + (X(b) + 5).toFixed(2) + "," + (Y(x + v * (b - t)) + 14).toFixed(2) + ")"); /* اسم المماس عند طرفه */
    return "M" + X(a).toFixed(2) + " " + Y(x + v * (a - t)).toFixed(2) + "L" + X(b).toFixed(2) + " " + Y(x + v * (b - t)).toFixed(2);
  }
  function draw() {
    var x = pos(now), n1 = Math.round(now * 10) / 10; /* الأرقام المعروضة كلها عند الزمن المعروض نفسه */
    car.setAttribute("transform", "translate(" + K(x) + ",0)");
    pt.setAttribute("transform", "translate(" + X(now) + "," + Y(x) + ")");
    tg.setAttribute("d", tan(now));
    $("ts").value = now;
    $("now").innerHTML = "<div>الزمن<small class=\"en\">Time</small>" + m("<i>t</i> = " + n1.toFixed(1) + " s") + "</div><div>الموقع<small class=\"en\">Position</small>" + m("<i>x</i> = " + pos(n1).toFixed(2) + " m") + '</div><div class="sl">ميل المماس<small>= السرعة المتجهة</small><small class="en">Slope = velocity</small>' + m("<i>v</i><sub>x</sub> = " + vel(n1).toFixed(2) + " m/s") + "</div>";
    $("go").innerHTML = raf && $("lg").hidden ? 'توقّف <span class="en" style="display:inline">Stop</span>' : 'ابدأ الحركة <span class="en" style="display:inline">Start the motion</span>';
  }
  /* نقطتان وأسهمهما إلى المحورين */
  function head(x, y, dx, dy, c) { var a = dx ? "M" + x + " " + y + "l" + 9 * dx + " -4.5v9z" : "M" + x + " " + y + "l-4.5 " + -9 * dy + "h9z"; el("path", { d: a, fill: c }, gA); }
  function tag(x, y, q, n, s, c, an) { var e = tx(x, y, "", { fill: c, "font-size": 13, "text-anchor": an || "start", stroke: "#fff", "stroke-width": 4, "paint-order": "stroke" }, gP); el("tspan", { "font-style": "italic" }, e, q); el("tspan", { "font-size": "72%", dy: 3 }, e, n); el("tspan", { dy: -3 }, e, " = " + s); }
  function marks(L2) { /* [t, x, tLabel, xLabel] لكل نقطة */
    gA.innerHTML = gP.innerHTML = "";
    (L2 || []).forEach(function (p, n) {
      var c = n ? C2 : C1, px = X(p[0]), py = Y(p[1]);
      if (p[0] > 0) { el("path", { d: "M" + px + " " + py + "H" + (L + 9), stroke: c, "stroke-width": 1.9, "stroke-dasharray": "6 4" }, gA); head(L + 1, py, 1, 0, c); tag(L + (px - L < 70 ? 6 : 12), py - (px - L < 70 ? 11 : 6), "x", n + 1, p[3], c); }
      if (p[1] > 0) { el("path", { d: "M" + px + " " + py + "V" + (B - 9), stroke: c, "stroke-width": 1.9, "stroke-dasharray": "6 4" }, gA); head(px, B - 1, 0, 1, c); tag(px + 5, B - 14, "t", n + 1, p[2], c); }
      el("circle", { cx: px, cy: py, r: 6, fill: c, stroke: "#fff", "stroke-width": 2 }, gP);
    });
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  function free() { marks(); $("lg").hidden = true; }
  function to(t) { /* انتقال النقطة على المنحنى */
    stop(); var a = now, t0 = null; if (still || a === t) { now = t; draw(); return; }
    raf = requestAnimationFrame(function s(q) { if (t0 === null) t0 = q; var u = Math.min(1, (q - t0) / 700); now = a + (t - a) * u * u * (3 - 2 * u); if (u < 1) raf = requestAnimationFrame(s); else { raf = 0; now = t; } draw(); });
  }
  $("go").onclick = function () {
    if (raf && $("lg").hidden) { stop(); now = Math.round(now * 10) / 10; draw(); return; }
    stop(); free(); now = 0; var t0 = null;
    raf = requestAnimationFrame(function s(q) { if (t0 === null) t0 = q; now = Math.min(END, (q - t0) / 1000); if (now < END) raf = requestAnimationFrame(s); else raf = 0; draw(); });
    draw();
  };
  function set(t) { stop(); free(); now = Math.max(0, Math.min(END, Math.round(t * 10) / 10)); draw(); }
  $("ts").oninput = function () { set(+this.value); };
  var hold = null;
  function at(e) { var r = svg.getBoundingClientRect(); return ((e.clientX - r.left) * 360 / r.width - L) * 12 / (R - L); }
  pt.addEventListener("pointerdown", function (e) { if (raf) set(now); hold = at(e) - now; try { pt.setPointerCapture(e.pointerId); } catch (x) {} });
  pt.addEventListener("pointermove", function (e) { if (hold !== null) set(at(e) - hold); });
  ["pointerup", "pointercancel"].forEach(function (n) { pt.addEventListener(n, function () { hold = null; }); });
  pt.addEventListener("touchstart", function (e) { e.preventDefault(); }, { passive: false });

  /* الحل */
  function s2(a, b) { return "<p>" + a + '<span class="e2 en">' + b + "</span></p>"; }
  function p(n, s) { return '<span class="p' + n + '">' + s + "</span>"; }
  function leg(q, a, u, b, w) { return ["1", "2"].map(function (n, i) { return "<div>" + m(p(n, "<i>t</i><sub>" + n + "</sub> = " + a[i] + " s")) + " &nbsp; " + m(p(n, "<i>" + q + "</i><sub>" + n + "</sub> = " + b[i] + " " + u)) + "</div>"; }).join(""); }
  var vx = "<i>v</i><sub>x</sub>", ax = "<i>a</i><sub>x</sub>", D = "Δ";
  var SL = eq(vx, fr(D + "<i>x</i>", D + "<i>t</i>"), fr("<i>x</i><sub>2</sub> − <i>x</i><sub>1</sub>", "<i>t</i><sub>2</sub> − <i>t</i><sub>1</sub>"));
  var ST = [
    { t: 2, k: [[0, 0], [2, 1, "2.0", "1.0"]], g: leg("x", ["0.0", "2.0"], "m", ["0.0", "1.0"]), a: "احسب السرعة المتجهة الثابتة التي بدأ بها الجسم حركته.", e: "Calculate the constant velocity of the object when it started to move.",
      h: s2("الخط مستقيم من " + m("0.0 s") + " إلى " + m("2.0 s") + "، وميله هو السرعة المتجهة الثابتة.", "The graph is a straight line from 0.0 s to 2.0 s. Its slope is the constant velocity.") + SL + eq(vx, fr(p(2, "1.0") + " − " + p(1, "0.0"), p(2, "2.0") + " − " + p(1, "0.0"))) + eq(vx, '<span class="res">0.50 m/s</span>') },
    { t: 9, k: [[5.5, 2.75, "5.5", "2.75"], [9, 6.75, "9.0", "6.75"]], g: leg("x", ["5.5", "9.0"], "m", ["2.75", "6.75"]), a: "احسب السرعة المتجهة للجسم عندما " + m("<i>t</i> = 9.0 s") + ".", e: "Calculate the velocity of the object at t = 9.0 s.",
      h: s2("نرسم مماسًا للمنحنى عند " + m("<i>t</i> = 9.0 s") + "، ونختار نقطتين على المماس، ونحسب ميله.", "Draw a tangent to the curve at t = 9.0 s, choose two points on the tangent, and find its slope.") + SL + eq(vx, fr(p(2, "6.75") + " − " + p(1, "2.75"), p(2, "9.0") + " − " + p(1, "5.5"))) + eq(vx, '<span class="res">1.14 m/s</span>') },
    { t: 9, k: null, g: leg("v", ["2.0", "9.0"], "m/s", ["0.50", "1.14"]), a: "احسب العجلة (التسارع) الثابتة لحركة الجسم.", e: "Calculate the constant acceleration of the object.",
      h: s2("بدأ التسارع عند " + m("<i>t</i> = 2.0 s") + " وكانت السرعة المتجهة للجسم " + m("0.50 m/s") + "، وعند " + m("<i>t</i> = 9.0 s") + " أصبحت " + m("1.14 m/s") + ".", "The acceleration began at t = 2.0 s, when the velocity was 0.50 m/s. At t = 9.0 s the velocity was 1.14 m/s.") + eq(ax, fr(D + "<i>v</i>", D + "<i>t</i>"), fr("<i>v</i><sub>2</sub> − <i>v</i><sub>1</sub>", "<i>t</i><sub>2</sub> − <i>t</i><sub>1</sub>")) + eq(ax, fr(p(2, "1.14") + " − " + p(1, "0.50"), p(2, "9.0") + " − " + p(1, "2.0"))) + eq(ax, '<span class="res">0.09 m/s<sup>2</sup></span>') }
  ];
  function show(n) {
    var s = ST[n]; to(s.t);
    if (s.k) marks(s.k); else { marks(); [[2, C1, "0.50"], [9, C2, "1.14"]].forEach(function (q, i) { var x = X(q[0]), y = Y(pos(q[0])); el("circle", { cx: x, cy: y, r: 6, fill: q[1], stroke: "#fff", "stroke-width": 2 }, gP); tag(x + (i ? -12 : 8), y + (i ? -8 : 20), "v", i + 1, q[2] + " m/s", q[1], i ? "end" : "start"); }); }
    $("lg").hidden = false; $("lg").innerHTML = s.g;
  }
  function box() {
    var o = '<p style="font-size:18px"><b class="n" style="color:var(--g)">الحل خطوة بخطوة <span class="en">Solution</span></b></p>';
    for (var i = 0; i < step; i++) o += '<div class="st"><p><b class="n">' + (i + 1) + ". " + ST[i].a + '</b><span class="e2 en">' + ST[i].e + "</span></p>" + ST[i].h + "</div>";
    o += step < ST.length ? '<button class="btn" id="nx">' + (step ? 'الخطوة التالية <span class="en">Next step</span>' : 'ابدأ الحل <span class="en">Start</span>') + "</button>" : '<button class="lnk" id="nx">أعد الحل من البداية <span class="en">Restart</span></button>';
    $("box").innerHTML = o;
    $("nx").onclick = function () { if (step < ST.length) { step++; show(step - 1); } else { step = 0; free(); to(T6); } box(); };
  }
  draw(); box();
})();
