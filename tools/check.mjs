// Checks the scripts and the data before a commit: node tools/check.mjs
// Every script must parse. Languages must have the same keys and placeholders, and every photo, credit, vehicle, event and map line must match up.
import {spawnSync} from 'node:child_process';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = path => readFileSync(root + path, 'utf8');
const page = read('index.html');
const problems = [];
const need = (ok, text) => { if (!ok) problems.push(text); };

// The page loads every script of these folders, and a script that does not parse stops the check here.
const loaded = [...page.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
for (const folder of ['lang', 'data', 'js']) for (const file of readdirSync(root + folder)) need(loaded.includes(`${folder}/${file}`), `${folder}/${file} is not loaded by index.html`);
for (const file of loaded) need(existsSync(root + file), `index.html loads ${file}, which does not exist`);
const parses = (code, file) => { try { new vm.Script(code, {filename: file}); } catch (error) { need(false, `${error.stack.split('\n')[0]}: ${error.message}`); } };
for (const file of loaded.filter(file => existsSync(root + file))) parses(read(file), file);
for (const [, code] of page.matchAll(/<script>([^]*?)<\/script>/g)) parses(code, 'index.html, script in the page');
for (const file of readdirSync(root + 'tools')) {
  const command = file.endsWith('.mjs') ? [process.execPath, '--check', root + 'tools/' + file] : file.endsWith('.py') ? ['python3', '-c', 'import ast, sys; ast.parse(open(sys.argv[1], encoding="utf-8").read(), sys.argv[1])', root + 'tools/' + file] : null;
  if (!command) continue;
  const {status, stderr, error} = spawnSync(command[0], command.slice(1), {encoding: 'utf8'});
  need(status === 0, `tools/${file} does not parse:\n${error?.message ?? stderr.trim()}`);
}
if (problems.length) {
  console.log(problems.join('\n'));
  process.exit(1);
}

const files = loaded.filter(file => /^(?:lang|data)\//.test(file));
const box = vm.createContext({});
vm.runInContext('globalThis.window = globalThis', box);
files.forEach(file => vm.runInContext(read(file), box, {filename: file}));
const {I18N, SITE, VEHICLES, CHRONICLE, CREDITS, INTERIORS, STATIONS, TRAMS, FILMS, NEWSREELS, MAPS, JOURNEY, DRAWINGS, NIGHTS} = vm.runInContext('({I18N, SITE, VEHICLES, CHRONICLE, CREDITS, INTERIORS, STATIONS, TRAMS, FILMS, NEWSREELS, MAPS, JOURNEY, DRAWINGS, NIGHTS})', box);

// Flattens a language into "path: placeholders". City names are optional translations, so they are left out.
function shape(node, path = '', out = new Map()) {
  if (typeof node === 'string') out.set(path, (node.match(/\{\w+\}/g) ?? []).sort().join(' '));
  else for (const [key, value] of Object.entries(node)) if (key !== 'cities') shape(value, `${path}/${key}`, out);
  return out;
}
const base = shape(I18N[SITE.language]);
for (const code of Object.keys(I18N)) {
  const words = shape(I18N[code]);
  for (const [path, marks] of base) need(words.get(path) === marks, `${code}${path}: ${words.has(path) ? 'placeholders differ' : 'missing'}`);
  for (const path of words.keys()) need(base.has(path), `${code}${path}: not in ${SITE.language}`);
}

// A translation gives the same figures. Spanish counts billions in thousands of millions, so 1.5 billion is read as 1500.
const figures = text => (text.replace(/(\d)[.,](\d) (?:billion|miliard)/g, (_, a, b) => `${a}${b}00 `).replace(/(\d)[\s.,](?=\d{3}(?!\d))/g, '$1').match(/\d+(?:[.,:]\d+)?/g) ?? []).map(n => n.replace(',', '.')).sort().join(' ');
// English counts the wheels of a steam engine and the other languages its axles, so 4-6-0 is read as 2-3-0.
const axles = text => text.replace(/\b\d-\d\d?-\d\b/g, wheels => wheels.split('-').map(n => n / 2).join('-'));
function sameFigures(node, other, path) {
  if (typeof node === 'string') need(figures(axles(node)) === figures(other ?? ''), `${path}: the figures differ from ${SITE.language}`);
  else for (const key of Object.keys(node)) sameFigures(node[key], other?.[key], `${path}/${key}`);
}
for (const code of Object.keys(I18N).filter(code => code !== SITE.language)) for (const part of ['vehicles', 'events', 'stations']) sameFigures(I18N[SITE.language][part], I18N[code][part], `${code}/${part}`);

const words = I18N[SITE.language];
// The page's own title and the one shown for shared links stand in index.html, because they are read before any script runs.
for (const tag of [`<title>${words.pageTitle}</title>`, `<meta property="og:title" content="${words.pageTitle}">`]) need(page.includes(tag), `index.html: the title differs from pageTitle in lang/${SITE.language}.js`);
const ids = VEHICLES.map(v => v.id), events = CHRONICLE.map(e => String(e.y));
need(new Set(ids).size === ids.length, 'two vehicles share an id');
need(new Set(events).size === events.length, 'two events share a year');
for (const id of ids) need(words.vehicles[id], `vehicle ${id}: no text`);
for (const id of Object.keys(words.vehicles)) need(ids.includes(id), `vehicle ${id}: text but no figures`);
for (const {id, y, photo, country} of [...VEHICLES, ...CHRONICLE, ...INTERIORS, ...FILMS, ...SITE.regions]) need(!country || SITE.countries[country] || country === 'both', `${id ?? photo ?? y}: country ${country} is not in SITE.countries`);
for (const code of Object.keys(SITE.countries)) need(words.countries[code] && words.cover[code] && words.register.none[code], `country ${code}: no name, cover text or empty-search text`);
for (const id of events) need(words.events[id], `event ${id}: no text`);
for (const id of [...SITE.quiz.skip, ...SITE.quiz.telltale, ...Object.values(SITE.quiz.looks).flat()]) need(ids.includes(id), `quiz: ${id} is not a vehicle`);
for (const id of Object.values(SITE.quiz.stations).flat()) need(STATIONS.some(s => s.id === id), `quiz: ${id} is not a station`);
for (const y of SITE.quiz.events.skip) need(CHRONICLE.some(e => e.y === y), `quiz: ${y} is not in the chronicle`);
for (const [code, {pair}] of Object.entries(SITE.countries)) for (const id of pair) {
  const v = VEHICLES.find(v => v.id === id);
  need(v?.len && (v.country ?? 'pl') === code, `comparison ${code}: ${id} has no length or is from another country`);
}
for (const [code, {starters}] of Object.entries(SITE.countries)) for (const id of starters) {
  const v = VEHICLES.find(v => v.id === id);
  need(v?.speed && (v.country ?? 'pl') === code, `race ${code}: ${id} has no speed or is from another country`);
}

const stops = words.stations.items;
const homes = {};
for (const {id, region, country = 'pl'} of STATIONS) {
  need((homes[region] ??= country) === country, `station ${id}: region ${region} has stations in ${homes[region]} and ${country}`);
  need(stops[id], `station ${id}: no text`);
  need(words.stations.regions[region], `station ${id}: region ${region} has no name`);
}
for (const id of Object.keys(stops)) need(STATIONS.some(s => s.id === id), `station ${id}: text but no entry`);

const rooms = INTERIORS.map(i => i.photo);
for (const {photo, vehicle} of INTERIORS) {
  need(words.inside.captions[photo], `interior ${photo}: no caption`);
  need(!vehicle || ids.includes(vehicle), `interior ${photo}: ${vehicle} is not a vehicle`);
}
for (const key of Object.keys(words.inside.captions)) need(rooms.includes(key), `interior ${key}: caption but no entry`);

for (const [list, texts] of [[FILMS.map(f => f.id), words.films.items], [NEWSREELS.map(n => String(n.y)), words.films.newsreels]]) {
  for (const id of list) need(texts[id], `film ${id}: no text`);
  for (const id of Object.keys(texts)) need(list.includes(id), `film ${id}: text but no entry`);
}

// SOURCES.md repeats each figure and country of a vehicle beside its source, in tables whose first cell starts with the vehicle's id.
const sources = title => {
  const part = read('SOURCES.md').split(/^## /m).find(part => part.startsWith(`${title}\n`)) ?? '';
  need(part, `SOURCES.md has no section called ${title}`);
  return part;
};
const rows = title => sources(title).split('\n').map(line => line.match(/^\| `(\w+)` (.+?) \| (.+?) \| (.+) \|$/)?.slice(1)).filter(Boolean);
const FIGURES = {speed: 'speed', length: 'len', power: 'power', seats: 'seats', capacity: 'total', built: 'built', years: 'years', first: 'made'};
const unofficial = sources('No official source yet'), figureRows = rows('Figures of each vehicle'), countryRows = rows('Country of manufacture');
const noCountry = [...sources('Country of manufacture').matchAll(/^- ((?:`\w+` )+)/gm)].flatMap(([, list]) => list.match(/\w+/g));
const countryName = new Intl.DisplayNames(['en'], {type: 'region', fallback: 'none'});
for (const [id] of [...figureRows, ...countryRows, ...noCountry.map(id => [id])]) need(ids.includes(id), `SOURCES.md: ${id} is not a vehicle`);

// Figures of a vehicle that cannot both be true, or that differ from SOURCES.md.
for (const v of VEHICLES) {
  need(!v.seats || !v.total || v.seats <= v.total, `vehicle ${v.id}: more seats than passengers`);
  // Years in lang/ are years in service, and one year alone there has no end. Years in the data are years of building.
  const service = words.vehicles[v.id].years, years = service ?? v.years;
  const [first, last = service ? Infinity : first] = (years?.match(/\d{4}/g) ?? []).map(Number);
  need(!(service && v.years), `vehicle ${v.id}: years are both in the data and in lang/`);
  need(!first || (v.y >= first && v.y <= last), `vehicle ${v.id}: ${v.y} is outside ${years}`);
  need(!v.made || (v.made <= v.y && (service || !first || v.made === first)), `vehicle ${v.id}: built in ${v.made}, which does not fit ${v.y} or ${years}`);

  const built = (v.from ?? []).map(code => (/^[a-z]{2}$/.test(code) && countryName.of(code.toUpperCase())) || `unknown code ${code}`).join(', ');
  const countries = countryRows.filter(([id]) => id === v.id);
  if (v.from) need(countries.length === 1 && countries[0][2] === built, `vehicle ${v.id}: built in ${built || 'no country'}, but SOURCES.md says ${countries.map(row => row[2]).join(' and ') || 'nothing'}`);
  else need(!countries.length && noCountry.includes(v.id), `vehicle ${v.id}: no country in the data, but SOURCES.md ${countries.length ? `says ${countries[0][2]}` : 'does not say why'}`);

  const given = new Map(), weak = [];
  for (const [, , figures, source] of figureRows.filter(([id]) => id === v.id)) for (const [, word, value] of figures.matchAll(/\b(speed|length|power|seats|capacity|built|years|first) (\d{4}–\d{4}|\d+(?:\.\d+)?)/g)) {
    need(!given.has(word), `vehicle ${v.id}: SOURCES.md gives ${word} twice`);
    given.set(word, value);
    if (source.startsWith('No official source') && word !== 'years' && word !== 'first') weak.push(word);
  }
  for (const [word, field] of Object.entries(FIGURES)) {
    // The first year of building is the start of years, where there are any.
    if (word === 'first' && v.years) need(!given.has('first'), `vehicle ${v.id}: SOURCES.md gives years and first`);
    else need(given.get(word) === v[field]?.toString(), `vehicle ${v.id}: ${word} is ${v[field] ?? 'missing'} in the data and ${given.get(word) ?? 'missing'} in SOURCES.md`);
  }
  need(v.wiki || !weak.length, `vehicle ${v.id}: wiki is not set, but SOURCES.md has no official source for its ${weak.join(', ')}`);
  need(!v.wiki || weak.length || unofficial.includes(v.name ?? words.vehicles[v.id].name), `vehicle ${v.id}: wiki is set, but SOURCES.md names no figure without an official source`);
}

// A tram that a text calls historic must be among the preserved cars of its series.
for (const {name, vehicle, from, to, numbers, kept = {}} of TRAMS.series) {
  need(!vehicle || ids.includes(vehicle), `tram ${name}: ${vehicle} is not a vehicle`);
  need(!from || !to || from <= to, `tram ${name}: it ends before it begins`);
  for (const text of words.vehicles[vehicle]?.facts ?? []) for (const [, n] of text.matchAll(/\b[Cc]ar (\d+)/g))
    if (/histor|preserv|museum/i.test(text) && numbers.flat().length) need(n in kept, `tram ${name}: the register calls car ${n} historic but the lookup does not`);
}

const used = new Set([...Object.values(SITE.countries).map(c => c.cover.photo), ...rooms, ...STATIONS.map(s => s.photo), ...VEHICLES.flatMap(v => v.photos), ...CHRONICLE.map(e => e.photo).filter(Boolean), ...[...page.matchAll(/photos\/(\w+)\.jpg/g)].map(m => m[1])]);
for (const key of used) {
  need(CREDITS[key], `photo ${key}: no credit`);
  need(existsSync(`${root}photos/${key}.jpg`), `photo ${key}: no file`);
}
for (const file of readdirSync(root + 'photos').filter(f => f.endsWith('.jpg'))) need(used.has(file.slice(0, -4)), `photos/${file} is not used`);

// A recording has a file, a credit and words, and only a vehicle with one has words for it.
const sounds = VEHICLES.map(v => v.sound).filter(Boolean);
for (const {id, sound} of VEHICLES) {
  need(!sound || (CREDITS[sound] && existsSync(`${root}sounds/${sound}.mp3`)), `vehicle ${id}: sound ${sound} has no file or no credit`);
  need(!sound === !words.vehicles[id].heard, `vehicle ${id}: a sound needs the words heard, and the words a sound`);
}
for (const file of readdirSync(root + 'sounds')) need(sounds.includes(file.replace('.mp3', '')), `sounds/${file} is not used`);

// Photos and sounds share the keys of the credits, and a repeated key would silently replace the first.
const creditKeys = [...read('data/credits.js').matchAll(/^ "(\w+)": \{/gm)].map(m => m[1]);
need(creditKeys.length === Object.keys(CREDITS).length, `data/credits.js gives twice: ${creditKeys.filter((key, i) => creditKeys.indexOf(key) !== i).join(', ')}`);

// Every credit on the page is also in CREDITS.md, with the same author and licence.
const listed = read('CREDITS.md').split('\n').map(line => line.replace(/[*[\]]/g, ''));
for (const [key, {by, lic, page: source}] of Object.entries(CREDITS)) {
  const row = listed.find(line => line.includes(source) || line.includes(decodeURI(source)));
  need(row?.includes(by.split(',')[0]) && row.includes(lic), `credit ${key}: CREDITS.md lacks it or gives another author or licence`);
}

// Nothing loads from another server when the page opens.
for (const [file, pattern] of [['index.html', /<(?:link|script|img|iframe|image)\b[^>]*\b(?:href|src)="(?:https?:)?\/\//], ['css/style.css', /(?:url\(|@import)\s*["']?(?:https?:)?\/\//]]) need(!pattern.test(read(file)), `${file} loads a file from another server`);

for (const [, file] of (page + Object.values(DRAWINGS).join('')).matchAll(/(?:href|src)="(img\/[^"]+)"/g)) need(existsSync(root + file), `${file}: no file`);
for (const {id, data = []} of SITE.regions) need(data.length && data.every(key => SITE.mapData[key]), `map ${id}: data does not name its sources in mapData`);
for (const id of Object.keys(DRAWINGS)) {
  need(CREDITS[`d_${id}`], `drawing ${id}: no credit`);
  need(words.machines[id], `drawing ${id}: no text`);
}

for (const {id, kind, labels, from, to, prefix, legend, planned} of SITE.regions) {
  need(MAPS[id], `map ${id}: no paths`);
  need(words.regions[id], `map ${id}: no text`);
  if (!MAPS[id]) continue;
  const names = (kind === 'city' ? [...MAPS[id].stations, ...MAPS[id].planned?.stations ?? []] : MAPS[id].cities).map(s => s[0]);
  for (const name of Object.keys(labels)) need(names.includes(name), `map ${id}: label ${name} is not on the map`);
  for (const item of legend) need(words.regions[id].legend[item], `map ${id}: ${item} has no name in the legend`);
  if (kind === 'city') {
    const key = line => (typeof line === 'number' ? prefix + line : line).toLowerCase(), open = MAPS[id].stations;
    for (const line of [...open, ...MAPS[id].planned?.stations ?? []].map(s => s[1])) need(legend.includes(key(line)), `map ${id}: line ${line} is not in the legend`);
    for (const item of planned ?? []) need(!open.some(s => key(s[1]) === item), `map ${id}: ${item} is called planned but has open stations`);
    for (const [name] of [...MAPS[id].earlier ?? [], ...Object.entries(MAPS[id].closed ?? {})]) need(open.some(s => s[0] === name), `map ${id}: ${name} has an earlier line or a closing date but is not on the map`);
    for (const [name, line, day] of [...open, ...MAPS[id].earlier ?? []]) need(+day.slice(0, 4) >= from && +day.slice(0, 4) <= to, `map ${id}: ${name} on line ${line} opened outside the slider`);
  }
  if (kind === 'country') for (const [year] of MAPS[id].lines) need(year >= from && year <= to, `map ${id}: a line of ${year} is outside the slider`);
  if (kind === 'country') for (const [line] of MAPS[id].planned ?? []) need(words.regions[id].planned?.[line]?.length === 2, `map ${id}: future line ${line} has no name or status`);
  if (kind === 'city') for (const [, line] of MAPS[id].planned?.stations ?? []) need(words.regions[id].planned?.[line], `map ${id}: future line M${line} has no text`);
  if (kind === 'country') for (const [, line] of MAPS[id].lines) need(words.regions[id].lines[line], `map ${id}: line ${line} has no name`);
}

const nights = NIGHTS.routes.map(r => r.ends.join(' - '));
need(new Set(nights).size === nights.length, 'night trains: a route is listed twice');
for (const {train, ends, stops, short} of NIGHTS.routes) {
  need(train && ends.length === 2 && new Set([...ends, ...stops]).size === stops.length + 2, `night train ${train}: it needs a name, two ends and no city twice`);
  need(!short || (/^\d{4}-\d\d-\d\d$/.test(short.from) && stops.includes(short.at)), `night train ${train}: short needs a date and one of its stops`);
}

const towns = Object.keys(JOURNEY.cities);
for (const town of towns) need(MAPS.poland.cities.some(c => c[0] === town), `journey: ${town} is not on the map of Poland`);
for (const {ends, rail, from, times, coach, until} of JOURNEY.ways) {
  for (const end of ends) need(towns.includes(end), `journey: ${end} is not in cities`);
  need(rail ? from : coach && until, `journey: ${ends.join(' - ')} lacks a year`);
  for (const [year, {train}] of Object.entries(JOURNEY.years)) need(!rail || year < from || train || times?.[year], `journey: ${ends.join(' - ')} has no time for ${year}`);
  for (const year of Object.keys(times ?? {})) need(JOURNEY.years[year], `journey: ${ends.join(' - ')} has a time for ${year}, which is not in the game`);
}
for (const [year, {zones, engine}] of Object.entries(JOURNEY.years)) {
  need(words.journey.eras[year], `journey ${year}: no text`);
  need(!engine || ids.includes(engine), `journey ${year}: ${engine} is not a vehicle`);
  for (const zone of Object.keys(zones)) need(words.journey.zones[zone], `journey ${year}: zone ${zone} has no name`);
  if (Object.keys(zones).length) for (const town of towns) need(Object.values(zones).filter(z => z.includes(town)).length === 1, `journey ${year}: ${town} must be in one zone`);
}

console.log(problems.length ? problems.join('\n') : `All good: ${ids.length} vehicles, ${events.length} events, ${used.size} photos, languages: ${Object.keys(I18N).join(', ')}.`);
process.exitCode = problems.length ? 1 : 0;
