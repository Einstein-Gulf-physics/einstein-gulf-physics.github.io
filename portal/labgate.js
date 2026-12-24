(function() {
 var P = window.EGPortal, T = location.hash === "#teacher", home = T ? "/portal/teacher.html" : "/portal/", back = T ? "العودة إلى صفحة الأستاذ" : "العودة إلى صفحتي", gate = document.getElementById("gate"), view = null, tt = null, me = document.currentScript.dataset;
 try {
  view = sessionStorage.getItem("eg_view");
  tt = localStorage.getItem("eg_ttok");
 } catch (e) {}
 function open() {
  gate.hidden = true;
  document.getElementById("lab").hidden = false;
  if (!T && !view) {
   var k = document.createElement("script");
   k.async = false;
   k.src = "track.js?v=1";
   document.body.appendChild(k);
  }
  var s = document.createElement("script");
  s.async = false;
  s.src = me.src;
  document.body.appendChild(s);
 }
 function no(t) {
  gate.innerHTML = t + '<br><a href="' + home + '">' + back + '</a>';
 }
 if (T && !tt) {
  location.replace(home);
  return;
 }
 if ((T || view) && tt) {
  document.getElementById("bk").href = T ? home : "/portal/index.html#view";
  if (T) document.getElementById("bk").textContent = back;
  P.post({
   action: "teacher",
   ttoken: tt
  }).then(function(r) {
   if (r.ok) open(); else no(r.msg || "حدث خطأ، حاول مرة أخرى.");
  }).catch(function() {
   no("مشكلة في الاتصال بالإنترنت، حاول مرة أخرى.");
  });
  return;
 }
 if (!P.token()) {
  location.replace("/portal/");
  return;
 }
 P.post({
  action: "me",
  token: P.token()
 }).then(function(r) {
  if (!r.ok) {
   if (r.code === "auth") location.replace("/portal/"); else no(r.msg || "حدث خطأ، حاول مرة أخرى.");
   return;
  }
  var s = r.student || {};
  if (s.track === me.track || s.trackLabel === me.label || s.track === me.label) open(); else no("هذه الصفحة لطلاب الصف " + me.label + ".");
 });
})();
