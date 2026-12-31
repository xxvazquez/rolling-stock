// The cutaway diagram: one drawing per machine from data/drawings.js, one shared animation loop.
{
const {$, t, still} = App;
const tag = (n, x, y) => `<g class="n" transform="translate(${x} ${y})"><g><circle r="19"/><text y="10">${n}</text></g></g>`;
// A dashed line of moving current, steam or gas, shown while the handle is in one of the given positions.
const run = (d, when, cls = '') => `<path class="flow ${cls}" data-when="${when}" d="${d}"/>`;
const track = (y, width) => `<path class="rail" d="M0 ${y}H${width}"/><path class="ties" d="M-60 ${y + 8}H${width + 60}"/>`;
// Marks on the wheels show that they turn. Bogie frames hide all but the foot of a wheel, below the line under.
const marks = ({at, y, r, inner, outer, count, under}) => `<clipPath id="under"><path d="M0 ${under}H1000V320H0Z"/></clipPath><g clip-path="url(#under)">${at.map(x => `<path class="mark" d="${Array.from({length: count}, (_, i) => i / count * 2 * Math.PI).map(a => `M${x + inner * Math.cos(a)} ${y + inner * Math.sin(a)}L${x + outer * Math.cos(a)} ${y + outer * Math.sin(a)}`).join('')}"/>`).join('')}</g>`;
const motors = (...boxes) => boxes.map(([x, y, w, h]) => `<rect class="motor" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`).join('');
const WHEELS = {
  tram: {at: [209.6, 292.2, 502.7, 585.3, 794.6, 877.2], y: 231.7, r: 16.7, inner: 6, outer: 10, count: 2, under: 226},
  metro: {at: [192, 343], y: 250.8, r: 30.7, inner: 21, outer: 28, count: 6, under: 264},
  train: {at: [119.3, 198.9, 277.6, 593.8, 673.8, 752.1], y: 247.3, r: 27.3, inner: 20, outer: 26, count: 6, under: 262}
};

// box: the part of the drawing in view. way: which way the sleepers pass.
const MACHINES = {
tram: {
  max: 80, box: '36 -26 876 314', way: 1,
  svg: `<path class="wire" d="M36 8H912"/>${DRAWINGS.tram}${track(251, 912)}${marks(WHEELS.tram)}${motors([196, 216, 109, 34])}
    ${run('M912 8H794V17L859 55L813 91H835V219H250V231H209V251H36', 'on brake')}`,
  tags: [[1, 560, 8], [2, 706, 55], [3, 747, 197], [4, 250, 197], [5, 544, 197], [6, 120, 262]]
},
metro: {
  max: 90, box: '0 0 876 314', way: 1,
  svg: `<g transform="translate(0 4) scale(.74)">${DRAWINGS.metro}</g>${track(283, 876)}${marks(WHEELS.metro)}<path class="third" d="M0 268H876"/><path class="shoe" d="M256 262H280"/>${motors([146, 212, 244, 48])}
    ${run('M0 268H268V222H525V250H343V283H876', 'on brake')}`,
  tags: [[1, 60, 268], [2, 268, 292], [3, 548, 236], [4, 168, 224], [5, 800, 284]]
},
train: {
  max: 125, box: '0 -6 876 314', way: 1,
  svg: `<path class="wire" d="M0 13H876"/><g transform="translate(17 14) scale(.5)">${DRAWINGS.train}</g>${track(276, 876)}${marks(WHEELS.train)}${motors([77, 226, 247, 30], [550, 226, 247, 30])}
    ${run('M876 13H687L737 52L705 81V150H438V241H278V276H0', 'on')}`,
  tags: [[1, 60, 14], [2, 687, 52], [3, 438, 128], [4, 160, 241], [5, 820, 278]]
},
steam: {
  max: 100, box: '0 0 1190 926', way: -1,
  svg: `<defs><clipPath id="bore"><path d="M1500 700H1790V860H1500Z"/></clipPath><g stroke-width=".5">${DRAWINGS.steam}</g></defs>
    <svg y="10" width="1190" height="452" viewBox="802 402 1190 452"><use href="#art-steam"/><path class="rail" d="M802 849H1992"/>${run('M1757 590V735', 'on', 'steam')}</svg>
    <svg y="468" width="1190" height="458" viewBox="802 1200 1190 458"><use href="#art-steam"/><path class="rail" d="M802 1633H1992"/><path class="ties" d="M700 1643H2100"/>
      ${run('M1090 1372L1254 1410H1618', 'on off brake', 'gas')}${run('M1521 1256Q1521 1283 1552 1283H1683V1334L1625 1387H1304V1395H1629L1691 1341V1283H1735', 'on', 'steam')}${run('M1761 1450V1215', 'on', 'steam')}</svg>`,
  tags: [[1, 330, 610], [2, 540, 610], [3, 719, 496], [4, 867, 594], [5, 1010, 388], [6, 1010, 706], [7, 720, 308], [8, 560, 409]]
}
};
const labels = () => Object.fromEntries(Object.keys(MACHINES).map(id => [id, t(`machines.${id}.label`)]));
let mode = 'tram', act = 'on', v = .35, x = 0, flow = 0, last = 0, seen = true;

// The gear of the steam engine. Points are where the source drawing has them, with the crank at the bottom.
const DEG = 180 / Math.PI, HUB = [1434, 770], CRANK = [1437, 801], HEAD = [1633.5, 766.5], RETURN = [1447.5, 768.5], FOOT = [1560, 768.5], PIVOT = [1549, 721.5], DIE = [1562, 737];
const gap = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const angle = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
const turn = ([x, y], [ox, oy], a) => [ox + (x - ox) * Math.cos(a) - (y - oy) * Math.sin(a), oy + (x - ox) * Math.sin(a) + (y - oy) * Math.cos(a)];
// Carries a rod from its drawn ends p and q to a new start and direction.
const carry = (p, q, start, end) => `translate(${start}) rotate(${(angle(start, end) - angle(p, q)) * DEG}) translate(${-p[0]} ${-p[1]})`;
function gear(cut, x) {
  const set = (part, transform) => cut.querySelectorAll(`[data-part=${part}]`).forEach(g => g.setAttribute('transform', transform));
  const spin = (part, cx, cy, r) => set(part, `rotate(${x / r * DEG % 360} ${cx} ${cy})`);
  spin('w1', 1264, 770, 77.5); spin('w2', 1434, 770, 77.5); spin('w3', 1604, 770, 77.5); spin('w4', 1873.5, 794.5, 53.5); spin('crank', ...HUB, 77.5);
  const a = x / 77.5, pin = turn(CRANK, HUB, a), head = [pin[0] + Math.sqrt(gap(CRANK, HEAD) ** 2 - (HEAD[1] - pin[1]) ** 2), HEAD[1]], stroke = head[0] - HEAD[0];
  set('coupling', `translate(${pin[0] - CRANK[0]} ${pin[1] - CRANK[1]})`);
  set('main', carry(CRANK, HEAD, pin, head));
  set('cross', `translate(${stroke})`); set('piston', `translate(${stroke})`);
  // The return crank swings the expansion link about its pivot: the foot is where the two arms meet.
  const from = turn(RETURN, HUB, a), arm = gap(PIVOT, FOOT), rod = gap(RETURN, FOOT), d = gap(from, PIVOT), m = (rod ** 2 - arm ** 2 + d ** 2) / (2 * d), h = Math.sqrt(rod ** 2 - m ** 2);
  const ux = (PIVOT[0] - from[0]) / d, uy = (PIVOT[1] - from[1]) / d, foot = [from[0] + m * ux - h * uy, from[1] + m * uy + h * ux];
  set('eccentric', carry(RETURN, FOOT, from, foot)); set('link', carry(PIVOT, FOOT, PIVOT, foot));
  // The radius rod moves the top of the combination lever and the crosshead its foot. The valve follows a point just below the top.
  const slide = turn(DIE, PIVOT, angle(PIVOT, foot) - angle(PIVOT, FOOT))[0] - DIE[0], lean = (stroke - slide) / 75;
  set('radius', `translate(${slide})`); set('valve', `translate(${slide + lean * 8})`);
  set('lever', `matrix(1 0 ${lean} 1 ${slide - lean * 712} 0)`);
}
function draw() {
  const m = MACHINES[mode], cut = $('cut');
  cut.setAttribute('viewBox', m.box);
  cut.setAttribute('class', mode);
  cut.innerHTML = m.svg + m.tags.map(t => tag(...t)).join('');
  $('figcap').innerHTML = `${t(`machines.${mode}.caption`)} ${App.credit(`d_${mode}`, 'works.drawing')}. ${t('works.changed')}`;
  $('keys').innerHTML = t(`machines.${mode}.parts`).map(part => `<li>${part}</li>`).join('');
  state(); pose();
}
function state() {
  $('modes').innerHTML = App.choices(labels(), mode);
  $('handle').innerHTML = App.choices(t('works.acts'), act);
  $('now').textContent = t(`machines.${mode}.${act}`);
}
function pose() {
  const cut = $('cut'), m = MACHINES[mode], braking = act === 'brake' && v > .01;
  cut.querySelector('.ties').style.strokeDashoffset = -m.way * x % 48;
  for (const f of cut.querySelectorAll('.flow')) {
    const gas = f.classList.contains('gas');
    f.style.strokeDashoffset = -(gas ? Math.abs(flow) : flow) % 22;
    f.classList.toggle('off', !f.dataset.when.split(' ').includes(act) || (act === 'brake' && !gas && !braking));
    f.classList.toggle('back', braking && !gas);
  }
  if (mode !== 'steam') {
    const {at, y, r} = WHEELS[mode], state = act === 'on' ? 'pull' : braking && mode !== 'train' ? 'back' : '';
    cut.querySelectorAll('.mark').forEach((mark, i) => mark.setAttribute('transform', `rotate(${-x / r * DEG % 360} ${at[i]} ${y})`));
    cut.querySelectorAll('.motor').forEach(box => box.setAttribute('class', `motor ${state}`));
  } else {
    gear(cut, x);
    for (const g of cut.querySelectorAll('[data-part=shoes]')) { g.classList.toggle('hot', act === 'brake'); g.setAttribute('transform', `translate(${act === 'brake' ? 3 : 0})`); }
  }
  $('speed').textContent = App.measure(Math.round(v * m.max), 'km/h');
}
function tick(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (seen) {
    v = Math.max(0, Math.min(1, v + dt * (act === 'on' ? .22 * (1.05 - v) : act === 'off' ? -.012 : -.3)));
    x += v * 260 * dt; flow += (act === 'brake' ? -70 : 70) * dt; pose();
  }
  requestAnimationFrame(tick);
}
App.onChoice($('modes'), key => { mode = key; act = 'on'; v = .35; draw(); });
App.onChoice($('handle'), key => { act = key; if (still.matches) v = {on: 1, off: .8, brake: 0}[act]; state(); pose(); });
let running = still.matches;
App.view('works', () => {
  draw();
  // The loop needs a drawing to move, so it starts after the first one.
  if (!running) { running = true; requestAnimationFrame(tick); }
});
new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe($('cut'));
}
