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
  const mobile = matchMedia('(max-width: 960px)');

  // Match the browser/phone toolbar to the palette-derived background.
  $('meta[name="theme-color"]').content = getComputedStyle(document.body).backgroundColor;

  /* ---------- Checklists ---------- */
  const checked = new Set(store.get('dst-checked', []));
  const pill = () => Object.assign(document.createElement('span'), { className: 'count' });

  // One updater per section that has a checklist; each owns its boxes and progress pills.
  const updaters = $$('main section')
    .filter((section) => $('.checklist', section))
    .map((section) => {
      const boxes = $$('.checklist input', section);
      const pills = [$('.section-head', section), $(`.nav a[href="#${section.id}"]`)]
        .filter(Boolean)
        .map((host) => host.appendChild(pill()));

      const update = (animate) => {
        const done = boxes.filter((b) => b.checked).length;
        for (const p of pills) {
          p.textContent = `${done}/${boxes.length}`;
          p.classList.toggle('done', done === boxes.length);
          if (animate) p.classList.add('pop'); // .done.pop animates each time "done" switches on
        }
      };

      for (const box of boxes) {
        const key = `${section.id}:${box.nextElementSibling.textContent.trim()}`;
        box.checked = checked.has(key);
        box.addEventListener('change', () => {
          box.checked ? checked.add(key) : checked.delete(key);
          store.set('dst-checked', [...checked]);
          update(true);
        });
      }
      update(false);
      return update;
    });

  $('#reset').addEventListener('click', () => {
    if (!confirm('Untick every checkbox on the page?')) return;
    checked.clear();
    store.set('dst-checked', []);
    $$('.checklist input').forEach((b) => { b.checked = false; });
    updaters.forEach((update) => update(false));
  });

  /* ---------- Day tracker ---------- */
  // Season start days live on the <section data-start> elements; names come from the nav.
  const seasons = $$('section[data-start]').map((s) => ({
    id: s.id,
    start: Number(s.dataset.start),
    name: $(`.nav a[href="#${s.id}"]`).firstChild.textContent.trim(),
  }));
  const seasonMarked = $$('.nav [data-season], tr[data-season]');

  const dayInput = $('#day');
  const seasonNow = $('#season-now');
  const upcoming = $('#upcoming');

  const when = (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`);

  function renderDay(day) {
    const idx = seasons.findLastIndex((s) => day >= s.start);
    const season = seasons[idx];
    const next = seasons[idx + 1];

    seasonNow.href = `#${season.id}`;
    seasonNow.dataset.season = season.id; // CSS picks the accent colour
    seasonNow.innerHTML = `${season.name} <span>day ${day - season.start + 1} →</span>`;

    seasonMarked.forEach((el) => el.classList.toggle('now', el.dataset.season === season.id));

    const nextMoon = day <= 11 ? 11 : 11 + Math.ceil((day - 11) / 20) * 20;
    const events = [{ label: '🌕 Full moon', day: nextMoon }];
    if (day <= 30) events.push({ label: '🦌 Deerclops', day: 30 });
    if (next) events.push({ label: `${next.name} starts`, day: next.start });
    events.sort((a, b) => a.day - b.day);

    upcoming.innerHTML = events
      .map((e) => {
        const n = e.day - day;
        return `<li class="${n <= 2 ? 'soon' : ''}"><span>${e.label}</span><span class="when">${when(n)}</span></li>`;
      })
      .join('');
  }

  let currentDay;
  function setDay(value) {
    const day = Math.min(999, Math.max(1, Math.round(Number(value)) || 1));
    dayInput.value = day;
    if (day === currentDay) return;
    currentDay = day;
    store.set('dst-day', day);
    renderDay(day);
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

  /* ---------- Scroll spy ---------- */
  const nav = $('.nav');
  const navLinks = new Map($$('.nav a').map((a) => [a.getAttribute('href').slice(1), a]));
  let activeLink;

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = entry.isIntersecting && navLinks.get(entry.target.id);
        if (!link || link === activeLink) continue;
        activeLink?.classList.remove('active');
        link.classList.add('active');
        activeLink = link;
        // On the mobile chip bar, centre the active chip by scrolling only the bar, not the page.
        if (mobile.matches) {
          nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 2 + link.offsetWidth / 2, behavior: 'smooth' });
        }
      }
    },
    { rootMargin: '-30% 0px -65% 0px' }
  );
  $$('main section').forEach((s) => spy.observe(s));

  /* ---------- Reveal cards on scroll ---------- */
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        reveal.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  $$('.card').forEach((c) => reveal.observe(c));
})();
