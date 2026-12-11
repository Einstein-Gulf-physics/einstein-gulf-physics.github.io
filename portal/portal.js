/* منصة أينشتاين الخليج — ربط صفحات الواجبات والامتحانات بحساب الطالب
   الاستعمال في أي صفحة واجب:
     <script src="/portal/portal.js"></script>
     EGPortal.require('W1')            ← لو الطالب مش داخل، يرجّعه لصفحة الدخول
     EGPortal.submit('W1', 8, 10)      ← يسجّل الدرجة باسم الطالب (Promise)
*/
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbyiXBftwX0YpaCnIqAvH6v6P6SgPQOaG7TayophHD5wn1seVtMHCcucSHRJAbMEeSCF5Q/exec';
  var LOGIN = '/portal/';
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function post(body) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body) })
      .then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, msg: 'مشكلة في الاتصال بالإنترنت، حاول تاني' }; });
  }
  window.EGPortal = {
    token: function () { return load('eg_token'); },
    require: function () {
      var t = load('eg_token');
      if (!t) { location.href = LOGIN; return Promise.resolve(null); }
      return post({ action: 'me', token: t }).then(function (r) {
        if (!r.ok) { location.href = LOGIN; return null; }
        return r.student;
      });
    },
    grade: function (id, answers) {
      return post({ action: 'grade', token: load('eg_token'), id: id, answers: answers });
    },
    submit: function (id, score, total) {
      return post({ action: 'submit', token: load('eg_token'), id: id, score: score, total: total });
    }
  };
})();
