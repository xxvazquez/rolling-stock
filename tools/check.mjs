// Checks the data before a commit: node tools/check.mjs
// Languages must have the same keys and placeholders, and every photo, credit, vehicle, event and map line must match up.
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = path => readFileSync(root + path, 'utf8');
const page = read('index.html');
const files = [...page.matchAll(/<script src="((?:lang|data)\/[^"]+)"/g)].map(m => m[1]);
const box = vm.createContext({});
vm.runInContext('globalThis.window = globalThis', box);
files.forEach(file => vm.runInContext(read(file), box, {filename: file}));
const {I18N, SITE, VEHICLES, CHRONICLE, CREDITS, MAPS} = vm.runInContext('({I18N, SITE, VEHICLES, CHRONICLE, CREDITS, MAPS})', box);

const problems = [];
const need = (ok, text) => { if (!ok) problems.push(text); };

// Flattens a language into "path: placeholders". City names are optional translations, so they are left out.
function shape(node, path = '', out = new Map()) {
  if (typeof node === 'string') out.set(path, (node.match(/\{\w+\}/g) ?? []).sort().join(' '));
  else for (const [key, value] of Object.entries(node)) if (key !== 'cities') shape(value, `${path}/${key}`, out);
  return out;
}
const base = shape(I18N[SITE.language]);
for (const file of readdirSync(root + 'lang')) need(files.includes(`lang/${file}`), `lang/${file} is not loaded by index.html`);
for (const code of Object.keys(I18N)) {
  const words = shape(I18N[code]);
  for (const [path, marks] of base) need(words.get(path) === marks, `${code}${path}: ${words.has(path) ? 'placeholders differ' : 'missing'}`);
  for (const path of words.keys()) need(base.has(path), `${code}${path}: not in ${SITE.language}`);
}

const words = I18N[SITE.language];
const ids = VEHICLES.map(v => v.id), events = CHRONICLE.map(e => String(e.id ?? e.y));
need(new Set(ids).size === ids.length, 'two vehicles share an id');
for (const id of ids) need(words.vehicles[id], `vehicle ${id}: no text`);
for (const id of Object.keys(words.vehicles)) need(ids.includes(id), `vehicle ${id}: text but no figures`);
for (const id of events) need(words.events[id], `event ${id}: no text`);
for (const id of SITE.quiz.skip) need(ids.includes(id), `quiz: ${id} is not a vehicle`);
for (const id of SITE.race.starters) need(VEHICLES.find(v => v.id === id)?.speed, `race: ${id} has no speed`);

const used = new Set([...VEHICLES.flatMap(v => v.photos), ...CHRONICLE.map(e => e.photo).filter(Boolean), ...[...page.matchAll(/photos\/(\w+)\.jpg/g)].map(m => m[1])]);
for (const key of used) {
  need(CREDITS[key], `photo ${key}: no credit`);
  need(existsSync(`${root}photos/${key}.jpg`), `photo ${key}: no file`);
}
for (const file of readdirSync(root + 'photos').filter(f => f.endsWith('.jpg'))) need(used.has(file.slice(0, -4)), `photos/${file} is not used`);

for (const {id, kind, labels} of SITE.regions) {
  need(MAPS[id], `map ${id}: no paths`);
  need(words.regions[id], `map ${id}: no text`);
  if (!MAPS[id]) continue;
  const names = (kind === 'city' ? MAPS[id].stations : MAPS[id].cities).map(s => s[0]);
  for (const name of Object.keys(labels)) need(names.includes(name), `map ${id}: label ${name} is not on the map`);
  if (kind === 'country') for (const [, line] of MAPS[id].lines) need(words.regions[id].lines[line], `map ${id}: line ${line} has no name`);
}

console.log(problems.length ? problems.join('\n') : `All good: ${ids.length} vehicles, ${events.length} events, ${used.size} photos, languages: ${Object.keys(I18N).join(', ')}.`);
process.exitCode = problems.length ? 1 : 0;
