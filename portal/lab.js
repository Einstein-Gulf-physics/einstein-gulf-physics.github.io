(function () {
  var X0 = 46, X1 = 344, Y0 = 256, Y1 = 34;
  function m(s) { return '<span class="m">' + s + "</span>"; }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eq() { return '<div class="eq"><span>' + [].join.call(arguments, "</span><span>=</span><span>") + "</span></div>"; }
  function ar(s) { return '<span class="ar">' + s + "</span>"; }
  function n(v) { return String(parseFloat(v.toPrecision(6))); }
  var R = "<i>R</i>", L = "<i>L</i>", A = "<i>A</i>", V = "Δ<i>V</i>", I = "<i>i</i>", RO = "<i>ρ</i>", SL = ar("الميل");

  var Q = window.EGQ ? window.EGQ({ m: m, fr: fr, eq: eq, SL: SL }) : [
    { no: 5,
      text: "الجدول التالي يوضح العلاقة بين طول سلك (" + m(L) + ") ومقاومته (" + m(R) + ")، ومساحة مقطع السلك " + m("0.1 m<sup>2</sup>") + ". ارسم العلاقة البيانية، ثم أوجد المقاومة النوعية لمادة السلك، ومقاومة السلك الذي طوله " + m("25 m") + ".",
      x: { s: L, h: L + " (m)", u: "m", t: ["L", " (m)"], max: 35, maj: 5, min: 1 },
      y: { s: R, h: R + " (Ω)", u: "Ω", t: ["R", " (Ω)"], max: 20, maj: 5, min: 1 },
      snap: 5, rx: 0.5, ry: 0.5, yfirst: 1,
      series: [{ c: "var(--a)", k: 0.5, p: [[5, 2.5], [10, 5], [15, 7.5], [20, 10], [30, 15]] }],
      unit: "Ω/m", slope: ["0.5 Ω/m"],
      mcq: [{ q: "ماذا يمثّل ميل الخط البياني؟", o: [m(fr(RO, A)), m(RO + L), m(fr(A, RO)), m(RO)],
        why: eq(R, "(" + fr(RO, A) + ")&nbsp;" + L) + "<p>ما ضُرب في " + m(L) + " هو الميل.</p>" }],
      sol: [
        ["المقاومة النوعية", eq(SL, fr(RO, A)) + eq(RO, SL + "&nbsp;× " + A) + eq(A, "0.1 m<sup>2</sup>") + eq(RO, "0.5 × 0.1", '<span class="res">0.05 Ω·m</span>')],
        ["مقاومة السلك الذي طوله " + m("25 m"), "<p>من الرسم: نصعد من " + m("25 m") + " إلى الخط، ثم نتجه إلى محور " + m(R) + ".</p>" + eq(R, '<span class="res">12.5 Ω</span>'), 25]
      ] },
    { no: 6,
      text: "عُيّنت المقاومة لعدة أسلاك من معدن ما، طول كل منها " + m("12 m") + " ومختلفة في مساحة المقطع. ارسم العلاقة البيانية، ثم أوجد مقاومة سلك من نفس المادة وله نفس الطول ومساحة مقطعه " + m("0.0025 cm<sup>2</sup>") + "، والمقاومة النوعية لمادة السلك.",
      x: { s: "1/" + A, h: "1/" + A + " ×10<sup>6</sup> (m<sup>−2</sup>)", u: "×10<sup>6</sup> m<sup>−2</sup>", t: ["1/A", " ×10⁶ (m⁻²)"], max: 12, maj: 2, min: 0.5, e: 1 },
      y: { s: R, h: R + " (Ω)", u: "Ω", t: ["R", " (Ω)"], max: 40, maj: 10, min: 2 },
      snap: 1, rx: 0.1, ry: 0.5, yfirst: 1,
      series: [{ c: "var(--a)", k: 3, p: [[2, 6], [2.5, 7.5], [3.3, 10], [5, 15], [7.7, 23], [10, 30]] }],
      unit: "Ω·m²", slope: ["3 × 10<sup>−6</sup> Ω·m<sup>2</sup>"],
      mcq: [{ q: "ماذا يمثّل ميل الخط البياني؟", o: [m(RO + L), m(fr(RO, A)), m(RO), m(fr(L, RO))],
        why: eq(R, "(" + RO + L + ")&nbsp;" + fr("1", A)) + "<p>ما ضُرب في " + m("1/" + A) + " هو الميل.</p>" }],
      sol: [
        ["مقاومة السلك", "<p>نحوّل المساحة إلى " + m("m<sup>2</sup>") + ":</p>" + eq("1 cm<sup>2</sup>", "10<sup>−4</sup> m<sup>2</sup>") + eq(A, "0.0025 × 10<sup>−4</sup>", "2.5 × 10<sup>−7</sup> m<sup>2</sup>") + eq(fr("1", A), fr("1", "2.5 × 10<sup>−7</sup>"), "4 × 10<sup>6</sup> m<sup>−2</sup>") + "<p>من الرسم عند " + m("4 × 10<sup>6</sup>") + ":</p>" + eq(R, '<span class="res">12 Ω</span>'), 4],
        ["المقاومة النوعية", eq(SL, RO + L) + eq(RO, fr(SL, L)) + eq(RO, fr("3 × 10<sup>−6</sup>", "12"), '<span class="res">2.5 × 10<sup>−7</sup> Ω·m</span>')]
      ] },
    { no: 7,
      text: "سلك طوله " + m("1 m") + " ومساحة مقطعه " + m("0.1 cm<sup>2</sup>") + " أُدمج في دائرة كهربائية لتحقيق قانون أوم. ارسم العلاقة البيانية، ثم أوجد المقاومة الكهربائية للسلك، والمقاومة النوعية لمادة السلك.",
      x: { s: I, h: I + " (A)", u: "A", t: ["i", " (A)"], max: 0.6, maj: 0.1, min: 0.02 },
      y: { s: V, h: V + " (V)", u: "V", t: ["ΔV", " (V)"], max: 12, maj: 2, min: 0.5 },
      snap: 0.05, rx: 0.01, ry: 0.2, yfirst: 1,
      series: [{ c: "var(--a)", k: 20, p: [[0.1, 2], [0.2, 4], [0.3, 6], [0.4, 8], [0.5, 10]] }],
      unit: "Ω", slope: ["20 Ω"],
      mcq: [{ q: "ماذا يمثّل ميل الخط البياني؟", o: ["المقاومة " + m(R), "مقلوب المقاومة " + m(fr("1", R)), "المقاومة النوعية " + m(RO), "شدة التيار " + m(I)],
        why: eq(V, R + "&nbsp;" + I) + "<p>ما ضُرب في " + m(I) + " هو الميل.</p>" }],
      sol: [
        ["المقاومة الكهربائية", eq(SL, R) + eq(R, '<span class="res">20 Ω</span>')],
        ["المقاومة النوعية", "<p>نحوّل المساحة إلى " + m("m<sup>2</sup>") + ":</p>" + eq("1 cm<sup>2</sup>", "10<sup>−4</sup> m<sup>2</sup>") + eq(A, "0.1 × 10<sup>−4</sup>", "1 × 10<sup>−5</sup> m<sup>2</sup>") + eq(RO, fr(R + A, L), fr("20 × 1 × 10<sup>−5</sup>", "1"), '<span class="res">2 × 10<sup>−4</sup> Ω·m</span>')]
      ] },
    { no: 8,
      text: "في تجربة لتعيين مقاومة مجهولة باستخدام قانون أوم لكل من السلكين " + m("A") + " و" + m("B") + " أُخذت القراءات الآتية. ارسم العلاقة لكل من السلكين بنفس مقياس الرسم، واستنتج أي السلكين أكبر مقاومة.",
      x: { s: I, h: I + " (A)", u: "A", t: ["i", " (A)"], max: 1.2, maj: 0.2, min: 0.05 },
      y: { s: V, h: V + " (V)", u: "V", t: ["ΔV", " (V)"], max: 2.5, maj: 0.5, min: 0.1 },
      snap: 0.1, rx: 0.05, ry: 0.1, yfirst: 1,
      series: [{ nm: "A", lx: -8, ly: 32, c: "var(--a)", k: 2, p: [[0.25, 0.5], [0.5, 1], [0.75, 1.5], [1, 2]] },
        { nm: "B", lx: 8, ly: 22, c: "var(--b)", k: 3, p: [[0.2, 0.6], [0.3, 0.9], [0.4, 1.2], [0.6, 1.8]] }],
      unit: "Ω", slope: ["2 Ω", "3 Ω"],
      mcq: [{ q: "ماذا يمثّل ميل كل خط؟", o: ["مقاومة السلك " + m(R), "مقلوب المقاومة " + m(fr("1", R)), "المقاومة النوعية " + m(RO), "شدة التيار " + m(I)],
          why: eq(V, R + "&nbsp;" + I) },
        { q: "أي السلكين أكبر مقاومة؟ ولماذا؟", o: ["السلك " + m("B") + "، لأن ميل خطه أكبر", "السلك " + m("A") + "، لأن ميل خطه أكبر", "السلك " + m("A") + "، لأن شدة التيار فيه أكبر", "المقاومتان متساويتان"],
          why: eq("<i>R</i><sub>B</sub>", "3 Ω") + eq("<i>R</i><sub>A</sub>", "2 Ω") },
        { q: "إذا كان السلكان من نفس المادة ولهما نفس الطول، فأيهما أكبر سمكًا؟ ولماذا؟", o: ["السلك " + m("A") + "، لأن مقاومته أقل", "السلك " + m("B") + "، لأن مقاومته أكبر", "السلك " + m("B") + "، لأن مقاومته أقل", "السمك متساوٍ لأن المادة واحدة"],
          why: eq(R, RO + fr(L, A)) + "<p>عند ثبوت " + m(RO) + " و" + m(L) + " تقل المقاومة كلما زادت مساحة المقطع.</p>" }],
      sol: [
        ["الخلاصة", eq("<i>R</i><sub>A</sub>", '<span class="res">2 Ω</span>') + eq("<i>R</i><sub>B</sub>", '<span class="res">3 Ω</span>') + "<p>السلك " + m("B") + " أكبر مقاومة لأن ميل خطه أكبر، والسلك " + m("A") + " أكبر سمكًا لأن مقاومته أقل.</p>"]
      ] }
  ];

  var $ = function (i) { return document.getElementById(i); }, svg = $("g"), NS = svg.namespaceURI;
  var cur = 0, S, D = {}, HOLD = 0;
  try { D = JSON.parse(localStorage.getItem((window.EGQ ? "eg_lab_cap" : "eg_lab_graph")) || "{}") || {}; } catch (e) {}

  function el(t, a, p, txt) {
    var e = document.createElementNS(NS, t);
    for (var k in a) e.setAttribute(k, a[k]);
    if (txt != null) e.textContent = txt;
    (p || svg).appendChild(e);
    return e;
  }
  function px(x) { return X0 + x / Q[cur].x.max * (X1 - X0); }
  function py(y) { return Y0 - y / Q[cur].y.max * (Y0 - Y1); }
  function near(v, s) { return Math.round(v / s) * s; }

  function paper() {
    var q = Q[cur], i, c, M;
    svg.innerHTML = "";
    var g = el("g", {});
    [["x", px], ["y", py]].forEach(function (a) {
      var o = q[a[0]];
      c = Math.round(o.max / o.min); M = Math.round(o.maj / o.min);
      for (i = 0; i <= c; i++) {
        var p = a[1](i * o.min), big = i % M === 0;
        var at = a[0] === "x" ? { x1: p, x2: p, y1: Y1, y2: Y0 } : { y1: p, y2: p, x1: X0, x2: X1 };
        at.stroke = big ? "#cf8d6d" : "#f1d9cd"; at["stroke-width"] = big ? 1 : 0.6;
        el("line", at, g);
        if (big && i) el("text", a[0] === "x" ? { x: p, y: Y0 + 17, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#16241e" } : { x: X0 - 6, y: p + 4.5, "text-anchor": "end", "font-size": 13, "font-weight": 700, fill: "#16241e" }, g, n(i * o.min));
      }
    });
    el("text", { x: X0 - 6, y: Y0 + 17, "text-anchor": "end", "font-size": 13, "font-weight": 700, fill: "#16241e" }, g, "0");
    el("path", { d: "M" + X0 + " 14V" + Y0 + "H356", fill: "none", stroke: "#16241e", "stroke-width": 2 }, g);
    el("path", { d: "M" + X0 + " 7l-5 10h10zM359 " + Y0 + "l-10-5v10z", fill: "#16241e" }, g);
    [[q.y.t, X0 + 10, 20, "start"], [q.x.t, X1, Y0 + 41, "end"]].forEach(function (a) {
      var t = el("text", { x: a[1], y: a[2], "text-anchor": a[3], "font-size": 15, "font-weight": 700, fill: "#16241e", direction: "ltr" }, g);
      el("tspan", { "font-style": "italic" }, t, a[0][0]); el("tspan", {}, t, a[0][1]);
    });
    ["lay", "lin", "leg", "pts", "crs"].forEach(function (k) { S[k] = el("g", {}); });
  }
  function dot(p, c, grp, r) { return el("circle", { cx: px(p[0]), cy: py(p[1]), r: r || 4.5, fill: c, stroke: "#fff", "stroke-width": 1.4 }, grp); }
  function cross(x, y, c) {
    S.crs.innerHTML = "";
    el("path", { d: "M" + px(x) + " " + Y0 + "V" + py(y) + "H" + X0, fill: "none", stroke: c || "#16241e", "stroke-width": 1.5, "stroke-dasharray": "5 4" }, S.crs);
    el("circle", { cx: px(x), cy: py(y), r: 7, fill: "none", stroke: c || "#16241e", "stroke-width": 1.8 }, S.crs);
  }
  function drawLine(s, anim) {
    var q = Q[cur], xe = Math.min(q.x.max, q.y.max / s.k);
    var l = el("line", { x1: px(0), y1: py(0), x2: px(xe), y2: py(s.k * xe), stroke: s.c, "stroke-width": 2.6, "stroke-linecap": "round" }, S.lin);
    if (anim && l.animate) { var len = l.getTotalLength(); l.setAttribute("stroke-dasharray", len); l.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 900, easing: "ease-in-out" }).onfinish = function () { l.removeAttribute("stroke-dasharray"); }; }
    if (s.nm) el("text", { x: px(xe) + s.lx, y: py(s.k * xe) + s.ly, "font-size": 16, "font-weight": 700, fill: s.c, "text-anchor": "middle" }, S.lin, s.nm);
  }

  function table() {
    var q = Q[cur];
    $("tbl").innerHTML = q.series.map(function (s, j) {
      function row(o, k) {
        return "<tr><th>" + o.h + "</th>" + s.p.map(function (p, i) {
          var c = j < S.s || S.step > 0 && j === S.s || i < S.i && j === S.s ? "ok" : j === S.s && i === S.i && S.step === 0 ? "cur" : "";
          return '<td class="' + c + '">' + p[k] + "</td>";
        }).join("") + "</tr>";
      }
      return (s.nm ? '<p class="cap">السلك ' + m(s.nm) + "</p>" : "") + "<table>" + row(q.y, 1) + row(q.x, 0) + "</table>";
    }).join("");
  }
  function steps() {
    $("steps").innerHTML = ["النقط", "الخط", "الميل", "الاستنتاج"].map(function (t, i) {
      return '<li class="' + (i === S.step ? "on" : i < S.step ? "dn" : "") + '">' + t + "</li>";
    }).join("");
  }
  function tabs() {
    $("tabs").innerHTML = Q.map(function (q, i) { return '<button type="button" class="' + (i === cur ? "on " : "") + (D[q.no] ? "done" : "") + '" data-i="' + i + '">س' + q.no + "</button>"; }).join("");
    [].forEach.call($("tabs").children, function (b) { b.onclick = function () { go(+b.dataset.i); }; });
  }
  function go(i) {
    cur = i; S = { s: 0, i: 0, step: 0, miss: 0, pk: [], mq: 0, sl: 0 };
    $("q").innerHTML = "س" + Q[i].no + ": " + Q[i].text;
    $("read").innerHTML = "";
    paper(); tabs(); show();
  }
  function wire() { return Q[cur].series[S.s].nm ? " للسلك " + m(Q[cur].series[S.s].nm) : ""; }

  function show() {
    table(); steps();
    svg.classList.toggle("act", S.step === 0 || S.step === 2 && S.pk.length < 2);
    var q = Q[cur], s = q.series[S.s], b = $("box");
    if (S.step === 0) {
      var p = s.p[S.i];
      b.innerHTML = "<p><b>حدّد النقطة " + (S.i + 1) + " من " + s.p.length + wire() + "</b></p>" + eq(q.x.s, p[0] + " " + q.x.u) + eq(q.y.s, p[1] + " " + q.y.u) +
        "<p>حرّك المؤشر على ورقة الرسم حتى يصل إلى القيمتين، ثم اتركه لتثبيت النقطة.</p><p class=\"say\" id=\"say\"></p>" + (S.miss > 1 ? '<button class="btn alt" id="hp">أظهر مكان النقطة</button>' : "");
      if ($("hp")) $("hp").onclick = function () { put(true); };
    } else if (S.step === 1) {
      b.innerHTML = "<p><b>النقط كلها في مكانها" + wire() + ".</b></p><p>" + (q.fit || "النقط تقع على خط مستقيم يمر بنقطة الأصل.") + "</p><button class=\"btn\" id=\"ln\">ارسم الخط المستقيم</button>";
      $("ln").onclick = function () { drawLine(s, true); S.pts.parentNode.appendChild(S.pts); S.step = 2; S.pk = []; show(); };
    } else if (S.step === 2) slope();
    else concl();
  }
  function say(t, ok) { var e = $("say"); if (e) { e.innerHTML = t; e.className = "say " + (ok ? "ok" : "bad"); } }
  function put(help) {
    HOLD = Date.now();
    var s = Q[cur].series[S.s], p = s.p[S.i];
    dot(p, s.c, S.pts); cross(p[0], p[1], s.c);
    S.i++; S.miss = 0;
    if (S.i >= s.p.length) { S.step = 1; S.crs.innerHTML = ""; $("read").innerHTML = ""; show(); } else { show(); say(help ? "هذا مكان النقطة. ضع النقطة التالية." : "صح. ضع النقطة التالية.", 1); }
  }

  function slope() {
    var q = Q[cur], s = q.series[S.s], b = $("box"), h = "<p><b>احسب الميل" + wire() + "</b></p>" + eq(SL, fr("<i>y</i><sub>2</sub> − <i>y</i><sub>1</sub>", "<i>x</i><sub>2</sub> − <i>x</i><sub>1</sub>"));
    if (S.pk.length < 2) {
      b.innerHTML = h + "<p>" + (S.pk.length ? "اختر النقطة الثانية على الخط، بعيدة عن الأولى." : "اختر نقطتين على الخط. اضغط على الخط لاختيار النقطة الأولى.") + '</p><p class="say" id="say"></p>';
      return;
    }
    var a = S.pk[0], c = S.pk[1], e = q.x.e ? " × 10<sup>6</sup>" : "", dy = n(c[1] - a[1]), dx = n(c[0] - a[0]);
    b.innerHTML = h + "<p>من السهم إلى محور " + m("<i>y</i>") + ":</p>" + eq("<i>y</i><sub>2</sub>", n(c[1]) + " " + q.y.u) + eq("<i>y</i><sub>1</sub>", n(a[1]) + " " + q.y.u) +
      "<p>من السهم إلى محور " + m("<i>x</i>") + ":</p>" + eq("<i>x</i><sub>2</sub>", n(c[0]) + " " + q.x.u) + eq("<i>x</i><sub>1</sub>", n(a[0]) + " " + q.x.u) +
      eq(SL, fr(q.y.e ? "(" + n(c[1]) + " − " + n(a[1]) + ") × " + q.y.e : n(c[1]) + " − " + n(a[1]), (e ? "(" : "") + n(c[0]) + " − " + n(a[0]) + (e ? ")" + e : "")), fr(dy + (q.y.e ? " × " + q.y.e : ""), dx + e), '<span class="res">' + q.slope[S.s] + "</span>") +
      '<p>إذا اخترت أي نقطتين أخريين على الخط، فستحصل على الميل نفسه.</p><button class="btn" id="nx">التالي</button><button class="lnk" id="re">اختر نقطتين أخريين</button>';
    $("re").onclick = function () { S.pk = []; S.leg.innerHTML = ""; show(); };
    $("nx").onclick = function () {
      if (S.s < q.series.length - 1) { S.s++; S.i = 0; S.step = 0; S.leg.innerHTML = ""; } else { S.step = 3; if (q.series.length > 1) S.leg.innerHTML = ""; }
      S.pk = []; show();
    };
  }
  function legs() {
    var s = Q[cur].series[S.s], a = S.pk[0], c = S.pk[1];
    S.leg.innerHTML = "";
    S.pk.forEach(function (p, i) {
      var x = px(p[0]), y = py(p[1]), k = i ? "₂" : "₁", zero = !p[0];
      if (!zero) {
        arrow("M" + (x - 8) + " " + y + "H" + (X0 + 8), "M" + (X0 + 1) + " " + y + "l9-4.5v9z");
        arrow("M" + x + " " + (y + 8) + "V" + (Y0 - 8), "M" + x + " " + (Y0 - 1) + "l-4.5-9h9z");
      }
      lab(X0 + (zero ? 5 : 11), y < 45 ? y + 17 : y - (zero ? 22 : 6), "y" + k, "start");
      if (x > 330) lab(x - 7, Y0 - 6, "x" + k, "end"); else lab(x + (zero ? 26 : 7), Y0 - 6, "x" + k, "start");
    });
    S.pk.forEach(function (p, i) {
      el("circle", { cx: px(p[0]), cy: py(p[1]), r: 6.5, fill: "#d4ab5a", stroke: s.c, "stroke-width": 2 }, S.leg);
    });
  }
  function arrow(d, h) {
    el("path", { d: d, fill: "none", stroke: "#b83a2b", "stroke-width": 1.8, "stroke-dasharray": "5 4" }, S.leg);
    el("path", { d: h, fill: "#b83a2b" }, S.leg);
  }
  function lab(x, y, t, an) {
    el("text", { x: x, y: y, "font-size": /y|x/.test(t) ? 16 : 13, "font-weight": 700, "font-style": /y|x/.test(t) ? "italic" : "normal", fill: /y|x/.test(t) ? "#b83a2b" : "#6f4700", "text-anchor": an, direction: "ltr", stroke: "#fff", "stroke-width": 3.5, "paint-order": "stroke" }, S.leg, t);
  }

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function concl() {
    var q = Q[cur], b = $("box");
    if (S.mq < q.mcq.length) {
      var c = q.mcq[S.mq], tries = 0;
      b.innerHTML = "<p><b>" + c.q + "</b></p>" + shuffle(c.o.map(function (o, i) { return '<button type="button" class="op" data-k="' + i + '"><span>' + o + "</span></button>"; })).join("") + '<p class="say" id="say"></p><div id="why"></div>';
      var ops = [].slice.call(b.querySelectorAll(".op"));
      ops.forEach(function (o) {
        o.onclick = function () {
          var ok = o.dataset.k === "0"; tries++;
          if (!ok) { o.classList.add("no"); o.disabled = true; }
          if (ok || tries > 1) {
            ops.forEach(function (z) { z.disabled = true; if (z.dataset.k === "0") z.classList.add("good"); });
            say(ok ? "صح" : "الإجابة الصحيحة باللون الأخضر.", ok);
            $("why").innerHTML = c.why + '<button class="btn" id="nx">التالي</button>';
            $("nx").onclick = function () { S.mq++; show(); };
          } else say("خطأ، حاول مرة ثانية");
        };
      });
      return;
    }
    var h = q.sol.slice(0, S.sl).map(function (s, i) { return '<div class="' + (i ? "st" : "") + '"><p><b class="n">' + s[0] + "</b></p>" + s[1] + "</div>"; }).join("");
    if (S.sl < q.sol.length) {
      b.innerHTML = (S.sl ? h : "<p><b>" + (q.series.length > 1 ? "اكتملت الأسئلة." : "نستخدم الميل لإكمال الحل.") + "</b></p>") + '<button class="btn" id="nx">' + (S.sl ? "الخطوة التالية" : q.series.length > 1 ? "أظهر الخلاصة" : "أكمل الحل") + "</button>";
      $("nx").onclick = function () {
        S.leg.innerHTML = ""; var rd = q.sol[S.sl][2], ln = q.sol[S.sl][3]; S.crs.innerHTML = ""; if (ln) ln.forEach(function (z) { drawLine(z, true); });
        if (rd) { cross(rd, rd * q.series[0].k, "#b83a2b"); $("read").innerHTML = m(q.x.s + " = " + rd + " " + q.x.u) + " ، " + m(q.y.s + " = " + n(rd * q.series[0].k) + " " + q.y.u); } else $("read").innerHTML = "";
        S.sl++; show();
      };
      return;
    }
    D[q.no] = 1; try { localStorage.setItem((window.EGQ ? "eg_lab_cap" : "eg_lab_graph"), JSON.stringify(D)); } catch (e) {}
    tabs();
    b.innerHTML = h + '<p class="say ok st">انتهت المسألة' + (Q.length > 1 ? " " + q.no : "") + ".</p>" + (cur < Q.length - 1 ? '<button class="btn" id="nq">المسألة التالية</button>' : "") + '<button class="lnk" id="ag">أعد المسألة من البداية</button>';
    steps(); [].forEach.call($("steps").children, function (l) { l.className = "dn"; });
    if ($("nq")) $("nq").onclick = function () { go(cur + 1); window.scrollTo(0, 0); };
    $("ag").onclick = function () { go(cur); window.scrollTo(0, 0); };
  }

  function at(e) {
    var r = svg.getBoundingClientRect(), q = Q[cur], x = (e.clientX - r.left) * 360 / r.width, y = (e.clientY - r.top) * 306 / r.height;
    return { X: x, Y: y, x: Math.max(0, Math.min(q.x.max, (x - X0) / (X1 - X0) * q.x.max)), y: Math.max(0, Math.min(q.y.max, (Y0 - y) / (Y0 - Y1) * q.y.max)) };
  }
  var down = false;
  function move(e) {
    var q = Q[cur], p = at(e);
    if (S.step === 0) {
      var x = near(p.x, q.rx), y = near(p.y, q.ry), t = q.series[S.s].p[S.i];
      if (Math.abs(px(t[0]) - px(p.x)) < 9 && Math.abs(py(t[1]) - py(p.y)) < 9) { x = t[0]; y = t[1]; }
      cross(x, y); S.at = [x, y];
      $("read").innerHTML = m(q.x.s + " = " + n(x) + " " + q.x.u) + " ، " + m(q.y.s + " = " + n(y) + " " + q.y.u);
    }
  }
  svg.addEventListener("pointerdown", function (e) {
    if (!svg.classList.contains("act") || Date.now() - HOLD < 400) return;
    e.preventDefault(); down = true; try { svg.setPointerCapture(e.pointerId); } catch (z) {}
    move(e);
  });
  svg.addEventListener("pointermove", function (e) { if (S.step === 0 && (down || e.pointerType === "mouse")) move(e); });
  svg.addEventListener("pointercancel", function () { down = false; });
  svg.addEventListener("pointerup", function (e) {
    if (!down) return; down = false;
    var q = Q[cur], s = q.series[S.s];
    if (S.step === 0) {
      move(e);
      var t = s.p[S.i];
      if (S.at[0] === t[0] && S.at[1] === t[1]) return put();
      S.miss++;
      var at0 = m("(" + n(S.at[0]) + " , " + n(S.at[1]) + ")");
      show(); say("خطأ، حاول مرة ثانية. أنت عند " + at0 + ".");
    } else if (S.step === 2 && S.pk.length < 2) {
      var p = at(e), xe = Math.min(q.x.max, q.y.max / s.k), best = null, bd = 1e9;
      for (var i = 0; i * q.snap <= xe + 1e-9; i++) {
        var x = parseFloat((i * q.snap).toPrecision(6)), d = Math.hypot(px(x) - p.X, py(s.k * x) - p.Y);
        if (d < bd) { bd = d; best = [x, parseFloat((s.k * x).toPrecision(6))]; }
      }
      if (bd > 26) return say("النقطة ليست على الخط. اضغط على الخط نفسه.");
      if (S.pk.length && S.pk[0][0] === best[0]) return say("اختر نقطة مختلفة عن الأولى.");
      S.pk.push(best); S.pk.sort(function (a, b) { return a[0] - b[0]; });
      legs(); show();
    }
  });
  var LAST = 0;
  [$("box")].forEach(function (b) {
    b.addEventListener("click", function (e) {
      if (!e.target.closest("button")) return;
      var d = Date.now();
      if (d - LAST < 400) { e.stopPropagation(); e.preventDefault(); } else LAST = d;
    }, true);
  });
  go(0);
})();
