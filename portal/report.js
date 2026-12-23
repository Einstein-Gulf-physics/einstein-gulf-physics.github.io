(function () {
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var RANKS = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function monthName(mk) {
    var m = String(mk || '').match(/^(\d{4})-(\d{2})$/);
    return m ? MONTHS[Number(m[2]) - 1] + ' ' + m[1] : '';
  }

  function rankText(r) {
    if (!r) return '—';
    return (RANKS[r.rank] || r.rank) + ' من ' + r.of;
  }

  function times(n, one, two, many) {
    return n == 1 ? one : n == 2 ? two : n + ' ' + many;
  }

  function attText(a) {
    if (!a || !a.n) return 'لم تُسجَّل حصص بعد';
    var s = 'حضر ' + (a.n - a.absent) + ' من ' + a.n + ' حصة';
    var p = [];
    if (a.late) p.push('منها ' + times(a.late, 'مرة', 'مرتين', 'مرات') + ' متأخر' + (a.lexc ? ' (بعذر مقبول: ' + a.lexc + ')' : ''));
    if (a.out) p.push('وخرج أثناء الحصة ' + times(a.out, 'مرة', 'مرتين', 'مرات'));
    if (a.absent) p.push('وغاب ' + times(a.absent, 'حصة واحدة', 'حصتين', 'حصص') + (a.exc ? ' (بعذر مقبول: ' + a.exc + ')' : ''));
    return s + (p.length ? '، ' + p.join('، ') : '');
  }

  function rowStatus(x) {
    if (!x.done) return '<span style="color:#a32d2d">لم يسلّم</span>';
    if (x.late) return '<span style="color:#854f0b">متأخر ' + (x.late == 1 ? 'يوم' : x.late == 2 ? 'يومين' : x.late + ' أيام') + '</span>';
    return '<span style="color:#0f6e56">في الميعاد</span>';
  }

  function render(r) {
    var trend = r.trend === 'تحسّن' ? '<b style="color:#0f6e56">تحسّن</b>' : r.trend === 'تراجع' ? '<b style="color:#a32d2d">تراجع</b>' : r.trend === 'ثابت' ? '<b>ثابت</b>' : '';
    var diff = r.all != null && r.classAvg != null ? r.all - r.classAvg : null;
    var pos = diff == null ? '' : diff > 0 ? 'أعلى من متوسط الصف بـ ' + diff : diff < 0 ? 'أقل من متوسط الصف بـ ' + (-diff) : 'مثل متوسط الصف';
    var weak = r.weak ? 'نقطة ضعف الطالب: درس ' + esc(r.weak) + '. برجاء مراجعته مرة أخرى.' :
      (r.hw && r.hw.count ? 'لا توجد نقطة ضعف واضحة في واجبات هذا الشهر.' : '');
    var rows = (r.rows || []).map(function (x) {
      return '<tr><td>' + esc(x.title) + '</td><td class="c">' + (x.done ? esc(x.score) + ' / ' + esc(x.total) : '—') + '</td><td class="l">' + rowStatus(x) + '</td></tr>';
    }).join('');
    return '<div class="rep">' +
      '<div class="rh"><small>منصة أينشتاين الخليج في الفيزياء</small><b>التقرير الشهري · ' + esc(monthName(r.month)) + '</b></div>' +
      '<div class="rn"><span>الطالب/ة: <b>' + esc(r.name) + '</b></span><span>' + esc(/^11 متقدم/.test(r.track) ? '11 متقدم' : r.track) + '</span></div>' +
      '<div class="rg">' +
      '<div class="rc"><small>ترتيب الواجبات</small><b>' + rankText(r.hw && r.hw.rank) + '</b><small>' + (r.hw && r.hw.count ? 'سلّم ' + r.hw.onTime + ' من ' + r.hw.count + ' في الميعاد' : 'لا توجد واجبات') + '</small></div>' +
      '<div class="rc"><small>ترتيب الامتحانات</small><b>' + rankText(r.ex && r.ex.rank) + '</b><small>' + (r.ex && r.ex.pct != null ? 'نسبته ' + r.ex.pct + '٪' : 'لا توجد امتحانات') + '</small></div>' +
      '</div>' +
      (r.all != null ? '<p class="rl">مستواه العام ' + r.all + '٪ · ' + pos + (trend ? ' · مقارنة بالشهر السابق: ' + trend : '') + '</p>' : '') +
      '<p class="rl"><b>الالتزام بحضور الحصص:</b> ' + attText(r.att) + '</p>' +
      (rows ? '<table class="rt"><tr class="h"><td>الواجب / الامتحان</td><td class="c">الدرجة</td><td class="l">الحالة</td></tr>' + rows + '</table>' : '') +
      (weak ? '<div class="rw"><small>ملاحظة الأستاذ رامي عبد الفتاح</small>' + weak + '</div>' : '') +
      '<p class="rl">دخل المنصة ' + (r.logins || 0) + ' مرة هذا الشهر</p>' +
      '<p class="rq">إذا ما تقدر ترفع راس أهلك… لا تنزّله.</p>' +
      '</div>';
  }

  function wa(r) {
    var L = ['السلام عليكم ورحمة الله،', 'معكم الأستاذ رامي عبد الفتاح، مدرس الفيزياء.', '',
      'التقرير الشهري للطالب/ة: ' + r.name + ' · ' + monthName(r.month)];
    L.push('ترتيب الواجبات: ' + rankText(r.hw && r.hw.rank));
    L.push('ترتيب الامتحانات: ' + rankText(r.ex && r.ex.rank));
    L.push('الالتزام بحضور الحصص: ' + attText(r.att));
    if (r.weak) L.push('نقطة ضعف الطالب: درس ' + r.weak + '. برجاء مراجعته مرة أخرى.');
    L.push('', 'التقرير كامل موجود في حساب ولي الأمر على المنصة.', 'شاكرين متابعتكم.');
    return L.join('\n');
  }

  var CSS = '.rep{background:#fff;border:1px solid #dce5df;border-radius:8px;padding:14px;margin-top:10px;color:#14261f}' +
    '.rh{text-align:center;border-bottom:1px solid #dce5df;padding-bottom:8px}.rh small{display:block;color:#0f6e56;font-size:13px}.rh b{font-size:18px}' +
    '.rn{display:flex;justify-content:space-between;gap:8px;margin:10px 0;font-size:14px;flex-wrap:wrap}' +
    '.rg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rc{background:#eef4f0;border-radius:8px;padding:10px;text-align:center}' +
    '.rc small{display:block;font-size:12px;color:#5a6b62}.rc b{display:block;font-size:20px;color:#1b4535;margin:2px 0}' +
    '.rl{font-size:14px;line-height:1.8;margin:10px 0 0}' +
    '.rt{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px;table-layout:fixed}.rt td{border-top:1px solid #dce5df;padding:6px 2px}' +
    '.rt tr.h td{color:#5a6b62;border-top:0}.rt td:first-child{width:52%}.rt .c{text-align:center}.rt .l{text-align:left}' +
    '.rw{background:#faeeda;border-radius:8px;padding:10px;margin-top:10px;font-size:14px;color:#633806;font-weight:700;line-height:1.7}.rw small{display:block;color:#854f0b;font-weight:400}' +
    '.rq{text-align:center;color:#0f6e56;font-size:13px;margin:12px 0 0}' +
    '@media print{body *{visibility:hidden}.rep-print,.rep-print *{visibility:visible}.rep-print{position:absolute;inset:0 auto auto 0;width:100%}.rep-print .noprint{display:none}}';

  (function () {
    var s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
  })();

  function printEl(el) {
    document.querySelectorAll('.rep-print').forEach(function (x) { x.classList.remove('rep-print'); });
    el.classList.add('rep-print');
    window.print();
  }

  window.EGReport = { render: render, wa: wa, monthName: monthName, print: printEl };
})();
