/* Enizur Travel — static version: no server needed.
   Tours, prices and club plans are below. Booking, club and newsletter forms open the
   visitor's email app with the request filled in, addressed to CONTACT_EMAIL. */
(function () {
  'use strict';

  // ---------- Edit these to change the offer ----------
  const CONTACT_EMAIL = 'hello@example.com';
  // weekday: 0 = Sunday … 6 = Saturday. Each tour departs weekly on that day.
  const TOURS = [
    { id: 'lalibela', name: 'Lalibela rock-hewn churches', category: 'History', days: 3, price: 28500, weekday: 5, seats: 14,
      summary: 'Fly north to the eleven medieval churches carved from a single rock, with a local priest as your guide.' },
    { id: 'simien', name: 'Simien Mountains trek', category: 'Adventure', days: 5, price: 42000, weekday: 4, seats: 10,
      summary: 'Hike the escarpment among gelada monkeys and walia ibex, sleeping in mountain lodges.' },
    { id: 'danakil', name: 'Danakil Depression expedition', category: 'Adventure', days: 4, price: 55000, weekday: 2, seats: 8,
      summary: 'Salt flats, sulphur springs and the lava lake of Erta Ale, one of the hottest places on earth.' },
    { id: 'omo', name: 'Omo Valley cultures', category: 'Culture', days: 7, price: 68000, weekday: 6, seats: 10,
      summary: 'Meet the communities of the south on market days, travelling with a respectful local host.' },
    { id: 'gondar', name: 'Gondar castles and Lake Tana', category: 'History', days: 4, price: 33000, weekday: 3, seats: 14,
      summary: 'Royal castles, island monasteries and the Blue Nile Falls in one easy loop.' },
    { id: 'bale', name: 'Bale Mountains wildlife', category: 'Nature', days: 4, price: 36500, weekday: 5, seats: 10,
      summary: 'Track Ethiopian wolves on the Sanetti Plateau and walk the Harenna cloud forest.' },
    { id: 'harar', name: 'Harar old town', category: 'Culture', days: 3, price: 24000, weekday: 6, seats: 12,
      summary: 'Wander the walled city\'s alleys, markets and coffee houses, and see the hyena feeding at dusk.' },
    { id: 'zanzibar', name: 'Zanzibar beach escape', category: 'International', days: 6, price: 145000, weekday: 0, seats: 16,
      summary: 'Flights from Addis, Stone Town and five nights by the Indian Ocean. Visa help included.' }
  ];
  const CHILD_RATE = 0.7; // children under 12 pay 70%
  const PLANS = [
    { id: 'explorer', name: 'Explorer', monthly: 1500, discount: 5, perks: ['5% off every tour', 'Early access to new departures', 'Monthly travel newsletter'] },
    { id: 'voyager', name: 'Voyager', monthly: 3000, discount: 10, perks: ['10% off every tour', 'Free airport transfer in Addis', 'Priority seat holds for 48 hours'] },
    { id: 'nomad', name: 'Nomad', monthly: 6000, discount: 15, perks: ['15% off every tour', 'One free day tour each year', 'Personal trip planner'] }
  ].map(p => ({ ...p, yearly: p.monthly * 10 })); // yearly billing = two months free

  // Departures in Addis Ababa time (UTC+3), from 3 to 120 days ahead
  const addisDay = (offset = 0) => new Date(Date.now() + 3 * 3600e3 + offset * 86400e3).toISOString().slice(0, 10);
  function departuresFor(tour) {
    const out = [];
    for (let i = 3; i <= 120; i++) {
      const d = addisDay(i);
      if (new Date(d + 'T12:00:00Z').getUTCDay() === tour.weekday) out.push(d);
    }
    return out;
  }
  TOURS.forEach(t => { t.next = departuresFor(t)[0] || null; });

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const birr = n => 'ETB ' + Math.round(n).toLocaleString('en-US');
  const shortDate = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  const longDate = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE = /^\+?[\d\s-]{9,18}$/;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick = '<div class="tick"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>';
  const ref = p => p + '-' + Math.random().toString(16).slice(2, 8).toUpperCase();

  // Open the visitor's email app with the request filled in
  function sendEmail(subject, lines) {
    const body = lines.filter(l => l != null).join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  const mailNote = `<p class="sub">Your email app should open with the request filled in. Press send to reach us. Nothing opened? Email <a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a> or call us.</p>`;

  function fieldError(f, msg) {
    f.classList.toggle('invalid', !!msg);
    let e = $('.err', f);
    if (!e) { e = document.createElement('p'); e.className = 'err'; f.appendChild(e); }
    e.textContent = msg || '';
  }
  function validate(form) {
    let first = null;
    $$('.field', form).forEach(f => {
      const el = $('input, select, textarea', f);
      if (!el) return;
      const v = el.value.trim();
      let msg = '';
      if (el.required && !v) msg = el.dataset.msg || 'This field is required.';
      else if (v && el.type === 'email' && !EMAIL.test(v)) msg = 'Enter a valid email address, for example name@example.com.';
      else if (v && el.type === 'tel' && !PHONE.test(v)) msg = 'Enter a valid phone number, for example +251 911 234 567.';
      fieldError(f, msg);
      if (msg && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  }
  function formMsg(form, text, ok) {
    const m = $('.form-msg', form);
    m.textContent = text;
    m.className = 'form-msg show ' + (ok ? 'ok' : 'bad');
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  // ---------- Header ----------
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const nav = $('#nav'), toggle = $('.menu-toggle');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    header.classList.add('scrolled');
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); } });
  const links = $$('.nav a');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['about', 'tours', 'gallery', 'club', 'book', 'contact'].forEach(id => io.observe(document.getElementById(id)));
  }

  // ---------- Scroll-reveal statement: words fill in as you scroll ----------
  const reveal = $('#reveal');
  const words = reveal.textContent.trim().split(/\s+/);
  reveal.setAttribute('aria-label', reveal.textContent.trim());
  reveal.innerHTML = words.map(w => `<span class="w" aria-hidden="true">${esc(w)}</span>`).join(' ');
  const spans = $$('.w', reveal);
  function paintReveal() {
    const r = reveal.getBoundingClientRect(), vh = window.innerHeight;
    const p = reduced ? 1 : Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.4), 0), 1);
    const n = Math.round(p * spans.length);
    spans.forEach((s, i) => s.classList.toggle('on', i < n));
  }

  // ---------- Gallery wave: tiles placed along a sine curve ----------
  function buildWave(el, phase) {
    const w = el.clientWidth, h = el.clientHeight;
    const size = w < 600 ? 46 : 64, gap = w < 600 ? 10 : 14;
    const count = Math.ceil(w / (size * 0.9 + gap)) + 2;
    let html = '';
    for (let i = 0; i < count; i++) {
      const x = i * (size * 0.9 + gap) - size / 2;
      const y = (h - size) / 2 + Math.sin(i / count * Math.PI * 2 + phase) * (h - size) / 2.3 + (i % 3 - 1) * 6;
      html += `<i style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px"></i>`;
    }
    el.innerHTML = html;
  }
  const waveTop = $('#wave-top'), waveBottom = $('#wave-bottom');
  function buildWaves() { buildWave(waveTop, 0); buildWave(waveBottom, Math.PI); }
  function driftWaves() {
    if (reduced) return;
    const r = $('#gallery').getBoundingClientRect();
    const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
    if (p < 0 || p > 1) return;
    waveTop.style.transform = `translateX(${(-p * 40).toFixed(1)}px)`;
    waveBottom.style.transform = `translateX(${(p * 40).toFixed(1)}px)`;
  }
  buildWaves();
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildWaves, 150); });

  // ---------- Counters ----------
  function count(el) {
    const target = +el.dataset.count, div = +el.dataset.div || 1, suffix = el.dataset.suffix || '';
    const show = v => { el.textContent = Math.round(v / div).toLocaleString('en-US') + suffix; };
    if (reduced) return show(target);
    const t0 = performance.now(), dur = 1400;
    let done = false;
    (function step() {
      if (done) return;
      const k = Math.min((performance.now() - t0) / dur, 1);
      show(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })();
    setTimeout(() => { done = true; show(target); }, dur + 100);
  }
  const counters = $$('[data-count]');
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { count(en.target); co.unobserve(en.target); } }), { threshold: 0.6 });
    counters.forEach(c => co.observe(c));
  } else counters.forEach(count);

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { paintReveal(); driftWaves(); ticking = false; });
  }, { passive: true });
  paintReveal();

  // ---------- Newsletter ----------
  $('#nl-form').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, input = $('input', f), email = input.value.trim();
    if (!EMAIL.test(email)) { formMsg(f, 'Enter a valid email address, for example name@example.com.', false); input.focus(); return; }
    sendEmail('Newsletter sign-up', ['Please add me to the Enizur Travel newsletter.', '', 'Email: ' + email]);
    formMsg(f, 'Your email app should open. Press send to subscribe.', true);
    input.value = '';
  });

  // ---------- Tours ----------
  const tours = TOURS;
  const byId = id => tours.find(t => t.id === id);
  const bookForm = $('#book-form'), tourSel = $('#b-tour');

  function chooseTour(id) {
    tourSel.value = id;
    tourSel.dispatchEvent(new Event('change'));
  }

  // Hero feature card cycles through tours
  const card = $('#feature-card');
  const featured = tours.filter(t => t.next);
  let fi = Math.max(featured.findIndex(t => t.id === 'simien'), 0), paused = false;
  function showFeature() {
    const t = featured[fi];
    if (!t) return;
    $('#fc-title').textContent = t.name;
    $('#fc-meta').textContent = `Next departure ${shortDate(t.next)}`;
    card.dataset.tour = t.id;
  }
  showFeature();
  if (!reduced && featured.length > 1) {
    setInterval(() => {
      if (paused) return;
      card.classList.add('fade');
      setTimeout(() => { fi = (fi + 1) % featured.length; showFeature(); card.classList.remove('fade'); }, 300);
    }, 4500);
    ['mouseenter', 'focus'].forEach(ev => card.addEventListener(ev, () => { paused = true; }));
    ['mouseleave', 'blur'].forEach(ev => card.addEventListener(ev, () => { paused = false; }));
  }
  card.addEventListener('click', () => chooseTour(card.dataset.tour));

  // Tour cards and filters
  const cats = ['All', ...new Set(tours.map(t => t.category))];
  $('#filters').innerHTML = cats.map((c, i) => `<button class="chip" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  function renderTours(cat) {
    $('#tour-grid').innerHTML = tours.filter(t => cat === 'All' || t.category === cat).map((t, i) => `
      <article class="tour">
        <div class="ph ${i % 3 === 1 ? 'sand' : ''}" role="img" aria-label="${esc(t.name)} photo placeholder"><span class="tag">${esc(t.category)}</span><span>Photo</span></div>
        <div class="tour-body">
          <h3>${esc(t.name)}</h3>
          <p>${esc(t.summary)}</p>
          <div class="meta"><span><b>${t.days}</b> days</span><span>${t.next ? `Next: <b>${shortDate(t.next)}</b>` : 'No dates open'}</span><span>Up to ${t.seats} travellers</span></div>
          <div class="foot">
            <span class="price">${birr(t.price)}<small>per adult</small></span>
            <a class="btn green" href="#book" data-book="${esc(t.id)}">Book <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>`).join('');
  }
  $('#filters').addEventListener('click', e => {
    const c = e.target.closest('.chip');
    if (!c) return;
    $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
    renderTours(c.dataset.cat);
  });
  $('#tour-grid').addEventListener('click', e => { const a = e.target.closest('[data-book]'); if (a) chooseTour(a.dataset.book); });
  renderTours('All');

  // ---------- Booking ----------
  tourSel.innerHTML = '<option value="">Choose a tour</option>' + tours.map(t => `<option value="${esc(t.id)}">${esc(t.name)}, ${t.days} days</option>`).join('');
  const deps = $('#deps'), depMsg = $('#dep-msg');

  function loadDeps() {
    const t = byId(tourSel.value);
    if (!t) { deps.innerHTML = ''; depMsg.textContent = 'Choose a tour to see departures.'; summary(); return; }
    const dates = departuresFor(t).slice(0, 10);
    deps.innerHTML = dates.map(d => `<label class="opt"><input type="radio" name="date" value="${d}"><span>${shortDate(d)}<small>${t.seats} seats</small></span></label>`).join('');
    depMsg.textContent = `Departs every ${new Date(dates[0] + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long' })} from Addis Ababa. We'll confirm seats are free.`;
    summary();
  }
  tourSel.addEventListener('change', loadDeps);

  const adults = $('#b-adults'), children = $('#b-children');
  function clamp(el) { el.value = Math.min(Math.max(parseInt(el.value, 10) || 0, +el.min), +el.max); }
  $$('[data-step]', bookForm).forEach(b => b.addEventListener('click', () => {
    const [name, d] = b.dataset.step.split(':');
    const el = name === 'adults' ? adults : children;
    el.value = (parseInt(el.value, 10) || 0) + +d;
    clamp(el); summary();
  }));
  [adults, children].forEach(el => { el.addEventListener('input', summary); el.addEventListener('blur', () => { clamp(el); summary(); }); });
  bookForm.addEventListener('change', e => { if (e.target.name !== 'tour') summary(); });

  function priceLines() {
    const t = byId(tourSel.value);
    if (!t) return null;
    const a = Math.max(parseInt(adults.value, 10) || 0, 0), c = Math.max(parseInt(children.value, 10) || 0, 0);
    const room = ($('[name=room]:checked', bookForm) || {}).value;
    const childPrice = Math.round(t.price * CHILD_RATE);
    const extra = room === 'private' ? Math.round(t.price * 0.15) * a : 0;
    const lines = [[`${a} adult${a === 1 ? '' : 's'} × ${birr(t.price)}`, t.price * a]];
    if (c) lines.push([`${c} child${c === 1 ? '' : 'ren'} × ${birr(childPrice)}`, childPrice * c]);
    if (extra) lines.push(['Private rooms', extra]);
    return { t, a, c, room, lines, total: lines.reduce((s, l) => s + l[1], 0) };
  }

  function summary() {
    const p = priceLines();
    const dateEl = $('[name=date]:checked', bookForm);
    $('#sum-tour').textContent = p ? p.t.name : 'Choose a tour';
    $('#sum-date').textContent = p ? (dateEl ? longDate(dateEl.value) + `, ${p.t.days} days` : 'Choose a departure date') : '';
    if (!p) { $('#sum-lines').innerHTML = ''; $('#sum-total').textContent = 'ETB 0'; return; }
    $('#sum-lines').innerHTML = p.lines.map(([k, v]) => `<div><dt>${k}</dt><dd>${birr(v)}</dd></div>`).join('');
    $('#sum-total').textContent = birr(p.total);
  }
  summary();

  bookForm.addEventListener('submit', e => {
    e.preventDefault();
    let ok = validate(bookForm);
    if (ok && tourSel.value && !$('[name=date]:checked', bookForm)) {
      depMsg.textContent = 'Choose a departure date.';
      ($('[name=date]', bookForm) || tourSel).focus();
      ok = false;
    }
    if (!ok) return;
    const f = Object.fromEntries(new FormData(bookForm).entries());
    const p = priceLines(), r = ref('EZ');
    sendEmail(`Booking request ${r}: ${p.t.name}`, [
      `Booking request ${r}`, '',
      `Tour: ${p.t.name} (${p.t.days} days)`,
      `Departure: ${longDate(f.date)}`,
      `Adults: ${p.a}`, `Children under 12: ${p.c}`,
      `Rooms: ${p.room === 'private' ? 'Private' : 'Shared twin'}`,
      `Pickup in Addis: ${f.pickup}`, '',
      ...p.lines.map(([k, v]) => `${k}: ${birr(v)}`),
      `Estimated total: ${birr(p.total)} (club discounts applied on confirmation)`, '',
      `Name: ${f.name}`, `Phone: ${f.phone}`, `Email: ${f.email}`,
      f.nationality ? `Nationality: ${f.nationality}` : null,
      f.notes ? `Special requests: ${f.notes}` : null
    ]);
    $('#book-area').innerHTML = `<div class="card done" tabindex="-1">${tick}
      <h3>Almost done</h3><p class="ref">${esc(r)}</p>
      <p>${esc(p.t.name)}, departing ${longDate(f.date)}. Estimated total ${birr(p.total)}.</p>
      ${mailNote}
      <p>We'll call you within one working day to confirm and send payment details.</p></div>`;
    $('#book-area .done').focus();
  });

  // ---------- Travel club ----------
  const clubForm = $('#club-form');
  let billing = 'monthly';
  function renderPlans(selected) {
    $('#plans').innerHTML = PLANS.map(p => `
      <label class="plan">
        <input type="radio" name="plan" value="${esc(p.id)}"${p.id === selected ? ' checked' : ''}>
        <span class="dot" aria-hidden="true"></span>
        <span class="amt">${birr(billing === 'yearly' ? p.yearly : p.monthly)}<small>${esc(p.name)}, per ${billing === 'yearly' ? 'year' : 'month'}</small></span>
        <span class="perks">${p.perks.map(esc).join('. ')}.</span>
      </label>`).join('');
  }
  renderPlans('voyager');
  $$('[name=billing]', clubForm).forEach(r => r.addEventListener('change', () => {
    billing = r.value;
    renderPlans(($('[name=plan]:checked', clubForm) || {}).value);
  }));
  clubForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!$('[name=plan]:checked', clubForm)) { formMsg(clubForm, 'Choose a plan.', false); return; }
    if (!validate(clubForm)) return;
    const f = Object.fromEntries(new FormData(clubForm).entries());
    const plan = PLANS.find(p => p.id === f.plan), r = ref('EC');
    const price = billing === 'yearly' ? plan.yearly : plan.monthly, per = billing === 'yearly' ? 'year' : 'month';
    sendEmail(`Travel club request ${r}: ${plan.name}`, [
      `Travel club request ${r}`, '',
      `Plan: ${plan.name}, ${birr(price)} per ${per}`, '',
      `Name: ${f.name}`, `Email: ${f.email}`, `Phone: ${f.phone}`
    ]);
    $('#club-area').innerHTML = `<div class="done" tabindex="-1">${tick}
      <h3>Almost a member</h3><p class="ref">${esc(r)}</p>
      <p>${esc(plan.name)} plan, ${birr(price)} per ${per}.</p>
      ${mailNote}
      <p>We'll call to set up payment. Your discount starts as soon as your membership is active.</p></div>`;
    $('#club-area .done').focus();
  });
})();
