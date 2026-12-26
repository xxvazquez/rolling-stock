// The register of vehicles and the dossier that opens from each card.
{
const {$, t, number, measure, plain} = App;
const box = $('dossier');
const longest = Math.max(...VEHICLES.map(v => v.len ?? 0));
const bar = len => `<i class="bar" style="--part:${len / longest * 100}%"></i>`;
let kind = 'all', country = 'all', shown = [], open = '';

function cards() {
  const query = plain($('find').value.trim()), all = App.vehicles();
  shown = all.filter(v => (kind === 'all' || v.kind === kind) && (country === 'all' || (v.country ?? 'pl') === country) && plain([v.name, v.maker, v.where, v.years].join(' ')).includes(query));
  $('kinds').innerHTML = App.choices(t('kinds'), kind);
  $('countries').innerHTML = App.choices(t('register.countries'), country);
  $('count').textContent = shown.length ? t('register.count', {n: shown.length, all: all.length}) : t('register.none');
  $('cards').innerHTML = shown.map(v => `<button type="button" class="card ${v.kind}" data-dossier="${v.id}"><div class="top"><span>${t(`kind.${v.kind}`)}</span><span>${v.y}</span></div>
    <div class="pic">${App.photo(v.photos[0])}</div><div class="stub"><h3>${v.name}</h3><span>${v.where}</span>${v.len ? `<span class="length">${t('dossier.len')}: ${measure(v.len, 'm')}${bar(v.len)}</span>` : ''}</div></button>`).join('');
}

const UNITS = {speed: 'km/h', len: 'm', power: 'kW', seats: '', total: '', built: ''};
function figure(key, v) {
  if (!v[key]) return '';
  const note = key === 'built' && v.builtNote ? `<dd class="note">${v.builtNote}</dd>` : '';
  return `<div><dt>${t(`dossier.${key}`)}</dt><dd>${number(v[key])}${UNITS[key] && ` <small>${UNITS[key]}</small>`}</dd>${note}</div>`;
}
const picture = (key, name) => `<figure>${App.photo(key, name, false)}<figcaption>${App.credit(key)}</figcaption></figure>`;
function dossier(id) {
  const v = App.vehicle(id), figures = Object.keys(UNITS).map(key => figure(key, v)).join('');
  open = id;
  $('dbody').innerHTML = `<div class="dgrid"><div>${v.photos.map(key => picture(key, v.name)).join('')}</div>
    <div class="dtext"><h2 id="dname">${v.name}</h2><p class="kind">${[v.years, v.maker, v.where].filter(Boolean).join('. ')}</p><p>${v.lead}</p><ul>${v.facts.map(f => `<li>${f}</li>`).join('')}</ul></div></div>
    ${figures && `<dl>${figures}</dl>`}
    ${v.len ? `<div class="scale"><p>${v.name}, ${measure(v.len, 'm')}</p>${bar(v.len)}<p>${t('dossier.platform')}, ${measure(SITE.platform, 'm')}</p>${bar(SITE.platform)}</div>` : ''}
    <div class="nav"><button type="button" data-go="-1">${t('dossier.earlier')}</button><button type="button" data-go="0">${t('dossier.close')}</button><button type="button" data-go="1">${t('dossier.later')}</button></div>`;
  if (!box.open) box.showModal();
  box.scrollTop = 0;
}
function move(step) {
  const list = shown.some(v => v.id === open) ? shown : App.vehicles();
  dossier(list[(list.findIndex(v => v.id === open) + step + list.length) % list.length].id);
  box.querySelector(`[data-go="${step}"]`).focus({preventScroll: true});
}

App.onChoice($('kinds'), key => { kind = key; cards(); });
App.onChoice($('countries'), key => { country = key; cards(); });
$('find').addEventListener('input', cards);
// Any button with data-dossier opens a dossier, here, in the gallery or in the quiz.
document.addEventListener('click', e => { const b = e.target.closest('[data-dossier]'); if (b) dossier(b.dataset.dossier); });
box.addEventListener('click', e => {
  const step = e.target.closest('[data-go]')?.dataset.go;
  if (e.target === box || step === '0') box.close();
  else if (step) move(+step);
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});
App.view(cards);
}
