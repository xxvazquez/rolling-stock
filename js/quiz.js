// The quiz: ten questions made from the register. Each right answer punches a hole in the ticket.
{
const {$, t, measure} = App;
const {rounds, zoom, skip} = SITE.quiz;
const BEST = 'wagonarium-best';
const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(pair => pair[1]);
const asked = VEHICLES.filter(v => !skip.includes(v.id)), pool = () => asked.filter(App.local);

// Two-vehicle questions: the figure compared, how far apart the two must be, and which end wins.
const PAIRS = {
  older: {key: 'made', gap: 5, wins: (a, b) => a < b, show: v => v.made},
  faster: {key: 'speed', gap: 10, wins: (a, b) => a > b, show: v => measure(v.speed, 'km/h')},
  longer: {key: 'len', gap: 5, wins: (a, b) => a > b, show: v => measure(v.len, 'm')}
};
let game = null; // {country, questions, at, picked: [ids]}

function photoQuestion(fresh) {
  const [answer] = fresh(pool());
  // Wrong options are of the same kind and close in age, so the photo has to decide.
  const distance = v => Math.abs(v.y - answer.y) + (v.kind === answer.kind ? 0 : 1000);
  const near = pool().filter(v => v !== answer).sort((a, b) => distance(a) - distance(b)).slice(0, 5);
  const others = shuffle(near).sort((a, b) => (b.kind === answer.kind) - (a.kind === answer.kind)).slice(0, 3);
  return {type: 'photo', answer: answer.id, options: shuffle([answer, ...others]).map(v => v.id), spot: [30, 30].map(least => Math.round(least + Math.random() * 40))};
}
function pairQuestion(type, fresh) {
  const {key, gap, wins} = PAIRS[type];
  const known = pool().filter(v => v[key]);
  for (const a of fresh(known)) {
    const b = fresh(known).find(v => Math.abs(v[key] - a[key]) >= gap);
    if (b) return {type, answer: (wins(a[key], b[key]) ? a : b).id, options: [a.id, b.id]};
  }
}
function start() {
  const used = new Set();
  // Vehicles not asked about yet come first, so repeats happen only when they run out.
  const fresh = list => shuffle(list).sort((a, b) => used.has(a.id) - used.has(b.id));
  const types = shuffle(Array.from({length: rounds}, (_, i) => ['photo', ...Object.keys(PAIRS)][i % 4]));
  game = {country: App.country, at: 0, picked: [], questions: types.map(type => {
    const q = type === 'photo' ? photoQuestion(fresh) : pairQuestion(type, fresh);
    (type === 'photo' ? [q.answer] : q.options).forEach(id => used.add(id));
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
  const option = id => {
    const v = App.vehicle(id), done = picked !== undefined;
    const mark = done ? (id === q.answer ? 'right' : id === picked ? 'wrong' : '') : '';
    const detail = q.type === 'photo' ? v.y : done ? PAIRS[q.type].show(v) : t(`kind.${v.kind}`);
    return `<button type="button" class="${mark}" data-pick="${id}"${done ? ' disabled' : ''}>${q.type === 'photo' ? '' : `<span class="shot">${App.photo(v.photos[0], '', false)}</span>`}<b>${v.name}</b><small>${detail}</small></button>`;
  };
  const answer = App.vehicle(q.answer), done = picked !== undefined;
  const view = q.type === 'photo' ? `<div class="shot big" style="--x:${q.spot[0]}%;--y:${q.spot[1]}%;--zoom:${done ? 1 : zoom}">${App.photo(answer.photos[0], done ? answer.name : t('quiz.hidden'), false)}</div>` : '';
  return `<h3 id="ask" tabindex="-1">${t(`quiz.ask.${q.type}`)}</h3>
    <div class="${q.type === 'photo' ? 'spot' : 'pair'} ${done ? 'done' : ''}">${view}<div class="options">${q.options.map(option).join('')}</div></div>
    <div class="verdict" id="verdict">${done ? `<p><b>${t(`quiz.${picked === q.answer ? 'hit' : 'miss'}`)}</b> ${answer.name}. ${answer.lead}</p>` : ''}</div>
    ${done ? `<div class="after"><button type="button" class="go" data-next aria-describedby="verdict">${t(game.at + 1 < rounds ? 'quiz.next' : 'quiz.finish')}</button><button type="button" class="more" data-dossier="${q.answer}">${t('quiz.more')}</button></div>` : ''}`;
}
function result() {
  const points = score(), rank = points >= rounds * .9 ? 'first' : points >= rounds * .6 ? 'second' : points >= rounds * .3 ? 'third' : 'none';
  return `<h3 id="ask" tabindex="-1">${t('quiz.score', {n: points, all: rounds})}</h3><p class="rank">${t(`quiz.ranks.${rank}`)}</p>
    <p>${t('quiz.best', {n: best(points), all: rounds})}</p><button type="button" class="go" data-start>${t('quiz.again')}</button>`;
}
function draw(focus) {
  ticket();
  $('stage').innerHTML = !game ? `<button type="button" class="go" data-start>${t('quiz.start')}</button>`
    : game.at >= rounds ? result() : question(game.questions[game.at], game.picked[game.at]);
  if (focus) $('ask').focus({preventScroll: true});
}

$('stage').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if ('start' in b.dataset) start();
  else if ('next' in b.dataset) { game.at++; draw(true); }
  else if (b.dataset.pick) { game.picked.push(b.dataset.pick); draw(); $('stage').querySelector('[data-next]').focus({preventScroll: true}); }
});
App.view('quiz', () => {
  if (game?.country !== App.country) game = null;
  draw();
});
}
