/* الوحدة 5: سحب السلك كالصلصال. الحجم ثابت: الطول × k يعني المساحة ÷ k، ونصف القطر ÷ الجذر التربيعي لـ k */
(function () {
  function $(i) { return document.getElementById(i); }
  function m(s) { return '<span class="m">' + s + "</span>"; }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eq() { return '<div class="eq"><span>' + [].join.call(arguments, "</span><span>=</span><span>") + "</span></div>"; }
  function v(s, n, p) { return "<i>" + s + "</i><sub>" + n + "</sub>" + (p ? "<sup>" + p + "</sup>" : ""); }
  function res(s) { return '<span class="res">' + s + "</span>"; }
  var NS = "http://www.w3.org/2000/svg", svg = $("v"), k = 1, live = true, st = 0, X0 = 26, L0 = 100, R0 = 34, MAX = 3;
  function el(t, a, tx) { var e = document.createElementNS(NS, t); for (var i in a) e.setAttribute(i, a[i]); if (tx != null) e.textContent = tx; svg.appendChild(e); return e; }
  function txt(x, y, s, a) { var z = { x: x, y: y, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: "#16241e" }, i; for (i in a || {}) z[i] = a[i]; return el("text", z, s); }
  function num(n) { return n > 2.995 ? "3" : n < 1.005 ? "1" : n.toFixed(1).replace(".0", ""); }
  function mul(s, n) { return (num(n) === "1" ? "" : num(n)) + s; }
  function wire(y, n, dash) {
    var h = R0 / Math.sqrt(n), x2 = X0 + L0 * n, e = h * 0.3;
    if (dash) return el("path", { d: "M" + X0 + " " + (y - h) + "H" + x2 + "A" + e + " " + h + " 0 0 1 " + x2 + " " + (y + h) + "H" + X0 + "A" + e + " " + h + " 0 0 1 " + X0 + " " + (y - h) + "z", fill: "none", stroke: "#7d8a83", "stroke-width": 1.5, "stroke-dasharray": "5 4" });
    el("path", { d: "M" + X0 + " " + (y - h) + "H" + x2 + "A" + e + " " + h + " 0 0 1 " + x2 + " " + (y + h) + "H" + X0 + "A" + e + " " + h + " 0 0 1 " + X0 + " " + (y - h) + "z", fill: "url(#cl)", stroke: "#8a4a2c", "stroke-width": 1.6 });
    el("ellipse", { cx: x2, cy: y, rx: e, ry: h, fill: "#f0b48f", stroke: "#8a4a2c", "stroke-width": 1.6 });
  }
  function dim(y, x2, t) {
    el("path", { d: "M" + (X0 + 2) + " " + y + "H" + (x2 - 2), stroke: "#16241e", "stroke-width": 1.4 });
    [[X0, 1], [x2, -1]].forEach(function (a) { el("path", { d: "M" + a[0] + " " + y + "l" + 8 * a[1] + " -4v8z", fill: "#16241e" }); });
    txt((X0 + x2) / 2, y - 8, t, { "font-style": "italic" });
  }
  function draw() {
    svg.innerHTML = '<defs><linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eda37b"/><stop offset=".35" stop-color="#e08a5e"/><stop offset="1" stop-color="#b8653d"/></linearGradient></defs>';
    var x2 = X0 + L0 * k, y = 92;
    dim(34, x2, mul("L", k)); if (k > 1.02) wire(y, 1, 1); wire(y, k);
    if (live) { /* مقبض السحب */
      var hx = x2 + 20; el("circle", { cx: hx, cy: y, r: 15, fill: "#1b4535" }); el("path", { d: "M" + (hx - 6) + " " + y + "h12m-5-5l5 5-5 5", fill: "none", stroke: "#fff", "stroke-width": 2.4, "stroke-linecap": "round", "stroke-linejoin": "round" });
    }
    function b(n, w, x, c) { return '<div class="mr2"><span>' + n + '</span><u><i style="width:' + (100 * w).toFixed(1) + "%" + (c ? ";background:" + c : "") + '"></i></u>' + m(x) + "</div>"; }
    var a = num(k) === "1" ? "<i>A</i>" : fr("<i>A</i>", num(k));
    $("mt").innerHTML = b("الطول", k / 3, mul("<i>L</i>", k), "#e08a5e") + b("مساحة المقطع", 1 / k, a, "#e08a5e") + b("الحجم", 0.5, "ثابت", "#7d8a83") + b("المقاومة النوعية " + m("<i>ρ</i>"), 0.5, "ثابتة", "#7d8a83") + (st > 3 ? b("المقاومة", 1, "9<i>R</i>", "#1b4535") : "");
    $("sl").value = k; $("sl").disabled = !live;
  }
  function set(n) { if (!live) return; k = Math.max(1, Math.min(MAX, n)); if (k > 2.96) k = 3; draw(); if (k === 3) { live = false; DOWN = false; draw(); ask(0); } }
  var DOWN = false, OFF = 0;
  function px(e) { var q = svg.getBoundingClientRect(); return (e.clientX - q.left) * 360 / q.width; }
  svg.addEventListener("pointerdown", function (e) { if (!live) return; var x = px(e), h = X0 + L0 * k + 20; if (Math.abs(x - h) > 60) return; DOWN = true; OFF = x - h; try { svg.setPointerCapture(e.pointerId); } catch (z) {} e.preventDefault(); });
  svg.addEventListener("pointermove", function (e) { if (DOWN) set((px(e) - OFF - 20 - X0) / L0); });
  ["pointerup", "pointercancel"].forEach(function (t) { svg.addEventListener(t, function () { DOWN = false; }); });
  $("sl").oninput = function () { set(+this.value); };

  var A1 = v("A", 1), A2 = v("A", 2), L1 = v("L", 1), L2 = v("L", 2), R1 = v("R", 1), R2 = v("R", 2), Q = [
    { q: "ماذا بقي ثابتًا بعد السحب؟", o: ["الحجم والمقاومة النوعية " + m("<i>ρ</i>"), "الطول ومساحة المقطع", "مساحة المقطع والمقاومة النوعية " + m("<i>ρ</i>"), "الحجم والمقاومة " + m("<i>R</i>")],
      w: "<p>السلك نفسه: مادته لم تتغير فبقيت " + m("<i>ρ</i>") + " ثابتة، ولم ينقص منه شيء فبقي الحجم ثابتًا. كلما زاد الطول قلّت مساحة المقطع.</p>" },
    { q: "أصبح الطول " + m("3<i>L</i>") + "، فكم أصبحت مساحة المقطع؟", o: [m(fr("<i>A</i>", "3")), m("3<i>A</i>"), m("<i>A</i>"), m(fr("<i>A</i>", "9"))],
      w: "<p>الحجم ثابت:</p>" + eq(A1 + "&nbsp;" + L1, A2 + "&nbsp;" + L2) + eq("<i>A</i>&nbsp;<i>L</i>", A2 + " (3<i>L</i>)") + eq(A2, "<b>" + fr("<i>A</i>", "3") + "</b>") },
    { q: "كم تصبح المقاومة الكهربائية للسلك؟", o: ["9<i>R</i>", "3<i>R</i>", "6<i>R</i>", "12<i>R</i>"].map(m),
      w: "<p>في حالة السحب أو إعادة التشكيل:</p>" + eq(fr(R1, R2), fr(v("L", 1, 2), v("L", 2, 2))) + eq(fr("<i>R</i>", R2), fr("<i>L</i><sup>2</sup>", "(3<i>L</i>)<sup>2</sup>"), fr("1", "9")) + eq(R2, res("9<i>R</i>")) }
  ];
  function sh(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ask(i) {
    var c = Q[i], b = $("box"), tr = 0; st = i + 1;
    b.innerHTML = (i ? "" : "<p><b>أصبح الطول " + m("3<i>L</i>") + "، وأصبح السلك أرفع.</b></p>") + '<p><b class="n">' + c.q + "</b></p>" + sh(c.o.map(function (o, j) { return '<button type="button" class="op" data-k="' + j + '"><span>' + o + "</span></button>"; })).join("") + '<p class="say" id="say"></p><div id="why"></div>';
    var ops = [].slice.call(b.querySelectorAll(".op"));
    ops.forEach(function (x) { x.onclick = function () {
      var ok = x.dataset.k === "0", e = $("say"); tr++; e.className = "say " + (ok ? "ok" : "bad");
      if (!ok) { x.classList.add("no"); x.disabled = true; if (tr < 2) { e.textContent = "خطأ، حاول مرة ثانية"; return; } }
      ops.forEach(function (z) { z.disabled = true; if (z.dataset.k === "0") z.classList.add("good"); });
      e.textContent = ok ? "صح" : "الإجابة الصحيحة باللون الأخضر.";
      if (i === 2) { st = 4; draw(); }
      $("why").innerHTML = c.w + '<button class="btn" id="nx">' + (i < 2 ? "التالي" : "الخلاصة") + "</button>";
      $("nx").onclick = function () { if (i < 2) ask(i + 1); else end(); };
    }; });
  }
  function end() {
    $("box").innerHTML = "<p><b>عند سحب السلك نفسه أو إعادة تشكيله</b></p><p>الحجم ثابت، والمقاومة النوعية ثابتة.</p>" +
      '<p class="st"><b class="n">بدلالة الطول</b></p>' + eq(fr(R1, R2), fr(v("L", 1, 2), v("L", 2, 2))) + '<p class="st"><b class="n">بدلالة مساحة المقطع</b></p>' + eq(fr(R1, R2), fr(v("A", 2, 2), v("A", 1, 2))) + '<p class="st"><b class="n">بدلالة نصف القطر</b></p>' + eq(fr(R1, R2), fr(v("r", 2, 4), v("r", 1, 4))) +
      '<button class="lnk" id="ag">أعد التجربة من البداية</button>';
    $("ag").onclick = function () { start(); window.scrollTo(0, 0); };
  }
  function start() {
    k = 1; live = true; st = 0; draw();
    $("box").innerHTML = "<p><b>تخيّل السلك قطعة من الصلصال.</b></p><p>اسحب الدائرة الخضراء نحو اليمين حتى يصبح الطول " + m("3<i>L</i>") + "، وراقب مساحة المقطع والحجم.</p>";
  }
  start();
})();
