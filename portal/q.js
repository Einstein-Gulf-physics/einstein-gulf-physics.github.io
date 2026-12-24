var Q = {
 $: function(i) {
  return document.getElementById(i);
 },
 esc: function(t) {
  return String(t == null ? "" : t).replace(/[&<>"']/g, function(c) {
   return "&#" + c.charCodeAt(0) + ";";
  });
 },
 card: function(h, cls) {
  Q.$("m").innerHTML = '<div class="card ' + (cls || "") + '">' + h + "</div>";
  window.scrollTo(0, 0);
 },
 shuffle: function(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) {
   var j = Math.floor(Math.random() * (i + 1)), t = a[i];
   a[i] = a[j];
   a[j] = t;
  }
  return a;
 },
 imgs: function(L) {
  return (L || []).map(function(s) {
   return '<img alt="" draggable="false" src="' + Q.esc(s) + '">';
  }).join("");
 },
 html: function(q, order, picked) {
  var L = order ? order.map(function(k) {
   return q.opts.filter(function(o) {
    return o.k === k;
   })[0];
  }) : q.opts;
  return '<div class="q" data-k="' + Q.esc(q.k) + '"><div>' + q.html + "</div>" + Q.imgs(q.img) + '<div class="opts">' + L.map(function(o, i) {
   return '<button type="button" class="op' + (picked === o.k ? " on" : "") + '" data-o="' + Q.esc(o.k) + '"><b>' + "ABCDEF".charAt(i) + "</b><span>" + o.html + (o.img ? Q.imgs([ o.img ]) : "") + "</span></button>";
  }).join("") + "</div></div>";
 },
 part: function(auth, id, q, box) {
  box.innerHTML = '<div class="dim" style="margin-top:10px">لحظة…</div>';
  var b = {
   action: "part",
   id: id,
   q: q
  };
  for (var k in auth) b[k] = auth[k];
  return EGPortal.post(b).then(function(r) {
   box.innerHTML = r.ok ? '<div class="part"><div class="tnw">' + r.imgs.map(function(i) {
    return '<div class="tn"><span><img alt="' + Q.esc(r.t) + '" src="data:' + i.mime + ";base64," + i.data + '"></span></div>';
   }).join("") + "</div><b>" + Q.esc(r.t) + "</b><br><small>" + Q.esc(r.m) + (r.p ? " · صفحة " + Q.esc(r.p) : "") + "</small></div>" : '<div class="note n-bad">' + Q.esc(r.msg) + "</div>";
  });
 }
};
