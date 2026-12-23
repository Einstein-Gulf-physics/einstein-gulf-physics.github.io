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
