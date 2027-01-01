// Fixed page text, navigation, language switch, about and footer. Runs last and starts the page.
{
const {$, t, link, LINKS} = App;
const regions = SITE.regions.map(r => r.id);
// The menu names groups of neighbouring sections; the footer lists every section.
const MENU = {maps: [...regions, 'nights', 'stations'], works: ['works'], register: ['register', 'inside', 'compare'], games: ['race', 'journey', 'quiz'], history: ['films', 'chronicle']};
const sections = [...Object.values(MENU).flat(), 'about'];
const shown = ids => ids.filter(id => $(id) && !$(id).hidden);
// Named in the privacy text in place of its {marks}.
const PRIVACY = {
  github: link('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'GitHub'),
  google: link(LINKS.google, 'Google'),
  uodo: link('https://uodo.gov.pl/', 'UODO')
};
let current = '';
// Marks the group being read in the menu and brings its link into view.
function mark() {
  const nav = document.querySelector('.menu nav');
  nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const here = nav.querySelector(`[data-group="${Object.keys(MENU).find(key => MENU[key].includes(current))}"]`);
  if (!here) return;
  here.setAttribute('aria-current', 'true');
  nav.scrollTo({left: here.offsetLeft - nav.offsetLeft - (nav.clientWidth - here.offsetWidth) / 2});
}

App.view(null, () => {
  document.title = t('pageTitle');
  // data-t fills the text of an element; data-t-placeholder, data-t-alt, data-t-title and data-t-aria-label fill an attribute.
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const name of ['placeholder', 'alt', 'title', 'aria-label'])
    for (const el of document.querySelectorAll(`[data-t-${name}]`)) el.setAttribute(name, t(el.getAttribute(`data-t-${name}`)));
  for (const el of document.querySelectorAll('[data-country]')) el.hidden = !App.local(el.dataset);
  document.querySelector('.menu nav').innerHTML = Object.entries(MENU).filter(([, ids]) => shown(ids).length).map(([key, ids]) => `<a href="#${shown(ids)[0]}" data-group="${key}">${t(`menu.${key}`)}</a>`).join('');
  $('contents').innerHTML = shown(sections).map(id => `<li>${link(`#${id}`, t(`${regions.includes(id) ? 'regions.' : ''}${id}.nav`))}</li>`).join('');
  document.querySelector('.countries').innerHTML = App.choices(t('countries'), App.country);
  for (const el of document.querySelectorAll('[data-link]')) el.innerHTML = link(LINKS[el.dataset.link], t(`footer.${el.dataset.link}`));
  for (const group of document.querySelectorAll('.languages')) {
    group.innerHTML = App.choices(Object.fromEntries(Object.entries(I18N).map(([code, words]) => [code, words.label])), App.language);
    for (const b of group.children) b.lang = b.dataset.key;
  }
  // The menu has room for the codes only; the footer spells the languages out.
  for (const b of document.querySelectorAll('.menu .languages button')) {
    b.setAttribute('aria-label', `${b.dataset.key.toUpperCase()}, ${b.textContent}`);
    b.textContent = b.dataset.key.toUpperCase();
  }
  mark();
  $('about-text').innerHTML = t('about.text').map(p => `<p>${p}</p>`).join('');
  $('sources').innerHTML = t('about.sources', {list: link(LINKS.sources, t('about.sourcesList'))});
  $('privacy-text').innerHTML = Object.keys(t('about.privacy')).map(key => `<p>${t(`about.privacy.${key}`, {owner: SITE.owner, ...PRIVACY, issues: link(LINKS.mistake, t('footer.mistake'))})}</p>`).join('');
  $('rights').textContent = t('footer.rights', {year: SITE.year, owner: SITE.owner});
});
App.view(null, () => {
  const {photo, at} = SITE.countries[App.country].cover, cover = $('cover');
  if (!cover.src.endsWith(`/${photo}.jpg`)) cover.src = `photos/${photo}.jpg`;
  Object.assign(cover, {width: CREDITS[photo].w, height: CREDITS[photo].h, alt: t(`cover.${App.country}.alt`)});
  cover.style.setProperty('--at', at);
  $('cover-caption').textContent = t(`cover.${App.country}.caption`);
});
App.view('credits', () => {
  $('credits').innerHTML = Object.values(CREDITS).map(c => `<li>${link(c.page, c.title.replace(/\.\w+$/, ''))}, ${c.by}, ${App.licence(c)}</li>`).join('');
});
// Texts differ in length, so the section being read is put back where it was on the screen.
// If the other country lacks that section, the first one of its group takes its place.
function hold(change) {
  const id = current, top = () => $(id)?.getBoundingClientRect().top ?? 0, before = top();
  change();
  if ($(id)?.hidden) $(shown(Object.values(MENU).find(ids => ids.includes(id)))[0]).scrollIntoView({behavior: 'instant'});
  else scrollBy({top: top() - before, behavior: 'instant'});
}
document.querySelectorAll('.languages').forEach(group => App.onChoice(group, code => hold(() => App.setLanguage(code))));
App.onChoice(document.querySelector('.countries'), code => { if (code !== App.country) hold(() => App.setCountry(code)); });

// The button back to the top shows between the cover and the footer, and only while scrolling up, so that it does not cover what is being read.
const ends = new Set();
const watch = new IntersectionObserver(seen => {
  for (const {target, isIntersecting} of seen) ends[isIntersecting ? 'add' : 'delete'](target);
  if (ends.size) $('up').hidden = true;
});
let before = scrollY;
addEventListener('scroll', () => {
  if (Math.abs(scrollY - before) < 8) return;
  $('up').hidden = ends.size > 0 || scrollY > before;
  before = scrollY;
}, {passive: true});
document.querySelectorAll('.cover, .foot').forEach(el => watch.observe(el));

App.start([...sections.filter(id => id !== 'about'), 'maps', 'numbers']);
const reading = new IntersectionObserver(seen => {
  for (const {target, isIntersecting} of seen) if (isIntersecting) current = target.id; else if (current === target.id) current = '';
  mark();
}, {rootMargin: '-30% 0px -70%'});
sections.filter($).forEach(id => reading.observe($(id)));
// The map sections are drawn by script, so a link straight to a section has to be followed again.
function follow() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.hidden && target.dataset.country) App.setCountry(target.dataset.country, false);
  target?.scrollIntoView({behavior: 'instant'});
}
if (location.hash) follow();
addEventListener('hashchange', () => { if (document.getElementById(location.hash.slice(1))?.hidden) follow(); });
}
