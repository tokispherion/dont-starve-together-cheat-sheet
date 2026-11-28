(() => {
  // localStorage can throw (private mode, blocked storage), so never let it break the page.
  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
    },
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // Match the browser/phone toolbar to the palette-derived background.
  $('meta[name="theme-color"]').content = getComputedStyle(document.body).backgroundColor;

  /* ---------- Checklists ---------- */
  const checked = new Set(store.get('dst-checked', []));

  // One updater per chapter/section with a checklist; each owns its boxes and progress pill.
  const updaters = $$('.chapter, .ref')
    .filter((section) => $('.checklist', section))
    .map((section) => {
      const boxes = $$('.checklist input', section);
      const pill = Object.assign(document.createElement('span'), { className: 'count' });
      const summary = $('summary', section);
      summary ? summary.insertBefore(pill, $('.chev', summary)) : $('h2', section).append(pill);

      const update = () => {
        const done = boxes.filter((b) => b.checked).length;
        pill.textContent = `${done}/${boxes.length}`;
        pill.classList.toggle('done', done === boxes.length);
      };

      for (const box of boxes) {
        const key = `${section.id}:${box.nextElementSibling.textContent.trim()}`;
        box.checked = checked.has(key);
        box.addEventListener('change', () => {
          box.checked ? checked.add(key) : checked.delete(key);
          store.set('dst-checked', [...checked]);
          update();
        });
      }
      update();
      return update;
    });

  $('#reset').addEventListener('click', () => {
    if (!confirm('Untick every checkbox on the page?')) return;
    checked.clear();
    store.set('dst-checked', []);
    $$('.checklist input').forEach((b) => { b.checked = false; });
    updaters.forEach((update) => update());
  });

  /* ---------- Seasons and events ---------- */
  // Season start days live on each chapter's data-start; names come from its heading.
  const seasons = $$('.chapter[data-start]').map((el) => ({
    el,
    id: el.id,
    start: Number(el.dataset.start),
    name: $('.ch-name', el).textContent.trim(),
  }));
  const seasonAt = (day) => seasons.findLast((s) => day >= s.start);
  const BOSS_DAYS = new Map([[30, 'Deerclops']]);
  const isFullMoon = (day) => day >= 11 && (day - 11) % 20 === 0;
  const nextFullMoon = (day) => (day <= 11 ? 11 : 11 + Math.ceil((day - 11) / 20) * 20);

  /* ---------- Moon glyph ---------- */
  // 20-day cycle: new moon on day 1, full on day 11. Drawn as a disc plus a lit region
  // bounded by a half circle and an elliptical terminator.
  const SVG_NS = 'http://www.w3.org/2000/svg';
  function moon(day) {
    const p = (((day - 1) % 20) + 20) % 20 / 20; // 0 new → .5 full → 1 new
    const r = 9, cx = 11, cy = 11;
    const rx = Math.abs(Math.cos(2 * Math.PI * p)) * r;
    const waxing = p <= 0.5;
    const outer = waxing ? 1 : 0;                       // right half when waxing, left when waning
    const inner = (waxing ? p > 0.25 : p > 0.75) ? 1 : 0; // terminator bulge: gibbous waxing / crescent waning curve left
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 22 22');
    svg.setAttribute('class', 'moon');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML =
      `<circle class="disc" cx="${cx}" cy="${cy}" r="${r}"/>` +
      (p === 0 ? '' : p === 0.5
        ? `<circle class="lit" cx="${cx}" cy="${cy}" r="${r}"/>`
        : `<path class="lit" d="M${cx} ${cy - r}A${r} ${r} 0 0 ${outer} ${cx} ${cy + r}A${rx.toFixed(2)} ${r} 0 0 ${inner} ${cx} ${cy - r}Z"/>`);
    return svg;
  }

  /* ---------- Day strip ---------- */
  const strip = $('#strip');
  let stripStart = null;

  const cellCount = () => {
    const w = strip.parentElement.clientWidth;
    return w >= 1000 ? 21 : w >= 720 ? 15 : w >= 480 ? 11 : 7;
  };

  function renderStrip(day) {
    const cells = cellCount();
    const start = Math.max(1, day - Math.floor(cells * 0.4));
    strip.style.setProperty('--cells', cells);
    strip.replaceChildren(...Array.from({ length: cells }, (_, i) => {
      const d = start + i;
      const season = seasons.find((s) => s.start === d);
      const boss = BOSS_DAYS.get(d);
      // Short marks fit a day cell; the full names live in the aria-label and "Coming up".
      const mark = boss ? 'Boss' : season ? season.name : isFullMoon(d) ? 'Full' : d === day ? 'Today' : '';
      const label = [boss, season && `${season.name} begins`, isFullMoon(d) && 'full moon'].filter(Boolean).join(', ');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-cell';
      btn.classList.toggle('past', d < day);
      btn.classList.toggle('today', d === day);
      btn.classList.toggle('boss', Boolean(boss));
      btn.classList.toggle('season-start', Boolean(season) && d > 1);
      if (season) btn.dataset.season = season.id;
      btn.setAttribute('aria-label', `Day ${d}${label ? `, ${label}` : ''}${d === day ? ' (today)' : ''}`);
      if (d === day) btn.setAttribute('aria-current', 'date');
      btn.append(moon(d), Object.assign(document.createElement('span'), { className: 'num', textContent: d }),
        Object.assign(document.createElement('span'), { className: 'mark', textContent: mark }));
      btn.addEventListener('click', () => setDay(d));

      const li = document.createElement('li');
      li.append(btn);
      return li;
    }));

    // The one authored motion: the strip slides so today settles into place.
    const shift = stripStart === null ? 0 : start - stripStart;
    stripStart = start;
    if (shift && Math.abs(shift) < cells && !reduceMotion.matches) {
      strip.classList.remove('slide');
      strip.style.transform = `translateX(${(shift * 100) / cells}%)`;
      void strip.offsetWidth; // commit the offset before animating back to rest
      strip.classList.add('slide');
      strip.style.transform = '';
    }
  }

  /* ---------- Day tracker ---------- */
  const dayInput = $('#day');
  const seasonNow = $('#season-now');
  const upcoming = $('#upcoming');
  const navLinks = $$('.chapter-nav a');
  const when = (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`);
  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  function renderDay(day, seasonChanged) {
    const idx = seasons.indexOf(seasonAt(day));
    const season = seasons[idx];
    const next = seasons[idx + 1];

    seasonNow.textContent = `${season.name}, day ${day - season.start + 1}`;
    seasons.forEach((s) => s.el.classList.toggle('now', s === season));
    navLinks.forEach((a) => a.classList.toggle('now', a.dataset.season === season.id));
    if (seasonChanged) season.el.open = true;

    const moonDay = nextFullMoon(day);
    const events = [{ label: 'Full moon', day: moonDay, ico: null }];
    for (const [d, name] of BOSS_DAYS) if (day <= d) events.push({ label: name, day: d, ico: 'boss', boss: true });
    if (next) events.push({ label: `${next.name} begins`, day: next.start, ico: next.el.querySelector('use').getAttribute('href').slice(3) });
    events.sort((a, b) => a.day - b.day);

    upcoming.replaceChildren(...events.map((e) => {
      const n = e.day - day;
      const li = document.createElement('li');
      li.className = [n <= 2 ? 'soon' : '', e.boss ? 'boss' : ''].join(' ').trim();
      li.innerHTML = `${e.ico ? icon(e.ico) : ''}<span class="what">${e.label}</span><span class="when">${when(n)}</span>`;
      if (!e.ico) li.prepend(moon(e.day));
      return li;
    }));

    renderStrip(day);
  }

  let currentDay;
  function setDay(value) {
    const day = Math.min(999, Math.max(1, Math.round(Number(value)) || 1));
    dayInput.value = day;
    if (day === currentDay) return;
    const seasonChanged = currentDay === undefined || seasonAt(day) !== seasonAt(currentDay);
    currentDay = day;
    store.set('dst-day', day);
    renderDay(day, seasonChanged);
  }

  dayInput.addEventListener('input', () => { if (dayInput.value !== '') setDay(dayInput.value); });
  dayInput.addEventListener('change', () => setDay(dayInput.value)); // restores an emptied field
  $$('.step').forEach((btn) =>
    btn.addEventListener('click', () => {
      btn.dataset.step > 0 ? dayInput.stepUp() : dayInput.stepDown();
      setDay(dayInput.value);
    })
  );
  setDay(store.get('dst-day', 1));

  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { stripStart = null; renderStrip(currentDay); }, 150);
  });

  /* ---------- Nav: open chapters on jump, mark the section in view ---------- */
  function openFromHash() {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && target.tagName === 'DETAILS') target.open = true;
  }
  addEventListener('hashchange', openFromHash);
  navLinks.forEach((a) => a.addEventListener('click', () => {
    const target = document.getElementById(a.hash.slice(1));
    if (target && target.tagName === 'DETAILS') target.open = true;
  }));
  openFromHash();

  const byId = new Map(navLinks.map((a) => [a.hash.slice(1), a]));
  let activeLink;
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = entry.isIntersecting && byId.get(entry.target.id);
        if (!link || link === activeLink) continue;
        activeLink?.classList.remove('active');
        link.classList.add('active');
        activeLink = link;
      }
    },
    { rootMargin: '-25% 0px -70% 0px' }
  );
  $$('.chapter, .ref').forEach((s) => spy.observe(s));
})();
