/* Ras Dashn Tour & Travel: shared page behaviour. Content and prices are in data.js. */
(function () {
  'use strict';
  const D = window.RD;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const photo = name => `assets/photos/${name}.jpg`;
  const wa = text => `https://wa.me/${D.WHATSAPP}` + (text ? `?text=${encodeURIComponent(text)}` : '');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const price = t => t.price ? `<span class="price">From $${esc(t.price)}<small>${esc(t.per)}</small></span>` : '<span class="price ask">Ask for price<small>Quoted on WhatsApp</small></span>';
  const waIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>';

  // ---------- WhatsApp links and contact details ----------
  $$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-phone]').forEach(a => { a.href = 'tel:' + D.PHONE.replace(/\s/g, ''); a.textContent = D.PHONE; });
  $$('[data-email]').forEach(a => { a.href = 'mailto:' + D.EMAIL; a.textContent = D.EMAIL; });
  $$('[data-telegram]').forEach(el => {
    if (!D.TELEGRAM) { el.hidden = true; return; }
    const a = $('a', el) || el; a.href = 'https://t.me/' + D.TELEGRAM; a.textContent = '@' + D.TELEGRAM;
  });
  const float = document.createElement('a');
  float.className = 'float-wa';
  float.href = wa('Hi Ras Dashn, I’d like to ask about a tour.');
  float.target = '_blank'; float.rel = 'noopener';
  float.setAttribute('aria-label', 'Chat with us on WhatsApp');
  float.innerHTML = waIcon.replace(/18/g, '28');
  document.body.appendChild(float);
  const year = $('#year'); if (year) year.textContent = new Date().getFullYear();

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
    if (open) header.classList.add('scrolled'); else onScroll();
  });

  // ---------- Tour cards ----------
const tagList = t => (t.tags && t.tags.length) ? `<span class="cat-tags">${t.tags.map(g => `<span class="cat">${esc(g)}</span>`).join('')}</span>` : '';
  const tourCard = (t, kind) => `
    <article class="tour">
      <div class="ph"><img class="cover" src="${photo(t.photo)}" alt="${esc(t.name)}" loading="lazy"><span class="tag">${esc(t.length)}</span></div>
      <div class="tour-body">
        <div class="title-row"><h3>${esc(t.name)}</h3>${tagList(t)}</div>
        ${t.drive ? `<p class="drive">${esc(t.drive)} from Addis</p>` : ''}
        <div class="desc">
          <p>${esc(t.text)}</p>
          ${t.includes ? `<p class="incl"><b>Includes:</b> ${esc(t.includes)}</p>` : ''}
          ${t.best ? `<p class="incl"><b>Best for:</b> ${esc(t.best)}</p>` : ''}
        </div>
        <button class="more" type="button" aria-expanded="false">More <span aria-hidden="true">▾</span></button>
        <div class="foot">
          ${t.quote ? '<span class="price ask">Custom quote<small>Sent within 24 hours</small></span>' : price(t)}
          <a class="btn green" href="${wa(`Hi Ras Dashn, I’d like ${t.quote ? 'a custom trip' : 'to book'}: ${t.name}. Our dates:  Group size: `)}" target="_blank" rel="noopener">${waIcon} ${t.quote ? 'Ask for a quote' : 'Book on WhatsApp'}</a>
        </div>
      </div>
    </article>`;
  // "More" / "Less" toggle on tour descriptions
  document.addEventListener('click', e => {
    const b = e.target.closest('.more'); if (!b) return;
    const open = b.previousElementSibling.classList.toggle('open');
    b.setAttribute('aria-expanded', open);
    b.innerHTML = open ? 'Less <span aria-hidden="true">▴</span>' : 'More <span aria-hidden="true">▾</span>';
  });
  const fill = (sel, list) => { const el = $(sel); if (el) el.innerHTML = list.map(t => tourCard(t)).join(''); };
  fill('#addis-grid', D.ADDIS_TOURS);
  fill('#trips-grid', D.DAY_TRIPS);
  const allTours = [...D.ADDIS_TOURS, ...D.DAY_TRIPS];
  fill('#featured-grid', D.FEATURED.map(id => allTours.find(t => t.id === id)).filter(Boolean));

  // Home page: "Journeys for every kind of traveller" with filter chips
  const journeys = $('#journeys-grid');
  if (journeys) {
    const routes = D.ROUTES.map(r => ({ name: r.name, tags: r.tags, length: r.length, photo: r.photo, text: r.places, best: r.best, quote: true }));
    const groups = {
      'All': [...allTours, ...routes],
      'Addis tours': D.ADDIS_TOURS,
      'Day trips and weekends': D.DAY_TRIPS,
      'Ethiopia tours': routes
    };
    ['History', 'Adventure', 'Nature', 'Culture'].forEach(tag => { groups[tag] = [...allTours, ...routes].filter(t => (t.tags || []).includes(tag)); });
    const filters = $('#filters');
    filters.innerHTML = Object.keys(groups).map((g, i) => (i === 4 ? '<span class="chip-sep" aria-hidden="true"></span>' : '') + `<button class="chip" type="button" aria-pressed="${i === 0}">${esc(g)}</button>`).join('');
    const show = g => { journeys.innerHTML = groups[g].map(t => tourCard(t)).join(''); };
    filters.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      $$('.chip', filters).forEach(c => c.setAttribute('aria-pressed', c === b));
      show(b.textContent);
    });
    show('All');
  }

  const routes = $('#routes-grid');
  if (routes) routes.innerHTML = D.ROUTES.map(r => `
    <article class="route">
      <img src="${photo(r.photo)}" alt="${esc(r.name)}" loading="lazy">
      <div class="route-body">
        <div class="title-row"><h3>${esc(r.name)}</h3>${tagList(r)}</div>
        <p class="places">${esc(r.places)}</p>
        <dl><div><dt>Suggested length</dt><dd>${esc(r.length)}</dd></div><div><dt>Best for</dt><dd>${esc(r.best)}</dd></div></dl>
        <div class="foot"><span class="price ask">Custom quote<small>Sent within 24 hours</small></span>
        <a class="btn green" href="${wa(`Hi Ras Dashn, I’d like a custom trip: ${r.name} (${r.places}). Our dates:  Group size: `)}" target="_blank" rel="noopener">${waIcon} Ask for a quote</a></div>
      </div>
    </article>`).join('');

  // Comparison table on the day trips page
  const tbody = $('#trips-table');
  if (tbody) tbody.innerHTML = D.DAY_TRIPS.map(t => `<tr><th scope="row">${esc(t.name)}</th><td>${esc(t.length)}</td><td>${esc(t.drive)}</td></tr>`).join('');

  // ---------- Reviews (hidden until real ones are added in data.js) ----------
  const rev = $('#reviews');
  if (rev) {
    if (!D.REVIEWS.length) rev.hidden = true;
    else $('#reviews-grid').innerHTML = D.REVIEWS.map(r => `<figure class="review"><blockquote>“${esc(r.quote)}”</blockquote><figcaption>${esc(r.name)}${r.from ? `, ${esc(r.from)}` : ''}</figcaption></figure>`).join('');
  }

  // ---------- About facts (only those filled in) ----------
  const facts = $('#facts');
  if (facts) {
    const items = [
      D.YEARS_GUIDING && [D.YEARS_GUIDING + ' years', 'guiding in Ethiopia'],
      D.LICENCE && ['Licence ' + D.LICENCE, 'registered tour operator'],
      ['Anywhere in Addis', 'free hotel or home pickup'],
      ['USD or birr', 'pay the way that suits you']
    ].filter(Boolean);
    facts.innerHTML = items.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
  }

  // ---------- Gallery wave ----------
  const GALLERY = ['addis-skyline-dusk', 'wenchi-crater-lake', 'travellers-selfie', 'park-walkway', 'langano-beach', 'flag-square', 'gorge-cliff-walk',
    'ostrich', 'lakeside-lodge', 'stadium-plaza', 'thatched-hut', 'flower-garden', 'menagesha-forest', 'holy-trinity-cathedral', 'palm-garden',
    'lake-sunset', 'bole-aerial', 'guide-with-traveller', 'campfire-night', 'resort-aerial', 'city-view-garden', 'bishoftu-lake', 'dome-garden',
    'addis-towers', 'warthogs', 'round-building', 'lake-park-aerial', 'historic-building', 'wooden-house', 'city-park-aerial'].map(photo);
  const waveTop = $('#wave-top'), waveBottom = $('#wave-bottom');
  function buildWave(el, offset) {
    const w = el.clientWidth, h = el.clientHeight;
    const size = w < 600 ? 52 : 76, gap = w < 600 ? 10 : 14;
    const count = Math.ceil(w / (size * 0.9 + gap)) + 2;
    let html = '';
    for (let i = 0; i < count; i++) {
      const x = i * (size * 0.9 + gap) - size / 2;
      const y = (h - size) / 2 + Math.sin(i / count * Math.PI * 2 + (offset ? Math.PI : 0)) * (h - size) / 2.3 + (i % 3 - 1) * 6;
      html += `<i style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;background-image:url('${GALLERY[(i + offset) % GALLERY.length]}')"></i>`;
    }
    el.innerHTML = html;
  }
  if (waveTop) {
    const build = () => { buildWave(waveTop, 0); buildWave(waveBottom, 15); };
    build();
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 150); });
    if (!reduced) window.addEventListener('scroll', () => {
      const r = $('#gallery').getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      if (p < 0 || p > 1) return;
      waveTop.style.transform = `translateX(${(-p * 40).toFixed(1)}px)`;
      waveBottom.style.transform = `translateX(${(p * 40).toFixed(1)}px)`;
    }, { passive: true });
  }

  // ---------- Inquiry form: opens WhatsApp with the message filled in ----------
  const form = $('#inquiry');
  if (form) {
    const sel = $('#q-trip', form);
    sel.innerHTML = '<option value="">Not sure yet</option>' +
      `<optgroup label="Addis tours">${D.ADDIS_TOURS.map(t => `<option>${esc(t.name)}</option>`).join('')}</optgroup>` +
      `<optgroup label="Day trips and weekends">${D.DAY_TRIPS.map(t => `<option>${esc(t.name)}</option>`).join('')}</optgroup>` +
      `<optgroup label="Ethiopia tours">${D.ROUTES.map(r => `<option>${esc(r.name)}</option>`).join('')}<option>Somewhere else</option></optgroup>` +
      '<optgroup label="Extras"><option>Airport pickup</option><option>Timkat special</option><option>Family-visit driver</option></optgroup>';
    const pre = new URLSearchParams(location.search).get('trip');
    if (pre) sel.value = pre;
    form.addEventListener('submit', e => {
      e.preventDefault();
      let bad = null;
      $$('[required]', form).forEach(el => {
        const f = el.closest('.field'), msg = el.value.trim() ? '' : el.dataset.msg;
        f.classList.toggle('invalid', !!msg);
        let p = $('.err', f); if (!p) { p = document.createElement('p'); p.className = 'err'; f.appendChild(p); }
        p.textContent = msg || '';
        if (msg && !bad) bad = el;
      });
      if (bad) { bad.focus(); return; }
      const v = Object.fromEntries(new FormData(form).entries());
      const text = [
        `Hi Ras Dashn, my name is ${v.name}.`,
        `Trip: ${v.trip || 'Not sure yet'}`,
        v.dates && `Dates: ${v.dates}`,
        `Group size: ${v.group}`,
        v.message && `\n${v.message}`
      ].filter(Boolean).join('\n');
      window.open(wa(text), '_blank', 'noopener');
      const m = $('.form-msg', form);
      m.className = 'form-msg show ok';
      m.textContent = 'WhatsApp should open with your message filled in. Press send to reach us.';
    });
  }
})();
