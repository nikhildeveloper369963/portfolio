/* Coaching institute template: renders every section from window.SITE (config.js).
   You should not need to edit this file for a new client. */
(function () {
  'use strict';

  var S = window.SITE;
  if (!S) {
    console.error('window.SITE not found. Check that config.js loads before app.js.');
    return;
  }
  var C = S.contact || {};

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function digits(v) { return String(v || '').replace(/\D/g, ''); }
  function initials(name) {
    var parts = String(name || '').replace(/\([^)]*\)/g, ' ').replace(/^\s*(dr|mr|mrs|ms|prof)\.?\s+/i, '')
      .split(/[\s.]+/).filter(function (p) { return p.length > 1 || /[A-Z]/.test(p); });
    if (!parts.length) return '?';
    var first = parts[0].charAt(0);
    var last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
    return (first + last).toUpperCase();
  }
  function prettyPhone(num) {
    var d = digits(num);
    if (d.length === 12 && d.indexOf('91') === 0) return '+91 ' + d.slice(2, 7) + ' ' + d.slice(7);
    if (d.length === 10) return d.slice(0, 5) + ' ' + d.slice(5);
    return num ? String(num) : '';
  }
  function waLink(text) {
    var n = digits(C.whatsapp || C.phone);
    return 'https://wa.me/' + n + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- inline SVG icons (no external files) ---------- */
  var ICONS = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    award: '<circle cx="12" cy="8" r="7"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    trend: '<path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2H4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .01-1 1.03V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2h-4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>'
  };
  var WA_PATH = 'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41z';

  function icon(name) {
    if (name === 'whatsapp') {
      return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="' + WA_PATH + '"/></svg>';
    }
    var body = ICONS[name] || ICONS.check;
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  /* ---------- colours: derive tints and pick readable text colours ---------- */
  function hexToRgb(hex) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h.replace(/./g, '$&$&');
    var n = parseInt(h, 16);
    if (h.length !== 6 || isNaN(n)) return null;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(rgb) {
    return '#' + rgb.map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join('');
  }
  function mix(hex, withHex, amount) {
    var a = hexToRgb(hex), b = hexToRgb(withHex);
    return rgbToHex(a.map(function (v, i) { return v + (b[i] - v) * amount; }));
  }
  function luminance(hex) {
    var c = hexToRgb(hex).map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var l1 = luminance(a), l2 = luminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function applyColors() {
    var col = S.colors || {};
    var primary = hexToRgb(col.primary) ? col.primary : '#1e3a8a';
    var accent = hexToRgb(col.accent) ? col.accent : '#f59e0b';
    var root = document.documentElement.style;
    var DARK = '#111827';
    if (contrast(primary, '#ffffff') < 4.5) {
      console.warn('colors.primary ' + primary + ' is too light for white text (contrast < 4.5:1). Darkening it automatically.');
      var i = 0;
      while (contrast(primary, '#ffffff') < 4.5 && i++ < 20) primary = mix(primary, '#000000', 0.08);
    }
    root.setProperty('--primary', primary);
    root.setProperty('--primary-dark', mix(primary, '#000000', 0.35));
    root.setProperty('--primary-deep', mix(primary, '#000000', 0.55));
    root.setProperty('--primary-50', mix(primary, '#ffffff', 0.94));
    root.setProperty('--primary-100', mix(primary, '#ffffff', 0.86));
    root.setProperty('--primary-200', mix(primary, '#ffffff', 0.7));
    root.setProperty('--accent', accent);
    root.setProperty('--on-accent', contrast(accent, DARK) >= contrast(accent, '#ffffff') ? DARK : '#ffffff');
    root.setProperty('--accent-soft', mix(accent, '#ffffff', 0.82));
  }

  /* ---------- section renderers ---------- */
  function setSectionVisible(id, visible) {
    var el = $(id);
    if (el) el.hidden = !visible;
  }

  function placeholderCard(item, extraClass) {
    return '<article class="card card-placeholder ' + (extraClass || '') + '">' +
      '<span class="placeholder-icon">' + icon('plus') + '</span>' +
      '<h3>' + esc(item.title || 'Content goes here') + '</h3>' +
      (item.text ? '<p>' + esc(item.text) + '</p>' : '') +
      '</article>';
  }

  function avatar(name, variant) {
    return '<span class="avatar' + (variant ? ' avatar-' + variant : '') + '" aria-hidden="true">' + esc(initials(name)) + '</span>';
  }

  function renderPreview() {
    var p = S.preview || {};
    var banner = $('preview-banner');
    if (!p.enabled) return;
    banner.innerHTML = '<p>' + esc(p.text || 'Preview website') + '</p>';
    banner.hidden = false;
    document.body.classList.add('has-preview');
    var sync = function () {
      document.documentElement.style.setProperty('--banner-h', banner.offsetHeight + 'px');
    };
    sync();
    window.addEventListener('resize', sync);
  }

  function renderHeaderHero() {
    $('brand-name').textContent = S.name || '';
    $('brand-mark').textContent = initials(S.name);
    var call = $('header-call');
    if (C.phone) {
      call.href = 'tel:+' + digits(C.phone);
      call.setAttribute('aria-label', 'Call ' + prettyPhone(C.phone));
    }
    $('hero-title').textContent = S.name || '';
    $('hero-tagline').textContent = S.tagline || '';
    var area = $('hero-area');
    if (S.area) area.innerHTML = icon('pin') + '<span>' + esc(S.area) + '</span>';
    else area.hidden = true;

    var greet = 'Hi ' + (S.name || '') + ', I would like to know more about your courses.';
    var hasWa = !!digits(C.whatsapp || C.phone);
    ['hero-wa', 'wa-float'].forEach(function (id) {
      var el = $(id);
      if (hasWa) el.href = waLink(greet); else el.hidden = true;
    });
  }

  function renderHighlights() {
    var items = arr(S.highlights);
    setSectionVisible('highlights-section', items.length > 0);
    $('highlights').innerHTML = items.map(function (h) {
      return '<li>' + icon(h.icon || 'check') + '<span>' + esc(h.text) + '</span></li>';
    }).join('');
  }

  function renderCourses() {
    var items = arr(S.courses);
    setSectionVisible('courses', items.length > 0);
    $('courses-list').innerHTML = items.map(function (c) {
      if (c.placeholder) return placeholderCard(c);
      var meta = [
        ['users', 'For', c.forWhom],
        ['calendar', 'Duration', c.duration],
        ['monitor', 'Mode', c.mode]
      ].filter(function (m) { return m[2]; }).map(function (m) {
        return '<div class="meta-row">' + icon(m[0]) + '<dt>' + m[1] + '</dt><dd>' + esc(m[2]) + '</dd></div>';
      }).join('');
      return '<article class="card course-card">' +
        (c.tag ? '<span class="tag">' + esc(c.tag) + '</span>' : '') +
        '<h3>' + esc(c.name) + '</h3>' +
        (c.description ? '<p>' + esc(c.description) + '</p>' : '') +
        (meta ? '<dl class="meta">' + meta + '</dl>' : '') +
        '<a class="card-link" href="#enquire" data-course="' + esc(c.name) + '">Enquire about this course <span aria-hidden="true">&rarr;</span></a>' +
        '</article>';
    }).join('');
  }

  function renderBatches() {
    var items = arr(S.batches);
    setSectionVisible('batches', items.length > 0);
    if (!items.length) return;
    var hasNote = items.some(function (b) { return b.note; });
    var cols = [['name', 'Batch'], ['days', 'Days'], ['time', 'Timing']];
    if (hasNote) cols.push(['note', 'Notes']);
    $('batch-head').innerHTML = '<tr>' + cols.map(function (c) { return '<th scope="col">' + c[1] + '</th>'; }).join('') + '</tr>';
    $('batch-body').innerHTML = items.map(function (b) {
      return '<tr>' + cols.map(function (c, i) {
        var val = b[c[0]] || '—';
        return i === 0
          ? '<th scope="row" data-label="' + c[1] + '">' + esc(val) + '</th>'
          : '<td data-label="' + c[1] + '">' + esc(val) + '</td>';
      }).join('') + '</tr>';
    }).join('');
  }

  function renderResults() {
    var items = arr(S.results);
    setSectionVisible('results', items.length > 0);
    $('results-list').innerHTML = items.map(function (r) {
      if (r.placeholder) return placeholderCard(r, 'span-all');
      return '<article class="card person-card result-card">' +
        avatar(r.name, 'accent') +
        '<div class="person-body">' +
        '<p class="result-rank">' + esc(r.rank) + '</p>' +
        '<h3>' + esc(r.name) + '</h3>' +
        '<p class="muted">' + esc([r.exam, r.year].filter(Boolean).join(' · ')) + '</p>' +
        '</div></article>';
    }).join('');
    var note = $('results-note');
    if (S.resultsNote) { note.textContent = S.resultsNote; note.hidden = false; }
  }

  function renderFaculty() {
    var items = arr(S.faculty);
    setSectionVisible('faculty', items.length > 0);
    $('faculty-list').innerHTML = items.map(function (f) {
      if (f.placeholder) return placeholderCard(f, 'span-all');
      return '<article class="card person-card">' +
        avatar(f.name) +
        '<div class="person-body">' +
        '<h3>' + esc(f.name) + '</h3>' +
        (f.subject ? '<p class="subject">' + esc(f.subject) + '</p>' : '') +
        (f.qualification ? '<p class="muted">' + esc(f.qualification) + '</p>' : '') +
        (f.experience ? '<p class="muted">' + esc(f.experience) + '</p>' : '') +
        '</div></article>';
    }).join('');
  }

  function renderWhy() {
    var items = arr(S.whyUs);
    setSectionVisible('why', items.length > 0);
    $('why-list').innerHTML = items.map(function (w) {
      if (w.placeholder) return placeholderCard(w);
      return '<article class="why-item">' +
        '<span class="why-icon">' + icon(w.icon || 'check') + '</span>' +
        '<div><h3>' + esc(w.title) + '</h3>' + (w.text ? '<p>' + esc(w.text) + '</p>' : '') + '</div>' +
        '</article>';
    }).join('');
  }

  function renderTestimonials() {
    var items = arr(S.testimonials).filter(function (t) { return t && t.quote; });
    setSectionVisible('testimonials', items.length > 0);
    if (!items.length) return;
    $('testimonials-list').innerHTML = items.map(function (t) {
      return '<figure class="card quote-card">' +
        '<span class="quote-mark">' + icon('quote') + '</span>' +
        '<blockquote><p>' + esc(t.quote) + '</p></blockquote>' +
        '<figcaption>' + avatar(t.name) + '<span><strong>' + esc(t.name) + '</strong>' +
        (t.role ? '<span class="muted">' + esc(t.role) + '</span>' : '') + '</span></figcaption>' +
        '</figure>';
    }).join('');
  }

  function renderLocation() {
    var q = C.mapQuery || C.address || S.name;
    var mapWrap = $('map-wrap');
    if (q) {
      mapWrap.innerHTML = '<iframe title="Map showing ' + esc(S.name || 'our location') + '" src="https://www.google.com/maps?q=' +
        encodeURIComponent(q) + '&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
    } else {
      mapWrap.hidden = true;
    }
    var hours = arr(C.hours);
    var html = '';
    if (C.address) {
      html += '<div class="info-block"><h3>' + icon('pin') + 'Address</h3><address>' + esc(C.address) + '</address>' +
        (q ? '<a class="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(q) +
          '" target="_blank" rel="noopener">Get directions' + icon('external') + '<span class="visually-hidden"> (opens Google Maps)</span></a>' : '') +
        '</div>';
    }
    if (hours.length) {
      html += '<div class="info-block"><h3>' + icon('clock') + 'Hours</h3><dl class="hours">' + hours.map(function (h) {
        return typeof h === 'string'
          ? '<div><dd>' + esc(h) + '</dd></div>'
          : '<div><dt>' + esc(h.days) + '</dt><dd>' + esc(h.time) + '</dd></div>';
      }).join('') + '</dl></div>';
    }
    var links = [];
    if (C.phone) links.push('<a class="btn btn-outline" href="tel:+' + digits(C.phone) + '">' + icon('phone') + '<span>' + esc(prettyPhone(C.phone)) + '</span></a>');
    if (digits(C.whatsapp || C.phone)) links.push('<a class="btn btn-wa" href="' + esc(waLink('Hi ' + (S.name || '') + ', I have a question.')) + '" target="_blank" rel="noopener">' + icon('whatsapp') + '<span>WhatsApp</span></a>');
    if (C.email) links.push('<a class="btn btn-outline" href="mailto:' + esc(C.email) + '">' + icon('mail') + '<span>' + esc(C.email) + '</span></a>');
    if (links.length) html += '<div class="info-block"><h3>' + icon('chat') + 'Contact</h3><div class="contact-btns">' + links.join('') + '</div></div>';
    $('contact-card').innerHTML = html;
  }

  function renderFooter() {
    var year = new Date().getFullYear();
    var p = S.preview || {};
    var quick = [['#courses', 'Courses'], ['#batches', 'Batch timings'], ['#results', 'Results'], ['#faculty', 'Faculty'], ['#enquire', 'Enquire'], ['#location', 'Location']]
      .filter(function (l) { var s = document.querySelector(l[0]); return s && !s.hidden; });
    $('footer').innerHTML =
      '<div class="footer-brand"><span class="brand-mark" aria-hidden="true">' + esc(initials(S.name)) + '</span>' +
      '<div><p class="footer-name">' + esc(S.name) + '</p>' + (S.tagline ? '<p>' + esc(S.tagline) + '</p>' : '') + '</div></div>' +
      '<nav aria-label="Footer"><ul class="footer-links">' + quick.map(function (l) {
        return '<li><a href="' + l[0] + '">' + l[1] + '</a></li>';
      }).join('') + '</ul></nav>' +
      '<div class="footer-contact">' +
      (C.address ? '<p>' + esc(C.address) + '</p>' : '') +
      (C.phone ? '<p><a href="tel:+' + digits(C.phone) + '">' + esc(prettyPhone(C.phone)) + '</a></p>' : '') +
      (C.email ? '<p><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a></p>' : '') +
      '</div>' +
      '<p class="footer-legal">' + (p.enabled && p.text ? esc(p.text) + '<br>' : '') + '&copy; ' + year + ' ' + esc(S.name) + '</p>';
  }

  /* ---------- enquiry form → WhatsApp ---------- */
  var DEFAULT_CLASSES = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Class 12 passed / repeater'];

  function renderForm() {
    var classes = arr(S.classOptions).length ? S.classOptions : DEFAULT_CLASSES;
    $('f-class').innerHTML = '<option value="">Select class</option>' + classes.map(function (c) {
      return '<option>' + esc(c) + '</option>';
    }).join('');
    var courses = arr(S.courses).filter(function (c) { return !c.placeholder && c.name; });
    $('f-course').innerHTML = '<option value="">Select course</option>' + courses.map(function (c) {
      return '<option>' + esc(c.name) + '</option>';
    }).join('') + '<option>Not sure yet</option>';

    var form = $('enquiry-form');
    var status = $('form-status');

    function setError(input, msg) {
      var err = $(input.id + '-err');
      err.textContent = msg || '';
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
      return !msg;
    }
    function normalisePhone(v) {
      var d = digits(v);
      if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
      if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
      return d;
    }
    function validate() {
      var f = form.elements;
      var ok = true;
      var name = f.name.value.trim();
      var phone = normalisePhone(f.phone.value);
      ok = setError(f.name, name.length < 2 ? 'Please enter the student\'s name.' : '') && ok;
      ok = setError(f.phone, !/^[6-9]\d{9}$/.test(phone) ? 'Please enter a valid 10-digit Indian mobile number.' : '') && ok;
      ok = setError(f['class'], !f['class'].value ? 'Please select a class.' : '') && ok;
      ok = setError(f.course, !f.course.value ? 'Please select a course.' : '') && ok;
      return ok;
    }

    form.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true') validate();
    });
    form.addEventListener('change', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true') validate();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      if (!validate()) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        status.textContent = 'Please fix the highlighted fields.';
        return;
      }
      if (!digits(C.whatsapp || C.phone)) {
        status.textContent = 'WhatsApp number is not set up yet. Please call us instead.';
        return;
      }
      var f = form.elements;
      var lines = [
        'Hello ' + (S.name || '') + ', I would like to book a free demo class.',
        '',
        'Student name: ' + f.name.value.trim(),
        'Parent phone: +91 ' + normalisePhone(f.phone.value),
        'Class: ' + f['class'].value,
        'Course: ' + f.course.value
      ];
      var msg = f.message.value.trim();
      if (msg) lines.push('Message: ' + msg);
      var url = waLink(lines.join('\n'));
      var w = window.open(url, '_blank');
      if (w) { w.opener = null; } else { window.location.href = url; }
      status.textContent = 'Opening WhatsApp… If it did not open, message us at ' + prettyPhone(C.whatsapp || C.phone) + '.';
    });
  }

  /* ---------- scrolling helpers ---------- */
  function wireScrolling() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest && e.target.closest('a[href="#enquire"]');
      if (!link || link.target === '_blank') return;
      e.preventDefault();
      var course = link.getAttribute('data-course');
      if (course) {
        var sel = $('f-course');
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].value === course) { sel.selectedIndex = i; break; }
        }
      }
      $('enquire').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', '#enquire');
      setTimeout(function () { $('f-name').focus({ preventScroll: true }); }, reduceMotion ? 0 : 450);
    });
  }

  function fillStaticIcons() {
    var nodes = document.querySelectorAll('.js-icon[data-icon]');
    for (var i = 0; i < nodes.length; i++) nodes[i].outerHTML = icon(nodes[i].getAttribute('data-icon'));
  }

  /* ---------- boot ---------- */
  function init() {
    applyColors();
    renderPreview();
    renderHeaderHero();
    renderHighlights();
    renderCourses();
    renderBatches();
    renderResults();
    renderFaculty();
    renderWhy();
    renderTestimonials();
    renderForm();
    renderLocation();
    renderFooter();
    fillStaticIcons();
    wireScrolling();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
