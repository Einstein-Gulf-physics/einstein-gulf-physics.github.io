(function() {
 var API = "https://script.google.com/macros/s/AKfycbx1dSCpSHRfDhk2IjaaUB23Yy2aATulIXZi8CjaEEXLFsK3tnBEYMCwpSQqzpdDHGkQLA/exec";
 var LOGIN = "/portal/";
 function load(k) {
  try {
   return localStorage.getItem(k);
  } catch (e) {
   return null;
  }
 }
 function post(body, n) {
  n = n || 0;
  return post1(body).then(function(r) {
   return r && (r.code === "busy" && n < 6 || r.code === "net" && n < 5) ? new Promise(function(ok) {
    setTimeout(ok, 3000 + Math.random() * 5000);
   }).then(function() {
    return post(body, n + 1);
   }) : r;
  });
 }
 function post1(body) {
  return fetch(API, {
   method: "POST",
   headers: {
    "Content-Type": "text/plain;charset=utf-8"
   },
   body: JSON.stringify(body)
  }).then(function(r) {
   return r.json();
  }).then(function(r) {
   return window.egAuth ? egAuth(API, body, r) : r;
  }).then(function(r) {
   return window.egMsg ? egMsg(r) : r;
  }).catch(function() {
   return {
    ok: false,
    code: "net",
    msg: "مشكلة في الاتصال بالإنترنت، حاول مرة أخرى"
   };
  });
 }
 function sv(k, v) {
  try {
   if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
 }
 function ld(k) {
  try {
   return JSON.parse(localStorage.getItem(k) || "null");
  } catch (e) {
   return null;
  }
 }
 function dev() {
  var d = load("eg_dev");
  if (!d) {
   d = "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
   try {
    localStorage.setItem("eg_dev", d);
   } catch (e) {}
  }
  return d;
 }
 var WAITS = [ 4, 8, 15, 25, 40, 60, 60, 90, 90, 120 ];
 var BUSY = 0;
 function pend() {
  return ld("eg_pend") || {};
 }
 function setPend(id, v) {
  var p = pend();
  if (v) p[id] = v; else delete p[id];
  sv("eg_pend", p);
 }
 function body(id, v) {
  var b = {
   action: v.kind,
   token: load("eg_token"),
   id: id
  };
  if (v.kind === "grade") {
   b.answers = v.a;
   b.meta = v.m || {};
   b.device = dev();
  } else {
   b.score = v.score;
   b.total = v.total;
  }
  return b;
 }
 function send(id, v, cb, n) {
  n = n || 0;
  BUSY++;
  return post1(body(id, v)).then(function(r) {
   BUSY--;
   if (r && r.ok) {
    setPend(id, null);
    sv("eg_d_" + id, null);
    sv("eg_res_" + id, {
     score: r.score,
     total: r.total
    });
    cb && cb({
     state: "done",
     score: r.score,
     total: r.total,
     already: !!r.already
    });
    return r;
   }
   var retry = r && (r.code === "busy" || r.code === "net");
   if (retry && n < WAITS.length) {
    var w = WAITS[n] + Math.round(Math.random() * 4);
    cb && cb({
     state: "retry",
     wait: w,
     n: n + 1
    });
    BUSY++;
    return new Promise(function(ok) {
     setTimeout(ok, w * 1e3);
    }).then(function() {
     BUSY--;
     return send(id, v, cb, n + 1);
    });
   }
   if (retry) {
    cb && cb({
     state: "saved"
    });
    return r;
   }
   if (r && r.code !== "auth") setPend(id, null);
   cb && cb({
    state: r && r.code === "auth" ? "auth" : "error",
    msg: r && r.msg
   });
   return r;
  });
 }
 function safe(id, v, cb) {
  setPend(id, v);
  return send(id, v, cb, 0);
 }
 window.addEventListener("beforeunload", function(e) {
  if (BUSY > 0) {
   e.preventDefault();
   e.returnValue = "";
  }
 });
 var BOX = null;
 function box(html, ok) {
  if (!BOX) {
   BOX = document.createElement("div");
   BOX.setAttribute("dir", "rtl");
   BOX.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(10,30,22,.85);display:flex;align-items:center;justify-content:center;padding:20px;font-family:\"Plex Arabic\",Arimo,Tahoma,sans-serif";
   document.body.appendChild(BOX);
  }
  BOX.innerHTML = '<div style="background:#fff;border-radius:8px;max-width:420px;width:100%;padding:26px 20px;text-align:center;font-size:19px;line-height:1.8;color:#14261f;border:2px solid #d4ab5a">' + html + "</div>";
  if (ok) {
   var b = document.createElement("button");
   b.textContent = "موافق";
   b.style.cssText = "display:block;margin:16px auto 0;padding:10px 34px;border:0;border-radius:8px;background:#1b4535;color:#fff;font-size:18px;font-family:inherit";
   b.onclick = function() {
    BOX.remove();
    BOX = null;
   };
   BOX.firstChild.appendChild(b);
  }
 }
 function ui(st) {
  if (st.state === "sending") box("<b>جارٍ تسليم إجاباتك…</b><br>لا تغلق الصفحة حتى تظهر عبارة «تم التسليم»");
  else if (st.state === "retry") box("<b>الإنترنت ضعيف أو المنصة مزدحمة</b><br>إجاباتك محفوظة، وستُرسل تلقائيًا بعد " + st.wait + " ثانية.<br><b>لا تغلق الصفحة.</b>");
  else if (st.state === "done") box('<b style="font-size:1.3rem;color:#1b4535">تم التسليم</b>' + (st.score !== undefined && st.score !== "" && st.score != null ? "<br>درجتك: " + st.score + " من " + st.total : ""), true);
  else if (st.state === "saved") box("<b>لم تُرسل إجاباتك بعد</b><br>إجاباتك محفوظة على هذا الجهاز. سجّل الدخول مرة أخرى من <b>الجهاز نفسه والمتصفح نفسه</b> لتُرسل تلقائيًا.", true);
  else if (st.state === "auth") box("<b>سجّل الدخول مرة أخرى</b><br>إجاباتك محفوظة على هذا الجهاز، وستُرسل تلقائيًا بعد تسجيل الدخول منه.", true);
  else box("<b>لم يتم التسليم</b><br>" + (st.msg || "حصل خطأ") + "<br>تواصل مع الأستاذ رامي عبد الفتاح.", true);
 }
 function flush() {
  if (!load("eg_token")) return;
  var p = pend();
  Object.keys(p).forEach(function(id) {
   send(id, p[id], null, 0);
  });
 }
 function beat(b) {
  return fetch(API, {
   method: "POST",
   keepalive: true,
   headers: {
    "Content-Type": "text/plain;charset=utf-8"
   },
   body: JSON.stringify(b)
  }).then(function(r) {
   return r.json();
  }).then(function(r) {
   if (r && !r.ok && (r.code === "busy" || r.code === "auth")) return false;
   var L = ld("eg_beat") || {}, c = L[b.id];
   if (c && c.vid === b.vid && c.sec === b.sec) {
    delete L[b.id];
    sv("eg_beat", L);
   }
   return true;
  }).catch(function() {
   return false;
  });
 }
 /* ما لم يصل من متابعة المسائل يُرسل في الزيارة التالية */
 setTimeout(function() {
  var L = ld("eg_beat") || {}, t = load("eg_token");
  if (t) Object.keys(L).forEach(function(k) {
   /* جهاز مشترك: لا تُحسب زيارة طالب لطالب آخر */
   if (String(L[k].token).split("~")[0] !== t.split("~")[0]) {
    delete L[k];
    sv("eg_beat", L);
    return;
   }
   L[k].token = t;
   beat(L[k]);
  });
 }, 4000);
 setTimeout(flush, 1500);
 window.EGPortal = {
  saveDraft: function(id, data) {
   sv("eg_d_" + id, data);
  },
  loadDraft: function(id) {
   return ld("eg_d_" + id);
  },
  result: function(id) {
   return ld("eg_res_" + id);
  },
  pending: function(id) {
   return !!pend()[id];
  },
  flush: flush,
  post: post,
  /* إرسال صامت يكتمل حتى لو أُغلقت الصفحة */
  beat: function(b) {
   var k = b.id, L = ld("eg_beat") || {};
   L[k] = b;
   sv("eg_beat", L);
   return beat(b);
  },
  device: dev,
  clearDraft: function(id) {
   sv("eg_d_" + id, null);
  },
  sendExam: function(id, answers, cb, meta) {
   ui({
    state: "sending"
   });
   return safe(id, {
    kind: "grade",
    a: answers,
    m: meta || {},
    t: Date.now()
   }, function(st) {
    ui(st);
    cb && cb(st);
   });
  },
  token: function() {
   return load("eg_token");
  },
  require: function() {
   var t = load("eg_token");
   if (!t) {
    location.href = LOGIN;
    return Promise.resolve(null);
   }
   return post({
    action: "me",
    token: t
   }).then(function(r) {
    if (!r.ok) {
     location.href = LOGIN;
     return null;
    }
    return r.student;
   });
  }
 };
})();
