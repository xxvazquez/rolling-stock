// The cutaway diagram: one drawing per machine, one shared animation loop.
{
const {$, t, still} = App;
const wheel = (x, r) => `<g class="wh" data-r="${r}" transform="translate(${x} ${370 - r})"><circle class="body" r="${r - 2}"/><g class="sp"><path class="thin" d="M0 ${-r + 4}V${r - 4}M${-r + 4} 0H${r - 4}"/><circle class="solid" r="5"/></g></g>`;
const tag = (n, x, y) => `<g class="n" transform="translate(${x} ${y})"><circle r="19"/><text y="10">${n}</text></g>`;
const windows = (x, n, w, y, h) => Array.from({length: n}, (_, i) => `<rect class="g" x="${x + i * (w + 14)}" y="${y}" width="${w}" height="${h}" rx="8"/>`).join('');
const motor = x => `<rect class="r" x="${x - 21}" y="318" width="42" height="28" rx="6"/>`;
const pant = (x, top, roof) => `<path class="o" d="M${x} ${roof}l34 ${(top - roof) / 2}L${x} ${top}M${x - 30} ${top}h60"/>`;

const MACHINES = {
tram: {
  max: 70,
  svg: `<path class="o" d="M0 60H900"/><rect class="body" x="110" y="170" width="680" height="152" rx="26"/>${windows(140, 6, 90, 192, 66)}
    ${pant(420, 62, 170)}<rect class="r" x="540" y="140" width="130" height="30" rx="5"/>${motor(245)}${motor(655)}${wheel(205, 26)}${wheel(285, 26)}${wheel(615, 26)}${wheel(695, 26)}`,
  flow: 'M0 60H420V155H700V332H655L695 370H0', tags: [[1, 60, 60], [2, 480, 112], [3, 605, 112], [4, 655, 290], [5, 60, 398]]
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
  flow: 'M0 46H410V235H595V332H745L790 370H0', tags: [[1, 60, 46], [2, 470, 100], [3, 595, 180], [4, 745, 290], [5, 240, 398]]
},
steam: {
  max: 100,
  svg: `<rect class="body" x="-20" y="200" width="150" height="122" rx="6"/><path class="solid" d="M-10 200Q30 150 60 180T122 200Z"/>
    <path class="body" d="M160 322V130H278V322Z"/><rect class="g" x="182" y="152" width="60" height="54" rx="6"/><rect class="body" x="270" y="160" width="470" height="110" rx="14"/><rect class="body" x="262" y="176" width="86" height="130"/>
    <path class="r" id="fire" d="M272 300Q276 262 290 278 296 236 310 268 326 246 336 300Z"/><path class="thin" d="M360 188H690M360 208H690M360 228H690M360 248H690"/><path class="body" d="M680 160V100H672V88H732V100H724V160Z"/><path class="body" d="M480 160Q480 122 510 122T540 160Z"/>
    ${wheel(40, 26)}${wheel(100, 26)}${wheel(330, 50)}${wheel(450, 50)}${wheel(570, 50)}${wheel(790, 24)}<path class="o" d="M740 322H820"/>
    <rect class="body" x="640" y="296" width="110" height="48" rx="6"/><rect class="r" id="pist" y="301" width="14" height="38"/><path class="o" id="rod" style="stroke-width:9"/><path class="o" id="couple" style="stroke-width:9"/><g id="puffs"></g>`,
  flow: 'M510 140H695V318', tags: [[1, 305, 330], [2, 420, 218], [3, 510, 96], [4, 770, 282], [5, 510, 398]]
}
};
const labels = () => Object.fromEntries(Object.keys(MACHINES).map(id => [id, t(`machines.${id}.label`)]));
let mode = 'tram', act = 'on', v = .35, x = 0, flow = 0, last = 0, seen = true, puff = 0;

function draw() {
  const m = MACHINES[mode];
  $('cut').innerHTML = `<g id="posts"></g><path class="o" d="M0 372H900" style="stroke-width:6"/><path class="o" id="ties" d="M-60 384H960" style="stroke-width:10;stroke-dasharray:26 34"/>${m.svg}<path class="flow" id="flow" d="${m.flow}"/>${m.tags.map(t => tag(...t)).join('')}`;
  $('figcap').textContent = t(`machines.${mode}.caption`);
  $('keys').innerHTML = t(`machines.${mode}.parts`).map(part => `<li>${part}</li>`).join('');
  state(); pose();
}
function state() {
  $('modes').innerHTML = App.choices(labels(), mode);
  $('handle').innerHTML = App.choices(t('works.acts'), act);
  $('now').textContent = t(`machines.${mode}.${act}`);
}
function pose() {
  for (const w of $('cut').querySelectorAll('.wh')) w.lastElementChild.setAttribute('transform', `rotate(${x / w.dataset.r * 57.3 % 360})`);
  $('ties').style.strokeDashoffset = x % 60;
  const f = $('flow'), live = act === 'on' || (act === 'brake' && mode !== 'steam' && v > .01);
  f.style.strokeDashoffset = -flow % 28; f.classList.toggle('off', !live);
  $('speed').textContent = Math.round(v * MACHINES[mode].max) + ' km/h';
  if (mode === 'steam') {
    const a = x / 50, cx = 28 * Math.cos(a), cy = 28 * Math.sin(a), px = 570 + cx + Math.sqrt(16900 - cy * cy);
    $('rod').setAttribute('d', `M${570 + cx} ${320 + cy}L${px} 320`);
    $('couple').setAttribute('d', `M${330 + cx} ${320 + cy}H${570 + cx}`);
    $('pist').setAttribute('x', px - 7);
    $('puffs').innerHTML = act === 'on' && v > .02 ? [0, 1, 2].map(i => { const t = (x / 157 + i) % 3; return `<circle class="g" cx="${702 - t * 70 * (.4 + v)}" cy="${78 - t * 20}" r="${12 + t * 12}" opacity="${1 - t / 3}"/>`; }).join('') : '';
  }
}
function tick(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (seen) {
    v = Math.max(0, Math.min(1, v + dt * (act === 'on' ? .22 * (1.05 - v) : act === 'off' ? -.012 : -.3)));
    x += v * 330 * dt; flow += (act === 'brake' ? -90 : 90) * dt; pose();
  }
  requestAnimationFrame(tick);
}
App.onChoice($('modes'), key => { mode = key; act = 'on'; v = .35; draw(); });
App.onChoice($('handle'), key => { act = key; if (still.matches) v = {on: 1, off: .8, brake: 0}[act]; state(); pose(); });
let running = still.matches;
App.view(() => {
  draw();
  // The loop needs a drawing to move, so it starts after the first one.
  if (!running) { running = true; requestAnimationFrame(tick); }
});
new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe($('cut'));
}
