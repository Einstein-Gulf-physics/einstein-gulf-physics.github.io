(function () {
  var ISO = [
    { a: 226, z: 88, s: "Ra", ar: "راديوم", en: "Radium", T: 1600, d: 0, u: ["سنة", "years"] },
    { a: 14, z: 6, s: "C", ar: "كربون", en: "Carbon", T: 5730, d: 0, u: ["سنة", "years"] },
    { a: 131, z: 53, s: "I", ar: "يود", en: "Iodine", T: 8.07, d: 2, u: ["يوم", "days"], w: "أيام" },
    { a: 3, z: 1, s: "H", ar: "هيدروجين", en: "Hydrogen", T: 12.3, d: 1, u: ["سنة", "years"] }
  ], N0 = 64, MAX = 6;
  var $ = function (i) { return document.getElementById(i); }, NS = "http://www.w3.org/2000/svg", iso = 0, t = 0, busy = false, ORD, DOT = [], raf;
  function el(k, a, p, x) { var e = document.createElementNS(NS, k); for (var i in a) e.setAttribute(i, a[i]); if (x != null) e.textContent = x; p.appendChild(e); return e; }
  function sh(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), q = a[i]; a[i] = a[j]; a[j] = q; } return a; }
  function m(s) { return '<span class="m">' + s + "</span>"; }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eq() { return '<div class="eq"><span>' + [].join.call(arguments, "</span><span>=</span><span>") + "</span></div>"; }
  function left(k) { return N0 / Math.pow(2, k); }
  function time(k) { return (ISO[iso].T * k).toFixed(ISO[iso].d); }
  function X(v) { return 44 + v / MAX * 296; }
  function Y(v) { return 214 - v / N0 * 184; }

  function tabs() {
    $("iso").innerHTML = ISO.map(function (q, i) { return '<button type="button" class="' + (i === iso ? "on" : "") + '">' + q.ar + '<small class="en">' + q.s + "-" + q.a + "</small></button>"; }).join("");
    [].forEach.call($("iso").children, function (b, i) { b.onclick = function () { iso = i; reset(); }; });
  }
  function nuclei() {
    var s = $("n"); s.innerHTML = ""; DOT = [];
    for (var i = 0; i < N0; i++) DOT.push(el("circle", { cx: 22.5 + (i % 16) * 21, cy: 26 + Math.floor(i / 16) * 47, r: 9, fill: "#d4ab5a", stroke: "#6f4700", "stroke-width": 1.5 }, s));
    ORD = sh(DOT.map(function (_, i) { return i; }));
  }
  function paint(n) { ORD.forEach(function (d, i) { var on = i < n; DOT[d].setAttribute("fill", on ? "#d4ab5a" : "#fff"); DOT[d].setAttribute("stroke", on ? "#6f4700" : "#9aa8a0"); }); }
  function graph(v) {
    var s = $("g"), i, d = "";
    s.innerHTML = "";
    for (i = 0; i <= MAX; i++) { el("line", { x1: X(i), x2: X(i), y1: Y(N0), y2: Y(0), stroke: "#ead0c2" }, s); el("text", { x: X(i), y: 231, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#16241e" }, s, i); }
    for (i = 0; i <= N0; i += 8) { el("line", { x1: X(0), x2: X(MAX), y1: Y(i), y2: Y(i), stroke: "#ead0c2" }, s); if (i) el("text", { x: 38, y: Y(i) + 4.5, "text-anchor": "end", "font-size": 13, "font-weight": 700, fill: "#16241e" }, s, i); }
    el("path", { d: "M44 14V214H354", fill: "none", stroke: "#16241e", "stroke-width": 2 }, s);
    el("path", { d: "M44 7l-5 10h10zM358 214l-10-5v10z", fill: "#16241e" }, s);
    el("text", { x: 54, y: 19, "font-size": 13, "font-weight": 700, fill: "#16241e" }, s, "Remaining nuclei · الأنوية المتبقية");
    el("text", { x: 340, y: 253, "text-anchor": "end", "font-size": 13, "font-weight": 700, fill: "#16241e" }, s, "t (number of half-lives) · عدد أعمار النصف");
    for (i = 0; i <= v + 1e-9; i += 0.02) d += (d ? "L" : "M") + X(i).toFixed(1) + " " + Y(left(i)).toFixed(1);
    if (d) el("path", { d: d, fill: "none", stroke: "#1b4535", "stroke-width": 2.6, "stroke-linejoin": "round" }, s);
    for (i = 0; i <= Math.floor(v + 1e-9); i++) el("circle", { cx: X(i), cy: Y(left(i)), r: 5, fill: "#1b4535", stroke: "#fff", "stroke-width": 1.5 }, s);
    i = Math.floor(v + 1e-9);
    if (i && Math.abs(v - i) < 1e-6) el("path", { d: "M" + X(i) + " 214V" + Y(left(i)) + "H44", fill: "none", stroke: "#b83a2b", "stroke-width": 1.5, "stroke-dasharray": "5 4" }, s);
  }
  function text() {
    var q = ISO[iso], u = q.u, b = $("go");
    b.disabled = t >= MAX;
    b.innerHTML = t >= MAX ? "انتهت التجربة <span class=\"en\">Finished</span>" : "اضغط هنا: مرور عمر نصف واحد <span class=\"en\">Tap: one half-life passes</span>";
    $("box").innerHTML = "<p><b>عمر النصف: " + m(time(1)) + " " + (q.w || u[0]) + '</b><span class="e2 en">Half-life of ' + q.en + "-" + q.a + ": " + time(1) + " " + u[1] + "</span></p>" +
      eq('<span class="ar">المتبقي</span>', '<span class="ar">الأصلي</span> (' + fr(1, 2) + ")<sup><i>t</i></sup>") + eq("remaining", "original " + "(" + fr(1, 2) + ")<sup><i>t</i></sup>") + eq("remaining", N0 + " (" + fr(1, 2) + ")<sup>" + t + "</sup>", '<span class="res">' + left(t) + "</span>") +
      "<p>" + m("<i>t</i>") + ' عدد أعمار النصف التي مرّت.<span class="e2 en"><i>t</i> is the number of half-lives that have passed.</span></p>' +
      '<p>يضمحل نصف الأنوية المتبقية تقريبًا في كل عمر نصف. وعمر النصف متوسط يُحسب بمراقبة عدد كبير من الاضمحلالات.<span class="e2 en">In each half-life, approximately half of the remaining nuclei decay. The half-life is an average found by observing a large number of decays.</span></p>';
    var r = "";
    for (var i = 0; i <= t; i++) r += "<tr" + (i === t ? ' class="now"' : "") + "><td>" + i + "</td><td>" + m(i ? time(i) : "0") + "</td><td>" + left(i) + "</td><td>" + m(i ? fr(1, Math.pow(2, i)) : "1") + "</td></tr>";
    $("tb").innerHTML = "<table><tr><th>عدد أعمار النصف<span class=\"en\">Half-lives</span></th><th>الزمن (" + u[0] + ")<span class=\"en\">Time (" + u[1] + ")</span></th><th>المتبقي<span class=\"en\">Remaining</span></th><th>الجزء المتبقي<span class=\"en\">Fraction</span></th></tr>" + r + "</table>";
    $("re").hidden = !t;
    $("how").hidden = t >= MAX;
  }
  function reset() { cancelAnimationFrame(raf); busy = false; t = 0; tabs(); nuclei(); graph(0); text(); }
  $("re").onclick = reset;
  $("go").onclick = function () {
    if (busy || t >= MAX) return;
    busy = true; $("go").disabled = true;
    var s = null;
    raf = requestAnimationFrame(function f(now) {
      if (s === null) s = now;
      var k = Math.min(1, (now - s) / 1400);
      if (k < 1) { graph(t + k * 0.999); paint(Math.round(left(t + k))); raf = requestAnimationFrame(f); return; }
      t++; busy = false; paint(left(t)); graph(t); text();
      if (t >= 3 && $("qz").hidden) { $("qz").hidden = false; quiz(); }
    });
  };

  var Q = [
    { ar: "بعد مرور 3 أعمار نصف، ما الجزء المتبقي من الأنوية؟", en: "After 3 half-lives, what fraction of the nuclei remains?",
      o: [m(fr(1, 8)), m(fr(1, 3)), m(fr(1, 6)), m(fr(7, 8))], w: eq("(" + fr(1, 2) + ")<sup>3</sup>", fr(1, 8)) },
    { ar: "نشاطية عينة من اليود-131 تساوي " + m("8 × 10<sup>5</sup>") + " اضمحلال/ثانية (" + m("Bq") + ")، وعمر النصف له 8.07 أيام. ما نشاطيتها بعد 16.14 يومًا؟", en: "The activity of an iodine-131 sample is 8 × 10<sup>5</sup> decays/s (Bq). Its half-life is 8.07 days. What is its activity after 16.14 days?",
      o: [m("2 × 10<sup>5</sup> Bq"), m("4 × 10<sup>5</sup> Bq"), m("1 × 10<sup>5</sup> Bq"), m("16 × 10<sup>5</sup> Bq")],
      w: eq("<i>t</i>", fr("16.14", "8.07"), "2") + eq("remaining", "8 × 10<sup>5</sup> (" + fr(1, 2) + ")<sup>2</sup>", '<span class="res">2 × 10<sup>5</sup> Bq</span>') },
    { ar: "بقي في عينة عضوية " + m(fr(1, 8)) + " كمية الكربون-14 الأصلية، وعمر النصف له 5730 سنة. ما عمر العينة؟", en: "One-eighth of the original carbon-14 remains in an organic sample. Its half-life is 5730 years. How old is the sample?",
      o: [17190, 11460, 45840, 5730].map(function (v) { return m(v) + " سنة " + m("years"); }),
      w: eq(fr(1, 8), "(" + fr(1, 2) + ")<sup>3</sup>") + "<p>مرّت 3 أعمار نصف.<span class=\"e2 en\">3 half-lives have passed.</span></p>" + eq("3 × 5730", '<span class="res">17190 years</span>') }
  ], qi = 0;
  function quiz() {
    var b = $("qz"), q = Q[qi], tries = 0;
    if (!q) { b.innerHTML = '<p class="say ok">انتهت الأسئلة. <span class="en">Questions completed.</span></p><button class="lnk" id="rq">أعد الأسئلة <span class="en">Repeat</span></button>'; $("rq").onclick = function () { qi = 0; quiz(); }; return; }
    b.innerHTML = "<p><b>" + (qi + 1) + ". " + q.ar + '</b><span class="e2 en">' + q.en + "</span></p>" + sh(q.o.map(function (o, i) { return '<button type="button" class="op" data-k="' + i + '"><span>' + o + "</span></button>"; })).join("") + '<p class="say" id="say"></p><div id="why"></div>';
    var ops = [].slice.call(b.querySelectorAll(".op")), say = $("say");
    ops.forEach(function (o) {
      o.onclick = function () {
        var ok = o.dataset.k === "0"; tries++;
        if (!ok) { o.classList.add("no"); o.disabled = true; }
        if (ok || tries > 1) {
          ops.forEach(function (z) { z.disabled = true; if (z.dataset.k === "0") z.classList.add("good"); });
          say.className = "say " + (ok ? "ok" : "bad"); say.innerHTML = ok ? 'صح <span class="en">Correct</span>' : 'الإجابة الصحيحة باللون الأخضر. <span class="en">The correct answer is in green.</span>';
          $("why").innerHTML = q.w + '<button class="btn" id="nq">التالي <span class="en">Next</span></button>';
          $("nq").onclick = function () { qi++; quiz(); };
        } else { say.className = "say bad"; say.innerHTML = 'خطأ، حاول مرة ثانية <span class="en">Try again</span>'; }
      };
    });
  }
  var LAST = 0;
  [$("qz")].forEach(function (b) {
    b.addEventListener("click", function (e) {
      if (!e.target.closest("button")) return;
      var d = Date.now();
      if (d - LAST < 400) { e.stopPropagation(); e.preventDefault(); } else LAST = d;
    }, true);
  });
  $("g").style.cursor = "pointer";
  $("g").addEventListener("click", function () { $("go").click(); });
  reset();
})();
