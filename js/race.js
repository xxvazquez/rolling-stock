// The race: chosen vehicles cover SITE.race.km at top speed.
{
const {$, t, number, still} = App;
const {km, most, starters} = SITE.race;
const RUN = 2600; // milliseconds the fastest vehicle in the register needs to finish
const fastest = Math.max(...VEHICLES.map(v => v.speed ?? 0));
const runners = new Set(starters);
let frame = 0;

function time(speed) {
  const total = Math.round(km / speed * 60), h = Math.floor(total / 60), m = total % 60;
  return h ? t('race.hours', {h, m: String(m).padStart(2, '0')}) : t('race.minutes', {m});
}
const place = progress => { for (const lane of $('lanes').children) lane.style.setProperty('--p', Math.min(1, progress * lane.dataset.speed / fastest)); };
function lanes() {
  cancelAnimationFrame(frame);
  const chosen = [...runners].map(App.vehicle).sort((a, b) => a.speed - b.speed);
  $('lanes').innerHTML = chosen.map(v => `<li data-speed="${v.speed}"><div class="track"><div class="runner">${App.photo(v.photos[0])}</div></div>
    <p><b>${v.name}</b><span>${number(v.speed)} km/h</span><span>${time(v.speed)}</span><button type="button" data-id="${v.id}" aria-label="${t('race.remove', {name: v.name})}">×</button></p></li>`).join('');
  $('entrant').innerHTML = `<option value="">${t('race.add')}</option>${App.vehicles().filter(v => v.speed && !runners.has(v.id)).map(v => `<option value="${v.id}">${v.name}, ${number(v.speed)} km/h</option>`).join('')}`;
  $('entrant').disabled = runners.size >= most;
  place(1);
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
  if (id && runners.size > 1) { runners.delete(id); lanes(); }
});
App.view(() => { $('race-intro').textContent = t('race.intro', {km}); lanes(); });
}
