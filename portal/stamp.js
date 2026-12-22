window.stampPdf = function(bytes, name) {
 function lib() {
  return window.PDFLib ? Promise.resolve() : new Promise(function(ok, no) {
   var s = document.createElement("script");
   s.src = "pdf-lib.min.js?v=1";
   s.onload = ok;
   s.onerror = no;
   document.head.appendChild(s);
  });
 }
 function pic(text, size, color, back) {
  var c = document.createElement("canvas"), g = c.getContext("2d"), f = "700 " + size + 'px "Plex Arabic","Arimo",Tahoma,sans-serif';
  g.font = f;
  c.width = Math.ceil(g.measureText(text).width) + size;
  c.height = Math.ceil(size * 1.8);
  if (back) {
   g.fillStyle = back;
   g.fillRect(0, 0, c.width, c.height);
  }
  g.font = f;
  g.fillStyle = color;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.direction = "rtl";
  g.fillText(text, c.width / 2, c.height / 2);
  return {
   url: c.toDataURL("image/png"),
   r: c.width / c.height
  };
 }
 var fonts = document.fonts && document.fonts.load ? document.fonts.load('700 40px "Plex Arabic"', name).catch(function() {}) : Promise.resolve();
 return Promise.all([ lib(), fonts ]).then(function() {
  return PDFLib.PDFDocument.load(bytes);
 }).then(function(doc) {
  var big = pic(name, 90, "#1b4535"), small = pic("نسخة الطالب/ة: " + name, 44, "#1b4535", "#ffffff");
  return Promise.all([ doc.embedPng(big.url), doc.embedPng(small.url) ]).then(function(I) {
   doc.getPages().forEach(function(p) {
    var W = p.getWidth(), H = p.getHeight(), w = Math.min(W * .78, 58 * big.r), h = w / big.r, a = 45 * Math.PI / 180;
    p.drawImage(I[0], {
     x: W / 2 - w / 2 * Math.cos(a) + h / 2 * Math.sin(a),
     y: H / 2 - w / 2 * Math.sin(a) - h / 2 * Math.cos(a),
     width: w,
     height: h,
     rotate: PDFLib.degrees(45),
     opacity: .06
    });
    var sh = 13, sw = Math.min(W * .28, sh * small.r);
    p.drawImage(I[1], {
     x: 30,
     y: 9,
     width: sw,
     height: sw / small.r,
     opacity: .85
    });
   });
   return doc.save();
  });
 });
};
