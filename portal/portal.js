(function() {
 var API = "https://script.google.com/macros/s/AKfycbwYP6_F_sC4DOfyFFeXv9KzDvFRI7LqdnJJ0vwpsMZcCJAl0akBx2lW5nWKMcNIG8ftHQ/exec";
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
  }).catch(function() {
   return {
    ok: false,
    code: "net",
    msg: "مشكلة في الاتصال بالإنترنت، حاول تاني"
   };
  });
 }
 window.EGPortal = {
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
  },
  grade: function(id, answers) {
   return post({
    action: "grade",
    token: load("eg_token"),
    id: id,
    answers: answers
   });
  },
  submit: function(id, score, total) {
   return post({
    action: "submit",
    token: load("eg_token"),
    id: id,
    score: score,
    total: total
   });
  }
 };
})();
