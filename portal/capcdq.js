/* الوحدة 4: مكثف من لوحين مختلفين في المساحة */
window.EGC = function (h) {
  var m = h.m, fr = h.fr, eq = h.eq, res = h.res, p = h.p10, C = "<i>C</i>", C2 = "<i>C</i><sub>2</sub>", q = "<i>q</i>", q2 = "<i>q</i><sub>2</sub>", V = "Δ<i>V</i>", EA = "<i>ε</i><sub>0</sub>&nbsp;<i>A</i>";
  return { q: [
    { no: 1, t: "احسب السعة الكهربائية للمكثف.", s: [
      { w: "<p>نعوّض بالمساحة المشتركة: الجزء من اللوح D الذي يقابل اللوح C، ومساحته " + m("20 cm<sup>2</sup>") + ".</p>" + eq(C, fr(EA, "<i>d</i>")) },
      { w: "<p>نحوّل الوحدات:</p>" + eq("<i>A</i>", "20 cm<sup>2</sup>", "20 × 10<sup>−4</sup> m<sup>2</sup>") + eq("<i>d</i>", "4 mm", "4 × 10<sup>−3</sup> m") + eq(C, fr("8.85 × 10<sup>−12</sup> × 20 × 10<sup>−4</sup>", "4 × 10<sup>−3</sup>")) + eq(C, "4.425 × 10<sup>−12</sup> F") + '<div class="eq"><span>' + C + "</span><span>≈</span><span>" + res(p("4.4", 12) + " F") + "</span><span>=</span><span>4.4 pF</span></div>" }] },
    { no: 2, t: "احسب شحنة المكثف.", s: [
      { w: eq(q, C + "&nbsp;" + V) + eq(q, "4.425 × 10<sup>−12</sup> × 12") + eq(q, res(p("5.3", 11) + " C")) }] },
    { no: 3, t: "إذا حرّكنا اللوح D نحو اليسار بحيث تقل المسافة بينهما إلى النصف، فما سعة المكثف وشحنته؟", s: [
      { w: eq("<i>d</i><sub>2</sub>", fr("1", "2") + "&nbsp;<i>d</i>") + eq(C2, fr(EA, "½&nbsp;<i>d</i>"), "2&nbsp;" + fr(EA, "<i>d</i>"), "2&nbsp;" + C) + eq(C2, "2 × 4.425 × 10<sup>−12</sup>") + eq(C2, res("8.85 × 10<sup>−12</sup> F"), "8.85 pF") },
      { w: "<p>البطارية ما زالت متصلة، ففرق الجهد ثابت " + m("12 V") + ".</p>" + eq(q2, C2 + "&nbsp;" + V) + eq(q2, "8.85 × 10<sup>−12</sup> × 12") + eq(q2, res(p("1.1", 10) + " C")) }] }
  ] };
};
