/* الوحدة 5: الشحنة الكلية من المساحة تحت منحنى التيار والزمن */
window.EGC = function (h) {
  var m = h.m, eq = h.eq, res = h.res, fr = h.fr, NS = "http://www.w3.org/2000/svg", s = document.getElementById("ag");
  function X(t) { return 46 + t * 56; }
  function Y(i) { return 214 - i * 43; }
  function el(k, a, p, x) { var e = document.createElementNS(NS, k); for (var i in a) e.setAttribute(i, a[i]); if (x != null) e.textContent = x; (p || s).appendChild(e); return e; }
  function pts(a) { return a.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" "); }
  /* الأجزاء: الشكل، اللون، لون الحد، موضع الكتابة، القاعدة [من، إلى، عند]، الارتفاع [من، إلى، عند]، المساحة */
  var P = [
    { p: [[0, 0], [0, 2], [5, 2], [5, 0]], f: "#9ed8ec", c: "#17647f", at: [2.5, 0.95], b: [0, 5, 0], h: [0, 2, 0], v: 10 },
    { p: [[3, 2], [3, 4], [4, 4], [4, 2]], f: "#c9a2dd", c: "#6a2f86", at: [3.5, 2.95], b: [3, 4, 2], h: [2, 4, 3], v: 2 },
    { p: [[2, 2], [3, 4], [3, 2]], f: "#f4a58f", c: "#a03a1f", at: [2.69, 2.5], b: [2, 3, 2], h: [2, 4, 3], v: 1 },
    { p: [[4, 2], [4, 4], [5, 2]], f: "#f7d766", c: "#7a5a00", at: [4.31, 2.5], b: [4, 5, 2], h: [2, 4, 4], v: 1 }
  ], T = { "font-weight": 700, "text-anchor": "middle", fill: "#16241e" };
  function txt(x, y, z, t, c, a) { return el("text", { x: x, y: y, "font-size": z, "font-weight": 700, "text-anchor": a || "middle", fill: c || "#16241e", stroke: "#fff", "stroke-width": c ? 3 : 0, "paint-order": "stroke" }, s, t); }
  function draw(n, act) {
    s.innerHTML = "";
    P.forEach(function (q, i) { if (i < n || i === act) el("polygon", { points: pts(q.p), fill: q.f, "fill-opacity": i < n ? 1 : 0.55, stroke: q.c, "stroke-width": i === act ? 2 : 1 }); });
    for (var i = 1; i < 6; i++) { el("line", { x1: X(i), x2: X(i), y1: Y(0), y2: Y(4), stroke: "#7d8a83", "stroke-dasharray": "5 4" }); txt(X(i), Y(0) + 19, 15, i); }
    el("line", { x1: X(0), x2: X(5), y1: Y(4), y2: Y(4), stroke: "#7d8a83", "stroke-dasharray": "5 4" });
    if (n || act != null) el("line", { x1: X(2), x2: X(5), y1: Y(2), y2: Y(2), stroke: "#7d8a83", "stroke-dasharray": "5 4" });
    [2, 4].forEach(function (i) { txt(X(0) - 9, Y(i) + 5, 15, i, null, "end"); });
    el("path", { d: "M" + X(0) + " 22V" + Y(0) + "H350", fill: "none", stroke: "#16241e", "stroke-width": 2 });
    el("path", { d: "M" + X(0) + " 14l-5 10h10zM358 " + Y(0) + "l-10-5v10z", fill: "#16241e" });
    var a = txt(X(0) + 10, 21, 15, "", null, "start"); el("tspan", { "font-style": "italic" }, a, "i"); el("tspan", {}, a, " (A)");
    a = txt(352, Y(0) + 40, 15, "", null, "end"); el("tspan", { "font-style": "italic" }, a, "t"); el("tspan", {}, a, " (s)");
    el("polyline", { points: pts([[0, 2], [2, 2], [3, 4], [4, 4], [5, 2]]), fill: "none", stroke: "#1b4535", "stroke-width": 3, "stroke-linejoin": "round" });
    P.forEach(function (q, i) {
      if (i < n) txt(X(q.at[0]), Y(q.at[1]) + 5, i ? 15 : 18, q.v + " C", q.c);
      else if (i === act) txt(X(q.at[0]), Y(q.at[1]) + 5, 15, "(" + (i + 1) + ")", q.c);
    });
  }
  function on(t, k) {
    draw(Math.max(0, Math.min(4, k - 1)), k >= 1 && k <= 4 ? k - 1 : null);
    document.getElementById("sum").innerHTML = k < 2 ? "" : '<span class="m"><i>q</i> = ' + P.slice(0, k - 1).map(function (q) { return '<b style="background:' + q.f + '">' + q.v + "</b>"; }).join(" + ") + (k > 5 ? " = <b class=\"tot\">14 C</b>" : k < 5 ? " + …" : "") + "</span>";
  }
  function rect(n, b, hh, v, x) { return "<p>مساحة المستطيل " + m("(" + n + ")") + " = الطول × العرض</p>" + (x || "") + eq(m("<i>q</i><sub>" + n + "</sub>"), b + " × " + hh, res(v + " C")); }
  function tri(n) { return "<p>مساحة المثلث " + m("(" + n + ")") + " = نصف القاعدة × الارتفاع</p>" + eq('<span class="ar">الارتفاع</span>', "4 − 2", "2 A") + eq(m("<i>q</i><sub>" + n + "</sub>"), fr("1", "2") + " × 1 × 2", res("1 C")); }
  return { on: on, q: [{ no: 1, tab: "1", t: "نقسّم الشكل إلى أجزاء، ونحسب مساحة كل جزء.", end: "انتهت المسألة.", s: [
    { q: "ماذا تمثّل المساحة تحت منحنى التيار والزمن؟", o: ["الشحنة الكلية " + m("<i>q</i>"), "شدة التيار المتوسط", "المقاومة " + m("<i>R</i>"), "فرق الجهد " + m("Δ<i>V</i>")],
      w: '<div class="eq"><span><i>q</i></span><span>=</span><span>∫ <i>i</i> d<i>t</i></span></div><p>الشحنة الكلية المارة خلال زمن محدد = المساحة تحت منحنى (التيار والزمن).</p>' },
    { q: "ما مساحة المستطيل " + m("(1)") + "؟", o: ["10 C", "7 C", "5 C", "20 C"].map(m), w: rect(1, 5, 2, 10) },
    { q: "ما مساحة المستطيل " + m("(2)") + "؟", o: ["2 C", "4 C", "1 C", "8 C"].map(m), w: rect(2, 1, 2, 2, '<p>الارتفاع من ' + m("2 A") + " إلى " + m("4 A") + ":</p>" + eq('<span class="ar">الارتفاع</span>', "4 − 2", "2 A")) },
    { q: "ما مساحة المثلث " + m("(3)") + "؟", o: ["1 C", "2 C", "4 C", "0.5 C"].map(m), w: tri(3) },
    { q: "ما مساحة المثلث " + m("(4)") + "؟", o: ["1 C", "2 C", "4 C", "0.5 C"].map(m), w: tri(4) },
    { q: "ما الشحنة الكلية المارة خلال " + m("5 s") + "؟", o: ["14 C", "20 C", "4 C", "2 C"].map(m), w: eq("<i>q</i>", "<i>q</i><sub>1</sub> + <i>q</i><sub>2</sub> + <i>q</i><sub>3</sub> + <i>q</i><sub>4</sub>") + eq("<i>q</i>", "10 + 2 + 1 + 1") + eq("<i>q</i>", res("14 C")) }
  ] }] };
};
