/* الوحدة 5: المساحة تحت منحنى التيار والزمن. يضغط الطالب على كل جزء فتظهر مساحته، ومجموعها هو الشحنة الكلية */
(function () {
  function $(i) { return document.getElementById(i); }
  function m(s) { return '<span class="m">' + s + "</span>"; }
  var NS = "http://www.w3.org/2000/svg", s = $("ag"), ON = [], H = '<span class="fr"><span>1</span><span>2</span></span>';
  function X(t) { return 46 + t * 56; }
  function Y(i) { return 214 - i * 43; }
  function pts(a) { return a.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" "); }
  function el(k, a, x) { var e = document.createElementNS(NS, k); for (var i in a) e.setAttribute(i, a[i]); if (x != null) e.textContent = x; s.appendChild(e); return e; }
  function txt(x, y, z, t, c, a) { return el("text", { x: x, y: y, "font-size": z, "font-weight": 700, "text-anchor": a || "middle", fill: c || "#16241e", stroke: "#fff", "stroke-width": c ? 3 : 0, "paint-order": "stroke", "pointer-events": "none" }, t); }
  var P = [
    { n: "المستطيل", p: [[0, 0], [0, 2], [5, 2], [5, 0]], f: "#9ed8ec", c: "#17647f", at: [2.5, 0.95], w: "الطول × العرض", e: "5 × 2", v: 10 },
    { n: "المستطيل", p: [[3, 2], [3, 4], [4, 4], [4, 2]], f: "#c9a2dd", c: "#6a2f86", at: [3.5, 2.95], w: "الطول × العرض", e: "1 × 2", v: 2 },
    { n: "المثلث", p: [[2, 2], [3, 4], [3, 2]], f: "#f4a58f", c: "#a03a1f", at: [2.69, 2.5], w: "نصف القاعدة × الارتفاع", e: H + " × 1 × 2", v: 1 },
    { n: "المثلث", p: [[4, 2], [4, 4], [5, 2]], f: "#f7d766", c: "#7a5a00", at: [4.31, 2.5], w: "نصف القاعدة × الارتفاع", e: H + " × 1 × 2", v: 1 }
  ];
  function draw() {
    s.innerHTML = "";
    P.forEach(function (q, i) { var e = el("polygon", { points: pts(q.p), fill: q.f, stroke: q.c, "stroke-width": 1.2, style: "cursor:pointer" }); e.addEventListener("click", function () { tap(i); }); });
    for (var i = 1; i < 6; i++) { el("line", { x1: X(i), x2: X(i), y1: Y(0), y2: Y(4), stroke: "#7d8a83", "stroke-dasharray": "5 4", "pointer-events": "none" }); txt(X(i), Y(0) + 19, 15, i); }
    [2, 4].forEach(function (i) { el("line", { x1: X(0), x2: X(5), y1: Y(i), y2: Y(i), stroke: "#7d8a83", "stroke-dasharray": "5 4", "pointer-events": "none" }); txt(X(0) - 9, Y(i) + 5, 15, i, null, "end"); });
    el("path", { d: "M" + X(0) + " 22V" + Y(0) + "H350", fill: "none", stroke: "#16241e", "stroke-width": 2 });
    el("path", { d: "M" + X(0) + " 14l-5 10h10zM358 " + Y(0) + "l-10-5v10z", fill: "#16241e" });
    [[X(0) + 10, 21, "i", " (A)", "start"], [352, Y(0) + 40, "t", " (s)", "end"]].forEach(function (a) { var e = txt(a[0], a[1], 15, "", null, a[4]), z = document.createElementNS(NS, "tspan"); z.setAttribute("font-style", "italic"); z.textContent = a[2]; e.appendChild(z); e.appendChild(document.createTextNode(a[3])); });
    el("polyline", { points: pts([[0, 2], [2, 2], [3, 4], [4, 4], [5, 2]]), fill: "none", stroke: "#1b4535", "stroke-width": 3, "stroke-linejoin": "round", "pointer-events": "none" });
    P.forEach(function (q, i) { txt(X(q.at[0]), Y(q.at[1]) + 5, ON[i] ? 19 : 15, ON[i] ? q.v : "(" + (i + 1) + ")", q.c); });
  }
  function tap(i) { ON[i] = 1; show(); }
  function show() {
    draw();
    $("parts").innerHTML = P.map(function (q, i) {
      return '<button type="button" data-i="' + i + '" style="border-color:' + q.c + '"><i style="background:' + q.f + ";color:" + q.c + '">' + (i + 1) + "</i>" +
        (ON[i] ? "<span>" + q.w + "</span><b>" + m(q.e + " = " + q.v) + "</b>" : "<span>مساحة " + q.n + "</span><b>اضغط هنا</b>") + "</button>";
    }).join("");
    [].forEach.call($("parts").children, function (b) { b.onclick = function () { tap(+b.dataset.i); }; });
    var all = P.every(function (q, i) { return ON[i]; });
    $("end").innerHTML = all ? "<p><b>المساحة تحت المنحنى</b></p>" + '<div class="eq"><span>10 + 2 + 1 + 1</span><span>=</span><span>14</span></div><p class="st"><b>المساحة تحت المنحنى هي الشحنة الكلية:</b></p><div class="eq"><span><i>q</i></span><span>=</span><span class="res">14 C</span></div><button class="lnk" id="ag2">أعد المسألة من البداية</button>' : "";
    $("end").hidden = !all;
    if (all) $("ag2").onclick = function () { ON = []; show(); $("lab").scrollIntoView({ behavior: "smooth" }); };
  }
  show();
})();
