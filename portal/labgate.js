(function() {
 var P = window.EGPortal, gate = document.getElementById("gate"), view = null, tt = null;
 try {
  view = sessionStorage.getItem("eg_view");
  tt = localStorage.getItem("eg_ttok");
 } catch (e) {}
 function open() {
  gate.hidden = true;
  document.getElementById("lab").hidden = false;
  var s = document.createElement("script");
  s.src = "lab.js?v=3";
  document.body.appendChild(s);
 }
 function no(t) {
  gate.innerHTML = t + '<br><a href="/portal/">العودة إلى صفحتي</a>';
 }
 if (view && tt) {
  document.getElementById("bk").href = "/portal/index.html#view";
  P.post({
   action: "teacher",
   ttoken: tt
  }).then(function(r) {
   if (r.ok) open(); else no(r.msg || "حدث خطأ، حاول مرة أخرى.");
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
  if (s.track === "b12" || s.trackLabel === "12 متقدم بريدج" || s.track === "12 متقدم بريدج") open(); else no("هذا المختبر لطلاب الصف 12 متقدم بريدج.");
 });
})();
