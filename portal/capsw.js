/* سؤال وزارة 2018-2019 س20: كل ضغطة تُظهر الخطوة التالية من الحل */
(function () {
  var s = [].slice.call(document.querySelectorAll(".stp")), b = document.getElementById("nx"), n = 0;
  b.onclick = function () {
    if (n === s.length) { s.forEach(function (e) { e.hidden = true; }); n = 0; b.textContent = "الخطوة التالية"; b.className = "btn"; window.scrollTo(0, 0); return; }
    s[n++].hidden = false;
    if (n === s.length) { b.textContent = "أعد الحل من البداية"; b.className = "btn alt"; }
    if (n > 2) b.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
})();
