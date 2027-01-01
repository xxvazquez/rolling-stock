// The register of vehicles and the dossier that opens from each card.
{
const {$, t, number, measure, bar, plain, UNITS} = App;
const box = $('dossier');
const longest = Math.max(...VEHICLES.map(v => v.len ?? 0));
let kind = 'all', shown = [], open = '';

const squash = text => plain(text).replace(/[^\p{L}\p{N}]/gu, '');
const split = text => plain(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const madeIn = v => (v.from ?? []).map(code => new Intl.DisplayNames([App.language], {type: 'region'}).of(code.toUpperCase())).join(', ');
// Spaces and dashes do not count, so "en 57" finds EN57. Matches in the name, maker, place, years or country of manufacture come first, then vehicles whose kind and description hold every word.
function search(list, query) {
  const words = split(query), whole = squash(query);
  const named = list.filter(v => [v.name, v.maker, v.where, v.years, madeIn(v)].some(text => squash(text ?? '').includes(whole)));
  if (!words.length) return named;
  return [...named, ...list.filter(v => {
    if (named.includes(v)) return false;
    const text = split([t(`kind.${v.kind}`), v.name, v.maker, v.where, v.years, madeIn(v), v.lead, ...v.facts].join(' '));
    return words.every(word => text.some(other => other.startsWith(word)));
  })];
}
function cards() {
  const all = App.vehicles();
  shown = search(all.filter(v => kind === 'all' || v.kind === kind), $('find').value);
  $('kinds').innerHTML = App.choices(t('kinds'), kind);
  $('count').textContent = shown.length ? t('register.count', {n: shown.length, all: all.length}) : t(`register.none.${App.country}`);
  $('cards').innerHTML = shown.map(v => `<button type="button" class="card ${v.kind}" data-dossier="${v.id}"><div class="front"><div class="top"><span>${t(`kind.${v.kind}`)}</span><span>${v.y}</span></div>
    <div class="pic">${App.photo(v.photos[0])}</div></div><div class="stub"><h3>${v.name}</h3><span>${v.where}</span>${v.len ? `<span class="length">${t('dossier.len')}: ${measure(v.len, 'm')}${bar(v.len, longest)}</span>` : ''}</div></button>`).join('');
}

function figure(key, v) {
  if (!v[key]) return '';
  const note = key === 'built' && v.builtNote ? `<dd class="note">${v.builtNote}</dd>` : '';
  return `<div><dt>${t(`dossier.${key}`)}</dt><dd>${number(v[key])}${UNITS[key] && ` <small>${UNITS[key]}</small>`}</dd>${note}</div>`;
}
const picture = (key, name) => `<figure>${App.photo(key, name, false)}<figcaption>${App.credit(key)}</figcaption></figure>`;
let audio = null; // the recording being played
function hush() {
  audio?.pause(); audio = null;
  const button = box.querySelector('[data-sound]');
  if (button) button.textContent = t('dossier.listen');
}
function listen(button) {
  if (audio) return hush();
  const sound = audio = new Audio(`sounds/${button.dataset.sound}.mp3`);
  button.textContent = t('dossier.stop');
  // A missing file is reported twice, by the event and by play(), in either order.
  const fail = () => { if (audio === sound) { hush(); button.nextElementSibling.textContent = t('trouble'); } };
  sound.addEventListener('ended', hush);
  sound.addEventListener('error', fail);
  sound.play().catch(fail);
}
function dossier(id) {
  hush();
  const v = App.vehicle(id), {platform} = SITE.countries[App.homeOf(v)], figures = Object.keys(UNITS).map(key => figure(key, v)).join('');
  // The year of building is added where the years beside it do not show it, because they are years in service.
  const made = v.made && !v.years?.includes(v.made) && t('dossier.made', {y: v.made}), years = [made, v.years].filter(Boolean).join(', ');
  open = id;
  $('dbody').innerHTML = `<div class="dgrid"><div class="dhead"><h2 id="dname" tabindex="-1" autofocus>${v.name}</h2><p class="kind">${[years, v.maker, v.where].filter(Boolean).join('. ')}</p>${v.from ? `<p class="kind">${t('dossier.from')}: ${madeIn(v)}</p>` : ''}</div>
    <div class="dpics">${v.photos.map(key => picture(key, v.name)).join('')}</div>
    <div class="dtext"><p>${v.lead}</p><ul>${v.facts.map(f => `<li>${f}</li>`).join('')}</ul>${v.sound ? `<button type="button" class="act" data-sound="${v.sound}">${t('dossier.listen')}</button><p class="small" aria-live="polite">${v.heard} ${App.credit(v.sound, 'dossier.recording')}</p>` : ''}</div></div>
    ${figures && `<dl>${figures}</dl>`}
    ${v.len ? `<div class="scale"><p>${v.name}, ${measure(v.len, 'm')}</p>${bar(v.len, longest)}<p>${t(`dossier.platform.${App.homeOf(v)}`)}, ${measure(platform, 'm')}</p>${bar(platform, longest)}</div>` : ''}
    <p class="small basis">${v.wiki ? `${t('dossier.wiki')} ` : ''}${App.link(App.LINKS.sources, t('dossier.sources'))}. ${App.link(`${App.LINKS.mistake}/new?title=${encodeURIComponent(`${v.name}: `)}`, t('footer.mistake'))}.</p>
    <div class="nav"><button type="button" class="act" data-go="-1">${t('dossier.earlier')}</button><button type="button" class="act" data-go="0">${t('dossier.close')}</button><button type="button" class="act" data-go="1">${t('dossier.later')}</button></div>`;
  if (!box.open) box.showModal();
  box.scrollTop = 0;
}
// An open dossier has its own address, so it can be shared and the Back button closes it.
const hash = id => `#vehicle-${id}`;
let opener = null, place = 0; // the button that opened the dossier, and how far down the page it was
let shut = -Infinity; // when the last dossier closed
function visit(id) {
  // The second tap of a double tap on Close lands on whatever lies under the dossier.
  if (!box.open && (App.linked() || performance.now() - shut < 500)) return;
  opener = document.activeElement; place = scrollY;
  dossier(id);
  App.address(hash(id), 'pushState', {dossier: true});
}
function follow() {
  const v = App.linked();
  if (!v) return box.close();
  if (!App.local(v)) App.setCountry(App.homeOf(v), false);
  dossier(v.id);
}
box.addEventListener('close', () => {
  hush();
  shut = performance.now();
  if (!App.linked()) return;
  if (history.state?.dossier) history.back();
  else App.address(location.pathname + location.search);
});
addEventListener('popstate', follow);
// Going back to an address that names a section would move the page and the focus there.
addEventListener('hashchange', () => {
  if (!opener || App.linked()) return;
  opener.focus({preventScroll: true});
  scrollTo({top: place, behavior: 'instant'});
  opener = null;
});
document.addEventListener('DOMContentLoaded', () => { if (App.linked()) follow(); });

function move(step) {
  const list = shown.some(v => v.id === open) ? shown : App.vehicles();
  dossier(list[(list.findIndex(v => v.id === open) + step + list.length) % list.length].id);
  App.address(hash(open));
  box.querySelector(`[data-go="${step}"]`).focus({preventScroll: true});
}

App.onChoice($('kinds'), key => { kind = key; cards(); });
$('find').addEventListener('input', cards);
// Any button with data-dossier opens a dossier, here, in the gallery or in the quiz.
document.addEventListener('click', e => { const b = e.target.closest('[data-dossier]'); if (b) visit(b.dataset.dossier); });
box.addEventListener('click', e => {
  const sound = e.target.closest('[data-sound]');
  if (sound) return listen(sound);
  const step = e.target.closest('[data-go]')?.dataset.go;
  // The second click of a double click on a ticket can land beside the dossier it opened.
  if ((e.target === box && e.detail < 2) || step === '0') box.close();
  else if (step) move(+step);
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});
App.view('register', cards);
}
