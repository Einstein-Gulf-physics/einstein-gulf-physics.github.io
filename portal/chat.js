/* محادثة الطالب مع الأستاذ: كلام، صورة، صوت MP3، ملف PDF. تُستخدم في صفحة الطالب وصفحة الأستاذ */
window.EGChat = (function () {
  var IC = {
    add: '<path d="M12 5v14M5 12h14"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    send: '<path d="M21 4L3 11.5l7 2.5z"/><path d="M21 4l-7 17-4-7"/>', del: '<path d="M6 6l12 12M18 6L6 18"/>',
    ok: '<path d="M5 13l5 5L20 7"/>', pic: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/>', play: '<path d="M8 5l11 7-11 7z"/>', pdf: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>'
  };
  var FILES = {}, AUD = {}, MAXS = 180, MB = 4;
  function ic(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[k] + "</svg>"; }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function b64(blob) { return new Promise(function (ok, no) { var f = new FileReader(); f.onload = function () { ok(f.result.split(",")[1]); }; f.onerror = no; f.readAsDataURL(blob); }); }
  function toBlob(d, m) { var s = atob(d), n = s.length, u = new Uint8Array(n); while (n--) u[n] = s.charCodeAt(n); return new Blob([u], { type: m }); }
  function shrink(file) {
    return new Promise(function (ok, no) {
      var im = new Image(), u = URL.createObjectURL(file);
      im.onload = function () {
        var k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); c.toBlob(function (b) { b ? ok(b) : no(); }, "image/jpeg", .78);
      };
      im.onerror = no; im.src = u;
    });
  }
  function enc() {
    return window.lamejs ? Promise.resolve() : new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "mp3enc.js?v=1"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  }
  /* صوت المتصفح (WebM أو MP4) يتحول إلى MP3 ليعمل على أندرويد وآيفون وويندوز */
  function toMp3(blob) {
    var R = 22050;
    return Promise.all([blob.arrayBuffer(), enc()]).then(function (a) {
      var C = window.AudioContext || window.webkitAudioContext, c = new C();
      return new Promise(function (ok, no) { var p = c.decodeAudioData(a[0], ok, no); if (p && p.then) p.then(ok, no); }).then(function (b) {
        if (c.close) c.close();
        var O = window.OfflineAudioContext || window.webkitOfflineAudioContext, o = new O(1, Math.max(1, Math.ceil(b.duration * R)), R), s = o.createBufferSource();
        s.buffer = b; s.connect(o.destination); s.start();
        return new Promise(function (ok, no) { o.oncomplete = function (e) { ok(e.renderedBuffer); }; var p = o.startRendering(); if (p && p.then) p.then(ok, no); });
      });
    }).then(function (b) {
      var f = b.getChannelData(0), n = f.length, pcm = new Int16Array(n), i, x, m = new lamejs.Mp3Encoder(1, R, 48), out = [];
      for (i = 0; i < n; i++) { x = Math.max(-1, Math.min(1, f[i])); pcm[i] = x < 0 ? x * 32768 : x * 32767; }
      for (i = 0; i < n; i += 1152) { x = m.encodeBuffer(pcm.subarray(i, i + 1152)); if (x.length) out.push(x); }
      x = m.flush(); if (x.length) out.push(x);
      return { blob: new Blob(out, { type: "audio/mpeg" }), sec: b.duration };
    });
  }

  /* إعلان صوتي: زر في القائمة يتحول إلى مشغل صوت */
  window.EGAnn = {
    shrink: shrink, b64: b64,
    img: function (a, act) { return a.b ? '<div class="an-v">' + (AUD[a.b] ? '<img alt="صورة الحل" src="' + AUD[a.b] + '">' : '<button type="button" class="fl" data-ann="' + esc(a.b) + '" data-act="' + act + '" data-pic>' + ic("pic") + "اعرض صورة الحل</button>") + "</div>" : ""; },
    btn: function (a, label, act) { return a.a ? '<div class="an-v">' + (AUD[a.a] ? '<audio controls preload="metadata" src="' + AUD[a.a] + '"></audio>' : '<button type="button" class="fl" data-ann="' + esc(a.a) + '" data-act="' + (act || "annFile") + '">' + ic("play") + (label || "اسمع الإعلان") + " " + (a.d ? mmss(a.d) : "") + "</button>") + "</div>" : ""; },
    on: function (call) {
      document.addEventListener("click", function (e) {
        var b = e.target.closest && e.target.closest("[data-ann]"); if (!b || b.disabled) return;
        var i = b.dataset.ann, P = b.dataset.pic != null; b.disabled = true; b.textContent = "لحظة…";
        call({ action: b.dataset.act, id: i }).then(function (r) {
          if (!r || !r.ok) throw 0;
          AUD[i] = URL.createObjectURL(toBlob(r.data, r.mime));
          if (P) { b.parentNode.innerHTML = '<img alt="صورة الحل" src="' + AUD[i] + '">'; return; }
          var d = b.parentNode; d.innerHTML = '<audio controls preload="metadata" src="' + AUD[i] + '"></audio>';
          var p = d.firstChild.play(); if (p) p.catch(function () {});
        }).catch(function () { b.disabled = false; b.textContent = (P ? "لم تظهر الصورة" : "لم يعمل الصوت") + " · اضغط للمحاولة"; });
      });
    }
  };
  /* مسجل صوت: تسجيل، ثم سماع، ثم نشر أو إزالة */
  window.EGVoice = function (box, label) {
    var rec = null, out = null, wait = false;
    function msg(t) { var m = box.querySelector(".ch-m"); if (m) { m.textContent = t; m.className = "ch-m w"; } }
    function idle(t) {
      out = null; wait = false; box.innerHTML = '<button type="button" class="fl vo">' + ic("mic") + (label || 'سجّل الإعلان بصوتك') + '</button><div class="ch-m"></div>';
      box.querySelector(".vo").onclick = start; if (t) msg(t);
    }
    function stop(ok) { if (!rec) return; rec.ok = ok; clearInterval(rec.t); try { rec.m.state !== "inactive" && rec.m.stop(); } catch (e) {} rec.s.getTracks().forEach(function (t) { t.stop(); }); }
    function start() {
      if (!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) return msg("المتصفح ده ما بيسجّلش صوت. جرّب من كروم");
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (s) {
        var m = new MediaRecorder(s), c = [], t0 = Date.now(), me = rec = { m: m, s: s };
        m.ondataavailable = function (e) { if (e.data && e.data.size) c.push(e.data); };
        m.onstop = function () {
          rec = null; if (!me.ok) return idle();
          if (!c.length || Date.now() - t0 < 700) return idle("التسجيل قصير جدًا");
          wait = true; box.innerHTML = '<div class="ch-m">جاري تجهيز الصوت…</div>';
          toMp3(new Blob(c, { type: m.mimeType })).then(function (z) {
            wait = false; out = { blob: z.blob, sec: Math.max(1, Math.round(z.sec)) };
            box.innerHTML = '<audio controls src="' + URL.createObjectURL(z.blob) + '"></audio><button type="button" class="vx">إزالة التسجيل</button>';
            box.querySelector(".vx").onclick = function () { idle(); };
          }).catch(function () { idle("التسجيل ما اكتملش، حاول تاني"); });
        };
        m.start(1000);
        box.innerHTML = '<div class="ch-r"><button type="button" class="x" aria-label="إلغاء التسجيل">' + ic("del") + '</button><span><i></i><b>0:00</b></span><button type="button" class="s" aria-label="خلّصت التسجيل">' + ic("ok") + "</button></div>";
        box.querySelector(".x").onclick = function () { stop(false); }; box.querySelector(".s").onclick = function () { stop(true); };
        me.t = setInterval(function () { var d = (Date.now() - t0) / 1000, b = box.querySelector("b"); if (b) b.textContent = mmss(d); if (d >= MAXS) stop(true); }, 300);
      }).catch(function () { msg("اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح، وحاول تاني"); });
    }
    idle();
    return { busy: function () { return !!rec || wait; }, sec: function () { return out ? out.sec : 0; }, data: function () { return out ? b64(out.blob) : Promise.resolve(""); }, clear: function () { idle(); }, stop: function () { stop(false); } };
  };

  /* o: box, me ("s" الطالب أو "t" الأستاذ), other: اسم الطرف الآخر, call(action, extra), onList(list), every: ثواني التحديث */
  return function (o) {
    var L = [], att = null, rec = null, busy = false, last = "", dead = false, T, seen = {};
    o.box.innerHTML = '<div class="ch-b" hidden></div><div class="ch-a" hidden></div><div class="ch-r" hidden><button type="button" class="x" aria-label="إلغاء التسجيل">' + ic("del") + '</button><span><i></i><b>0:00</b></span><button type="button" class="s" aria-label="إرسال الرسالة الصوتية">' + ic("send") + '</button></div><div class="ch-i"><label class="ad" aria-label="أرفق صورة أو ملف PDF">' + ic("add") + '<input type="file" accept="image/*,application/pdf" hidden></label><textarea rows="1" maxlength="1000" placeholder="اكتب رسالتك"></textarea><button type="button" class="go"></button></div><div class="ch-m" aria-live="polite"></div>';
    var q = function (s) { return o.box.querySelector(s); }, B = q(".ch-b"), A = q(".ch-a"), R = q(".ch-r"), I = q(".ch-i"), X = q("textarea"), G = q(".go"), F = q("input"), M = q(".ch-m");
    X.value = o.draft || "";
    function msg(t, w) { M.textContent = t || ""; M.className = "ch-m" + (w ? " w" : ""); }
    function btn() {
      var s = att || X.value.trim(), can = window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
      G.dataset.k = s || !can ? "send" : "mic"; G.innerHTML = ic(G.dataset.k); G.setAttribute("aria-label", G.dataset.k === "send" ? "إرسال" : "سجّل رسالة صوتية"); G.disabled = busy;
      X.style.height = "auto"; X.style.height = Math.min(140, X.scrollHeight + 3) + "px"; if (o.onDraft) o.onDraft(X.value);
    }
    function clearAtt() { att = null; F.value = ""; A.hidden = true; A.innerHTML = ""; btn(); }
    function draw() {
      var h = L.map(function (m) {
        var mine = !!m.s === (o.me === "s"), u = FILES[m.i], f = "";
        if (m.k === "i") f = u ? '<img alt="صورة" src="' + u + '" data-big>' : '<button type="button" class="fl" data-f="' + esc(m.i) + '" data-k="i">الصورة تظهر الآن…</button>';
        if (m.k === "a") f = u ? '<audio controls preload="metadata" src="' + u + '"></audio>' : '<button type="button" class="fl" data-f="' + esc(m.i) + '" data-k="a">' + ic("play") + "رسالة صوتية " + (+m.x ? mmss(+m.x) : "") + "</button>";
        if (m.k === "f") f = u ? '<a class="fl" target="_blank" rel="noopener" href="' + u + '">' + ic("pdf") + "اعرض ملف PDF</a>" : '<button type="button" class="fl" data-f="' + esc(m.i) + '" data-k="f">' + ic("pdf") + "ملف PDF</button>";
        return '<div class="bb ' + (mine ? "me" : "ot") + '">' + f + (m.k !== "a" && m.x ? "<div>" + esc(m.x) + "</div>" : "") + "<small>" + (mine ? "" : esc(o.other) + " · ") + esc(m.time) + (mine && m.r ? " · تمت القراءة" : "") + "</small></div>";
      }).join("");
      if (h === last) return;
      var end = !last || B.scrollHeight - B.scrollTop - B.clientHeight < 90 || L.length !== draw.n;
      last = h; draw.n = L.length; B.innerHTML = h; B.hidden = !L.length;
      if (end) B.scrollTop = 1e6;
      [].slice.call(B.querySelectorAll('[data-k="i"]')).slice(-4).forEach(function (b) { if (!seen[b.dataset.f]) { seen[b.dataset.f] = 1; load(b); } });
    }
    function put(r) { if (dead) return; if (!r.ok) return msg(r.msg || "حدث خطأ، حاول مرة أخرى", 1); L = r.list || []; draw(); if (o.onList) o.onList(L); }
    function load(b) {
      var i = b.dataset.f, k = b.dataset.k; b.disabled = true; if (k !== "i") b.textContent = "لحظة…";
      return o.call("chatFile", { id: i }).then(function (r) {
        if (!r.ok) throw 0;
        FILES[i] = URL.createObjectURL(toBlob(r.data, r.mime)); last = ""; var t = B.scrollTop, e = B.scrollHeight - t - B.clientHeight < 90; draw(); B.scrollTop = t;
        var im = B.querySelector('img[src="' + FILES[i] + '"]'); if (im && e) im.onload = function () { B.scrollTop = 1e6; };
        if (k === "a") { var a = B.querySelector('audio[src="' + FILES[i] + '"]'); if (a) { var p = a.play(); if (p) p.catch(function () {}); } }
      }).catch(function () { seen[i] = 0; b.disabled = false; b.textContent = "لم يظهر الملف · اضغط للمحاولة"; });
    }
    function send(kind, text, blob) {
      busy = true; btn(); msg("جاري الإرسال…");
      return (blob ? b64(blob) : Promise.resolve("")).then(function (d) { return o.call("send", { kind: kind, text: text, data: d }); }).then(function (r) {
        busy = false; btn();
        if (!r.ok) { msg(r.msg || "حدث خطأ، حاول مرة أخرى", 1); return false; }
        msg("");
        if (blob && r.list && r.list.length) FILES[r.list[r.list.length - 1].i] = URL.createObjectURL(blob);
        put(r); B.scrollTop = 1e6; return true;
      }).catch(function () { busy = false; btn(); msg("مشكلة في الاتصال بالإنترنت، حاول مرة أخرى", 1); return false; });
    }
    function stopRec() { if (!rec) return; clearInterval(rec.t); try { rec.m.state !== "inactive" && rec.m.stop(); } catch (e) {} rec.s.getTracks().forEach(function (t) { t.stop(); }); R.hidden = true; I.hidden = false; }
    function startRec() {
      msg("");
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (s) {
        if (dead) return s.getTracks().forEach(function (t) { t.stop(); });
        var m = new MediaRecorder(s), c = [], t0 = Date.now(); rec = { m: m, s: s, c: c, ok: false };
        m.ondataavailable = function (e) { if (e.data && e.data.size) c.push(e.data); };
        var me = rec;
        m.onstop = function () {
          rec = null; if (!me.ok) return;
          if (!c.length || Date.now() - t0 < 700) return msg("الرسالة قصيرة جدًا", 1);
          busy = true; btn(); msg("جاري تجهيز الصوت…");
          var raw = new Blob(c, { type: m.mimeType });
          toMp3(raw).then(function (z) { return send("a", String(Math.max(1, Math.round(z.sec))), z.blob); }).catch(function () { busy = false; btn(); msg("لم يكتمل تجهيز الصوت، حاول مرة أخرى", 1); });
        };
        m.start(1000); I.hidden = true; R.hidden = false; R.querySelector("b").textContent = "0:00";
        rec.t = setInterval(function () { var d = (Date.now() - t0) / 1000; R.querySelector("b").textContent = mmss(d); if (d >= MAXS && rec) { rec.ok = true; stopRec(); } }, 300);
      }).catch(function () { msg("اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح، ثم حاول مرة أخرى", 1); });
    }
    R.querySelector(".x").onclick = function () { if (rec) rec.ok = false; stopRec(); };
    R.querySelector(".s").onclick = function () { if (rec) rec.ok = true; stopRec(); };
    F.onchange = function () {
      var f = F.files && F.files[0]; if (!f) return; msg("");
      if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) {
        if (f.size > MB * 1048576) { F.value = ""; return msg("الملف كبير. الحد الأقصى " + MB + " ميجابايت", 1); }
        att = { k: "f", b: f }; A.innerHTML = '<span class="fl">' + ic("pdf") + esc(f.name) + '</span><button type="button">إزالة</button>';
      } else if (/^video\//.test(f.type)) { F.value = ""; return msg("الفيديو غير مسموح. أرسل صورة أو صوتًا أو ملف PDF", 1); }
      else return shrink(f).then(function (b) { att = { k: "i", b: b }; A.innerHTML = '<img alt="الصورة المختارة" src="' + URL.createObjectURL(b) + '"><button type="button">إزالة</button>'; A.hidden = false; A.querySelector("button").onclick = clearAtt; btn(); }).catch(function () { F.value = ""; msg("هذا الملف ليس صورة أو ملف PDF", 1); });
      A.hidden = false; A.querySelector("button").onclick = clearAtt; btn();
    };
    X.oninput = btn;
    G.onclick = function () {
      if (busy) return;
      if (G.dataset.k === "mic") return startRec();
      var t = X.value.trim(), a = att; if (!t && !a) return msg("اكتب رسالتك أو أرفق صورة", 1);
      send(a ? a.k : "t", t, a && a.b).then(function (ok) { if (ok) { X.value = ""; clearAtt(); } });
    };
    B.onclick = function (e) {
      var b = e.target.closest("[data-f]"); if (b) return load(b);
      if (e.target.dataset.big != null) { var d = document.createElement("div"); d.className = "ch-big"; d.innerHTML = '<img alt="صورة" src="' + e.target.src + '">'; d.onclick = function () { d.remove(); }; document.body.appendChild(d); }
    };
    btn();
    var api = { refresh: function () { return o.call("list", {}).then(put).catch(function () {}); }, stop: function () { dead = true; clearInterval(T); if (rec) { rec.ok = false; stopRec(); } }, bottom: function () { B.scrollTop = 1e6; }, box: o.box };
    T = setInterval(function () { if (!document.hidden && !busy && (!o.live || o.live())) api.refresh(); }, (o.every || 25) * 1000);
    return api;
  };
})();
