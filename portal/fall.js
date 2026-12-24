/* سقوط جسم من 30 m: الطالب يحرّك الكرة أو يسقطها، وأعمدة الطاقة تتغير معها، ثم الحل خطوة بخطوة */
(function () {
  function $(i) { return document.getElementById(i); }
  function m(s) { return '<span class="m">' + s + "</span>"; }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eq() { return '<div class="eq"><span>' + [].join.call(arguments, "</span><span>=</span><span>") + "</span></div>"; }
  function rt(s) { return '<span class="rt"><svg viewBox="0 0 11 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 15L3 13L6.5 23L11 .8" fill="none" stroke="currentColor" stroke-width="1.7" vector-effect="non-scaling-stroke"/></svg><span>' + s + "</span></span>"; }
  var NS = "http://www.w3.org/2000/svg", svg = $("v"), still = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  var M = 5, G = 9.8, H = 30, E = 1470, TOP = 78, BOT = 384, R = 15, BX = 128, h = 30, raf = 0, trail = false, step = 0, rest = false, up2 = false; /* rest: اصطدم الجسم بالأرض وتوقف */
  var GP = "#2f7ea3", KE = "#c4611b", INK = "#16241e", GR = "#1b4535";
  function el(t, a, p, tx) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (tx != null) e.textContent = tx; (p || svg).appendChild(e); return e; }
  function tx(x, y, s, a, p) { var z = { x: x, y: y, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: INK }; for (var k in a || {}) z[k] = a[k]; return el("text", z, p, s); }
  function Y(q) { return BOT - (BOT - TOP) * q / H; }
  function spd(q) { return Math.sqrt(2 * G * (H - q)); }
  function set(e, a) { for (var k in a) e.setAttribute(k, a[k]); }

  /* الأجزاء الثابتة */
  var df = el("defs", {}), sk = el("linearGradient", { id: "sk", x1: 0, y1: 0, x2: 0, y2: 1 }, df), rb = el("radialGradient", { id: "rb", cx: ".35", cy: ".3", r: ".8" }, df), i, q;
  el("stop", { offset: 0, "stop-color": "#cfe6ee" }, sk); el("stop", { offset: 1, "stop-color": "#f7f8f3" }, sk);
  el("stop", { offset: 0, "stop-color": "#ff9db8" }, rb); el("stop", { offset: 1, "stop-color": "#c22a5b" }, rb);
  el("rect", { x: 0, y: 0, width: 188, height: BOT, fill: "url(#sk)" });
  el("rect", { x: 0, y: BOT, width: 188, height: 56, fill: "#7d9b62" }); el("rect", { x: 0, y: BOT, width: 188, height: 5, fill: "#56743f" });
  tx(94, BOT + 25, "مستوى الإسناد: سطح الأرض", { "font-size": 14, "font-family": "Plex Arabic,Arimo", direction: "rtl" }); tx(94, BOT + 44, "Reference level: h = 0, GPE = 0", { "font-size": 11.5 });
  /* البرج والمسطرة */
  el("rect", { x: 34, y: TOP, width: 46, height: BOT - TOP, fill: GR }); el("rect", { x: 29, y: TOP - 7, width: 56, height: 8, fill: "#12342a" });
  for (i = 0; i < 10; i++) for (q = 0; q < 2; q++) el("rect", { x: 41 + q * 19, y: TOP + 10 + i * 30, width: 13, height: 15, fill: (i * 3 + q * 2) % 5 < 2 ? "#e2c07a" : "#3b6654" });
  for (i = 0; i <= 30; i += 5) { el("path", { d: "M27 " + Y(i) + "H34", stroke: INK, "stroke-width": 1.6 }); tx(24, Y(i) + 4.5, i, { "text-anchor": "end" }); }
  var hx = tx(17, TOP - 14, "", { "font-size": 12 }); el("tspan", { "font-style": "italic" }, hx, "h"); el("tspan", {}, hx, " (m)");
  [["A", 30], ["B", 20], ["C", 0]].forEach(function (a) {
    if (a[1]) el("path", { d: "M84 " + Y(a[1]) + "H164", stroke: "#5d6b64", "stroke-width": 1.2, "stroke-dasharray": "4 4" });
    tx(175, Y(a[1]) + (a[1] ? 5 : -5), a[0], { "font-size": 17 });
  });
  /* الذراع التي تحمل الكرة */
  el("path", { d: "M57 " + (TOP - 7) + "V22H" + BX + "V34", fill: "none", stroke: "#4c5a53", "stroke-width": 5, "stroke-linejoin": "round" });
  var claw = el("path", { fill: "none", stroke: "#4c5a53", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" });
  /* آثار الكرة كل نصف ثانية */
  var ghosts = [0, 0.5, 1, 1.5, 2].map(function (t) { var z = H - G * t * t / 2; return { h: z, e: el("circle", { cx: BX, cy: Y(z) - R, r: R, fill: "#c22a5b", opacity: 0 }) }; });
  var dust = el("g", { opacity: 0 });
  [[-1, 0], [1, 0], [-1, 5], [1, 5]].forEach(function (d) { el("circle", { r: 4, fill: "#b9b08f", "data-s": d[0], "data-q": d[1] }, dust); });
  var arr = el("g", {}), as = el("path", { stroke: GR, "stroke-width": 4 }, arr), ah = el("path", { fill: GR }, arr), av = tx(0, 0, "v", { "font-style": "italic", "font-size": 16, fill: GR }, arr);
  var ball = el("g", { id: "ball", tabindex: 0, role: "slider", "aria-label": "ارتفاع الكرة بالمتر", "aria-valuemin": 0, "aria-valuemax": 30 });
  el("circle", { r: 34, fill: "transparent" }, ball); el("circle", { r: R, fill: "url(#rb)", stroke: "#8d1a40", "stroke-width": 1.2 }, ball);
  /* عمودان: الطاقة الميكانيكية في البداية عند A، والطاقة الميكانيكية عند موضع الكرة، وبينهما علامة = */
  var B = {}, HT = BOT - TOP;
  function sub(x, y, a, s, o, p) { var t = tx(x, y, "", o, p); el("tspan", { "font-style": "italic" }, t, a); el("tspan", { "font-size": "72%", dy: 4 }, t, s); return t; }
  [["i", 196, "الابتدائية", "Initial"], ["f", 296, "النهائية", "Final"]].forEach(function (b) {
    var x = b[1], c = x + 30, k = b[0];
    el("rect", { x: x, y: TOP, width: 60, height: HT, fill: GP });
    B[k] = el("rect", { x: x, y: TOP, width: 60, height: 0, fill: KE });
    el("rect", { x: x, y: TOP, width: 60, height: HT, fill: "none", stroke: INK, "stroke-width": 1.6 });
    B[k + "g"] = el("g", {}); tx(c, 0, "GPE", { fill: "#fff", "font-size": 15, "font-style": "italic" }, B[k + "g"]); B[k + "gv"] = tx(c, 17, "", { fill: "#fff", "font-size": 13.5 }, B[k + "g"]);
    B[k + "k"] = el("g", {}); tx(c, 0, "KE", { fill: "#fff", "font-size": 15, "font-style": "italic" }, B[k + "k"]); B[k + "kv"] = tx(c, 17, "", { fill: "#fff", "font-size": 13.5 }, B[k + "k"]);
    tx(c, 24, b[2], { "font-size": 15, "font-family": "Plex Arabic,Arimo", direction: "rtl" }); tx(c, 40, b[3], { "font-size": 12.5, "font-weight": 400 });
    sub(c, 62, "ME", k, { "font-size": 18, fill: GR });
    B[k + "t"] = tx(c, BOT + 21, "1470 J", { fill: GR, "font-size": 16 });
  });
  var EQ = [tx(276, 63, "=", { "font-size": 26, fill: "#a11616" }), tx(276, (TOP + BOT) / 2 + 12, "=", { "font-size": 40, fill: "#a11616" }), tx(276, BOT + 22, "=", { "font-size": 22, fill: "#a11616" })];
  /* بعد التوقف: الطاقة لم تختفِ، بل تحولت */
  var heat = el("g", { opacity: 0 });
  el("rect", { x: 296, y: TOP, width: 60, height: HT, fill: "#fbf1ec", stroke: "#a8401f", "stroke-width": 1.6, "stroke-dasharray": "5 4" }, heat);
  ["طاقة", "حرارية", "وصوت"].forEach(function (s, n) { tx(326, 190 + n * 21, s, { "font-size": 15, "font-family": "Plex Arabic,Arimo", direction: "rtl", fill: "#a8401f" }, heat); });
  ["Thermal", "energy", "and sound"].forEach(function (s, n) { tx(326, 256 + n * 15, s, { "font-size": 11.5, "font-weight": 400, fill: "#a8401f" }, heat); });
  ["ليست طاقة", "ميكانيكية"].forEach(function (s, n) { tx(326, 97 + n * 16, s, { "font-size": 11.5, "font-family": "Plex Arabic,Arimo", direction: "rtl" }, heat); });
  ["Not", "mechanical", "energy"].forEach(function (s, n) { tx(326, 130 + n * 12, s, { "font-size": 10.5, "font-weight": 400 }, heat); });
  tx(326, 312, "1470 J", { "font-size": 15, fill: "#a8401f" }, heat);
  tx(226, BOT + 42, "A", { "font-size": 15 }); var at = tx(324, BOT + 42, "", { "font-size": 12.5, "font-family": "Arimo,Plex Arabic" }), at2 = tx(324, BOT + 51, "", { "font-size": 9.5, "font-weight": 400 });
  function lab(k, g, a) { /* الكتابة داخل كل جزء تظهر عندما يتسع لها */
    B[k].setAttribute("height", HT - a);
    B[k + "gv"].textContent = g + " J"; B[k + "kv"].textContent = E - g + " J";
    set(B[k + "g"], { transform: "translate(0," + (BOT - a / 2 - 3) + ")", opacity: a > 38 ? 1 : 0 });
    set(B[k + "k"], { transform: "translate(0," + (TOP + (HT - a) / 2 - 3) + ")", opacity: HT - a > 38 ? 1 : 0 });
  }

  /* نوع التصادم يحدد الطاقة الميكانيكية بعد الاصطدام مباشرة */
  var COL = '<p class="ch">الطاقة الميكانيكية للجسم ' + m("<i>GPE</i> + <i>KE</i>") + ' بعد الاصطدام مباشرة تعتمد على نوع التصادم:<span class="e2 en">The body’s ME (GPE + KE) just after the impact depends on the type of collision:</span></p><table class="ct"><tr><th>نوع التصادم<span class="en">Collision</span></th><th>الجسم<span class="en">The body</span></th><th>' + m("<i>ME</i><sub>f</sub>") + "</th></tr>" + [
    ["مرن", "Elastic", "يرتد بسرعة الاصطدام نفسها", "bounces at the same speed it hit with", "= 1470 J"],
    ["غير مرن", "Inelastic", "يرتد بسرعة أقل", "bounces more slowly", "&lt; 1470 J<br>&gt; 0"],
    ["عديم المرونة", "Perfectly inelastic", "لا يرتد ويتوقف", "stops, no bounce", "= 0"],
    ["فوق مرن (انفجاري)", "Superelastic (explosive)", "يرتد بسرعة أكبر، لأن طاقة مختزنة تحررت، كطاقة نابض مضغوط", "bounces faster, because stored energy is released, such as in a compressed spring", "&gt; 1470 J"]
  ].map(function (c, i) { return "<tr" + (i === 2 ? ' class="now2"' : "") + "><td><b>" + c[0] + '</b><span class="en">' + c[1] + "</span></td><td>" + c[2] + '<span class="en">' + c[3] + "</span></td><td>" + m(c[4]) + "</td></tr>"; }).join("") + "</table>";
  function row(a) { return '<b class="gp">' + a[0] + "</b><s>+</s><b class=\"ke\">" + a[1] + '</b><u>=</u><b class="gp">' + a[2] + "</b><s>+</s><b class=\"ke\">" + a[3] + "</b>"; }
  function draw() {
    var g = Math.round(M * G * h), k = rest ? 0 : E - g, v = rest ? 0 : spd(h), y = Y(h) - R, a = HT * h / H, L = v / 24.25 * 46, up = h > 29.99;
    ball.setAttribute("transform", "translate(" + BX + " " + y + ")"); ball.setAttribute("aria-valuenow", Math.round(h));
    claw.setAttribute("d", up ? "M" + (BX - 13) + " 58L" + (BX - 17) + " 46L" + BX + " 34L" + (BX + 17) + " 46L" + (BX + 13) + " 58" : "M" + (BX - 27) + " 54L" + (BX - 20) + " 40L" + BX + " 34L" + (BX + 20) + " 40L" + (BX + 27) + " 54");
    /* سهم السرعة بجانب الكرة وطوله يتناسب مع السرعة */
    arr.setAttribute("opacity", L > 4 && !up2 ? 1 : 0);
    var ax = BX + 25, y1 = y - L / 2, y2 = y + L / 2;
    if (y2 > BOT - 2) { y1 -= y2 - BOT + 2; y2 = BOT - 2; }
    as.setAttribute("d", "M" + ax + " " + y1 + "V" + Math.max(y1, y2 - 9)); ah.setAttribute("d", "M" + ax + " " + y2 + "l-6 -11h12z"); set(av, { x: ax, y: y1 - 6 });
    lab("i", E, HT); lab("f", g, a);
    heat.setAttribute("opacity", rest ? 1 : 0); B.ft.textContent = rest ? "0 J" : "1470 J"; EQ.forEach(function (e) { e.textContent = rest ? "≠" : "="; });
    at2.textContent = rest ? "After stopping" : ""; set(at, { y: BOT + (rest ? 38 : 42) });
    at.textContent = rest ? "بعد التوقف" : up ? "A" : raf || h % 20 ? "h = " + (raf ? h.toFixed(1) : h) + " m" : h ? "B" : "C";
    $("law").innerHTML = row(["<i>GPE</i><sub>i</sub>", "<i>KE</i><sub>i</sub>", "<i>GPE</i><sub>f</sub>", "<i>KE</i><sub>f</sub>"]) + row([E, 0, g, k]);
    if (rest) $("law").innerHTML = $("law").innerHTML.replace(/<u>=/g, "<u>≠");
    var hit = !raf && h === 0, a2 = rest ? "إذا اصطدم الجسم بالأرض <b>ولم يرتد</b> وتوقف: " + m("<i>v</i> = 0") + "، فتكون " + m("<i>KE</i> = 0") + ". وعند سطح الأرض " + m("<i>h</i> = 0") + "، فتكون " + m("<i>GPE</i> = 0") + ". إذن " + m("<i>ME</i> = 0") + ".<br>الطاقة الميكانيكية ليست محفوظة في هذا التصادم، أما الطاقة الكلية فمحفوظة. الطاقة لم تختفِ، بل تحولت إلى طاقة حرارية وصوت." : "لحظة ملامسة الأرض، وقبل أن يتوقف الجسم: السرعة والطاقة الحركية عند <b>القيمة العظمى</b> أثناء السقوط.",
      e2 = rest ? "If the body hits the ground and stops without bouncing, v = 0, so KE = 0. At the ground h = 0, so GPE = 0. Therefore ME = 0. Mechanical energy is not conserved in this collision, but total energy is conserved. The energy did not disappear; it was transformed into thermal energy and sound." : "At the instant of touching the ground, before the body stops, the speed and KE are at their maximum for the fall.";
    $("vn").hidden = rest;
    $("say2").hidden = !hit; $("say2").className = "hit" + (rest ? " r" : ""); $("say2").innerHTML = hit ? a2 + '<span class="e2 en">' + e2 + "</span>" + (rest ? COL : "") : "";
    ghosts.forEach(function (z) { z.e.setAttribute("opacity", trail && z.h > h + 1 ? 0.2 : 0); });
    $("now").innerHTML = "<div>الارتفاع " + m("Height") + "<br>" + m("<i>h</i> = " + (raf ? h.toFixed(1) : Math.round(h)) + " m") + "</div><div>السرعة " + m("Speed") + "<br>" + m("<i>v</i> = " + (v ? v.toFixed(2) : "0") + " m/s") + "</div>";
    [].forEach.call($("pts").children, function (b) { b.classList.toggle("on", !raf && +b.dataset.h === h && !!b.dataset.r === rest); });
  }
  function stop() { rest = false; up2 = false; cancelAnimationFrame(raf); raf = 0; dust.setAttribute("opacity", 0); }
  function glide(to) { /* انتقال هادئ إلى نقطة */
    stop(); trail = false; up2 = true; var a = h, t0 = null;
    if (still || a === to) { up2 = false; h = to; draw(); return; }
    raf = requestAnimationFrame(function s(t) { if (t0 === null) t0 = t; var u = Math.min(1, (t - t0) / 650); h = a + (to - a) * u * u * (3 - 2 * u); if (u < 1) raf = requestAnimationFrame(s); else { raf = 0; up2 = false; h = to; } draw(); });
  }
  function fall() { /* زمن السقوط الحقيقي: 2.47 s */
    stop(); h = H; trail = true; draw(); var t0 = null;
    raf = requestAnimationFrame(function s(t) {
      if (t0 === null) t0 = t + 350;
      var u = Math.max(0, (t - t0) / 1000); h = Math.max(0, H - G * u * u / 2);
      if (h > 0) raf = requestAnimationFrame(s); else { raf = 0; land(); }
      draw();
    });
  }
  function halt() { stop(); h = 0; rest = true; draw(); land(); }
  function land() {
    if (still) return; var t0 = null, me;
    function s(t) { if (t0 === null) t0 = t; var u = (t - t0) / 500; if (u >= 1 || raf || h) { dust.setAttribute("opacity", 0); return; }
      dust.setAttribute("opacity", 1 - u); [].forEach.call(dust.children, function (c) { set(c, { cx: BX + c.dataset.s * (14 + u * (18 + 2 * c.dataset.q)), cy: BOT - 3 - c.dataset.q * 2 * u, r: 3 + 4 * u }); }); requestAnimationFrame(s); }
    requestAnimationFrame(s);
  }
  /* السحب بالإصبع */
  function toH(e) { var r = svg.getBoundingClientRect(); return (e.clientY - r.top) * 440 / r.height; }
  var off = null;
  ball.addEventListener("pointerdown", function (e) { if (raf) { stop(); h = Math.round(h); draw(); } off = toH(e) - Y(h); try { ball.setPointerCapture(e.pointerId); } catch (x) {} });
  ball.addEventListener("pointermove", function (e) { if (off === null) return; var n = Math.max(0, Math.min(H, Math.round((BOT - (toH(e) - off)) * H / HT))); if (n === h) return; up2 = n > h; rest = trail = false; h = n; draw(); });
  ["pointerup", "pointercancel"].forEach(function (n) { ball.addEventListener(n, function () { off = null; if (up2 && !raf) { up2 = false; draw(); } }); });
  ball.addEventListener("touchstart", function (e) { e.preventDefault(); }, { passive: false });
  ball.addEventListener("keydown", function (e) { var d = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (!d) return; e.preventDefault(); var n = Math.max(0, Math.min(H, Math.round(h) + d)); if (n === h && !raf) return; stop(); trail = false; h = n; draw(); });

  $("pts").innerHTML = [["A", 30], ["B", 20], ["C", 0, "لحظة ملامسة الأرض", "Touching the ground"], ["C", 0, "توقف ولم يرتد", "Stopped, no bounce", 1]].map(function (a) { return '<button type="button" data-h="' + a[1] + '"' + (a[4] ? ' data-r="1"' : "") + ">" + (a[2] ? a[2] + '<small class="en">' + a[3] + "</small>" : m(a[0] + " &nbsp;" + a[1] + " m")) + "</button>"; }).join("");
  [].forEach.call($("pts").children, function (b) { b.onclick = function () { if (b.dataset.r) halt(); else glide(+b.dataset.h); }; });
  $("go").onclick = fall;

  /* الحل */
  function s2(a, b) { return "<p>" + a + '<span class="e2 en">' + b + "</span></p>"; }
  var gA = "<i>GPE</i><sub>A</sub>", gB = "<i>GPE</i><sub>B</sub>", gC = "<i>GPE</i><sub>C</sub>", kA = "<i>KE</i><sub>A</sub>", kB = "<i>KE</i><sub>B</sub>", kC = "<i>KE</i><sub>C</sub>", v2 = "<i>v</i><sub>C</sub><sup>2</sup>";
  var ST = [
    [30, "كتلة الجسم من النقطة A", "Mass of the body, from point A", eq(gA, "<i>m g h</i><sub>A</sub>") + eq("1470", "<i>m</i> × 9.8 × 30") + eq("<i>m</i>", fr("1470", "9.8 × 30"), '<span class="res">5 kg</span>')],
    [20, "طاقة الوضع الجاذبية عند B", "GPE at point B", eq(gB, "<i>m g h</i><sub>B</sub>") + eq(gB, "5 × 9.8 × 20", '<span class="res gp">980 J</span>')],
    [20, "الطاقة الحركية عند B", "KE at point B", s2("الجسم ساكن عند A، فطاقته الحركية " + m(kA + " = 0") + ". والطاقة الميكانيكية محفوظة بين A وB، لأننا أهملنا مقاومة الهواء:", "The body is at rest at A, so KE<sub>A</sub> = 0. Mechanical energy is conserved between A and B, because air resistance is ignored:") + eq("<i>ME</i><sub>i</sub>", "<i>ME</i><sub>f</sub>") + eq("<i>ME</i><sub>A</sub>", "<i>ME</i><sub>B</sub>") + eq(gA + " + " + kA, gB + " + " + kB) + eq("1470 + 0", "980 + " + kB) + eq(kB, "1470 − 980", '<span class="res ke">490 J</span>')],
    [0, "السرعة لحظة الاصطدام بالأرض (C)", "Speed at the instant of hitting the ground (C)", s2("عند سطح الأرض " + m("<i>h</i> = 0") + "، فتكون " + m(gC + " = 0") + ":", "At the ground h = 0, so GPE<sub>C</sub> = 0:") + eq("<i>ME</i><sub>i</sub>", "<i>ME</i><sub>f</sub>") + eq("<i>ME</i><sub>A</sub>", "<i>ME</i><sub>C</sub>") + eq(gA + " + " + kA, gC + " + " + kC) + eq("1470 + 0", "0 + " + fr("1", "2") + " <i>m</i> " + v2) + eq("1470", fr("1", "2") + " × 5 × " + v2) + eq(v2, fr("2 × 1470", "5"), "588 m<sup>2</sup>/s<sup>2</sup>") + eq("<i>v</i><sub>C</sub>", rt("588"), '<span class="res">24.25 m/s</span>') + '<div class="hit">' + "هذه أكبر سرعة للجسم أثناء السقوط، وتكون لحظة ملامسة الأرض وقبل أن يتوقف. إذا توقف ولم يرتد تصبح " + m("<i>v</i> = 0") + '.<span class="e2 en">This is the maximum speed during the fall, at the instant of touching the ground before the body stops. If it stops without bouncing, v = 0.</span></div>']
  ];
  function box() {
    var o = '<p style="font-size:18px"><b class="n" style="color:var(--g)">الحل خطوة بخطوة <span class="en">Solution</span></b></p>';
    for (var i = 0; i < step; i++) o += '<div class="st"><p><b class="n">' + (i + 1) + ". " + ST[i][1] + '</b><span class="e2 en">' + ST[i][2] + "</span></p>" + ST[i][3] + "</div>";
    o += step < ST.length ? '<button class="btn" id="nx">' + (step ? 'الخطوة التالية <span class="en">Next step</span>' : 'ابدأ الحل <span class="en">Start</span>') + "</button>" : '<button class="lnk" id="nx">أعد الحل من البداية <span class="en">Restart</span></button>';
    $("box").innerHTML = o;
    $("nx").onclick = function () { if (step < ST.length) { step++; glide(ST[step - 1][0]); } else { step = 0; glide(30); } box(); };
  }
  draw(); box();
})();
