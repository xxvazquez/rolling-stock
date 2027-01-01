// The route game: cross Poland leg by leg in a chosen year and try to match the fastest way.
{
const {$, t, measure, bar, duration: time, still} = App;
const {change, border, timetable, years, cities, ways} = JOURNEY;
const {w, h, land, rivers, cities: places} = MAPS.poland;
const at = Object.fromEntries(places.map(([name, x, y]) => [name, {x, y}]));
const ends = Object.keys(cities).filter(name => !cities[name].stop);
let {year, from, to} = JOURNEY.start;
let trip = []; // legs taken so far
let moved = -Infinity; // when the last one was taken or undone

const name = App.city;
const zone = (city, y) => Object.keys(years[y].zones).find(key => years[y].zones[key].includes(city));

const rough = hours => Math.round(hours * 12) * 5; // an estimate, so to the nearest five minutes

// The one way to travel a road or line in a year, or nothing if there was none.
function link(way, y) {
  const mode = way.rail && y >= way.from ? 'train' : 'coach', speed = years[y][mode], printed = way.times?.[y];
  const km = mode === 'train' ? way.km?.[y] ?? way.rail : way.coach;
  if (mode === 'coach' && !(speed && km && y < (way.until ?? way.from))) return;
  return {mode, km, printed: Boolean(printed), ride: printed ?? rough(km / speed)};
}
// Legs out of a city, with the minutes each adds after arriving by the given mode.
function legs(city, y, arrived) {
  return ways.filter(way => way.ends.includes(city)).flatMap(way => {
    const found = link(way, y);
    if (!found) return [];
    const next = way.ends.find(end => end !== city);
    const crossing = zone(city, y) !== zone(next, y), changing = Boolean(arrived) && arrived !== found.mode;
    return [{...found, from: city, to: next, crossing, changing, minutes: found.ride + (crossing && !found.printed ? border : 0) + (changing ? change : 0)}];
  });
}
// The fastest route. How you arrive matters, because changing between coach and train takes time.
function fastest(start, goal, y) {
  const open = [{city: start, total: 0, path: []}], closed = new Set();
  while (open.length) {
    open.sort((a, b) => a.total - b.total);
    const {city, mode, total, path} = open.shift(), key = `${city} ${mode}`;
    if (city === goal) return {total, path};
    if (closed.has(key)) continue;
    closed.add(key);
    for (const leg of legs(city, y, mode)) open.push({city: leg.to, mode: leg.mode, total: total + leg.minutes, path: [...path, leg]});
  }
}

const here = () => trip.at(-1)?.to ?? from;
const choices = () => legs(here(), year, trip.at(-1)?.mode).sort((a, b) => a.minutes - b.minutes);
const spent = () => trip.reduce((sum, leg) => sum + leg.minutes, 0);
const route = path => [path[0].from, ...path.map(leg => leg.to)].map(name).join(' → ');

const path = ({from: a, to: b}) => `M${at[a].x} ${at[a].y}L${at[b].x} ${at[b].y}`;
function map(options, best) {
  const known = ways.flatMap(way => { const found = link(way, year); return found ? [{...found, from: way.ends[0], to: way.ends[1]}] : []; });
  const served = new Set(known.flatMap(way => [way.from, way.to]));
  const dot = city => {
    const i = options.findIndex(leg => leg.to === city);
    const role = city === here() ? 'here' : city === to ? 'goal' : '';
    // The list beside the map offers the same choices to the keyboard, so the dots are for pointers only.
    return `<g class="stop ${role} ${i < 0 ? '' : 'can'}"${i < 0 ? '' : ` data-leg="${i}"`}><circle cx="${at[city].x}" cy="${at[city].y}" r="26" fill="transparent"/><circle class="dot" cx="${at[city].x}" cy="${at[city].y}" r="${role ? 13 : 9}"/>${App.label(name(city), at[city].x, at[city].y, cities[city], 16)}</g>`;
  };
  $('journey-map').innerHTML = `<clipPath id="clip-journey"><path d="${land}"/></clipPath><path class="land" d="${land}"/>
    <g clip-path="url(#clip-journey)"><path class="river" stroke-width="5" d="${rivers}"/></g>
    ${known.map(way => `<path class="way ${way.mode}" d="${path(way)}"/>`).join('')}
    ${best.map(leg => `<path class="best" d="${path(leg)}"/>`).join('')}
    ${trip.map(leg => `<path class="ridden ${leg.mode}" d="${path(leg)}"/>`).join('')}
    ${Object.keys(cities).filter(city => served.has(city)).map(dot).join('')}
    <circle class="me" cx="${at[here()].x}" cy="${at[here()].y}" r="8"/>`;
}

function option(leg, i) {
  const partly = ways.some(way => way.times?.[year]); // where every time is an estimate, the note says so once
  const extras = [partly && !leg.printed && t('journey.estimate'), leg.changing && t('journey.changing'), leg.crossing && t('journey.crossing', {zone: t(`journey.zones.${zone(leg.to, year)}`)})].filter(Boolean);
  return `<button type="button" class="${leg.to === to ? 'goal' : ''}" data-leg="${i}"><b>${name(leg.to)}</b><span>${time(leg.minutes)}</span><small>${[t(`journey.modes.${leg.mode}`), measure(leg.km, 'km'), ...extras].join(' · ')}</small></button>`;
}
function result(best) {
  const total = spent(), rank = total <= best.total ? 'first' : total <= best.total * 1.2 ? 'close' : 'long';
  const all = Object.keys(years).map(y => [+y, fastest(from, to, +y).total]), most = Math.max(...all.map(([, minutes]) => minutes));
  return `<p>${t(`journey.ranks.${rank}`, {time: time(total - best.total)})}</p>
    ${rank === 'first' ? '' : `<p>${t('journey.best', {route: route(best.path), time: time(best.total)})}</p>`}
    <h4>${t('journey.compare')}</h4>
    <ol class="ages">${all.map(([y, minutes]) => `<li class="${y === year ? 'new' : ''}"><b>${y}</b><span>${time(minutes)}</span>${bar(minutes, most)}</li>`).join('')}</ol>`;
}
function draw(focus) {
  const done = here() === to, best = done ? fastest(from, to, year) : null;
  const options = done ? [] : choices();
  const engine = years[year].engine && App.vehicle(years[year].engine);
  const list = (chosen, other) => ends.filter(city => city !== other).sort((a, b) => name(a).localeCompare(name(b), App.language)).map(city => `<option value="${city}"${city === chosen ? ' selected' : ''}>${name(city)}</option>`).join('');
  $('journey-from').innerHTML = list(from, to);
  $('journey-to').innerHTML = list(to, from);
  $('journey-years').innerHTML = App.choices(Object.fromEntries(Object.keys(years).map(y => [y, y])), String(year));
  $('journey-era').textContent = t(`journey.eras.${year}`);
  $('journey-engine').innerHTML = engine ? `${t('journey.engine')} <button type="button" class="way-in" data-dossier="${engine.id}">${engine.name}</button>` : '';
  $('journey-time').textContent = time(spent());
  $('journey-panel').innerHTML = `<h3 id="journey-now" tabindex="-1">${t(done ? 'journey.arrived' : trip.length ? 'journey.at' : 'journey.begin', {city: name(here()), goal: name(to)})}</h3>
    ${trip.length ? `<p class="log">${route(trip)}</p>` : ''}
    ${done ? result(best) : `<div class="legs">${options.map(option).join('')}</div>`}
    <div class="after">${trip.length ? `${done ? '' : `<button type="button" class="act" data-do="back">${t('journey.back')}</button>`}<button type="button" class="act" data-do="again">${t('journey.again')}</button>` : ''}</div>`;
  map(options, best && best.total < spent() ? best.path : []);
  if (focus) $('journey-now').focus({preventScroll: true});
}
function begin(settings = {}) {
  ({year, from, to} = {year, from, to, ...settings});
  trip = [];
  draw();
}
function travel(i) {
  const leg = choices()[i];
  trip.push(leg);
  draw(true);
  if (still.matches) return;
  const a = at[leg.from], b = at[leg.to];
  $('journey-map').querySelector('.me').animate([{transform: `translate(${a.x - b.x}px,${a.y - b.y}px)`}, {transform: 'none'}], {duration: 700, easing: 'ease-in-out'});
}
// A random trip that takes at least three legs, so there is something to work out.
function surprise() {
  const trips = ends.flatMap(a => ends.filter(b => a !== b && !(a === from && b === to) && fastest(a, b, year).path.length >= 3).map(b => [a, b]));
  const [a, b] = trips[Math.floor(Math.random() * trips.length)];
  begin({from: a, to: b});
}

$('journey').addEventListener('click', e => {
  const leg = e.target.closest('[data-leg]'), action = e.target.closest('[data-do]')?.dataset.do;
  if ((leg || action === 'back') && App.doubled(moved)) return;
  if (leg || action === 'back') moved = performance.now();
  if (leg) travel(+leg.dataset.leg);
  else if (action === 'back') { trip.pop(); draw(true); }
  else if (action === 'again') { begin(); $('journey-now').focus({preventScroll: true}); }
  else if (action === 'surprise') surprise();
});
$('journey-from').addEventListener('change', e => begin({from: e.target.value}));
$('journey-to').addEventListener('change', e => begin({to: e.target.value}));
App.onChoice($('journey-years'), key => begin({year: +key}));
App.view('journey', () => {
  $('journey-map').setAttribute('viewBox', `0 0 ${w} ${h}`);
  $('journey-map').closest('.mapwrap').style.setProperty('--ratio', w / h);
  $('journey-note').innerHTML = t('journey.note', {change: time(change), border: time(border), timetable: App.link(timetable, 'PKP PLK')});
  draw();
});
}
