/* تجربة التماسك والتلاصق: الجسيمات، الأنبوب، القطرة، ثم الأسئلة */
(function () {
  function $(i) { return document.getElementById(i); }
  function b2(a, e, c) { return '<p class="' + (c || "") + '"><b>' + a + '</b><span class="e2 en">' + e + "</span></p>"; }
  var svg = $("v"), NS = "http://www.w3.org/2000/svg", cur = 0, raf = 0, still = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  var CO = "#1b6b45", AD = "#a8401f", INK = "#16241e";
  var MT = {
    w: { a: "ماء", e: "Water", f: "#bfe0f0", s: "#2f7ea3" },
    h: { a: "زئبق", e: "Mercury", f: "#c3c8ce", s: "#666e77" },
    g: { a: "زجاج", e: "Glass", f: "#eef3f1", s: "#8aa197" }
  };
  function el(t, a, p, tx) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (tx != null) e.textContent = tx; (p || svg).appendChild(e); return e; }
  function txt(x, y, t, o) { var a = { x: x, y: y, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: INK }; for (var k in o || {}) a[k] = o[k]; return el("text", a, null, t); }
  function arrow(x1, y1, x2, y2, c) {
    var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, bx = x2 - ux * 10, by = y2 - uy * 10;
    el("path", { d: "M" + x1 + " " + y1 + "L" + bx + " " + by, stroke: c, "stroke-width": 3.4, fill: "none" });
    el("path", { d: "M" + x2 + " " + y2 + "L" + (bx - uy * 5.5) + " " + (by + ux * 5.5) + "L" + (bx + uy * 5.5) + " " + (by - ux * 5.5) + "z", fill: c });
  }
  function run(ms, f, end) {
    cancelAnimationFrame(raf);
    if (still) { f(1); if (end) end(); return; }
    var t0 = null;
    raf = requestAnimationFrame(function s(t) { if (t0 === null) t0 = t; var u = Math.min(1, (t - t0) / ms); f(u); if (u < 1) raf = requestAnimationFrame(s); else if (end) end(); });
  }
  function ease(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function size(h) { svg.setAttribute("viewBox", "0 0 360 " + h); }

  var T = [["الجسيمات", "Particles"], ["الأنبوب", "Glass tube"], ["القطرة", "Drop"], ["الأسئلة", "Questions"]];
  function tabs() {
    $("tb3").innerHTML = T.map(function (t, i) { return '<button type="button" class="' + (i === cur ? "on" : "") + '" data-i="' + i + '">' + t[0] + '<small class="en">' + t[1] + "</small></button>"; }).join("");
    [].forEach.call($("tb3").children, function (b) { b.onclick = function () { go(+b.dataset.i); }; });
  }
  function go(i) {
    cancelAnimationFrame(raf); cur = i; tabs(); $("ctl").innerHTML = ""; svg.innerHTML = "";
    svg.parentNode.hidden = i === 3;
    [pair, tube, drop, quiz][i]();
  }
  function next(b, i) { b.insertAdjacentHTML("beforeend", '<button class="btn" id="nx">التالي: ' + T[i][0] + ' <span class="en">Next</span></button>'); $("nx").onclick = function () { go(i); window.scrollTo(0, 0); }; }

  /* 1) الجسيمات */
  var P = ["w", "w"], seen = {};
  function ball(k, x, y) {
    var m = MT[k];
    if (k === "g") el("rect", { x: x - 34, y: y - 34, width: 68, height: 68, rx: 5, fill: m.f, stroke: m.s, "stroke-width": 2.4 });
    else el("circle", { cx: x, cy: y, r: 34, fill: m.f, stroke: m.s, "stroke-width": 2.4 });
    txt(x, y + 1, m.a, { "font-size": 16, "font-family": "Plex Arabic,Arimo" }); txt(x, y + 18, m.e, { "font-size": 12, "font-weight": 400 });
  }
  function pair() {
    size(150);
    function col(n) { return ["w", "h", "g"].map(function (k) { return '<button type="button" class="op' + (P[n] === k ? " on" : "") + '" data-n="' + n + '" data-k="' + k + '"><span>' + MT[k].a + '<small class="en">' + MT[k].e + "</small></span></button>"; }).join(""); }
    $("ctl").innerHTML = '<div class="pr"><div><p>الجسيم الأول<span class="e2 en" style="text-align:center">First particle</span></p>' + col(0) + '</div><div><p>الجسيم الثاني<span class="e2 en" style="text-align:center">Second particle</span></p>' + col(1) + "</div></div>";
    [].forEach.call($("ctl").querySelectorAll(".op"), function (b) { b.onclick = function () { P[+b.dataset.n] = b.dataset.k; pair(); }; });
    var same = P[0] === P[1], c = same ? CO : AD;
    seen[same ? "c" : "a"] = 1;
    var b = $("box");
    b.innerHTML = '<p class="' + (same ? "co" : "ad") + '" style="font-size:19px"><b>' + (same ? "قوى التماسك" : "قوى التلاصق") + ' <span class="en">' + (same ? "Cohesive forces" : "Adhesive forces") + "</span></b></p>" +
      (same ? b2("تجاذب بين جسيمات المادة نفسها: " + MT[P[0]].a + " مع " + MT[P[1]].a + ".", "Attraction between particles of the same substance: " + MT[P[0]].e.toLowerCase() + "–" + MT[P[1]].e.toLowerCase() + ".")
        : b2("تجاذب بين جسيمات مادتين مختلفتين: " + MT[P[0]].a + " مع " + MT[P[1]].a + ".", "Attraction between particles of different substances: " + MT[P[0]].e.toLowerCase() + "–" + MT[P[1]].e.toLowerCase() + "."));
    if (seen.c && seen.a) next(b, 1); else b.insertAdjacentHTML("beforeend", b2("غيّر أحد الجسيمين، ولاحظ اسم القوة.", "Change one of the particles and watch the name of the force."));
    run(1100, function (u) {
      var d = 105 - 62 * ease(u); svg.innerHTML = "";
      ball(P[0], 180 + d, 62); ball(P[1], 180 - d, 62);
      if (u < 1) { var q = Math.min(34, d - 36); if (q > 12) { arrow(180 + d - 35, 62, 180 + d - 35 - q, 62, c); arrow(180 - d + 35, 62, 180 - d + 35 + q, 62, c); } }
      else { arrow(262, 118, 224, 118, c); arrow(98, 118, 136, 118, c); txt(180, 123, same ? "Cohesive" : "Adhesive", { fill: c }); }
    });
  }

  /* 2) الأنبوب */
  var Y0 = 128, BOT = 214;
  function beaker(x0, k, u) {
    var m = MT[k], g = k === "w" ? 1 : -1, xl = x0 + 12, xr = x0 + 148, cx = x0 + 80, ri = 8, w = 3;
    var tb = 84 + 92 * ease(u / 0.55), inn = tb > Y0 + 2, s = ease((u - 0.4) / 0.6), z = k === "w" ? 1 : 0.42, H = (k === "w" ? 42 : 16) * s, d = "", x, y, i;
    function wall(q) { return Math.exp(-q / 6); }
    for (x = xl; x <= xr + 0.01; x += 2) {
      y = 9 * z * (wall(x - xl) + wall(xr - x));
      if (inn) { var q = Math.abs(x - cx) - ri - w; y += 9 * z * s * wall(Math.max(0, q)); }
      d += (d ? "L" : "M") + x + " " + (Y0 - g * y).toFixed(2);
    }
    el("path", { d: d + "L" + xr + " " + BOT + "L" + xl + " " + BOT + "z", fill: m.f });
    el("path", { d: d, fill: "none", stroke: m.s, "stroke-width": 2 });
    var top = tb - 158;
    el("rect", { x: cx - ri - w, y: top, width: 2 * (ri + w), height: 158, fill: "#fff" });
    if (inn) {
      var yi = Y0 - g * H, p = "";
      for (i = -8; i <= 8; i++) p += (p ? "L" : "M") + (cx + i) + " " + (yi - g * 5 * s * i * i / 64).toFixed(2);
      el("path", { d: p + "L" + (cx + ri) + " " + tb + "L" + (cx - ri) + " " + tb + "z", fill: m.f });
      el("path", { d: p, fill: "none", stroke: m.s, "stroke-width": 2 });
    }
    [-ri - w, ri].forEach(function (o) { el("rect", { x: cx + o, y: top, width: w, height: 158, fill: "#dfe9e5", stroke: "#7d958b", "stroke-width": 0.9 }); });
    el("path", { d: "M" + (xl - 1.5) + " 82V" + (BOT + 1.5) + "H" + (xr + 1.5) + "V82", fill: "none", stroke: "#7d958b", "stroke-width": 3, "stroke-linejoin": "round" });
    txt(x0 + 80, 236, m.a, { "font-size": 16, "font-family": "Plex Arabic,Arimo" }); txt(x0 + 80, 252, m.e, { "font-size": 13, "font-weight": 400 });
  }
  /* تكبير عند جدار الزجاج: طول السهم يقارن بين القوتين */
  function zoom(x0, k) {
    var m = MT[k], g = k === "w" ? 1 : -1, y0 = 268, id = "cl" + k, i, j;
    var cp = el("clipPath", { id: id }); el("rect", { x: x0 + 6, y: y0, width: 148, height: 116, rx: 6 }, cp);
    var G = el("g", { "clip-path": "url(#" + id + ")" });
    el("rect", { x: x0 + 6, y: y0, width: 148, height: 116, fill: "#fff" }, G);
    el("rect", { x: x0 + 6, y: y0, width: 30, height: 116, fill: "#dfe9e5" }, G);
    for (j = 0; j < 8; j++) for (i = 0; i < 2; i++) el("rect", { x: x0 + 9 + i * 14, y: y0 + 2 + j * 15, width: 11, height: 11, rx: 2, fill: "#fff", stroke: "#7d958b" }, G);
    for (j = -4; j < 9; j++) for (i = 0; i < 8; i++) {
      var x = x0 + 45 + i * 16 + (j & 1 ? 8 : 0), y = y0 + 8 + j * 14.5, sf = y0 + 44 - g * 34 * Math.exp(-(x - x0 - 45) / 26) + (g < 0 ? -14 : 14);
      if (y > sf) el("circle", { cx: x, cy: y, r: 6.6, fill: m.f, stroke: m.s, "stroke-width": 1.2 }, G);
    }
    el("rect", { x: x0 + 6, y: y0, width: 148, height: 116, rx: 6, fill: "none", stroke: "#b9c6be", "stroke-width": 1.4 });
    var px = x0 + 53, py = y0 + 80, a = k === "w" ? 34 : 17, c = k === "w" ? 17 : 34;
    el("circle", { cx: px, cy: py, r: 8.5, fill: "#d4ab5a", stroke: "#6f4700", "stroke-width": 1.8 });
    arrow(px - 9, py, px - 9 - a, py, AD); arrow(px + 9, py, px + 9 + c, py, CO);
  }
  function tube() {
    size(400); var down = false;
    function draw(u) { svg.innerHTML = ""; beaker(0, "w", u); beaker(200, "h", u); if (u >= 1) { zoom(0, "w"); zoom(200, "h"); } else if (!u) txt(180, 330, "؟", { "font-size": 34, fill: "#b9c6be" }); }
    draw(0);
    $("ctl").innerHTML = '<button class="btn" id="go">ابدأ التجربة <span class="en">Start</span></button>';
    var b = $("box");
    b.innerHTML = b2("أنبوب زجاجي رفيع فوق الماء، وآخر فوق الزئبق. ماذا يحدث لسطح كل سائل داخل الأنبوب؟", "One narrow glass tube is above water and one is above mercury. What happens to each liquid surface inside the tube?");
    $("go").onclick = function () {
      if (down) { tube(); return; }
      down = true; var t = this; t.disabled = true;
      run(2600, draw, function () {
        t.disabled = false; t.innerHTML = 'أعد التجربة <span class="en">Restart</span>';
        b.innerHTML = '<p style="text-align:center"><b class="ad">◄ التلاصق مع الزجاج <span class="en">Adhesion</span></b><br><b class="co">التماسك مع السائل <span class="en">Cohesion</span> ►</b></p><p class="e2 en" style="text-align:center">السهم الأطول = القوة الأكبر · Longer arrow = greater force</p>' +
          '<div class="st"><p><b class="n">الماء <span class="en">Water</span></b></p>' + eqn("التلاصق", "&gt;", "التماسك") + b2("يرتفع الماء داخل الأنبوب، ويرتفع عند جدار الزجاج.", "Adhesion &gt; cohesion. Water rises inside the tube and climbs the glass wall.") + "</div>" +
          '<div class="st"><p><b class="n">الزئبق <span class="en">Mercury</span></b></p>' + eqn("التماسك", "&gt;", "التلاصق") + b2("ينخفض سطح الزئبق داخل الأنبوب، وينخفض عند جدار الزجاج.", "Cohesion &gt; adhesion. Mercury is depressed inside the tube and at the glass wall.") + "</div>";
        next(b, 2);
      });
    };
  }
  function eqn(a, s, c) { return '<p style="text-align:center;font-size:18px"><b class="' + (a === "التلاصق" ? "ad" : "co") + '">قوى ' + a + "</b> أكبر من <b class=\"" + (c === "التلاصق" ? "ad" : "co") + '">قوى ' + c + "</b></p>"; }

  /* 3) القطرة */
  function drop() {
    size(170);
    function one(cx, k, u) {
      var m = MT[k], f = ease(u / 0.45), s = ease((u - 0.45) / 0.55), W = k === "w";
      var rx = 18 + (W ? 26 : 1.5) * s, up = 18 - (W ? 3 : 1.5) * s, lo = 18 - (W ? 18 : 2) * s, y = 112 - lo - 66 * (1 - f * f);
      el("path", { d: "M" + (cx - rx) + " " + y + "A" + rx + " " + up + " 0 0 1 " + (cx + rx) + " " + y + (lo > 0.3 ? "A" + rx + " " + lo + " 0 0 1 " + (cx - rx) + " " + y : "") + "z", fill: m.f, stroke: m.s, "stroke-width": 2 });
      txt(cx, 146, m.a, { "font-size": 16, "font-family": "Plex Arabic,Arimo" }); txt(cx, 162, m.e, { "font-size": 13, "font-weight": 400 });
    }
    function draw(u) { svg.innerHTML = ""; el("rect", { x: 14, y: 113, width: 332, height: 9, fill: "#dfe9e5", stroke: "#7d958b" }); one(90, "w", u); one(270, "h", u); }
    draw(0);
    $("ctl").innerHTML = '<button class="btn" id="go">ابدأ التجربة <span class="en">Start</span></button>';
    var b = $("box"), dn = false;
    b.innerHTML = b2("قطرة ماء وقطرة زئبق فوق سطح زجاجي أملس. ما شكل كل قطرة بعد أن تستقر؟", "A drop of water and a drop of mercury are above a smooth glass surface. What is the shape of each drop when it settles?");
    $("go").onclick = function () {
      if (dn) { drop(); return; }
      dn = true; var t = this; t.disabled = true;
      run(1900, draw, function () {
        t.disabled = false; t.innerHTML = 'أعد التجربة <span class="en">Restart</span>';
        b.innerHTML = '<div><p><b class="n">الماء <span class="en">Water</span></b></p>' + b2("تتسطح القطرة على الزجاج، لأن قوى التماسك بين جزيئات الماء أضعف من قوى التلاصق بين الماء والزجاج.", "The drop flattens out on the glass, because the cohesive forces between water molecules are weaker than the adhesive forces between water and glass.") + '</div><div class="st"><p><b class="n">الزئبق <span class="en">Mercury</span></b></p>' +
          b2("تبقى القطرة كروية تقريبًا، لأن قوى التماسك بين ذرات الزئبق قوية جدًا، وأكبر من قوى التلاصق بين الزئبق والزجاج.", "The drop stays nearly spherical, because the cohesive forces between mercury atoms are very strong, stronger than the adhesive forces between mercury and glass.") + "</div>" +
          '<div class="cmp st"><table><tr><th></th><th>التماسك<span class="en">Cohesive</span></th><th>التلاصق<span class="en">Adhesive</span></th></tr><tr><td>بين<span class="en">Between</span></td><td>جسيمات المادة نفسها<span class="en">Same substance</span></td><td>جسيمات مادتين مختلفتين<span class="en">Different substances</span></td></tr><tr><td>مثال<span class="en">Example</span></td><td>ماء مع ماء<span class="en">Water–water</span></td><td>ماء مع زجاج<span class="en">Water–glass</span></td></tr></table></div>';
        next(b, 3);
      });
    };
  }

  /* 4) الأسئلة: الخيار الأول هو الصحيح ويتغير ترتيب العرض */
  var Q = [
    ["ما اسم قوى التجاذب بين جزيئات الماء وجزيئات الزجاج؟", "What are the attractive forces between water molecules and glass called?",
      [["قوى التلاصق", "Adhesive forces"], ["قوى التماسك", "Cohesive forces"], ["قوى الاحتكاك", "Frictional forces"], ["قوى الجاذبية", "Gravitational forces"]],
      "الماء والزجاج مادتان مختلفتان.", "Water and glass are different substances."],
    ["لماذا يرتفع الماء داخل أنبوب زجاجي ضيق؟", "Why does water climb up inside a narrow glass tube?",
      [["قوى التلاصق أكبر من قوى التماسك", "Adhesion &gt; cohesion"], ["قوى التماسك أكبر من قوى التلاصق", "Cohesion &gt; adhesion"], ["كثافة الماء تقل", "The density of water decreases"], ["الجاذبية تزداد", "Gravity increases"]],
      "ينجذب الماء إلى الزجاج أكثر من انجذاب جزيئاته بعضها إلى بعض، فيرتفع.", "Water is attracted to the glass more strongly than its molecules attract one another, so it rises."],
    ["لماذا ينخفض سطح الزئبق عند الأنبوب الزجاجي؟", "Why is the surface of mercury depressed by the glass tube?",
      [["قوى التماسك بين ذرات الزئبق أكبر من قوى التلاصق مع الزجاج", "Cohesion between mercury atoms &gt; adhesion with glass"], ["قوى التلاصق مع الزجاج أكبر من قوى التماسك بين ذرات الزئبق", "Adhesion with glass &gt; cohesion between mercury atoms"], ["قوى التماسك تساوي قوى التلاصق مع الزجاج", "Cohesion = adhesion with glass"], ["لا توجد قوى تماسك بين ذرات الزئبق", "There are no cohesive forces between mercury atoms"]],
      "تنجذب ذرات الزئبق بعضها إلى بعض أكثر من انجذابها إلى الزجاج.", "Mercury atoms attract one another more strongly than they are attracted to the glass."]
  ];
  function quiz() { ask(0); }
  function ask(i) {
    var q = Q[i], b = $("box"), tries = 0, o = q[2].map(function (x, k) { return [k, x]; });
    for (var n = o.length - 1; n > 0; n--) { var j = Math.floor(Math.random() * (n + 1)), t = o[n]; o[n] = o[j]; o[j] = t; }
    b.innerHTML = b2("السؤال " + (i + 1) + " من " + Q.length + ": " + q[0], q[1]) + o.map(function (x) { return '<button type="button" class="op" data-k="' + x[0] + '"><span>' + x[1][0] + '<span class="e2 en">' + x[1][1] + "</span></span></button>"; }).join("") + '<p class="say" id="say"></p><div id="why"></div>';
    var ops = [].slice.call(b.querySelectorAll(".op"));
    ops.forEach(function (z) {
      z.onclick = function () {
        var ok = z.dataset.k === "0", s = $("say"); tries++;
        if (tries === 1 && window.EGT) EGT.ans(ok);
        if (!ok) { z.classList.add("no"); z.disabled = true; }
        s.className = "say " + (ok ? "ok" : "bad");
        if (!ok && tries < 2) { s.innerHTML = 'خطأ، حاول مرة ثانية <span class="en">Try again</span>'; return; }
        ops.forEach(function (y) { y.disabled = true; if (y.dataset.k === "0") y.classList.add("good"); });
        s.innerHTML = ok ? 'صح <span class="en">Correct</span>' : 'الإجابة الصحيحة باللون الأخضر <span class="en">The correct answer is in green</span>';
        $("why").innerHTML = b2(q[3], q[4]) + (i < Q.length - 1 ? '<button class="btn" id="nx">التالي <span class="en">Next</span></button>' : '<p class="say ok">انتهت التجربة <span class="en">Finished</span></p><button class="lnk" id="nx">أعد التجربة من البداية <span class="en">Restart</span></button>');
        $("nx").onclick = function () { if (i < Q.length - 1) ask(i + 1); else { seen = {}; P = ["w", "w"]; go(0); window.scrollTo(0, 0); } };
      };
    });
  }
  go(0);
})();
