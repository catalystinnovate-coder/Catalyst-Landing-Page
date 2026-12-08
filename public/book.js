/* Catalyst booking page.
   Availability here is CONFIGURED hours, not a live calendar. A visitor picks a time and sends it as a request
   through the existing contact form; we confirm by email. Instant booking stays available via Calendly. */
(function () {
  'use strict';

  var CONFIG = {
    hostTz: 'Africa/Johannesburg',
    hostLabel: 'SAST',
    hostOffsetMin: 120,            // South Africa has no daylight saving: UTC+2 all year
    workDays: [1, 2, 3, 4, 5],     // Mon to Fri, host calendar
    startMin: 9 * 60,              // 09:00 host time
    endMin: 16 * 60,               // calls must finish by 16:00 host time
    stepMin: 30,
    leadHours: 12,                 // earliest bookable time from now
    horizonDays: 56,
    stripDays: 14,
    endpoint: 'https://formspree.io/f/mzedajbl',
    calendly: 'https://calendly.com/catalystinnovate/30min',
    email: 'info@thecatalystinnovation.com'
  };

  var $ = function (id) { return document.getElementById(id); };
  var els = {
    chips: $('bk-chips'), range: $('bk-range-t'), prev: $('bk-prev'), next: $('bk-next'), days: $('bk-days'),
    tz: $('bk-tz-text'), tzChange: $('bk-tz-change'), tzSelect: $('bk-tz-select'),
    times: $('bk-times'), timesHead: $('bk-times-aside'),
    when: $('bk-when'), lines: $('bk-lines'), form: $('bk-form'), submit: $('bk-submit'), help: $('bk-help'),
    formWrap: $('bk-form-wrap'), done: $('bk-done'), live: $('bk-live')
  };
  if (!els.days) return;

  var now = Date.now();
  var state = {
    duration: 30,
    tz: (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || CONFIG.hostTz; } catch (e) { return CONFIG.hostTz; } })(),
    stripStart: 0,
    day: null,
    slot: null
  };

  /* ---------- time helpers ---------- */
  function dtf(tz, opts) { opts.timeZone = tz; return new Intl.DateTimeFormat(undefined, opts); }
  function dayKey(ms, tz) { return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms)); }
  function offsetMin(ms, tz) {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(new Date(ms));
    var g = {}; p.forEach(function (x) { g[x.type] = +x.value; });
    var asUtc = Date.UTC(g.year, g.month - 1, g.day, g.hour, g.minute, g.second);
    return Math.round((asUtc - Math.floor(ms / 1000) * 1000) / 60000);
  }
  function localHour(ms, tz) {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', hour: 'numeric' }).formatToParts(new Date(ms));
    return +p.filter(function (x) { return x.type === 'hour'; })[0].value;
  }
  function timeLabel(ms, tz) { return dtf(tz, { hour: 'numeric', minute: '2-digit' }).format(new Date(ms)); }
  function longDay(ms, tz) { return dtf(tz, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(ms)); }
  function shortDayUpper(ms, tz) { return dtf(tz, { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(ms)); }
  function keyToUtc(key, addDays) { var a = key.split('-'); return Date.UTC(+a[0], +a[1] - 1, +a[2] + (addDays || 0)); }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  /* ---------- availability ---------- */
  function buildSlots() {
    var map = {};
    var hostToday = dayKey(now, CONFIG.hostTz);
    var earliest = now + CONFIG.leadHours * 3600000;
    for (var i = -1; i <= CONFIG.horizonDays + 1; i++) {
      var base = keyToUtc(hostToday, i);                 // host calendar date at 00:00 (as a UTC stamp)
      var wd = new Date(base).getUTCDay();
      if (CONFIG.workDays.indexOf(wd) < 0) continue;
      for (var m = CONFIG.startMin; m + state.duration <= CONFIG.endMin; m += CONFIG.stepMin) {
        var start = base + m * 60000 - CONFIG.hostOffsetMin * 60000;
        if (start < earliest) continue;
        var k = dayKey(start, state.tz);
        (map[k] = map[k] || []).push(start);
      }
    }
    Object.keys(map).forEach(function (k) { map[k].sort(function (a, b) { return a - b; }); });
    return map;
  }
  var slots = buildSlots();

  /* ---------- render ---------- */
  function announce(t) { if (els.live) els.live.textContent = t; }

  function renderDays() {
    var today = dayKey(now, state.tz);
    var frag = document.createDocumentFragment();
    var firstKey, lastKey;
    for (var i = 0; i < CONFIG.stripDays; i++) {
      var u = keyToUtc(today, state.stripStart + i);
      var key = new Date(u).toISOString().slice(0, 10);
      if (i === 0) firstKey = u; lastKey = u;
      var n = (slots[key] || []).length;
      var f = new Intl.DateTimeFormat(undefined, { timeZone: 'UTC', weekday: 'short' }).format(new Date(u));
      var d = new Intl.DateTimeFormat(undefined, { timeZone: 'UTC', day: 'numeric' }).format(new Date(u));
      var full = new Intl.DateTimeFormat(undefined, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(u));
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'bk-day' + (key === today ? ' is-today' : '');
      b.setAttribute('data-key', key);
      b.setAttribute('aria-pressed', String(key === state.day));
      
      if (!n) b.disabled = true;
      b.innerHTML = '<span class="d-wd"></span><span class="d-n"></span><span class="d-s"></span>';
      b.children[0].textContent = f; b.children[1].textContent = d; b.children[2].textContent = n ? 'Open' : 'Closed';
      var sr = document.createElement('span'); sr.className = 'bk-sr'; sr.textContent = ', ' + full + (n ? ', ' + plural(n, 'time') + ' available' : ''); b.appendChild(sr);
      frag.appendChild(b);
    }
    els.days.innerHTML = ''; els.days.appendChild(frag);
    var fd = new Intl.DateTimeFormat(undefined, { timeZone: 'UTC', month: 'long', day: 'numeric' });
    var ld = new Intl.DateTimeFormat(undefined, { timeZone: 'UTC', month: 'long', day: 'numeric' });
    var sameMonth = new Date(firstKey).getUTCMonth() === new Date(lastKey).getUTCMonth();
    els.range.textContent = fd.format(new Date(firstKey)) + ' to ' + (sameMonth ? new Intl.DateTimeFormat(undefined, { timeZone: 'UTC', day: 'numeric' }).format(new Date(lastKey)) : ld.format(new Date(lastKey)));
    els.prev.disabled = state.stripStart <= 0;
    els.next.disabled = state.stripStart + CONFIG.stripDays >= CONFIG.horizonDays;
  }

  function renderTz() {
    var off = CONFIG.hostOffsetMin - offsetMin(now, state.tz);
    var abs = Math.abs(off), h = Math.floor(abs / 60), m = abs % 60;
    var diff = h ? plural(h, 'hr') + (m ? ' ' + m + ' min' : '') : plural(m, 'min');
    var rel = off === 0 ? 'the same time as you' : diff + (off > 0 ? ' ahead of you' : ' behind you');
    els.tz.textContent = 'Times are in your time (' + state.tz.replace(/_/g, ' ') + '). We are in South Africa (' + CONFIG.hostLabel + '), ' + rel + '.';
  }

  function renderTimes() {
    var list = slots[state.day] || [];
    els.times.innerHTML = '';
    if (!state.day) { els.times.innerHTML = '<p class="bk-empty">Pick a day to see times.</p>'; els.timesHead.textContent = ''; return; }
    var u = keyToUtc(state.day, 0);
    var dayText = new Intl.DateTimeFormat(undefined, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(u));
    els.timesHead.textContent = dayText;
    if (!list.length) { els.times.innerHTML = '<p class="bk-empty">No times on this day. Pick another day above.</p>'; return; }
    var groups = [['Morning', []], ['Afternoon', []], ['Evening', []]];
    list.forEach(function (ms) { var h = localHour(ms, state.tz); groups[h < 12 ? 0 : h < 17 ? 1 : 2][1].push(ms); });
    groups.forEach(function (g) {
      if (!g[1].length) return;
      var sec = document.createElement('div'); sec.className = 'bk-group';
      var t = document.createElement('p'); t.className = 'bk-group-t'; t.textContent = g[0]; sec.appendChild(t);
      var grid = document.createElement('div'); grid.className = 'bk-slots'; grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', g[0] + ' times');
      g[1].forEach(function (ms) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'bk-slot';
        b.setAttribute('data-t', ms); b.setAttribute('aria-pressed', String(ms === state.slot));
        b.textContent = timeLabel(ms, state.tz); grid.appendChild(b);
      });
      sec.appendChild(grid); els.times.appendChild(sec);
    });
  }

  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  function renderSummary() {
    var f = els.form;
    if (state.slot == null) {
      els.when.textContent = 'Pick a time'; els.when.className = 'bk-when is-empty';
      els.lines.innerHTML = '<span>Your choice appears here, in your time and ours.</span>';
    } else {
      var end = state.slot + state.duration * 60000;
      els.when.className = 'bk-when';
      els.when.textContent = shortDayUpper(state.slot, state.tz);
      els.lines.innerHTML = '';
      var l1 = document.createElement('div'); l1.textContent = timeLabel(state.slot, state.tz) + ' to ' + timeLabel(end, state.tz) + ' your time';
      var l2 = document.createElement('div'); l2.innerHTML = '<span></span>'; l2.firstChild.textContent = timeLabel(state.slot, CONFIG.hostTz) + ' to ' + timeLabel(end, CONFIG.hostTz) + ' ' + CONFIG.hostLabel + (dayKey(state.slot, CONFIG.hostTz) !== dayKey(state.slot, state.tz) ? ', ' + shortDayUpper(state.slot, CONFIG.hostTz) : '');
      var l3 = document.createElement('div'); l3.innerHTML = '<span></span>'; l3.firstChild.textContent = (state.duration === 60 ? '1 hr' : '30 min') + ' intro call';
      els.lines.appendChild(l1); els.lines.appendChild(l2); els.lines.appendChild(l3);
    }
    var ok = state.slot != null && f.elements['name'].value.trim().length > 1 && validEmail(f.elements['email'].value.trim());
    els.submit.disabled = !ok;
    els.help.textContent = state.slot == null ? 'Choose a time to continue.' : (!f.elements['name'].value.trim() || !validEmail(f.elements['email'].value.trim()) ? 'Add your name and email to send the request.' : 'This sends a request. We confirm by email.');
  }

  function renderAll() { slots = buildSlots(); renderTz(); renderDays(); renderTimes(); renderSummary(); }

  /* ---------- events ---------- */
  els.chips.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-d]'); if (!b) return;
    state.duration = +b.getAttribute('data-d'); state.slot = null;
    Array.prototype.forEach.call(els.chips.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    slots = buildSlots();
    if (state.day && !(slots[state.day] || []).length) state.day = firstOpen();
    renderTz(); renderDays(); renderTimes(); renderSummary();
    announce('Call length set to ' + (state.duration === 60 ? '1 hour' : '30 minutes') + '.');
  });
  els.days.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-key]'); if (!b || b.disabled) return;
    state.day = b.getAttribute('data-key'); state.slot = null;
    renderDays(); renderTimes(); renderSummary();
    announce(plural((slots[state.day] || []).length, 'time') + ' available.');
  });
  els.times.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-t]'); if (!b) return;
    state.slot = +b.getAttribute('data-t');
    Array.prototype.forEach.call(els.times.querySelectorAll('.bk-slot'), function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    renderSummary();
    announce('Selected ' + longDay(state.slot, state.tz) + ' at ' + timeLabel(state.slot, state.tz) + '.');
  });
  els.prev.addEventListener('click', function () { state.stripStart = Math.max(0, state.stripStart - 7); renderDays(); });
  els.next.addEventListener('click', function () { state.stripStart = Math.min(CONFIG.horizonDays - CONFIG.stripDays, state.stripStart + 7); renderDays(); });
  els.tzChange.addEventListener('click', function () {
    var open = els.tzSelect.hidden; els.tzSelect.hidden = !open; els.tzChange.setAttribute('aria-expanded', String(open));
    if (open) els.tzSelect.focus();
  });
  els.tzSelect.addEventListener('change', function () {
    state.tz = els.tzSelect.value; state.slot = null; state.day = firstOpen(); state.stripStart = 0;
    renderAll();
  });
  els.form.addEventListener('input', renderSummary);

  function firstOpen() {
    var keys = Object.keys(slots).filter(function (k) { return slots[k].length; }).sort();
    return keys[0] || null;
  }

  /* ---------- timezone list ---------- */
  (function fillZones() {
    var zones = [];
    try { if (Intl.supportedValuesOf) zones = Intl.supportedValuesOf('timeZone'); } catch (e) {}
    if (!zones.length) zones = ['Africa/Johannesburg', 'Europe/London', 'Europe/Berlin', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'Asia/Dubai', 'Asia/Singapore', 'Australia/Sydney', 'Pacific/Auckland', 'UTC'];
    if (zones.indexOf(state.tz) < 0) zones.unshift(state.tz);
    els.tzSelect.innerHTML = '';
    zones.forEach(function (z) { var o = document.createElement('option'); o.value = z; o.textContent = z.replace(/_/g, ' '); if (z === state.tz) o.selected = true; els.tzSelect.appendChild(o); });
  })();

  /* ---------- submit: a request through the existing contact form ---------- */
  els.form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (els.submit.disabled || state.slot == null) return;
    var f = els.form;
    if (f.elements['_gotcha'] && f.elements['_gotcha'].value) return;
    var end = state.slot + state.duration * 60000;
    var hostWhen = longDay(state.slot, CONFIG.hostTz) + ', ' + timeLabel(state.slot, CONFIG.hostTz) + ' to ' + timeLabel(end, CONFIG.hostTz) + ' ' + CONFIG.hostLabel;
    var yourWhen = longDay(state.slot, state.tz) + ', ' + timeLabel(state.slot, state.tz) + ' to ' + timeLabel(end, state.tz) + ' (' + state.tz + ')';
    var fd = new FormData();
    fd.append('name', f.elements['name'].value.trim());
    fd.append('email', f.elements['email'].value.trim());
    fd.append('company', f.elements['company'].value.trim());
    fd.append('service', f.elements['service'].value);
    fd.append('_subject', 'Intro call request: ' + hostWhen);
    fd.append('message', 'Requested time: ' + hostWhen + '\nVisitor time: ' + yourWhen + '\nLength: ' + state.duration + ' min\n\n' + (f.elements['message'].value.trim() || '(no note)'));
    fd.append('slot_start_utc', new Date(state.slot).toISOString());
    fd.append('duration_minutes', String(state.duration));
    fd.append('visitor_timezone', state.tz);
    fd.append('source', 'book-page');
    var label = els.submit.textContent;
    els.submit.disabled = true; els.submit.textContent = 'Sending';
    var prevErr = $('bk-error'); if (prevErr) prevErr.remove();
    fetch(CONFIG.endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('status ' + r.status); return r; })
      .then(function () {
        els.formWrap.hidden = true;
        $('bk-done-when').textContent = shortDayUpper(state.slot, state.tz);
        $('bk-done-detail').textContent = timeLabel(state.slot, state.tz) + ' to ' + timeLabel(end, state.tz) + ' your time';
        els.done.hidden = false; els.done.focus();
        els.when.parentNode.hidden = true;
        announce('Request sent. We will confirm by email.');
      })
      .catch(function () {
        var p = document.createElement('p'); p.id = 'bk-error'; p.className = 'bk-error'; p.setAttribute('role', 'alert');
        p.innerHTML = 'That did not send. Please try again, or email <a href="mailto:' + CONFIG.email + '">' + CONFIG.email + '</a> with your preferred time.';
        els.submit.insertAdjacentElement('beforebegin', p);
        els.submit.textContent = label; els.submit.disabled = false; renderSummary();
      });
  });

  /* ---------- start ---------- */
  (function init() {
    var q = new URLSearchParams(location.search);
    if (q.get('duration') === '60') { state.duration = 60; Array.prototype.forEach.call(els.chips.children, function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-d') === '60')); }); }
    var svc = q.get('service'); if (svc && els.form.elements['service'].querySelector('option[value="' + svc.replace(/[^a-z]/g, '') + '"]')) els.form.elements['service'].value = svc.replace(/[^a-z]/g, '');
    slots = buildSlots();
    state.day = firstOpen();
    renderTz(); renderDays(); renderTimes(); renderSummary();
    // keep the strip on the week that holds the first open day
    if (state.day) { var today = dayKey(now, state.tz); var diff = Math.round((keyToUtc(state.day, 0) - keyToUtc(today, 0)) / 86400000); state.stripStart = Math.floor(diff / 7) * 7; renderDays(); }
  })();
})();
