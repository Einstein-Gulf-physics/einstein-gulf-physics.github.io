(function() {
 var A = null, DAY = "eg_voice_day";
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
   if (get(DAY) === today()) return;
   set(DAY, today());
   S.play("short");
  }
 };
 document.addEventListener("click", function(e) {
  if (location.hash === "#view" || !e.target.closest) return;
  if (e.target.closest("#fLogin .btn") || e.target.closest("#homeBox button") && !e.target.closest("#memoBox,.out")) S.daily();
 }, true);
})();
