(() => {
  // localStorage can throw (private mode, blocked storage), so never let it break the page.
  let storageWorks = true;
  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch { storageWorks = false; return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { storageWorks = false; }
    },
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Theme: Tokyo Night Storm (dark) / Tokyo Night Light ---------- */
  // The head script already chose the theme before first paint. The switch flips it and saves the choice;
  // the colours cross-fade over 3s in CSS. Until someone picks a theme, it follows the system setting.
  const root = document.documentElement;
  const themeToggle = $('#theme-toggle');
  const systemLight = matchMedia('(prefers-color-scheme: light)');

  function syncTheme() {
    const dark = root.dataset.theme !== 'light';
    themeToggle.setAttribute('aria-checked', String(dark));
    themeToggle.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    // The browser/phone toolbar takes the theme's background (the final value, not the mid-fade one).
    $('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--tn-bg').trim();
  }
  function setTheme(theme, save) {
    root.dataset.theme = theme;
    if (save) store.set('dst-theme', theme);
    syncTheme();
  }
  themeToggle.addEventListener('click', () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true));
  systemLight.addEventListener('change', (e) => {
    if (store.get('dst-theme', null) === null) setTheme(e.matches ? 'light' : 'dark', false);
  });
  syncTheme();

  /* ---------- Checklists ---------- */
  // Ticks are saved under each checkbox's stable data-key. Older visits saved them under
  // "chapter:item text"; migrate those once so nobody loses progress.
  const checked = new Set(store.get('dst-checked', []));
  const legacyKey = (box) => `${box.closest('.chapter, .ref').id}:${box.nextElementSibling.textContent.trim()}`;
  let migrated = false;
  for (const box of $$('.checklist input')) {
    const old = legacyKey(box);
    if (checked.delete(old)) { checked.add(box.dataset.key); migrated = true; }
  }
  if (migrated) store.set('dst-checked', [...checked]);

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
        box.checked = checked.has(box.dataset.key);
        box.addEventListener('change', () => {
          box.checked ? checked.add(box.dataset.key) : checked.delete(box.dataset.key);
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

  /* ---------- Seasons and events (all read from the HTML) ---------- */
  // Each chapter carries data-start, and optionally data-events="when|label|kind;…"
  // where when is a day number or "season", and kind is boss, hazard or optional.
  const seasons = $$('.chapter[data-start]').map((el) => ({
    el,
    id: el.id,
    start: Number(el.dataset.start),
    name: $('.ch-name', el).textContent.trim(),
    icon: $('use', el).getAttribute('href').slice(3),
  }));
  const seasonAt = (day) => seasons.findLast((s) => day >= s.start);

  const events = seasons.flatMap((season) =>
    (season.el.dataset.events || '').split(';').filter(Boolean).map((raw) => {
      const [when, label, kind] = raw.split('|');
      return { season, day: when === 'season' ? null : Number(when), label, kind };
    })
  );
  const bossOn = new Map(events.filter((e) => e.day && e.kind === 'boss').map((e) => [e.day, e.label]));

  const YEAR_END = 90; // autumn II ends here; the guide stops at the end of year one
  const isFullMoon = (day) => day >= 11 && (day - 11) % 20 === 0;
  const nextFullMoon = (day) => (day <= 11 ? 11 : 11 + Math.ceil((day - 11) / 20) * 20);
  const BOSS_WARNING_DAYS = 5; // a boss row is only hatched this close, so hatching stays rare

  /* ---------- Moon glyph ---------- */
  // 20-day cycle: new moon on day 1, full on day 11. Drawn as a disc plus a lit region
  // bounded by a half circle and an elliptical terminator.
  const SVG_NS = 'http://www.w3.org/2000/svg';
  function moon(day) {
    const p = (((day - 1) % 20) + 20) % 20 / 20; // 0 new → .5 full → 1 new
    const r = 9, cx = 11, cy = 11;
    const rx = Math.abs(Math.cos(2 * Math.PI * p)) * r;
    const waxing = p <= 0.5;
    const outer = waxing ? 1 : 0;                         // right half when waxing, left when waning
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
      const boss = bossOn.get(d);
      // Today is always labelled "Today". Short marks fit a day cell; the full
      // names live in the aria-label and in "Coming up".
      const mark = d === day ? 'Today' : boss ? 'Boss' : season ? season.name : isFullMoon(d) ? 'Full' : '';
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
  const seasonLine = $('#season-line');
  const upcoming = $('#upcoming');
  const announce = $('#announce');
  const navLinks = $$('.chapter-nav a');
  const when = (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`);
  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const KIND_ICON = { boss: 'boss', optional: 'boss', hazard: 'alert' };

  function upcomingRows(day, season, next) {
    const dated = [{ label: 'Full moon', day: nextFullMoon(day), kind: 'moon' }];
    for (const e of events) if (e.day && e.day >= day) dated.push(e);
    if (next) dated.push({ label: `${next.name} begins`, day: next.start, kind: 'season', icon: next.icon });
    dated.sort((a, b) => a.day - b.day);

    const rows = dated.map((e) => ({ ...e, n: e.day - day, text: when(e.day - day) }));
    // Dangers that last the whole season sit after the dated ones, so they never drop out of view.
    for (const e of events) if (e.day === null && e.season === season) rows.push({ ...e, n: Infinity, text: 'this season' });
    return rows;
  }

  function renderDay(day, seasonChanged, speak) {
    const beyond = day > YEAR_END;
    const idx = seasons.indexOf(seasonAt(day));
    const season = seasons[idx];
    const next = seasons[idx + 1];
    const into = day - season.start + 1;
    const length = next ? next.start - season.start : YEAR_END - season.start + 1;

    const longText = beyond ? 'Beyond year one' : `${season.name}, day ${into}`;
    seasonNow.textContent = longText;
    seasonLine.innerHTML = beyond
      ? 'Beyond year one <span>this guide ends here</span>'
      : `${season.name} <span>day ${into} of ${length}</span>`;
    seasons.forEach((s) => s.el.classList.toggle('now', s === season));
    navLinks.forEach((a) => a.classList.toggle('now', a.dataset.season === season.id));
    // Moving to a new season opens its chapter and folds the others, so the page always leads with now.
    if (seasonChanged) seasons.forEach((s) => { s.el.open = s === season; });

    const rows = upcomingRows(day, season, next);
    upcoming.replaceChildren(...rows.map((e) => {
      const li = document.createElement('li');
      const hatched = e.kind === 'boss' && (e.n <= BOSS_WARNING_DAYS || e.day === null);
      li.className = [e.n <= 2 ? 'soon' : '', hatched ? 'boss' : '', e.kind === 'hazard' ? 'hazard' : '', e.kind === 'optional' ? 'optional' : '']
        .filter(Boolean).join(' ');
      li.innerHTML = `<span class="what">${e.label}</span><span class="when">${e.text}</span>`;
      if (e.kind === 'moon') li.prepend(moon(e.day));
      else li.insertAdjacentHTML('afterbegin', icon(e.icon || KIND_ICON[e.kind]));
      return li;
    }));

    renderStrip(day);
    if (beardReady) renderBeard();

    if (speak) {
      const first = rows[0];
      announce.textContent = `Day ${day}. ${longText}.${first ? ` Next: ${first.label}, ${first.text}.` : ''}`;
    }
  }

  let currentDay;
  let beardReady = false; // the beard planner is wired up further down
  function setDay(value) {
    const day = Math.min(999, Math.max(1, Math.round(Number(value)) || 1));
    dayInput.value = day;
    if (day === currentDay) return;
    const seasonChanged = currentDay === undefined || seasonAt(day) !== seasonAt(currentDay);
    const speak = currentDay !== undefined;
    currentDay = day;
    store.set('dst-day', day);
    renderDay(day, seasonChanged, speak);
  }

  dayInput.addEventListener('input', () => { if (dayInput.value !== '') setDay(dayInput.value); });
  // An empty or unreadable field (Firefox lets you type any character into a number box and then
  // reports it as empty) puts the current day back, never jumps to day 1 and loses your place.
  dayInput.addEventListener('change', () => {
    if (dayInput.value === '') dayInput.value = currentDay;
    else setDay(dayInput.value);
  });
  $$('.step').forEach((btn) =>
    btn.addEventListener('click', () => {
      btn.dataset.step > 0 ? dayInput.stepUp() : dayInput.stepDown();
      setDay(dayInput.value);
    })
  );
  // [ and ] step the day from anywhere on the page, except while typing in a field.
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, textarea, select')) return;
    if (e.key === '[' || e.key === ']') {
      e.preventDefault();
      setDay(currentDay + (e.key === ']' ? 1 : -1));
    }
  });
  setDay(store.get('dst-day', 1));
  // "Start here" is for brand-new players: it opens by itself in the first five days and stays
  // folded after that (you can still open it from the nav).
  const start = $('#start');
  if (start) start.open = currentDay <= 5;

  // If the browser blocks storage (private window, strict settings), say so once.
  if (!storageWorks) {
    const note = $('.colophon p:last-child');
    if (note) note.textContent = 'An unofficial fan guide. Your browser is blocking saved data, so ticks and the day will reset when you close this tab.';
  }

  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { stripStart = null; renderStrip(currentDay); fadeNav(); }, 150);
  });

  /* ---------- Nav: open chapters on jump, mark the section in view ---------- */
  // A fade at the right edge hints that the chapter nav scrolls sideways.
  const navs = $$('.chapter-nav');
  function fadeNav() {
    for (const nav of navs) nav.classList.toggle('more', nav.scrollWidth > nav.clientWidth + nav.scrollLeft + 4);
  }
  navs.forEach((nav) => nav.addEventListener('scroll', fadeNav, { passive: true }));

  /* ---------- Guide tabs: First year / Wilson ---------- */
  // Each tab owns a panel (#year, #wilson) and a nav. A link into the other panel switches tabs first.
  const tabButtons = $$('.tab');
  const panelOf = (name) => document.getElementById(name);
  const navOf = (name) => document.getElementById(`nav-${name}`);
  let currentTab = 'year';

  function showTab(name, save = true) {
    if (!panelOf(name)) name = 'year';
    currentTab = name;
    for (const btn of tabButtons) {
      const on = btn.dataset.tab === name;
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
      panelOf(btn.dataset.tab).hidden = !on;
      navOf(btn.dataset.tab).hidden = !on;
    }
    if (save) store.set('dst-tab', name);
    fadeNav();
  }
  const hashTarget = () => (location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null);
  function goToHash() {
    const target = hashTarget();
    const tab = target?.closest('[data-panel]')?.dataset.panel;
    if (tab && tab !== currentTab) showTab(tab);
    if (target && target.tagName === 'DETAILS') target.open = true;
    if (target && tab) target.scrollIntoView();
  }
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      showTab(btn.dataset.tab);
      history.replaceState(null, '', `#${btn.dataset.tab}`);
      scrollTo({ top: 0 });
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const step = e.key === 'ArrowRight' ? 1 : -1;
      const next = tabButtons[(tabButtons.indexOf(btn) + step + tabButtons.length) % tabButtons.length];
      next.focus();
      next.click();
    });
  });
  addEventListener('hashchange', goToHash);
  navLinks.forEach((a) => a.addEventListener('click', () => {
    const target = document.getElementById(a.hash.slice(1));
    if (target && target.tagName === 'DETAILS') target.open = true;
  }));

  /* ---------- Wilson's beard planner ---------- */
  // Days of growth until the short, long and magnificent beard: no skills, then Growth I, II, III.
  const GROWTH = [[4, 8, 16], [3, 7, 15], [3, 6, 12], [2, 5, 10]];
  const shaveInput = $('#shave-day');
  const growthSelect = $('#beard-growth');
  const beardOut = $('#beard-out');
  const beardNote = $('#beard-note');
  shaveInput.value = store.get('dst-shave', 1);
  growthSelect.value = store.get('dst-growth', 0);

  function renderBeard() {
    const shaved = Math.max(1, Math.round(Number(shaveInput.value)) || 1);
    const level = Number(growthSelect.value) || 0;
    const stages = ['Short beard', 'Long beard', 'Magnificent beard'];
    beardOut.replaceChildren(...stages.map((name, i) => {
      const day = shaved + GROWTH[level][i];
      const n = day - currentDay;
      const li = document.createElement('li');
      li.className = n >= 0 && n <= 2 ? 'soon' : '';
      li.innerHTML = `${icon('tip')}<span class="what">${name} · day ${day}</span><span class="when">${n < 0 ? 'reached' : when(n)}</span>`;
      return li;
    }));
    const summer = seasons.find((s) => s.id === 'summer');
    const full = shaved + GROWTH[level][2];
    beardNote.textContent = summer && currentDay <= summer.start
      ? `Summer begins on day ${summer.start}. ${full <= summer.start ? 'Your beard is full by then, so shave that day.' : "Your beard won't be full by then. Shave that day anyway."}`
      : '';
  }
  function saveBeard() {
    store.set('dst-shave', Math.max(1, Math.round(Number(shaveInput.value)) || 1));
    store.set('dst-growth', Number(growthSelect.value) || 0);
    renderBeard();
  }
  shaveInput.addEventListener('input', saveBeard);
  growthSelect.addEventListener('change', saveBeard);
  $('#shave-today').addEventListener('click', () => { shaveInput.value = currentDay; saveBeard(); });
  beardReady = true;
  renderBeard();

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

  /* ---------- Scroll effects: the moon's parallax and the back-to-top ring ---------- */
  // One passive, frame-throttled listener turns scroll progress (0 at the top, 1 at the bottom) into:
  //  - the moon's drift: a gentle +-DRIFT_RANGE px slide, far slower than the content (skipped under
  //    reduced motion), and
  //  - the back-to-top button's ring (--p, 0 to 100), which fills as you scroll down and drains as you
  //    scroll up. The button appears once you are past SHOW_AFTER px.
  const moonlayer = $('.moonlayer');
  const toTop = $('#to-top');
  const DRIFT_RANGE = 170;
  const SHOW_AFTER = 120;
  let scrollTicking = false;

  function onScroll() {
    scrollTicking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (moonlayer && !reduceMotion.matches) {
      moonlayer.style.setProperty('--drift', `${((0.5 - progress) * 2 * DRIFT_RANGE).toFixed(1)}px`);
    }
    if (toTop) {
      toTop.style.setProperty('--p', (progress * 100).toFixed(1));
      toTop.classList.toggle('show', scrollY > SHOW_AFTER);
    }
  }
  addEventListener('scroll', () => {
    if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  addEventListener('resize', onScroll);

  // Glides up (the page's CSS makes it an instant jump under reduced motion), then hands keyboard focus
  // back to the title, because the button hides itself once you are at the top.
  toTop?.addEventListener('click', () => {
    scrollTo({ top: 0 });
    $('.title a')?.focus({ preventScroll: true });
  });
  onScroll();

  // Open on the tab in the link, else the one you used last
  const linked = hashTarget()?.closest('[data-panel]')?.dataset.panel;
  showTab(linked || store.get('dst-tab', 'year'), false);
  goToHash();
})();
