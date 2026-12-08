/* Application form: front-end validation only. Nothing is sent to a server. */
(function () {
  var form = document.getElementById('apply-form');
  if (!form) return;
  var summary = document.getElementById('form-summary');
  var success = document.getElementById('form-success');
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function message(el) {
    var v = el.value.trim();
    if (el.type === 'checkbox') return el.checked ? '' : 'Please tick the box to continue.';
    if (el.required && !v) return 'This field is required.';
    if (!v) return '';
    if (el.type === 'email' && !EMAIL.test(v)) return 'Enter a valid email address, for example name@example.com.';
    if (el.type === 'tel') {
      var digits = v.replace(/\D/g, '');
      if (!/^[+]?[\d\s\-()]+$/.test(v) || digits.length < 7 || digits.length > 15) return 'Enter a valid phone number with 7 to 15 digits.';
    }
    if (el.id === 'grad-year' && (v < 1990 || v > 2035)) return 'Enter a year between 1990 and 2035.';
    return '';
  }
  function check(el) {
    var err = document.getElementById(el.id + '-error');
    var text = message(el);
    if (err) err.textContent = text;
    if (text) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return text;
  }

  var fields = form.querySelectorAll('input, select, textarea');
  fields.forEach(function (el) {
    el.addEventListener('blur', function () { check(el); });
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) check(el); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null, count = 0;
    fields.forEach(function (el) {
      if (check(el)) { count++; if (!first) first = el; }
    });
    if (count) {
      summary.hidden = false;
      summary.textContent = 'Please fix ' + count + (count === 1 ? ' field' : ' fields') + ' highlighted below.';
      summary.focus();
      first.focus();
      return;
    }
    summary.hidden = true;
    document.getElementById('success-name').textContent = form.elements['first-name'].value.trim();
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });

  document.getElementById('form-reset').addEventListener('click', function () {
    form.reset();
    success.hidden = true;
    form.hidden = false;
    form.elements['first-name'].focus();
  });
})();
