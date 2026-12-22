(function() {
 var A = null, KEY = "eg_mute", DAY = "eg_voice_day";
 function get(k) {
  try {
   return localStorage.getItem(k);
  } catch (e) {
   return null;
  }
 }
 function set(k, v) {
  try {
   localStorage.setItem(k, v);
  } catch (e) {}
 }
 function today() {
  var d = new Date();
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
 }
 var S = window.EGSound = {
  muted: function() {
   return get(KEY) === "1";
  },
  stop: function() {
   if (A) A.pause();
   A = null;
  },
  play: function(name, done, max) {
   var end = false, a;
   function fin() {
    if (end) return;
    end = true;
    if (done) done();
   }
   if (S.muted()) return fin();
   S.stop();
   try {
    a = A = new Audio("voice-" + name + ".mp3?v=1");
    a.onended = a.onerror = fin;
    var p = a.play();
    if (p && p.catch) p.catch(fin);
   } catch (e) {
    fin();
   }
   if (done) setTimeout(function() {
    if (!end && a) a.pause();
    fin();
   }, max || 2e4);
  },
  daily: function() {
   if (S.muted() || get(DAY) === today()) return;
   set(DAY, today());
   S.play("short");
  }
 };
 var b = document.getElementById("sndBtn");
 if (b) {
  var show = function() {
   b.textContent = S.muted() ? "الصوت مكتوم · اضغط لتشغيله" : "الصوت يعمل · اضغط لكتمه";
  };
  b.onclick = function() {
   set(KEY, S.muted() ? "0" : "1");
   if (S.muted()) S.stop();
   show();
  };
  show();
 }
 document.addEventListener("click", function(e) {
  if (location.hash === "#view" || !e.target.closest) return;
  if (e.target.closest("#fLogin .btn") || e.target.closest("#homeBox button") && !e.target.closest("#memoBox,.out")) S.daily();
 }, true);
})();
