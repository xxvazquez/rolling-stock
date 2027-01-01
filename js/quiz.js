// The quiz: ten questions from the register, the stations, the maps and the chronicle. Each right answer punches a hole in the ticket.
{
const {$, t, measure} = App;
const {rounds, zoom, skip, telltale, looks, stations, events} = SITE.quiz;
const BEST = 'wagonarium-best';
const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(pair => pair[1]);
const maps = kind => SITE.regions.filter(r => App.local(r) && r.kind === kind);

// What can be asked about, in the chosen country and language: key, name, and where known group, photo and the words about it.
const SUBJECTS = {
  vehicles: () => App.vehicles().filter(v => !skip.includes(v.id)).map(v => ({...v, key: v.id, group: v.kind, photo: v.photos[0], about: v.lead, open: telltale.includes(v.id), look: Object.keys(looks).find(key => looks[key].includes(v.id)) ?? v.kind})),
  stations: () => STATIONS.filter(App.local).map(s => ({key: s.id, name: t('stations.items')[s.id].name, group: s.region, look: s.region, y: s.y, opened: !stations.rebuilt.includes(s.id) && s.y, photo: s.photo, about: t('stations.items')[s.id].text, open: stations.telltale.includes(s.id)})),
  metro: () => maps('city').flatMap(({id}) => Object.entries([...MAPS[id].stations, ...MAPS[id].earlier ?? []].reduce((all, [name, , day]) => ({...all, [name]: Math.min(all[name] ?? Infinity, day.slice(0, 4))}), {})).map(([name, opened]) => ({key: name, name, opened}))),
  lines: () => maps('country').flatMap(({id}) => MAPS[id].lines.map(([opened, line]) => ({key: line, name: t(`regions.${id}.lines`)[line], opened}))),
  // The wrong years come from the chronicle of both countries.
  events: () => CHRONICLE.map(e => ({key: String(e.id ?? e.y), name: e.y, y: e.y, text: t('events')[e.id ?? e.y].text, open: !App.local(e) || events.skip.includes(e.y)}))
};
// of: the subjects. A question about a figure has the field it compares, how far the answer must be ahead of the others, whether the least or the most wins, and the unit.
// The others ask for a name or a year; what gives them away is marked open.
const TYPES = {
  photo: {of: 'vehicles', zoom}, station: {of: 'stations', zoom: 1}, event: {of: 'events'},
  older: {of: 'vehicles', field: 'made', gap: 3, least: true},
  faster: {of: 'vehicles', field: 'speed', gap: 5, unit: 'km/h'},
  longer: {of: 'vehicles', field: 'len', gap: 1, unit: 'm'},
  stronger: {of: 'vehicles', field: 'power', gap: 30, unit: 'kW'},
  opened: {of: 'stations', field: 'opened', gap: 5, least: true},
  metro: {of: 'metro', field: 'opened', gap: 3, least: true},
  line: {of: 'lines', field: 'opened', gap: 3, least: true}
};
const subjects = type => SUBJECTS[TYPES[type].of]().filter(s => !TYPES[type].field || s[TYPES[type].field]);
const show = ({field, unit}, s) => !field ? s.photo ? s.y : '' : unit ? measure(s[field], unit) : s[field];
let game = null; // {country, questions, at, picked: [keys]}
const asked = new Map(); // how often each answer was given to each type of question in this visit

// The subjects that can be the answer, each with the wrong options that fit it.
function able(type) {
  const {field, gap, least} = TYPES[type], all = subjects(type);
  const ahead = (a, b) => (a[field] - b[field]) * (least ? -1 : 1);
  const range = field && Math.max(...all.map(s => s[field])) - Math.min(...all.map(s => s[field]));
  return all.filter(s => field || !s.open).map(answer => {
    const others = all.filter(s => s !== answer && (!field || ahead(answer, s) >= gap));
    // Subjects that look alike come first, then the closest in age; for a figure the closest in it, with a slight preference for the same kind.
    const distance = s => field ? ahead(answer, s) / range + (s.group === answer.group ? 0 : .1) : Math.abs(s.y - answer.y) + (s.look === answer.look ? 0 : 1000) + (s.group === answer.group ? 0 : 1000);
    return {answer, others: others.sort((a, b) => distance(a) - distance(b))};
  }).filter(({others}) => others.length >= 3);
}
function ask(type, {answer, others}) {
  // Three of the five closest, so that the answer never stands out. Under a photo the closest three, which look most like it.
  const wrong = TYPES[type].zoom ? others.slice(0, 3) : shuffle(others.slice(0, 5)).slice(0, 3);
  return {type, answer: answer.key, options: shuffle([answer, ...wrong]).map(s => s.key), spot: [30, 30].map(least => Math.round(least + Math.random() * 40))};
}
// Gives every question an answer of its own, or returns nothing if the country has too few for that.
function deal() {
  const choices = Object.fromEntries(Object.keys(TYPES).map(type => [type, able(type)])), usable = Object.keys(choices).filter(type => choices[type].length);
  if (!usable.length) return;
  const types = shuffle(Array.from({length: rounds}, (_, i) => usable[i % usable.length])), taken = new Map(); // subject → {i: number of its question, choice}
  const id = (type, {answer}) => `${TYPES[type].of} ${answer.key}`, times = (type, choice) => asked.get(`${type} ${choice.answer.key}`) ?? 0;
  // A question takes what was asked least in this visit: a free subject, or one whose question can move to another.
  const seat = (i, tried) => shuffle(choices[types[i]]).sort((a, b) => times(types[i], a) - times(types[i], b)).some(choice => {
    const subject = id(types[i], choice);
    if (tried.has(subject)) return false;
    tried.add(subject);
    if (taken.has(subject) && !seat(taken.get(subject).i, tried)) return false;
    taken.set(subject, {i, choice});
    return true;
  });
  if (!types.every((_, i) => seat(i, new Set()))) return;
  const questions = [];
  for (const {i, choice} of taken.values()) questions[i] = ask(types[i], choice);
  return questions;
}
function start() {
  game = {country: App.country, at: 0, picked: [], questions: deal()};
  for (const {type, answer} of game.questions) asked.set(`${type} ${answer}`, (asked.get(`${type} ${answer}`) ?? 0) + 1);
  draw(true);
}

const right = i => game.picked[i] === game.questions[i].answer;
const score = () => game.picked.filter((_, i) => right(i)).length;
function best(value) {
  const before = +App.saved(BEST) || 0;
  if (value > before) App.keep(BEST, value);
  return Math.max(value, before);
}

function ticket() {
  $('punches').innerHTML = Array.from({length: rounds}, (_, i) => {
    const state = !game || i >= game.picked.length ? (game?.at === i ? 'now' : '') : right(i) ? 'hit' : 'miss';
    return `<li class="${state}"${state === 'hit' || state === 'miss' ? ` aria-label="${i + 1}: ${t(`quiz.${state}`)}"` : ''}>${i + 1}</li>`;
  }).join('');
}
function question(q, picked) {
  const done = picked !== undefined, kind = TYPES[q.type], hit = picked === q.answer, all = subjects(q.type), find = key => all.find(s => s.key === key);
  // Pictures and figures would give the answer away, so they appear once it is given.
  const option = key => {
    const s = find(key), mark = !done ? '' : key === q.answer ? 'right' : key === picked ? 'wrong' : 'other', shown = show(kind, s);
    const note = mark === 'right' ? `✓ ${t('quiz.correct')}` : mark === 'wrong' ? `✕ ${t('quiz.yours')}` : '';
    return `<button type="button" class="${mark}" data-pick="${key}"${done ? ' disabled' : ''}>${done && !kind.zoom && s.photo ? `<span class="shot">${App.photo(s.photo, '', false)}</span>` : ''}<b>${s.name}</b>${done && shown ? `<small>${shown}</small>` : ''}${note && `<em>${note}</em>`}</button>`;
  };
  const answer = find(q.answer);
  const view = kind.zoom ? `<div class="shot big" style="--x:${q.spot[0]}%;--y:${q.spot[1]}%;--zoom:${done ? 1 : kind.zoom}">${App.photo(answer.photo, done ? answer.name : t(`quiz.hidden.${q.type}`), false)}</div>` : '';
  return `<h3 id="ask" tabindex="-1">${t(`quiz.ask.${q.type}`)}</h3>${answer.text ? `<p class="clue">${answer.text}</p>` : ''}
    <div class="${view ? 'spot' : 'four'} ${done ? 'done' : ''}">${view}<div class="options">${q.options.map(option).join('')}</div></div>
    ${done ? `<div class="verdict ${hit ? 'right' : 'wrong'}" id="verdict"><b>${hit ? '✓' : '✕'} ${t(`quiz.${hit ? 'hit' : 'miss'}`)}</b><p>${[answer.name, answer.about].filter(Boolean).join('. ')}</p></div>
    <div class="after"><button type="button" class="act" data-next aria-describedby="verdict">${t(game.at + 1 < rounds ? 'quiz.next' : 'quiz.finish')}</button>${kind.of === 'vehicles' ? `<button type="button" class="act quiet" data-dossier="${q.answer}">${t('quiz.more')}</button>` : ''}</div>` : ''}`;
}
function result() {
  const points = score(), rank = points >= rounds * .9 ? 'first' : points >= rounds * .6 ? 'second' : points >= rounds * .3 ? 'third' : 'none';
  return `<h3 id="ask" tabindex="-1">${t('quiz.score', {n: points, all: rounds})}</h3><p class="rank">${t(`quiz.ranks.${rank}`)}</p>
    <p>${t('quiz.best', {n: best(points), all: rounds})}</p><button type="button" class="act" data-start>${t('quiz.again')}</button>`;
}
function draw(focus) {
  ticket();
  $('stage').innerHTML = !game ? `<button type="button" class="act" data-start>${t('quiz.start')}</button>`
    : game.at >= rounds ? result() : question(game.questions[game.at], game.picked[game.at]);
  if (focus) $('ask').focus({preventScroll: true});
}

$('stage').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if ('start' in b.dataset) start();
  else if ('next' in b.dataset) { game.at++; draw(true); }
  else if (b.dataset.pick) { game.picked.push(b.dataset.pick); draw(); $('stage').querySelector('[data-next]').focus({preventScroll: true}); $('stage').querySelector('.after').scrollIntoView({block: 'nearest'}); }
});
App.view('quiz', () => {
  if (game?.country !== App.country) game = null;
  $('quiz').hidden = !deal();
  draw();
});
}
