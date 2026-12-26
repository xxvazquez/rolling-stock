// Shared helpers: language, text, vehicles and photos. Views register with App.view and redraw on a language change.
const App = (() => {
  const KEY = 'wagonarium-language';
  const views = [];
  const merged = {};
  let lang;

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
  const date = iso => new Date(`${iso}T12:00`).toLocaleDateString(I18N[lang].locale, {day: 'numeric', month: 'long', year: 'numeric'});

  // Figures from data/vehicles.js joined with the words of the current language.
  const vehicles = () => merged[lang] ??= VEHICLES.map(v => ({...v, ...I18N[SITE.language].vehicles[v.id], ...I18N[lang].vehicles[v.id]})).sort((a, b) => a.y - b.y);
  const vehicle = id => vehicles().find(v => v.id === id);

  const photo = (key, alt = '', lazy = true) => `<img src="photos/${key}.jpg" width="${CREDITS[key].w}" height="${CREDITS[key].h}" alt="${alt}"${lazy ? ' loading="lazy"' : ''}>`;
  // The author of a photo and the licence, linked to its page.
  const credit = (key, label = 'dossier.photo') => `${t(label)}: ${CREDITS[key].by}, <a href="${CREDITS[key].page}">${CREDITS[key].lic}</a>`;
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

  function saved() { try { return localStorage.getItem(KEY); } catch { return null; } }
  function firstLanguage() {
    const wanted = [new URLSearchParams(location.search).get('lang'), saved(), ...navigator.languages.map(l => l.slice(0, 2))];
    return wanted.find(code => Object.hasOwn(I18N, code ?? '')) ?? SITE.language;
  }
  function setLanguage(code, keep = true) {
    lang = code;
    if (keep) try { localStorage.setItem(KEY, code); } catch { /* storage is off: the choice lasts for this visit */ }
    document.documentElement.lang = code;
    views.forEach(draw => draw());
  }

  return {
    $: id => document.getElementById(id),
    still: matchMedia('(prefers-reduced-motion: reduce)'),
    view: draw => views.push(draw),
    start: () => setLanguage(firstLanguage(), false),
    get language() { return lang; },
    setLanguage, t, number, measure, duration, plain, date, vehicles, vehicle, photo, credit, exhibit, choices, onChoice
  };
})();
