(function(){
if(document.getElementById("calcBox"))return;
var st=document.createElement("style");st.textContent="body{padding-bottom:84px}"+".calc{max-height:calc(100dvh - 110px);overflow:auto}\n.ctabs{display:grid;grid-template-columns:repeat(2,1fr);gap:4px;background:rgba(255,255,255,.08);border-radius:12px;padding:4px;margin-bottom:10px}\n.ctabs button{font:inherit;font-weight:800;font-size:.85rem;border:0;border-radius:9px;padding:7px 2px;background:transparent;color:#d6e4dc;cursor:pointer}\n.ctabs button[aria-selected=\"true\"]{background:#d4ab5a;color:#1b4535}\n.calc .cpane[hidden]{display:none}\n.calc .fl{display:flex;flex-direction:column;gap:3px;margin-bottom:8px;font-weight:700;font-size:.85rem;color:#d6e4dc;flex:1;min-width:0}\n.calc select,.calc input{font:inherit;font-family:\"Arimo\",sans-serif;font-weight:700;font-size:1rem;padding:9px 10px;border-radius:10px;border:2px solid #2a4a8a;background:#f2f4f8;color:#14261f;width:100%}\n.calc #uCat{font-family:\"Plex Arabic\",\"Tajawal\",\"Arimo\",sans-serif}\n.calc input:focus,.calc select:focus{outline:none;border-color:#d4ab5a}\n.uRow{display:flex;gap:6px;align-items:flex-end}\n#uSwap{flex:none;font-size:1.2rem;border:0;border-radius:10px;background:#d4ab5a;color:#1b4535;width:42px;height:42px;margin-bottom:8px;cursor:pointer}\n.uOut{background:#e8f0d8;color:#111;border-radius:10px;padding:10px;text-align:center;font-family:\"Arimo\",sans-serif}\n.uOut b{display:block;font-size:1.35rem;word-break:break-all}.uOut span{display:block;font-size:.85rem;color:#444;margin-top:2px}\n.uUse{margin-top:8px;width:100%;font:inherit;font-weight:800;border:0;border-radius:10px;padding:9px;background:#1d7a46;color:#fff;cursor:pointer}\n.calc-fab{position:fixed;left:16px;bottom:16px;z-index:50;width:60px;height:60px;border-radius:50%;border:3px solid #d4ab5a;background:#1b4535;color:#fff;cursor:pointer;box-shadow:0 10px 24px rgba(0,0,0,.35);display:grid;place-items:center;padding:0}\n.calc-fab svg{width:30px;height:30px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\n.calc-fab:focus-visible{outline:3px solid #e8cd8c;outline-offset:3px}\n.calc{position:fixed;left:16px;bottom:88px;z-index:60;width:min(340px,calc(100vw - 32px));background:#0b1f45;color:#fff;border-radius:18px;padding:12px;box-shadow:0 24px 60px rgba(0,0,0,.45);border:2px solid #d4ab5a}\n.calc[hidden]{display:none}\n.calc .ch{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-weight:800}\n.calc .ch button{background:transparent;border:0;color:#fff;font-size:1.3rem;cursor:pointer}\n.calc .scr{background:#e8f0d8;color:#111;border-radius:10px;padding:8px 10px;direction:ltr;text-align:right;font-family:\"Arimo\",sans-serif;min-height:68px;word-break:break-all}\n.calc .ex{font-size:.95rem;color:#333;min-height:1.3em}.calc .rs{font-size:1.5rem;font-weight:800}.calc .mode{font-size:.75rem;color:#555}\n.calc .keys{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:10px;direction:ltr}\n.calc .keys button{font:inherit;font-family:\"Arimo\",sans-serif;font-weight:700;border:0;border-radius:9px;padding:10px 0;background:#2a5f4b;color:#fff;cursor:pointer;font-size:.95rem}\n.calc .keys button.n{background:#f2f4f8;color:#14261f}.calc .keys button.o{background:#d4ab5a;color:#14261f}.calc .keys button.d{background:#b3261e}.calc .keys button.eq{background:#1d7a46}\n.calc-fab{bottom:20px;left:20px}";document.head.appendChild(st);
var w=document.createElement("div");w.innerHTML="<button type=\"button\" class=\"calc-fab\" id=\"calcBtn\" aria-label=\"\u0627\u0644\u0622\u0644\u0629 \u0627\u0644\u062d\u0627\u0633\u0628\u0629\" aria-expanded=\"false\" aria-controls=\"calcBox\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/><path d=\"M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v4M8 19h.01M12 19h.01\"/></svg></button>\n<div class=\"calc\" id=\"calcBox\" hidden role=\"dialog\" aria-label=\"\u0622\u0644\u0629 \u062d\u0627\u0633\u0628\u0629 \u0639\u0644\u0645\u064a\u0629\">\n  <div class=\"ch\"><span data-en=\"Scientific calculator\">\u0622\u0644\u0629 \u062d\u0627\u0633\u0628\u0629 \u0639\u0644\u0645\u064a\u0629</span><button type=\"button\" id=\"calcX\" aria-label=\"\u0625\u063a\u0644\u0627\u0642\">\u2715</button></div>\n  <div class=\"ctabs\" role=\"tablist\"><button type=\"button\" role=\"tab\" data-p=\"pCalc\" aria-selected=\"true\" data-en=\"Calculator\">\u0627\u0644\u062d\u0627\u0633\u0628\u0629</button><button type=\"button\" role=\"tab\" data-p=\"pConv\" aria-selected=\"false\" data-en=\"Units\">\u062a\u062d\u0648\u064a\u0644 \u0627\u0644\u0648\u062d\u062f\u0627\u062a</button></div>\n  <div class=\"cpane\" id=\"pCalc\">\n  <div class=\"scr\"><div class=\"mode\">DEG</div><div class=\"ex\" id=\"cEx\"></div><div class=\"rs\" id=\"cRs\">0</div></div>\n  <div class=\"keys\"><button type=\"button\" class=\"f\" data-k=\"sin(\" aria-label=\"sin\">sin</button><button type=\"button\" class=\"f\" data-k=\"cos(\" aria-label=\"cos\">cos</button><button type=\"button\" class=\"f\" data-k=\"tan(\" aria-label=\"tan\">tan</button><button type=\"button\" class=\"f\" data-k=\"^2\" aria-label=\"x\u00b2\">x\u00b2</button><button type=\"button\" class=\"f\" data-k=\"\u221a(\" aria-label=\"\u221a\">\u221a</button><button type=\"button\" class=\"f\" data-k=\"asin(\" aria-label=\"sin\u207b\u00b9\">sin\u207b\u00b9</button><button type=\"button\" class=\"f\" data-k=\"acos(\" aria-label=\"cos\u207b\u00b9\">cos\u207b\u00b9</button><button type=\"button\" class=\"f\" data-k=\"atan(\" aria-label=\"tan\u207b\u00b9\">tan\u207b\u00b9</button><button type=\"button\" class=\"f\" data-k=\"^\" aria-label=\"x\u02b8\">x\u02b8</button><button type=\"button\" class=\"f\" data-k=\"log(\" aria-label=\"log\">log</button><button type=\"button\" class=\"f\" data-k=\"(\" aria-label=\"(\">(</button><button type=\"button\" class=\"f\" data-k=\")\" aria-label=\")\">)</button><button type=\"button\" class=\"f\" data-k=\"\u03c0\" aria-label=\"\u03c0\">\u03c0</button><button type=\"button\" class=\"f\" data-k=\"Ans\" aria-label=\"Ans\">Ans</button><button type=\"button\" class=\"f\" data-k=\"\u2212\" aria-label=\"(\u2212)\">(\u2212)</button><button type=\"button\" class=\"n\" data-k=\"7\" aria-label=\"7\">7</button><button type=\"button\" class=\"n\" data-k=\"8\" aria-label=\"8\">8</button><button type=\"button\" class=\"n\" data-k=\"9\" aria-label=\"9\">9</button><button type=\"button\" class=\"d\" data-k=\"del\" aria-label=\"DEL\">DEL</button><button type=\"button\" class=\"d\" data-k=\"ac\" aria-label=\"AC\">AC</button><button type=\"button\" class=\"n\" data-k=\"4\" aria-label=\"4\">4</button><button type=\"button\" class=\"n\" data-k=\"5\" aria-label=\"5\">5</button><button type=\"button\" class=\"n\" data-k=\"6\" aria-label=\"6\">6</button><button type=\"button\" class=\"o\" data-k=\"\u00d7\" aria-label=\"\u00d7\">\u00d7</button><button type=\"button\" class=\"o\" data-k=\"\u00f7\" aria-label=\"\u00f7\">\u00f7</button><button type=\"button\" class=\"n\" data-k=\"1\" aria-label=\"1\">1</button><button type=\"button\" class=\"n\" data-k=\"2\" aria-label=\"2\">2</button><button type=\"button\" class=\"n\" data-k=\"3\" aria-label=\"3\">3</button><button type=\"button\" class=\"o\" data-k=\"+\" aria-label=\"+\">+</button><button type=\"button\" class=\"o\" data-k=\"\u2212\" aria-label=\"\u2212\">\u2212</button><button type=\"button\" class=\"n\" data-k=\"0\" aria-label=\"0\">0</button><button type=\"button\" class=\"n\" data-k=\".\" aria-label=\".\">.</button><button type=\"button\" class=\"f\" data-k=\"E\" aria-label=\"\u00d710\u02e3\">\u00d710\u02e3</button><button type=\"button\" class=\"f\" data-k=\"ln(\" aria-label=\"ln\">ln</button><button type=\"button\" class=\"eq\" data-k=\"=\" aria-label=\"=\">=</button></div>\n  </div>\n  <div class=\"cpane\" id=\"pConv\" hidden>\n    <label class=\"fl\"><span data-en=\"Quantity\">\u0627\u0644\u0643\u0645\u064a\u0629</span><select id=\"uCat\"></select></label>\n    <label class=\"fl\"><span data-en=\"Value\">\u0627\u0644\u0642\u064a\u0645\u0629</span><input id=\"uVal\" type=\"text\" inputmode=\"decimal\" value=\"1\" dir=\"ltr\" autocomplete=\"off\"></label>\n    <div class=\"uRow\"><label class=\"fl\"><span data-en=\"From\">\u0645\u0646</span><select id=\"uFrom\" dir=\"ltr\"></select></label><button type=\"button\" id=\"uSwap\" aria-label=\"Swap\">\u21c4</button><label class=\"fl\"><span data-en=\"To\">\u0625\u0644\u0649</span><select id=\"uTo\" dir=\"ltr\"></select></label></div>\n    <div class=\"uOut\" dir=\"ltr\"><b id=\"uRes\">\u2014</b><span id=\"uFac\"></span></div>\n    <button type=\"button\" class=\"uUse\" id=\"uUse\" data-en=\"Use in calculator\">\u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0646\u0627\u062a\u062c \u0641\u064a \u0627\u0644\u062d\u0627\u0633\u0628\u0629</button>\n  </div>\n</div>";while(w.firstChild)document.body.appendChild(w.firstChild);
if(document.documentElement.lang==="en")document.querySelectorAll("#calcBox [data-en]").forEach(function(e){e.textContent=e.dataset.en});
(function(){
 const box = document.getElementById("calcBox"), btn = document.getElementById("calcBtn"), ex = document.getElementById("cEx"), rs = document.getElementById("cRs");
 let expr = "", ans = 0, done = false;
 const show = () => {
  ex.textContent = expr.replace(/E/g, "×10^");
 };
 const toggle = o => {
  box.hidden = !o;
  btn.setAttribute("aria-expanded", o ? "true" : "false");
 };
 btn.onclick = () => toggle(box.hidden);
 document.getElementById("calcX").onclick = () => toggle(false);
 document.addEventListener("keydown", e => {
  if (e.key === "Escape") toggle(false);
 });
 const D = Math.PI / 180;
 function fmt(v) {
  if (!isFinite(v)) return "Math ERROR";
  if (v === 0) return "0";
  const a = Math.abs(v);
  if (a >= 1e10 || a < 1e-4) {
   const q = v.toExponential(5).split("e");
   return +q[0] + " × 10^" + +q[1];
  }
  return String(+v.toPrecision(10));
 }
 const F = {
  asin: x => Math.asin(x) / D,
  acos: x => Math.acos(x) / D,
  atan: x => Math.atan(x) / D,
  sin: x => Math.sin(x * D),
  cos: x => Math.cos(x * D),
  tan: x => Math.tan(x * D),
  log: x => Math.log10(x),
  ln: x => Math.log(x),
  "√": x => Math.sqrt(x)
 };
 const FN = [ "asin", "acos", "atan", "sin", "cos", "tan", "log", "ln", "√" ];
 function calc(src) {
  const t = src.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
  let i = 0;
  const eat = c => {
   if (t[i] === c) {
    i++;
    return true;
   }
   return false;
  };
  const startsPrim = () => i < t.length && (/[0-9.(π]/.test(t[i]) || t.startsWith("Ans", i) || FN.some(f => t.startsWith(f, i)));
  function num() {
   const st = i;
   while (/[0-9.]/.test(t[i] || "")) i++;
   if (st === i) throw 0;
   let v = parseFloat(t.slice(st, i));
   if (isNaN(v)) throw 0;
   return v;
  }
  function prim() {
   if (eat("(")) return close(e0());
   for (const f of FN) if (t.startsWith(f, i)) {
    i += f.length;
    eat("(");
    return F[f](close(e0()));
   }
   if (eat("π")) return Math.PI;
   if (t.startsWith("Ans", i)) {
    i += 3;
    return ans;
   }
   let v = num();
   if (t[i] === "E") {
    i++;
    let sg = 1;
    if (eat("-")) sg = -1; else eat("+");
    const st = i;
    while (/[0-9]/.test(t[i] || "")) i++;
    if (st === i) throw 0;
    v *= Math.pow(10, sg * parseInt(t.slice(st, i), 10));
   }
   return v;
  }
  function close(v) {
   eat(")");
   return v;
  }
  function pw() {
   let v = prim();
   while (eat("^")) v = Math.pow(v, un());
   while (startsPrim()) v *= pw();
   return v;
  }
  function un() {
   if (eat("-")) return -un();
   if (eat("+")) return un();
   return pw();
  }
  function term() {
   let v = un();
   for (;;) {
    if (eat("*")) v *= un(); else if (eat("/")) v /= un(); else return v;
   }
  }
  function e0() {
   let v = term();
   for (;;) {
    if (eat("+")) v += term(); else if (eat("-")) v -= term(); else return v;
   }
  }
  const v = e0();
  if (i < t.length) throw 0;
  return v;
 }
 box.addEventListener("click", e => {
  const b = e.target.closest("button[data-k]");
  if (!b) return;
  const k = b.dataset.k;
  if (k === "ac") {
   expr = "";
   rs.textContent = "0";
   done = false;
   return show();
  }
  if (k === "del") {
   expr = expr.replace(/(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|log\(|ln\(|√\(|Ans|.)$/, "");
   return show();
  }
  if (k === "=") {
   if (!expr) return;
   try {
    const v = calc(expr);
    ans = v;
    rs.textContent = fmt(v);
    done = true;
   } catch (_) {
    rs.textContent = "Syntax ERROR";
   }
   return;
  }
  if (done && !/^[×÷+−^]/.test(k) && k !== "E") expr = ""; else if (done && /^[×÷+−^]/.test(k)) expr = "Ans";
  done = false;
  expr += k;
  show();
 });
 window.__calc = calc;
 window.__calcIns = v => {
  if (done) expr = "";
  done = false;
  expr += v;
  show();
 };

})();

(function() {
 const box = document.getElementById("calcBox");
 if (!box) return;
 const tabs = [ ...box.querySelectorAll(".ctabs button") ];
 tabs.forEach(b => b.onclick = () => {
  tabs.forEach(x => {
   const on = x === b;
   x.setAttribute("aria-selected", on ? "true" : "false");
   document.getElementById(x.dataset.p).hidden = !on;
  });
 });
 const goCalc = () => tabs[0].click();
 const en = () => document.documentElement.lang === "en";
 const U = [ [ "الطول", "Length", "m", [ [ "km", 1e3 ], [ "m", 1 ], [ "cm", .01 ], [ "mm", .001 ], [ "μm", 1e-6 ], [ "nm", 1e-9 ] ] ], [ "المساحة", "Area", "m²", [ [ "km²", 1e6 ], [ "m²", 1 ], [ "cm²", 1e-4 ], [ "mm²", 1e-6 ] ] ], [ "الحجم", "Volume", "m³", [ [ "m³", 1 ], [ "L", .001 ], [ "cm³ = mL", 1e-6 ], [ "mm³", 1e-9 ] ] ], [ "الكتلة", "Mass", "kg", [ [ "t (طن)", 1e3 ], [ "kg", 1 ], [ "g", .001 ], [ "mg", 1e-6 ], [ "μg", 1e-9 ] ] ], [ "الزمن", "Time", "s", [ [ "h", 3600 ], [ "min", 60 ], [ "s", 1 ], [ "ms", .001 ], [ "μs", 1e-6 ], [ "ns", 1e-9 ] ] ], [ "السرعة", "Speed", "m/s", [ [ "km/h", 1 / 3.6 ], [ "m/s", 1 ], [ "cm/s", .01 ] ] ], [ "الشحنة", "Charge", "C", [ [ "C", 1 ], [ "mC", .001 ], [ "μC", 1e-6 ], [ "nC", 1e-9 ], [ "pC", 1e-12 ] ] ], [ "كثافة الشحنة السطحية", "Surface charge density", "C/m²", [ [ "C/m²", 1 ], [ "mC/m²", .001 ], [ "μC/m²", 1e-6 ], [ "nC/m²", 1e-9 ], [ "μC/cm²", .01 ] ] ], [ "المجال الكهربائي", "Electric field", "N/C", [ [ "N/C = V/m", 1 ], [ "kN/C = kV/m", 1e3 ], [ "MN/C = MV/m", 1e6 ], [ "V/cm", 100 ], [ "V/mm", 1e3 ] ] ], [ "الجهد الكهربائي", "Electric potential", "V", [ [ "MV", 1e6 ], [ "kV", 1e3 ], [ "V", 1 ], [ "mV", .001 ], [ "μV", 1e-6 ] ] ], [ "الطاقة", "Energy", "J", [ [ "MJ", 1e6 ], [ "kJ", 1e3 ], [ "J", 1 ], [ "mJ", .001 ], [ "μJ", 1e-6 ] ] ], [ "السعة الكهربائية", "Capacitance", "F", [ [ "F", 1 ], [ "mF", .001 ], [ "μF", 1e-6 ], [ "nF", 1e-9 ], [ "pF", 1e-12 ] ] ], [ "القوة", "Force", "N", [ [ "MN", 1e6 ], [ "kN", 1e3 ], [ "N", 1 ], [ "mN", .001 ], [ "μN", 1e-6 ] ] ], [ "الزاوية", "Angle", "rad", [ [ "rad", 1 ], [ "° (degree)", Math.PI / 180 ], [ "rev (دورة)", 2 * Math.PI ] ] ] ];
 const cat = document.getElementById("uCat"), fr = document.getElementById("uFrom"), to = document.getElementById("uTo"), val = document.getElementById("uVal"), res = document.getElementById("uRes"), fac = document.getElementById("uFac");
 const SUP = {
  "-": "⁻",
  0: "⁰",
  1: "¹",
  2: "²",
  3: "³",
  4: "⁴",
  5: "⁵",
  6: "⁶",
  7: "⁷",
  8: "⁸",
  9: "⁹"
 };
 const sup = n => String(n).split("").map(c => SUP[c] || c).join("");
 function sci(v, sig) {
  if (!isFinite(v)) return "—";
  if (v === 0) return "0";
  const a = Math.abs(v);
  if (a >= .001 && a < 1e5) return String(+v.toPrecision(sig));
  const [m, e] = v.toExponential(sig - 1).split("e");
  return +m + " × 10" + sup(+e);
 }
 function factorStr(f) {
  const l = Math.log10(f);
  if (Math.abs(l - Math.round(l)) < 1e-9) {
   const n = Math.round(l);
   return n === 0 ? "1" : "10" + sup(n);
  }
  return sci(f, 6);
 }
 function fillCat() {
  const k = cat.value || 0;
  cat.innerHTML = "";
  U.forEach((u, i) => {
   const o = document.createElement("option");
   o.value = i;
   o.textContent = (en() ? u[1] : u[0]) + " (" + u[2] + ")";
   cat.appendChild(o);
  });
  cat.value = k;
 }
 function fillUnits() {
  const u = U[+cat.value][3];
  [ fr, to ].forEach(sel => {
   sel.innerHTML = "";
   u.forEach((x, i) => {
    const o = document.createElement("option");
    o.value = i;
    o.textContent = x[0];
    sel.appendChild(o);
   });
  });
  const si = u.findIndex(x => x[1] === 1);
  fr.value = si === 0 ? 1 : 0;
  to.value = si < 0 ? 1 : si;
  calcConv();
 }
 let last = null;
 function calcConv() {
  const u = U[+cat.value][3], a = u[+fr.value], b = u[+to.value];
  const t = (val.value || "").replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[×x]\s*10\^?/i, "e").replace(/,/g, ".").replace(/\s/g, "");
  const v = parseFloat(t);
  const f = a[1] / b[1];
  fac.textContent = "1 " + a[0].split(" ")[0] + " = " + factorStr(f) + " " + b[0].split(" ")[0];
  if (!t || isNaN(v)) {
   res.textContent = "—";
   last = null;
   return;
  }
  last = v * f;
  res.textContent = sci(last, 4) + " " + b[0].split(" ")[0];
 }
 cat.onchange = fillUnits;
 fr.onchange = to.onchange = calcConv;
 val.oninput = calcConv;
 document.getElementById("uSwap").onclick = () => {
  const x = fr.value;
  fr.value = to.value;
  to.value = x;
  calcConv();
 };
 document.getElementById("uUse").onclick = () => {
  if (last === null) return;
  const e = last.toExponential(6).split("e");
  window.__calcIns("(" + +e[0] + "E" + +e[1] + ")");
  goCalc();
 };
 fillCat();
 cat.value = 0;
 fillUnits();
 document.addEventListener("eg-lang", () => {
  fillCat();
  calcConv();
 });
 window.__conv = {
  U: U,
  set: (c, f, t, v) => {
   cat.value = c;
   fillUnits();
   fr.value = f;
   to.value = t;
   val.value = v;
   calcConv();
   return res.textContent + " | " + fac.textContent;
  }
 };
})();

})();
