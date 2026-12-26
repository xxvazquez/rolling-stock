// Fixed page text, navigation, language switch, about and footer. Runs last and starts the page.
{
const {$, t} = App;
const regions = SITE.regions.map(r => r.id);
const sections = ['works', ...regions, 'journey', 'stations', 'race', 'register', 'inside', 'films', 'quiz', 'chronicle', 'about'];
const LINKS = {
  code: SITE.repo, mistake: `${SITE.repo}/issues`, licence: `${SITE.repo}/blob/main/LICENSE`, credits: `${SITE.repo}/blob/main/CREDITS.md`,
  osm: 'https://www.openstreetmap.org/copyright', earth: 'https://www.naturalearthdata.com/', commons: 'https://commons.wikimedia.org/'
};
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
  $('about-text').innerHTML = t('about.text').map(p => `<p>${p}</p>`).join('');
  $('rights').textContent = t('footer.rights', {year: SITE.year, owner: SITE.owner});
});
document.querySelectorAll('.languages').forEach(group => App.onChoice(group, App.setLanguage));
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
// The map sections are drawn by script, so a link straight to a section has to be followed again.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
