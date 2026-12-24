/* الوحدة 5: سحب السلك أو إعادة تشكيله عند ثبوت حجمه.
   الطول × k، فمساحة المقطع ÷ k، ونصف القطر ÷ جذر k، والمقاومة × k تربيع. الرسم بهذه النسب نفسها */
(function () {
  function $(i) { return document.getElementById(i); }
  function m(s) { return '<span class="m">' + s + "</span>"; }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eq() { return '<div class="eq"><span>' + [].join.call(arguments, "</span><span>=</span><span>") + "</span></div>"; }
  function v(s, n, p) { return "<i>" + s + "</i><sub>" + n + "</sub>" + (p ? "<sup>" + p + "</sup>" : ""); }
  function res(s) { return '<span class="res">' + s + "</span>"; }
  function num(n) { return n.toFixed(1).replace(".0", ""); }
  function mul(s, n) { return (num(n) === "1" ? "" : num(n)) + s; }
  var NS = "http://www.w3.org/2000/svg", R0 = 32, UP = "#c8693c", DN = "#2f7d9c", CO = "#7d8a83";

  /* id: بادئة العناصر، max: أكبر طول، L0: الطول الأصلي في الرسم، r: عرض المقاومة، done: عند الوصول */
  function Wire(id, max, L0, showR, done) {
    var svg = $(id + "v"), sl = $(id + "s"), mt = $(id + "m"), X0 = 24, k = 1, live = true, down = false, off = 0, R = showR, me = {}, raf;
    function el(t, a, tx) { var e = document.createElementNS(NS, t); for (var i in a) e.setAttribute(i, a[i]); if (tx != null) e.textContent = tx; svg.appendChild(e); return e; }
    function txt(x, y, s, a) { var z = { x: x, y: y, "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#16241e" }, i; for (i in a || {}) z[i] = a[i]; return el("text", z, s); }
    function body(y, n) { var h = R0 / Math.sqrt(n), x2 = X0 + L0 * n, e = h * 0.3; return { d: "M" + X0 + " " + (y - h) + "H" + x2 + "A" + e + " " + h + " 0 0 1 " + x2 + " " + (y + h) + "H" + X0 + "A" + e + " " + h + " 0 0 1 " + X0 + " " + (y - h) + "z", h: h, e: e, x: x2 }; }
    function draw() {
      svg.innerHTML = '<defs><linearGradient id="' + id + 'grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eda37b"/><stop offset=".35" stop-color="#e08a5e"/><stop offset="1" stop-color="#b8653d"/></linearGradient></defs>';
      var y = 80, a = body(y, 1), b = body(y, k), i;
      el("path", { d: "M" + (X0 + 2) + " 32H" + (b.x - 2), stroke: "#16241e", "stroke-width": 1.4 });
      [[X0, 1], [b.x, -1]].forEach(function (q) { el("path", { d: "M" + q[0] + " 32l" + 8 * q[1] + " -4v8z", fill: "#16241e" }); });
      txt((X0 + b.x) / 2, 23, mul("L", k), { "font-style": "italic" });
      if (k > 1.02) el("path", { d: a.d, fill: "none", stroke: CO, "stroke-width": 1.5, "stroke-dasharray": "5 4" });
      el("path", { d: b.d, fill: "url(#" + id + "grad)", stroke: "#8a4a2c", "stroke-width": 1.6 });
      el("ellipse", { cx: b.x, cy: y, rx: b.e, ry: b.h, fill: "#f0b48f", stroke: "#8a4a2c", "stroke-width": 1.6 });
      if (live) { i = b.x + 20; el("circle", { cx: i, cy: y, r: 15, fill: "#1b4535" }); el("path", { d: "M" + (i - 6) + " " + y + "h12m-5-5l5 5-5 5", fill: "none", stroke: "#fff", "stroke-width": 2.4, "stroke-linecap": "round", "stroke-linejoin": "round" }); }
      /* مقطع السلك من الأمام: قبل وبعد */
      el("circle", { cx: 262, cy: 164, r: R0, fill: "#f0b48f", stroke: "#8a4a2c", "stroke-width": 1.6 }); txt(262, 169, "A", { "font-style": "italic" });
      el("circle", { cx: 102, cy: 164, r: R0, fill: "none", stroke: CO, "stroke-width": 1.5, "stroke-dasharray": "5 4" });
      el("circle", { cx: 102, cy: 164, r: b.h, fill: "#f0b48f", stroke: "#8a4a2c", "stroke-width": 1.6 });
      txt(262, 214, "المقطع قبل السحب", { "font-size": 14, direction: "rtl" }); txt(102, 214, "المقطع بعد السحب", { "font-size": 14, direction: "rtl" });
      el("path", { d: "M212 164H154", stroke: "#16241e", "stroke-width": 1.8 }); el("path", { d: "M146 164l10-5v10z", fill: "#16241e" });
      meter(); sl.value = k; sl.disabled = !live;
    }
    function meter() {
      var c = num(k) !== "1";
      function row(n, w, x, col, t) { return '<div class="mw"><span>' + n + '</span><u><i style="width:' + (100 * w).toFixed(1) + "%;background:" + col + '"></i></u><b>' + m(x) + '</b><em style="color:' + col + '">' + t + "</em></div>"; }
      mt.innerHTML = row("الطول", k / max, mul("<i>L</i>", k), UP, c ? "▲ يزيد" : "") + row("مساحة المقطع", 1 / k, c ? fr("<i>A</i>", num(k)) : "<i>A</i>", DN, c ? "▼ تقل" : "") +
        row("المقاومة", R ? k * k / max / max : 0, R ? mul("<i>R</i>", Math.pow(num(k), 2)) : "؟", UP, R && c ? "▲ تزيد" : "") + row("الحجم", 0.5, "<i>V</i><sub>ol</sub>", CO, "ثابت") + row("المقاومة النوعية", 0.5, "<i>ρ</i>", CO, "ثابتة");
    }
    function set(n) { if (!live) return; k = Math.max(1, Math.min(max, n)); if (k > max - 0.04) k = max; draw(); if (k === max && done) { live = down = false; draw(); done(); } }
    function px(e) { var q = svg.getBoundingClientRect(); return (e.clientX - q.left) * 364 / q.width; }
    svg.addEventListener("pointerdown", function (e) { var x = px(e), h = X0 + L0 * k + 20; if (!live || Math.abs(x - h) > 50) return; down = true; off = x - h; try { svg.setPointerCapture(e.pointerId); } catch (z) {} e.preventDefault(); });
    svg.addEventListener("pointermove", function (e) { if (down) set((px(e) - off - 20 - X0) / L0); });
    ["pointerup", "pointercancel"].forEach(function (t) { svg.addEventListener(t, function () { down = false; }); });
    sl.oninput = function () { set(+this.value); };
    /* إعادة السحب ببطء ليرى الطالب التغيرات الثلاثة معًا */
    me.play = function (end) {
      var t0; live = false; R = true; cancelAnimationFrame(raf);
      function f(t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / 3200); k = 1 + (max - 1) * p; draw(); if (p < 1) raf = requestAnimationFrame(f); else if (end) end(); }
      raf = requestAnimationFrame(f);
    };
    me.reset = function () { cancelAnimationFrame(raf); k = 1; live = true; R = showR; draw(); };
    draw(); return me;
  }

  Wire("a", 2, 140, true, null);
  var P = Wire("b", 3, 100, false, function () { ask(0); });

  var A1 = v("A", 1), A2 = v("A", 2), L1 = v("L", 1), L2 = v("L", 2), R1 = v("R", 1), R2 = v("R", 2), Q = [
    { q: "أصبح الطول " + m("3<i>L</i>") + "، فكم أصبحت مساحة المقطع؟", o: [m(fr("<i>A</i>", "3")), m("3<i>A</i>"), m("<i>A</i>"), m(fr("<i>A</i>", "9"))],
      w: "<p>الحجم ثابت:</p>" + eq(A1 + "&nbsp;" + L1, A2 + "&nbsp;" + L2) + eq("<i>A</i>&nbsp;<i>L</i>", A2 + " (3<i>L</i>)") + eq(A2, "<b>" + fr("<i>A</i>", "3") + "</b>") },
    { q: "كم تصبح المقاومة الكهربائية للسلك؟", o: ["9<i>R</i>", "3<i>R</i>", "6<i>R</i>", "12<i>R</i>"].map(m),
      w: eq(fr(R1, R2), fr(v("L", 1, 2), v("L", 2, 2))) + eq(fr("<i>R</i>", R2), fr("<i>L</i><sup>2</sup>", "(3<i>L</i>)<sup>2</sup>"), fr("1", "9")) + eq(R2, res("9<i>R</i>")) }
  ];
  function sh(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ask(i) {
    var c = Q[i], b = $("box"), tr = 0;
    b.innerHTML = '<p><b class="n">' + c.q + "</b></p>" + sh(c.o.map(function (o, j) { return '<button type="button" class="op" data-k="' + j + '"><span>' + o + "</span></button>"; })).join("") + '<p class="say" id="say"></p><div id="why"></div>';
    var ops = [].slice.call(b.querySelectorAll(".op"));
    ops.forEach(function (x) { x.onclick = function () {
      var ok = x.dataset.k === "0", e = $("say"); tr++; e.className = "say " + (ok ? "ok" : "bad");
      if (!ok) { x.classList.add("no"); x.disabled = true; if (tr < 2) { e.textContent = "خطأ، حاول مرة ثانية"; return; } }
      ops.forEach(function (z) { z.disabled = true; if (z.dataset.k === "0") z.classList.add("good"); });
      e.textContent = ok ? "صح" : "الإجابة الصحيحة باللون الأخضر.";
      $("why").innerHTML = c.w + '<button class="btn" id="nx">' + (i ? "شاهد كيف تغيّرت المقاومة" : "التالي") + "</button>" + (i ? '<button class="lnk" id="ag">أعد المسألة من البداية</button>' : "");
      $("nx").onclick = function () {
        if (!i) return ask(1);
        var n = this; n.disabled = true; $("bv").scrollIntoView({ block: "center", behavior: "smooth" });
        P.play(function () { n.disabled = false; n.textContent = "شاهدها مرة أخرى"; });
      };
      if (i) $("ag").onclick = function () { P.reset(); start(); $("prob").scrollIntoView({ behavior: "smooth" }); };
    }; });
  }
  function start() { $("box").innerHTML = "<p><b>اسحب السلك حتى يصبح طوله " + m("3<i>L</i>") + "</b></p><p>راقب الطول ومساحة المقطع، ثم أجب.</p>"; }
  start();
})();
