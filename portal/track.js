/* متابعة شغل الطالب في المسألة: الوقت والمسألة ظاهرة أمامه، والخطوات، وما جرّبه بيده */
(function() {
 var P = window.EGPortal, m = location.pathname.match(/([a-z0-9]+)(?:\.html)?$/), box = document.getElementById("lab");
 if (!P || !P.token() || !m || !box) return;
 var S = {
  sec: 0,
  st: 0,
  fa: 0,
  ha: 0,
  ri: 0,
  tot: 0
 }, vid = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), last = Date.now(), step = Date.now(), done = false, end = 0, sent = "", at = 0, moved = {};
 var END = /أعد (الحل|المسألة|التجربة) من البداية|انتهت التجربة/, T0 = tabs()[0];
 function tabs() {
  var L = document.querySelectorAll("#tabs button");
  return [ [].filter.call(L, function(b) {
   return b.classList.contains("done");
  }).length, L.length ];
 }
 function look() {
  if (!done && S.st + S.ha > 0 && (END.test(box.textContent) || moved.sv && moved.sh)) {
   done = true;
   end = S.sec;
  }
 }
 function level() {
  if (!done) return 1;
  return end < 20 || S.st > 1 && S.fa * 2 >= S.st ? 2 : 3;
 }
 function send() {
  look();
  if (S.sec < 3) return;
  var t = tabs(), k = [ S.sec, S.st, S.ha, S.tot, done ].join();
  if (k === sent) return;
  sent = k;
  at = S.sec;
  P.beat({
   action: "lab",
   token: P.token(),
   id: m[1],
   vid: vid,
   sec: S.sec,
   st: S.st,
   fa: S.fa,
   ha: S.ha,
   ri: S.ri,
   tot: S.tot,
   lv: level(),
   pg: t[1] > 1 ? t[0] + "/" + t[1] : ""
  }).then(function(ok) {
   if (!ok) sent = "";
  });
 }
 setInterval(function() {
  if (document.visibilityState !== "visible" || Date.now() - last > 60000) return;
  S.sec++;
  var d = done;
  look();
  if (!d && done || S.sec - at >= 120) send();
 }, 1000);
 [ "pointerdown", "scroll", "keydown", "input" ].forEach(function(e) {
  window.addEventListener(e, function() {
   last = Date.now();
  }, {
   passive: true,
   capture: true
  });
 });
 box.addEventListener("click", function(e) {
  var b = e.target.closest("button");
  if (!b || b.disabled || e.defaultPrevented) return;
  if (b.id === "nx" || b.id === "nq") {
   if (/أعد|شاهد/.test(b.textContent)) return;
   S.st++;
   if (Date.now() - step < 3000) S.fa++;
   step = Date.now();
  } else if (!/^(ag|ag2|re|hp)$/.test(b.id)) S.ha++;
 }, true);
 box.addEventListener("change", function(e) {
  if (e.target.type !== "range") return;
  S.ha++;
  moved[e.target.id] = 1;
 });
 box.addEventListener("pointerup", function(e) {
  if (e.target.closest("svg.act,svg#bv,svg#av")) S.ha++;
 });
 document.addEventListener("visibilitychange", function() {
  if (document.visibilityState === "hidden") send();
 });
 window.addEventListener("pagehide", send);
 window.EGT = {
  ans: function(ok) {
   S.tot++;
   if (ok) S.ri++;
  }
 };
})();
