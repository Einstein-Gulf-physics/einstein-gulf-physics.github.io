self.addEventListener("install", function() {
 self.skipWaiting();
});

self.addEventListener("activate", function(e) {
 e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function(e) {
 if (e.request.method !== "GET") return;
 e.respondWith(fetch(e.request).catch(function() {
  return caches.match(e.request);
 }));
});

/* الإشعار يوصل بدون كلام، والكلام يتجاب من المنصة بمفتاح الجهاز */
function pushText() {
 return caches.open("eg-push").then(function(c) {
  return c.match("/portal/push-me").then(function(x) {
   return x ? x.json() : null;
  }).then(function(o) {
   if (!o || !o.api) return null;
   var stop = new Promise(function(ok) {
    setTimeout(ok, 12000, null);
   });
   return Promise.race([stop, fetch(o.api, {
    method: "POST",
    headers: {
     "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify({
     action: "pushGet",
     k: o.k
    })
   }).then(function(r) {
    return r.json();
   })]).then(function(r) {
    if (!r || !r.ok) return null;
    var L = r.list.filter(function(x) {
     return x.t > (o.t || 0);
    });
    if (!L.length) return null;
    o.t = L[L.length - 1].t;
    return c.put("/portal/push-me", new Response(JSON.stringify(o))).then(function() {
     return L.map(function(x) {
      return x.m;
     });
    });
   });
  });
 }).catch(function() {
  return null;
 });
}

self.addEventListener("push", function(e) {
 e.waitUntil(self.clients.matchAll({
  type: "window",
  includeUncontrolled: true
 }).then(function(L) {
  L.forEach(function(c) {
   c.postMessage("eg-new");
  });
 }));
 e.waitUntil(pushText().then(function(L) {
  return self.registration.showNotification("منصة أينشتاين الخليج", {
   body: L ? L.slice(-4).join("\n") : "فيه جديد على المنصة",
   icon: "icon-ramy-192.png",
   tag: L ? "eg-" + Date.now() : "eg-new",
   renotify: true,
   vibrate: [300, 120, 300],
   lang: "ar",
   dir: "rtl"
  });
 }));
});

self.addEventListener("notificationclick", function(e) {
 e.notification.close();
 e.waitUntil(self.clients.matchAll({
  type: "window",
  includeUncontrolled: true
 }).then(function(c) {
  for (var i = 0; i < c.length; i++) if (/teacher/.test(c[i].url)) return c[i].focus();
  return self.clients.openWindow("teacher.html");
 }));
});
