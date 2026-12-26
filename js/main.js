// Fixed page text, navigation, language switch, about and footer. Runs last and starts the page.
{
const {$, t} = App;
const regions = SITE.regions.map(r => r.id);
const sections = ['works', ...regions, 'journey', 'stations', 'race', 'register', 'inside', 'films', 'quiz', 'chronicle', 'about'];
const LINKS = {
  code: SITE.repo, mistake: `${SITE.repo}/issues`, licence: `${SITE.repo}/blob/main/LICENSE`, credits: `${SITE.repo}/blob/main/CREDITS.md`,
  osm: 'https://www.openstreetmap.org/copyright', earth: 'https://www.naturalearthdata.com/', commons: 'https://commons.wikimedia.org/'
};
let current = '';
// Marks the section being read in the menu and brings its link into view.
function mark() {
  const nav = document.querySelector('[data-nav]');
  nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const here = current && nav.querySelector(`[href="#${current}"]`);
  if (!here) return;
  here.setAttribute('aria-current', 'true');
  nav.scrollTo({left: here.offsetLeft - nav.offsetLeft - (nav.clientWidth - here.offsetWidth) / 2});
}
const link = (href, text) => `<a href="${href}">${text}</a>`;

App.view(() => {
  document.title = t('title');
  // data-t fills the text of an element; data-t-placeholder, data-t-alt, data-t-title and data-t-aria-label fill an attribute.
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const name of ['placeholder', 'alt', 'title', 'aria-label'])
    for (const el of document.querySelectorAll(`[data-t-${name}]`)) el.setAttribute(name, t(el.getAttribute(`data-t-${name}`)));
  for (const nav of document.querySelectorAll('[data-nav]'))
    nav.innerHTML = sections.map(id => link(`#${id}`, t(`${regions.includes(id) ? 'regions.' : ''}${id}.nav`))).join('');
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
  $('rights').textContent = t('footer.rights', {year: SITE.year, owner: SITE.owner});
});
// Texts differ in length, so the section being read is put back where it was on the screen.
document.querySelectorAll('.languages').forEach(group => App.onChoice(group, code => {
  const top = () => $(current)?.getBoundingClientRect().top ?? 0, before = top();
  App.setLanguage(code);
  scrollBy({top: top() - before, behavior: 'instant'});
}));
$('credits').innerHTML = Object.values(CREDITS).map(c => `<li>${link(c.page, c.title.replace(/\.\w+$/, ''))}, ${c.by}, ${c.licurl ? link(c.licurl, c.lic) : c.lic}</li>`).join('');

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

App.start();
const reading = new IntersectionObserver(seen => {
  for (const {target, isIntersecting} of seen) if (isIntersecting) current = target.id; else if (current === target.id) current = '';
  mark();
}, {rootMargin: '-30% 0px -70%'});
sections.forEach(id => reading.observe($(id)));
// The map sections are drawn by script, so a link straight to a section has to be followed again.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
