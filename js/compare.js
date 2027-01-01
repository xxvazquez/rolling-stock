// Two vehicles side by side: lengths to one scale, then every figure known for either.
{
const {$, t, number, measure, bar, UNITS} = App;
const pairs = Object.fromEntries(Object.entries(SITE.countries).map(([code, {pair}]) => [code, [...pair]]));
const fields = [$('pair-first'), $('pair-second')];
const sized = () => App.vehicles().filter(v => v.len);

function ratio([a, b]) {
  const [long, short] = a.len < b.len ? [b, a] : [a, b], times = Math.round(long.len / short.len * 10) / 10;
  return times > 1 ? t('compare.ratio', {long: long.name, short: short.name, n: number(times)}) : t('compare.same');
}
function row(key, two) {
  const most = Math.max(...two.map(v => v[key] ?? 0));
  if (!most) return '';
  const cell = v => `<td>${v[key] ? `<b>${UNITS[key] ? measure(v[key], UNITS[key]) : number(v[key])}</b>${bar(v[key], most)}` : `<span class="small">${t('compare.unknown')}</span>`}</td>`;
  return `<tr><th scope="row">${t(`dossier.${key}`)}</th>${two.map(cell).join('')}</tr>`;
}
function draw() {
  const pair = pairs[App.country], two = pair.map(App.vehicle), longest = Math.max(...two.map(v => v.len));
  fields.forEach((field, i) => {
    field.innerHTML = sized().filter(v => v.id !== pair[1 - i]).map(v => `<option value="${v.id}">${v.name}, ${measure(v.len, 'm')}</option>`).join('');
    field.value = pair[i];
  });
  $('pair-ratio').textContent = ratio(two);
  $('pair-scale').innerHTML = two.map(v => `<p>${v.name}, ${measure(v.len, 'm')}</p>${bar(v.len, longest)}`).join('');
  $('pair-figures').innerHTML = `<thead><tr><td></td>${two.map(v => `<th scope="col">${App.photo(v.photos[0])}<button type="button" class="way-in" data-dossier="${v.id}">${v.name}</button><span class="small">${t(`kind.${v.kind}`)}, ${v.y}</span></th>`).join('')}</tr></thead>
    <tbody>${Object.keys(UNITS).filter(key => key !== 'len').map(key => row(key, two)).join('')}</tbody>`;
}
fields.forEach((field, i) => field.addEventListener('change', () => { pairs[App.country][i] = field.value; draw(); }));
$('pair-random').addEventListener('click', () => {
  const pair = pairs[App.country], rest = sized().map(v => v.id).filter(id => !pair.includes(id));
  pairs[App.country] = pair.map(() => rest.splice(Math.floor(Math.random() * rest.length), 1)[0]);
  draw();
});
App.view('compare', draw);
}
