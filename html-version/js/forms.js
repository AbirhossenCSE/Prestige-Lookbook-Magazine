/* Inquiry and subscription forms. Success is shown only after the server confirms. */
(function () {
  'use strict';

  var cfg = (window.PRESTIGE && window.PRESTIGE.forms) || {};
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var TIMEOUT = 20000;

  var COPY = {
    inquiry: {
      done: 'Thank you. Your inquiry has been received, and we’ll be in touch about advertising in Prestige Lookbook.',
      off: 'Online inquiries aren’t open yet, so your message was not sent.',
      fail: 'Your inquiry didn’t go through. Your details are still here, so please try again.'
    },
    subscribe: {
      done: 'Thank you. You’re on the list for the digital Lookbook.',
      already: 'This address is already on the list.',
      off: 'Subscriptions aren’t open yet, so your address was not saved.',
      fail: 'We couldn’t add your address. Please try again.'
    }
  };

  function isReady(kind) {
    if (cfg.provider === 'wix') return !!(cfg.wix && cfg.wix.clientId && cfg.wix[kind] && cfg.wix[kind].formId);
    if (cfg.provider === 'endpoint') return !!(cfg.endpoint && cfg.endpoint[kind]);
    return false;
  }

  function post(url, body, headers) {
    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, TIMEOUT);
    return fetch(url, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, headers || {}),
      body: JSON.stringify(body),
      signal: stop.signal
    }).then(function (res) {
      if (res.ok) return res;
      var err = new Error('Form request failed: HTTP ' + res.status);
      err.status = res.status;
      throw err;
    }).finally(function () { clearTimeout(timer); });
  }

  function send(kind, data) {
    if (cfg.provider === 'endpoint') return post(cfg.endpoint[kind], data);

    // Wix: get an anonymous visitor token, then create a Wix Forms submission.
    var form = cfg.wix[kind], values = {};
    Object.keys(form.fields).forEach(function (name) {
      var v = data[name];
      if (form.fields[name] && v !== '' && v !== undefined) values[form.fields[name]] = v;
    });
    return post('https://www.wixapis.com/oauth2/token', { clientId: cfg.wix.clientId, grantType: 'anonymous' })
      .then(function (res) { return res.json(); })
      .then(function (token) {
        return post('https://www.wixapis.com/form-submission-service/v4/submissions',
          { submission: { formId: form.formId, submissions: values } },
          { Authorization: token.access_token });
      });
  }

  function problem(input) {
    var v = input.type === 'checkbox' ? input.checked : input.value.trim();
    if (input.required && !v) return input.dataset.msg;
    if (input.type === 'email' && v && !EMAIL.test(v)) return input.dataset.msg;
    return '';
  }

  function mark(input) {
    var msg = problem(input), errId = input.id + '-err', el = document.getElementById(errId);
    if (!msg) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      if (el) el.remove();
      return true;
    }
    if (!el) {
      el = document.createElement('p');
      el.className = 'err';
      el.id = errId;
      input.closest('.field').appendChild(el);
    }
    el.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', errId);
    return false;
  }

  [].forEach.call(document.querySelectorAll('form[data-form]'), function (form) {
    var kind = form.dataset.form, copy = COPY[kind];
    var button = form.querySelector('[type=submit]'), status = form.querySelector('.form-status');
    var label = button.textContent, busy = false;
    var inputs = [].slice.call(form.querySelectorAll('.field input, .field select, .field textarea'));

    function say(text, bad) { status.textContent = text; status.classList.toggle('bad', !!bad); }

    function finish(text) {
      var done = document.createElement('p');
      done.className = 'form-done';
      done.setAttribute('role', 'status');
      done.tabIndex = -1;
      done.textContent = text;
      form.replaceWith(done);
      done.focus({ preventScroll: true });
      var top = done.getBoundingClientRect().top;
      if (top < 100 || top > window.innerHeight - 80) done.scrollIntoView({ block: 'center' });
    }

    inputs.forEach(function (input) {
      var recheck = function () { if (input.hasAttribute('aria-invalid')) mark(input); };
      input.addEventListener('input', recheck);
      input.addEventListener('change', recheck);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      say('');
      var bad = inputs.filter(function (input) { return !mark(input); });
      if (bad.length) { bad[0].focus(); return; }
      if (form.elements.website.value) { say(copy.fail, true); return; } // filled in by a bot

      if (!isReady(kind)) {
        say(copy.off, true);
        console.warn('[Prestige Lookbook] The "' + kind + '" form is not connected. Set it up in js/config.js.');
        return;
      }

      var data = {};
      inputs.forEach(function (i) { data[i.name] = i.type === 'checkbox' ? i.checked : i.value.trim(); });

      busy = true;
      button.disabled = true;
      button.textContent = button.dataset.busy;
      send(kind, data).then(function () { finish(copy.done); }, function (err) {
        if (err.status === 409 && copy.already) { finish(copy.already); return; }
        console.error(err);
        say(copy.fail, true);
      }).then(function () {
        busy = false;
        button.disabled = false;
        button.textContent = label;
      });
    });
  });
})();
