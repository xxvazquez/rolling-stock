// Warsaw tram numbers: type one and see every tram that wears it or has worn it.
{
const {$, t} = App;
const input = $('tram-number'), {series, look, read, first} = TRAMS;
const has = (s, n) => s.numbers.some(r => Array.isArray(r) ? n >= r[0] && n <= r[1] : n === r);
const all = series.flatMap(s => [...s.numbers.flatMap(r => Array.isArray(r) ? Array.from({length: r[1] - r[0] + 1}, (_, i) => r[0] + i) : r), ...Object.keys(s.kept ?? {}).map(Number)]);

function entry(s, n) {
  const kept = s.kept && n in s.kept, when = [];
  if (has(s, n)) when.push(t(s.to ? 'numbers.past' : 'numbers.now', {from: s.from, to: s.to}));
  if (kept) when.push(t(s.kept[n] ? 'numbers.keptFrom' : 'numbers.kept', {y: s.kept[n]}));
  const v = s.vehicle && App.vehicle(s.vehicle);
  return `<li class="${kept || !s.to ? 'here' : ''}">${v ? App.photo(v.photos[0], v.name) : ''}<div><h4>${s.name}</h4><p>${when.join(' ')}</p></div>${v ? `<button type="button" class="way-in" data-dossier="${v.id}" aria-label="${t('numbers.moreAbout', {name: v.name})}">${t('numbers.more')}</button>` : ''}</li>`;
}
function draw() {
  const typed = input.value.trim(), n = /^\d{1,4}$/.test(typed) ? +typed : 0;
  // Series run from new to old. Trams that still exist come first.
  const found = series.filter(s => has(s, n) || (s.kept && n in s.kept)).sort((a, b) => alive(b, n) - alive(a, n));
  $('tram-found').innerHTML = found.length ? `<ul>${found.map(s => entry(s, n)).join('')}</ul>` : `<p>${t(n ? 'numbers.none' : 'numbers.hint', {n})}</p>`;
  const full = found.find(s => s.tag?.[n])?.tag[n] ?? n;
  $('tram-check').innerHTML = n ? `<a href="${look}${full}">${t('numbers.check', {n: full})}</a>` : '';
}
const alive = (s, n) => !s.to || Boolean(s.kept && n in s.kept);

input.value = first;
input.addEventListener('input', draw);
$('tram-random').addEventListener('click', () => { input.value = all[Math.floor(Math.random() * all.length)]; draw(); });
App.view('numbers', () => { $('tram-source').textContent = t('numbers.source', {date: App.date(read)}); draw(); });
}
