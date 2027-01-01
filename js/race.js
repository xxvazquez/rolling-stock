// The race: chosen vehicles cover SITE.race.km at top speed.
{
const {$, t, measure, duration, still} = App;
const {km, most} = SITE.race;
const RUN = 2600; // milliseconds the fastest vehicle in the race needs to finish
const fields = Object.fromEntries(Object.entries(SITE.countries).map(([code, {starters}]) => [code, new Set(starters)]));
let runners, fastest, frame = 0, removed = -Infinity; // removed: when the last vehicle left

const place = progress => { for (const lane of $('lanes').children) lane.style.setProperty('--p', Math.min(1, progress * lane.dataset.speed / fastest)); };
function lanes() {
  cancelAnimationFrame(frame);
  runners = fields[App.country];
  const chosen = [...runners].map(App.vehicle).sort((a, b) => a.speed - b.speed);
  fastest = chosen.at(-1).speed;
  $('lanes').innerHTML = chosen.map(v => `<li data-speed="${v.speed}"><div class="track"><div class="runner">${App.photo(v.photos[0])}</div></div>
    <p><b>${v.name}</b><span>${measure(v.speed, 'km/h')}</span><span>${duration(Math.round(km / v.speed * 60))}</span><button type="button" data-id="${v.id}"${runners.size > 1 ? '' : ' disabled'} aria-label="${t('race.remove', {name: v.name})}">×</button></p></li>`).join('');
  $('entrant').innerHTML = `<option value="">${t('race.add')}</option>${App.vehicles().filter(v => v.speed && !runners.has(v.id)).map(v => `<option value="${v.id}">${v.name}, ${measure(v.speed, 'km/h')}</option>`).join('')}`;
  $('entrant').disabled = runners.size >= most;
  place(0);
}
function run() {
  cancelAnimationFrame(frame);
  if (still.matches) return place(1);
  const start = performance.now(), slowest = Math.min(...[...$('lanes').children].map(lane => +lane.dataset.speed));
  const step = now => {
    const progress = (now - start) / RUN;
    place(progress);
    if (progress < fastest / slowest) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
}
$('go').addEventListener('click', run);
$('entrant').addEventListener('change', e => { if (e.target.value) { runners.add(e.target.value); lanes(); } });
$('lanes').addEventListener('click', e => {
  const id = e.target.closest('button')?.dataset.id;
  if (id && !App.doubled(removed)) { removed = performance.now(); runners.delete(id); lanes(); $('entrant').focus({preventScroll: true}); }
});
App.view('race', () => { $('race-intro').textContent = t('race.intro', {km}); lanes(); });
}
