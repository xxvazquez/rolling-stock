// The quiz: ten questions made from the register. Each right answer punches a hole in the ticket.
{
const {$, t, measure} = App;
const {rounds, zoom, skip, telltale, looks} = SITE.quiz;
const BEST = 'wagonarium-best';
const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(pair => pair[1]);
const asked = VEHICLES.filter(v => !skip.includes(v.id)), pool = () => asked.filter(App.local);
const look = v => Object.keys(looks).find(key => looks[key].includes(v.id)) ?? v.kind;

// Questions about a figure: how far the answer must be ahead of the others, whether the least or the most wins, and the unit.
const FIGURES = {
  older: {key: 'made', gap: 3, least: true},
  faster: {key: 'speed', gap: 5, unit: 'km/h'},
  longer: {key: 'len', gap: 1, unit: 'm'},
  stronger: {key: 'power', gap: 30, unit: 'kW'}
};
const TYPES = ['photo', ...Object.keys(FIGURES)];
const show = ({key, unit}, v) => unit ? measure(v[key], unit) : v[key];
// Three wrong options out of the five closest, so that the answer never stands out.
const wrong = (list, distance) => shuffle(list.sort((a, b) => distance(a) - distance(b)).slice(0, 5)).slice(0, 3);
const options = (answer, others) => shuffle([answer, ...others]).map(v => v.id);
let game = null; // {country, questions, at, picked: [ids]}

function photoQuestion(fresh) {
  const [answer] = fresh(pool().filter(v => !telltale.includes(v.id)));
  // Only vehicles that look alike, the closest in age first.
  const distance = v => Math.abs(v.y - answer.y) + (look(v) === look(answer) ? 0 : 1000) + (v.kind === answer.kind ? 0 : 1000);
  const near = VEHICLES.filter(v => App.local(v) && v !== answer).sort((a, b) => distance(a) - distance(b)).slice(0, 3);
  return {type: 'photo', answer: answer.id, options: options(answer, near), spot: [30, 30].map(least => Math.round(least + Math.random() * 40))};
}
function figureQuestion(type, fresh, answers) {
  const {key, gap, least} = FIGURES[type], known = pool().filter(v => v[key]);
  const ahead = (a, b) => least ? b[key] - a[key] : a[key] - b[key];
  const behind = a => known.filter(b => ahead(a, b) >= gap);
  const able = fresh(known.filter(v => behind(v).length >= 3)), answer = able.find(v => !answers.has(`${type} ${v.id}`)) ?? able[0];
  const range = Math.max(...known.map(v => v[key])) - Math.min(...known.map(v => v[key]));
  answers.add(`${type} ${answer.id}`);
  return {type, answer: answer.id, options: options(answer, wrong(behind(answer), v => ahead(answer, v) / range + (v.kind === answer.kind ? 0 : .1)))};
}
function start() {
  const used = new Set(), answers = new Set();
  // Vehicles not asked about yet come first, so repeats happen only when they run out.
  const fresh = list => shuffle(list).sort((a, b) => used.has(a.id) - used.has(b.id));
  const types = shuffle(Array.from({length: rounds}, (_, i) => TYPES[i % TYPES.length]));
  game = {country: App.country, at: 0, picked: [], questions: types.map(type => {
    const q = type === 'photo' ? photoQuestion(fresh) : figureQuestion(type, fresh, answers);
    used.add(q.answer);
    return q;
  })};
  draw(true);
}

const right = i => game.picked[i] === game.questions[i].answer;
const score = () => game.picked.filter((_, i) => right(i)).length;
function best(value) {
  try {
    const before = +localStorage.getItem(BEST) || 0;
    if (value > before) localStorage.setItem(BEST, value);
    return Math.max(value, before);
  } catch { return value; }
}

function ticket() {
  $('punches').innerHTML = Array.from({length: rounds}, (_, i) => {
    const state = !game || i >= game.picked.length ? (game?.at === i ? 'now' : '') : right(i) ? 'hit' : 'miss';
    return `<li class="${state}"${state === 'hit' || state === 'miss' ? ` aria-label="${i + 1}: ${t(`quiz.${state}`)}"` : ''}>${i + 1}</li>`;
  }).join('');
}
function question(q, picked) {
  const done = picked !== undefined, photo = q.type === 'photo', hit = picked === q.answer;
  // Pictures and figures would give the answer away, so they appear once it is given.
  const option = id => {
    const v = App.vehicle(id), mark = !done ? '' : id === q.answer ? 'right' : id === picked ? 'wrong' : 'other';
    const note = mark === 'right' ? `✓ ${t('quiz.correct')}` : mark === 'wrong' ? `✕ ${t('quiz.yours')}` : '';
    return `<button type="button" class="${mark}" data-pick="${id}"${done ? ' disabled' : ''}>${done && !photo ? `<span class="shot">${App.photo(v.photos[0], '', false)}</span>` : ''}<b>${v.name}</b>${done ? `<small>${photo ? v.y : show(FIGURES[q.type], v)}</small>` : ''}${note && `<em>${note}</em>`}</button>`;
  };
  const answer = App.vehicle(q.answer);
  const view = photo ? `<div class="shot big" style="--x:${q.spot[0]}%;--y:${q.spot[1]}%;--zoom:${done ? 1 : zoom}">${App.photo(answer.photos[0], done ? answer.name : t('quiz.hidden'), false)}</div>` : '';
  return `<h3 id="ask" tabindex="-1">${t(`quiz.ask.${q.type}`)}</h3>
    <div class="${photo ? 'spot' : 'four'} ${done ? 'done' : ''}">${view}<div class="options">${q.options.map(option).join('')}</div></div>
    ${done ? `<div class="verdict ${hit ? 'right' : 'wrong'}" id="verdict"><b>${hit ? '✓' : '✕'} ${t(`quiz.${hit ? 'hit' : 'miss'}`)}</b><p>${answer.name}. ${answer.lead}</p></div>
    <div class="after"><button type="button" class="act" data-next aria-describedby="verdict">${t(game.at + 1 < rounds ? 'quiz.next' : 'quiz.finish')}</button><button type="button" class="act quiet" data-dossier="${q.answer}">${t('quiz.more')}</button></div>` : ''}`;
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
  draw();
});
}
