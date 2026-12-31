// The cutaway diagram: one drawing per machine, one shared animation loop. The tram and the steam engine are real drawings from data/drawings.js.
{
const {$, t, still} = App;
const wheel = (x, r) => `<g class="wh" data-r="${r}" transform="translate(${x} ${370 - r})"><circle class="body" r="${r - 2}"/><g class="sp"><path class="thin" d="M0 ${-r + 4}V${r - 4}M${-r + 4} 0H${r - 4}"/><circle class="solid" r="5"/></g></g>`;
const tag = (n, x, y) => `<g class="n" transform="translate(${x} ${y})"><g><circle r="19"/><text y="10">${n}</text></g></g>`;
const windows = (x, n, w, y, h) => Array.from({length: n}, (_, i) => `<rect class="g" x="${x + i * (w + 14)}" y="${y}" width="${w}" height="${h}" rx="8"/>`).join('');
const motor = x => `<rect class="r" x="${x - 21}" y="318" width="42" height="28" rx="6"/>`;
const pant = (x, top, roof) => `<path class="o" d="M${x} ${roof}l34 ${(top - roof) / 2}L${x} ${top}M${x - 30} ${top}h60"/>`;

// A dashed line of moving current, steam or gas, shown while the handle is in one of the given positions.
const run = (d, when, cls = '') => `<path class="flow ${cls}" data-when="${when}" d="${d}"/>`;
const TRAM_AXLES = [209.6, 292.2, 502.7, 585.3, 794.6, 877.2];

// credit: a drawing with a light background and its own viewBox. way: which way the sleepers pass.
const MACHINES = {
tram: {
  max: 80, credit: 'd_tram', box: '36 -26 876 314', way: 1,
  svg: `<clipPath id="under"><path d="M0 226H1000V260H0Z"/></clipPath><path class="wire" d="M36 8H912"/>${DRAWINGS.tram}<path class="rail" d="M36 251H912"/><path class="ties" d="M-60 259H1010"/>
    <g clip-path="url(#under)">${TRAM_AXLES.map(x => `<path class="mark" d="M${x - 10} 231.7h4M${x + 6} 231.7h4"/>`).join('')}</g><rect id="motor" x="196" y="216" width="109" height="34" rx="6"/>
    ${run('M912 8H794V17L859 55L813 91H835V219H250V231H209V251H36', 'on brake')}`,
  tags: [[1, 560, 8], [2, 706, 55], [3, 747, 197], [4, 250, 197], [5, 544, 197], [6, 120, 262]]
},
metro: {
  max: 90,
  svg: `<path class="g" fill-rule="evenodd" d="M0 0H900V370H0ZM30 370V170Q30 70 150 70H750Q870 70 870 170V370Z"/><rect class="body" x="90" y="130" width="720" height="190" rx="16"/>${windows(120, 6, 98, 165, 80)}
    <rect class="r" x="385" y="322" width="130" height="30" rx="5"/><path class="o" d="M0 404H900" style="stroke-width:9"/><path class="o" d="M330 350V398"/><rect class="solid" x="312" y="392" width="36" height="9"/>${motor(210)}${motor(690)}${wheel(170, 26)}${wheel(250, 26)}${wheel(650, 26)}${wheel(730, 26)}`,
  flow: 'M0 404H330V337H690L730 370H900', tags: [[1, 60, 404], [2, 330, 300], [3, 450, 294], [4, 690, 290], [5, 840, 372]]
},
train: {
  max: 160,
  svg: `<path class="o" d="M0 46H900"/><rect class="body" x="-20" y="150" width="290" height="172" rx="10"/>${windows(14, 3, 66, 180, 66)}<path class="o" d="M270 318H310"/>
    <path class="body" d="M310 322V166Q310 150 326 150H800Q826 150 836 190L852 250V322Z"/><path class="g" d="M770 172H800Q812 172 818 196L826 226H770Z"/><rect class="r" x="520" y="200" width="150" height="70" rx="6"/>
    ${pant(410, 48, 150)}${motor(415)}${motor(745)}${wheel(60, 26)}${wheel(140, 26)}${wheel(370, 32)}${wheel(460, 32)}${wheel(700, 32)}${wheel(790, 32)}`,
  flow: 'M0 46H410L444 99L410 150V235H595V332H745L790 370H0', tags: [[1, 60, 46], [2, 470, 100], [3, 595, 180], [4, 745, 290], [5, 240, 398]]
},
steam: {
  max: 100, credit: 'd_steam', box: '0 0 1190 926', way: -1,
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
  cut.setAttribute('viewBox', m.box ?? '0 0 900 430');
  cut.setAttribute('class', m.credit ? `sheet ${mode}` : '');
  cut.innerHTML = (m.credit ? m.svg : `<path class="o" d="M0 372H900" style="stroke-width:6"/><path class="o ties" d="M-60 384H960" style="stroke-width:10;stroke-dasharray:26 34"/>${m.svg}${run(m.flow, 'on brake')}`) + m.tags.map(t => tag(...t)).join('');
  $('figcap').innerHTML = t(`machines.${mode}.caption`) + (m.credit ? ` ${App.credit(m.credit, 'works.drawing')}. ${t('works.changed')}` : '');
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
  for (const w of cut.querySelectorAll('.wh')) w.lastElementChild.setAttribute('transform', `rotate(${x / w.dataset.r * DEG % 360})`);
  cut.querySelector('.ties').style.strokeDashoffset = -(m.way ?? -1) * x % (m.credit ? 48 : 60);
  for (const f of cut.querySelectorAll('.flow')) {
    const gas = f.classList.contains('gas');
    f.style.strokeDashoffset = -(gas ? Math.abs(flow) : flow) % (m.credit ? 22 : 28);
    f.classList.toggle('off', !f.dataset.when.split(' ').includes(act) || (act === 'brake' && !gas && !braking));
    f.classList.toggle('back', braking && !gas);
  }
  if (mode === 'tram') {
    cut.querySelectorAll('.mark').forEach((mark, i) => mark.setAttribute('transform', `rotate(${-x / 16.7 * DEG % 360} ${TRAM_AXLES[i]} 231.7)`));
    $('motor').setAttribute('class', act === 'on' ? 'pull' : braking ? 'back' : '');
  }
  if (mode === 'steam') {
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
