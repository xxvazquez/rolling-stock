// Shared helpers: language, country, text, vehicles and photos. Views register with App.view under the id of their section and redraw when the language or the country changes.
const App = (() => {
  const KEY = 'wagonarium-language', PLACE = 'wagonarium-country';
  const views = []; // {id, draw}
  const merged = {};
  let lang, country, needed = [];

  const find = (code, path) => path.split('.').reduce((node, key) => node?.[key], I18N[code]);
  const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? '');
  // t('race.remove', {name}) returns the text in the current language, or in the default one if it is missing.
  function t(path, vars = {}) {
    const value = find(lang, path) ?? find(SITE.language, path) ?? '';
    return typeof value === 'string' ? fill(value, vars) : value;
  }
  const number = n => n.toLocaleString(I18N[lang].locale);
  // A figure with its unit, which stay on one line.
  const measure = (n, unit) => `${number(n)}\u00a0${unit}`;
  const duration = minutes => {
    const h = Math.floor(minutes / 60), m = Math.round(minutes % 60);
    return h ? t('duration.hours', {h, m: String(m).padStart(2, '0')}) : t('duration.minutes', {m});
  };
  // Lower case without accents, so that a search for Lodz finds Łódź.
  const plain = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ł', 'l');
  // The figures of a vehicle with their units, in the order shown.
  const UNITS = {speed: 'km/h', len: 'm', power: 'kW', seats: '', total: '', built: ''};
  // A figure drawn to scale; the pale line is the whole.
  const bar = (part, whole) => `<i class="bar" style="--part:${part / whole * 100}%"></i>`;
  const date = iso => new Date(`${iso}T12:00`).toLocaleDateString(I18N[lang].locale, {day: 'numeric', month: 'long', year: 'numeric'});

  // The name of a city on a route from Poland in the current language.
  const city = name => t('regions.poland.cities')[name] ?? name;
  // Whether a thing belongs to the chosen country. Without a country it is Polish; 'both' shows everywhere.
  const homeOf = ({country: home = 'pl'}) => home;
  const local = thing => [country, 'both'].includes(homeOf(thing));
  // Figures from data/vehicles.js joined with the words of the current language.
  const everyVehicle = () => merged[lang] ??= VEHICLES.map(v => ({...v, ...find(SITE.language, 'vehicles')?.[v.id], ...I18N[lang].vehicles[v.id]})).sort((a, b) => a.y - b.y);
  const vehicles = () => everyVehicle().filter(local);
  const vehicle = id => everyVehicle().find(v => v.id === id);

  const photo = (key, alt = '', lazy = true) => `<img src="photos/${key}.jpg" width="${CREDITS[key].w}" height="${CREDITS[key].h}" alt="${alt}"${lazy ? ' loading="lazy"' : ''}>`;
  // A name on a map, gap away from its point. side is where it sits, dx and dy nudge it. Names grow on small screens, so they are centred on the point in em.
  function label(name, x, y, {side = 'right', dx = 0, dy = 0, minor, past} = {}, gap) {
    const [shift, lift, em, anchor] = {right: [gap, 0, .35, 'start'], left: [-gap, 0, .35, 'end'], above: [0, -gap, 0, 'middle'], below: [0, gap, .8, 'middle']}[side];
    return `<text class="${minor ? 'minor' : ''} ${past ? 'past' : ''}" x="${x + shift + dx}" y="${y + lift + dy}" dy="${em}em" text-anchor="${anchor}">${name}</text>`;
  }
  const LINKS = {
    code: SITE.repo, mistake: `${SITE.repo}/issues`, sources: `${SITE.repo}/blob/main/SOURCES.md`, licence: `${SITE.repo}/blob/main/LICENSE`, credits: `${SITE.repo}/blob/main/CREDITS.md`,
    ...SITE.mapData, commons: 'https://commons.wikimedia.org/',
    github: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', uodo: 'https://uodo.gov.pl/',
    google: 'https://policies.google.com/privacy', youtube: 'https://www.youtube.com/t/terms'
  };
  const link = (href, text) => `<a href="${href}">${text}</a>`;
  // The author of a photo, linked to its page, and the licence, linked to its text.
  const credit = (key, label = 'dossier.photo') => `${t(label)}: ${link(CREDITS[key].page, CREDITS[key].by)}, ${licence(CREDITS[key])}`;
  const licence = ({lic, licurl}) => licurl ? link(licurl, lic) : lic;
  // A photo in a .gallery with words and a credit below. at is the part of the photo kept in the crop, in per cent from the top.
  const exhibit = (key, at, alt, words) => `<figure style="--at:${at}%">${photo(key, alt)}<figcaption>${words}<small>${credit(key)}</small></figcaption></figure>`;
  // A row of buttons where one is chosen.
  const choices = (options, chosen) => Object.entries(options).map(([key, text]) => `<button type="button" data-key="${key}" aria-pressed="${key === chosen}">${text}</button>`).join('');
  // Calls fn with the key of the clicked choice and keeps keyboard focus on it after a redraw.
  function onChoice(group, fn) {
    group.addEventListener('click', e => {
      const key = e.target.closest('[data-key]')?.dataset.key;
      if (!key) return;
      fn(key);
      group.querySelector(`[data-key="${key}"]`)?.focus({preventScroll: true});
    });
  }

  function saved(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function firstLanguage() {
    const wanted = [new URLSearchParams(location.search).get('lang'), saved(KEY), ...navigator.languages.map(l => l.slice(0, 2))];
    return wanted.find(code => Object.hasOwn(I18N, code ?? '')) ?? (I18N[SITE.language] ? SITE.language : Object.keys(I18N)[0]);
  }
  // The vehicle that the address points to, as in #vehicle-ed250.
  const linked = () => typeof VEHICLES === 'undefined' ? undefined : VEHICLES.find(v => location.hash === `#vehicle-${v.id}`);
  // A link to a vehicle or a section of one country opens that country.
  function firstCountry() {
    const wanted = [linked() && homeOf(linked()), document.getElementById(location.hash.slice(1))?.dataset.country, new URLSearchParams(location.search).get('country'), saved(PLACE)];
    return wanted.find(code => Object.hasOwn(SITE.countries, code ?? '')) ?? Object.keys(SITE.countries)[0];
  }
  function keep(key, value) { try { localStorage.setItem(key, value); } catch { /* storage is off: the choice lasts for this visit */ } }
  // A section that cannot be drawn says so and leaves the rest of the page alone.
  function report(id, broken) {
    const section = document.getElementById(id);
    if (!section) return;
    section.querySelector(':scope>.trouble')?.remove();
    section.classList.toggle('broken', broken);
    if (broken) section.insertAdjacentHTML('beforeend', `<p class="trouble">${t('trouble')}</p>`);
  }
  function redraw() {
    document.documentElement.lang = lang;
    for (const {id, draw} of views) {
      try { draw(); report(id, false); } catch (error) { console.error(error); report(id, true); }
    }
    // A section without a view has lost its script.
    needed.filter(id => !views.some(view => view.id === id)).forEach(id => report(id, true));
  }
  // Changes the address without loading anything. Browsers may refuse this for a page opened from disk.
  function address(url, how = 'replaceState', state = history.state) { try { history[how](state, '', url); } catch { /* the page works without it */ } }
  // Keeps a language or country named in the address in step with the choice, and drops a link to the other country, so that a reload shows the same page.
  function follow(key, code) {
    const url = new URL(location.href), target = document.getElementById(url.hash.slice(1));
    if (url.searchParams.has(key)) url.searchParams.set(key, code);
    if (target && !local(target.dataset) && target.dataset.country) url.hash = '';
    address(url);
  }
  // The second tap of a double tap lands on whatever the first one brought under the finger. since is when that happened.
  const doubled = since => performance.now() - since < 500;
  // An arrow pressed with Alt, Ctrl or Cmd belongs to the browser, for example to go back.
  const plainKey = e => !e.altKey && !e.ctrlKey && !e.metaKey;
  function setLanguage(code) { lang = code; keep(KEY, code); follow('lang', code); redraw(); }
  // A link that opens a country is not a choice to remember, so it passes remember = false.
  function setCountry(code, remember = true) { country = code; if (remember) keep(PLACE, code); follow('country', code); redraw(); }

  return {
    $: id => document.getElementById(id),
    still: matchMedia('(prefers-reduced-motion: reduce)'),
    view: (id, draw) => views.push({id, draw}),
    // ids: the sections that must have a view.
    start: ids => { needed = ids; lang = firstLanguage(); country = firstCountry(); follow('country', country); redraw(); document.documentElement.dataset.ready = ''; },
    get language() { return lang; },
    get country() { return country; },
    LINKS, UNITS, saved, keep, setLanguage, setCountry, linked, homeOf, address, local, t, number, measure, bar, duration, plain, date, city, vehicles, vehicle, photo, label, link, licence, credit, exhibit, choices, onChoice, doubled, plainKey
  };
})();
