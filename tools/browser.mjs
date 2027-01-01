// Walks through the page in a real browser before a commit: node tools/browser.mjs
// Needs Google Chrome or Chromium; set CHROME to its path if it is not found. Pass part of a journey's name to run only that one.
// Taps are spaced as a person would space them: instant clicks miss faults of double taps.
import {spawn} from 'node:child_process';
import {existsSync, mkdtempSync, readFileSync, rmSync, statSync} from 'node:fs';
import {createServer} from 'node:http';
import {availableParallelism, tmpdir} from 'node:os';
import {extname, join, normalize} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const wait = ms => new Promise(done => setTimeout(done, ms));

const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2'};
const server = createServer((request, response) => {
  const path = join(root, normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname)).replace(/\/$/, '/index.html'));
  if (!path.startsWith(root) || !existsSync(path) || !statSync(path).isFile()) return response.writeHead(404).end();
  response.writeHead(200, {'Content-Type': TYPES[extname(path)] ?? 'application/octet-stream', 'Cache-Control': 'no-store'}).end(readFileSync(path));
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
const site = `http://127.0.0.1:${server.address().port}/`;

const chrome = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].find(path => path && existsSync(path));
if (!chrome) {
  console.log('No Chrome found. Set CHROME to the path of Chrome or Chromium.');
  process.exit(1);
}
// A browser of its own for each journey, so that its page is always in front and being drawn.
async function launch() {
  const profile = mkdtempSync(join(tmpdir(), 'wagonarium-'));
  const browser = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--lang=en', '--window-size=1280,900', ...process.env.CI ? ['--no-sandbox'] : [], 'about:blank'], {stdio: ['ignore', 'ignore', 'pipe']});
  const gone = new Promise(done => browser.once('exit', done));
  const quit = async () => {
    browser.kill();
    await gone;
    rmSync(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 200});
  };
  try {
    const address = await new Promise((done, fail) => {
      let log = '';
      browser.stderr.on('data', text => { log += text; const found = log.match(/ws:\/\/\S+/); if (found) done(found[0]); });
      browser.once('error', fail);
      browser.once('exit', () => fail(new Error(`Chrome did not start: ${log.slice(-500)}`)));
      setTimeout(() => fail(new Error('Chrome did not answer in 30 seconds')), 30000).unref();
    });
    const socket = new WebSocket(address);
    await new Promise((done, fail) => { socket.onopen = done; socket.onerror = () => fail(new Error('No connection to Chrome')); });
    let last = 0;
    const answers = new Map(), listeners = new Set();
    socket.onmessage = ({data}) => {
      const message = JSON.parse(data), answer = answers.get(message.id);
      if (!answer) return listeners.forEach(hear => hear(message));
      answers.delete(message.id);
      if (message.error) answer.fail(new Error(message.error.message)); else answer.done(message.result);
    };
    const send = (method, params = {}, sessionId) => new Promise((done, fail) => {
      answers.set(++last, {done, fail});
      socket.send(JSON.stringify({id: last, method, params, sessionId}));
    });
    return {send, listeners, quit};
  } catch (error) {
    await quit();
    throw error;
  }
}

// The page at a path. touch makes it a phone.
async function open({send, listeners}, path, touch) {
  const {targetId} = await send('Target.createTarget', {url: 'about:blank'});
  const {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
  const call = (method, params) => send(method, params, sessionId), errors = [];
  const hear = ({method, params, sessionId: from}) => {
    if (from !== sessionId) return;
    if (method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text);
    if (method === 'Runtime.consoleAPICalled' && params.type === 'error') errors.push(params.args.map(a => a.description ?? a.value).join(' '));
  };
  listeners.add(hear);
  await call('Runtime.enable');
  await call('Page.enable');
  await call('Emulation.setDeviceMetricsOverride', touch ? {width: 375, height: 812, deviceScaleFactor: 2, mobile: true} : {width: 1280, height: 900, deviceScaleFactor: 1, mobile: false});
  if (touch) await call('Emulation.setTouchEmulationEnabled', {enabled: true});
  await call('Page.bringToFront');

  const ask = async code => {
    const {result, exceptionDetails} = await call('Runtime.evaluate', {expression: code, returnByValue: true, awaitPromise: true});
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };
  // Waits for something to become true and names it if it never does.
  const until = async (code, what) => {
    for (let tries = 0; tries < 100; tries++) {
      if (await ask(code).catch(() => false)) return;
      await wait(50);
    }
    throw new Error(`${what}. The page shows ${await ask('location.search + location.hash + (document.getElementById("dossier")?.open ? ", record open" : ", record closed") + ", scrolled to " + Math.round(scrollY)').catch(() => 'nothing')}`);
  };
  const go = async path => {
    // By way of an empty page, so that a link that differs only after the # loads the page too.
    await call('Page.navigate', {url: 'about:blank'});
    await until(`location.href === 'about:blank'`, 'The empty page did not load');
    await call('Page.navigate', {url: site + path});
    await until(`location.href.startsWith(${JSON.stringify(site)}) && document.readyState === 'complete' && 'ready' in document.documentElement.dataset`, `${path} did not load`);
  };
  // across is how far along the element to press, from 0 to 1.
  const middle = async (selector, across = .5) => {
    const point = await ask(`(() => { const r = document.querySelector(${JSON.stringify(selector)})?.getBoundingClientRect(); return r && {x: r.x + r.width * ${across}, y: r.y + r.height / 2}; })()`);
    if (!point) throw new Error(`${selector} is not on the page`);
    return point;
  };
  const press = async ({x, y}, count = 1) => {
    if (touch) {
      await call('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x, y}]});
      await wait(40);
      await call('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
    } else {
      await call('Input.dispatchMouseEvent', {type: 'mouseMoved', x, y});
      await call('Input.dispatchMouseEvent', {type: 'mousePressed', x, y, button: 'left', clickCount: count});
      await wait(40);
      await call('Input.dispatchMouseEvent', {type: 'mouseReleased', x, y, button: 'left', clickCount: count});
    }
  };
  const into = async selector => { await ask(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block: 'center', behavior: 'instant'})`); await wait(150); };
  const tap = async selector => { await into(selector); await press(await middle(selector)); };
  // Two taps on the same spot, gap apart.
  const tapTwice = async (point, gap) => {
    const start = performance.now();
    await press(point);
    await wait(Math.max(0, gap - (performance.now() - start)));
    await press(point, 2);
  };
  // Nobody presses Back and Forward before the address has changed, or faster than this.
  const history = async step => {
    const from = await ask('location.href');
    await ask(`history.go(${step})`);
    await until(`location.href !== ${JSON.stringify(from)}`, `${step < 0 ? 'Back' : 'Forward'} did not change the address`);
    await wait(150);
  };
  const isOpen = (id, what) => until(`document.getElementById('dossier').open && location.hash === '#vehicle-${id}'`, what);
  const isShut = what => until(`!document.getElementById('dossier').open && !location.hash.startsWith('#vehicle-')`, what);
  await go(path);
  return {ask, until, go, press, tap, tapTwice, into, middle, history, isOpen, isShut, errors};
}

const same = (found, wanted, what) => { if (found !== wanted) throw new Error(`${what}: expected ${wanted}, found ${found}`); };
const CARD = '#cards [data-dossier]', CLOSE = '#dossier [data-go="0"]';
// A double tap on Close is only dangerous where a card lies under the button, so the page is scrolled until one does.
// Returns the point to tap, left of the middle, which on a phone is the gap between two columns of cards.
async function cardUnderClose(tab) {
  const id = await tab.ask(`document.querySelectorAll('${CARD}')[6].dataset.dossier`), card = `#cards [data-dossier="${id}"]`;
  const openIt = async () => {
    await tab.press(await tab.middle(card));
    await tab.isOpen(id, `The card ${id} did not open`);
    await tab.into(CLOSE);
  };
  await tab.into(card);
  await openIt();
  const {x, y} = await tab.middle(CLOSE, .2);
  await tab.press({x, y});
  await tab.isShut('Close did not close the record');
  await wait(700);
  const found = await tab.ask(`(() => {
    const middle = document.querySelector('${card}').getBoundingClientRect(), y = middle.y + middle.height / 2;
    for (let move = 0; move < innerHeight; move += 10) for (const by of [move, -move]) {
      if (y - by < 80 || y - by > innerHeight - 20) continue;
      if ([...document.querySelectorAll('${CARD}')].some(c => { const r = c.getBoundingClientRect(); return ${x} > r.left + 10 && ${x} < r.right - 10 && ${y} > r.top - by + 10 && ${y} < r.bottom - by - 10; })) { scrollBy({top: by, behavior: 'instant'}); return true; }
    }
    return false;
  })()`);
  if (!found) throw new Error('No card can be brought under Close, so the double tap cannot be tested');
  await wait(150);
  await openIt();
  return {x, y};
}

// Each journey runs in a fresh browser, once by mouse and once by touch.
const JOURNEYS = {
  'Close returns to the same place': async tab => {
    await tab.go('#register');
    await tab.into(`${CARD}:nth-of-type(5)`);
    const id = await tab.ask(`document.querySelector('${CARD}:nth-of-type(5)').dataset.dossier`), card = `#cards [data-dossier="${id}"]`, before = await tab.middle(card);
    await tab.press(before);
    await tab.isOpen(id, 'The record did not open');
    await tab.tap(CLOSE);
    await tab.isShut('Close did not close the record');
    await wait(700);
    await tab.isShut('The record opened again after Close');
    // Parts of the page further up may settle by a pixel or two meanwhile, so the card is what has to stay in place.
    const moved = Math.abs((await tab.middle(card)).y - before.y);
    if (moved > 3) throw new Error(`The card moved by ${Math.round(moved)} pixels after Close`);
    same(await tab.ask('document.activeElement.dataset.dossier'), id, 'Focus after Close');
  },
  'A double tap on Close opens nothing': async tab => {
    for (const gap of [120, 200, 350]) {
      await tab.tapTwice(await cardUnderClose(tab), gap);
      await wait(900);
      await tab.isShut(`The second tap, ${gap} ms after the first, opened a record`);
    }
  },
  'Back and Forward close and open a record': async tab => {
    await tab.tap(CARD);
    const id = await tab.ask(`document.querySelector('${CARD}').dataset.dossier`);
    await tab.isOpen(id, 'The record did not open');
    await tab.history(-1);
    await tab.isShut('Back did not close the record');
    await tab.history(1);
    await tab.isOpen(id, 'Forward did not open the record');
    await tab.tap('#dossier [data-go="1"]');
    await tab.until(`location.hash.startsWith('#vehicle-') && location.hash !== '#vehicle-${id}'`, 'Later did not move to the next record');
    await tab.history(-1);
    await tab.isShut('Back after Later did not close the record');
    await wait(600);
    await tab.tap(CARD);
    await tab.isOpen(id, 'The record did not open again');
    await tab.tap(CLOSE);
    await tab.isShut('Close did not close the record');
    await wait(150);
    await tab.history(1);
    await tab.isOpen(id, 'Forward after Close did not open the record');
  },
  'Links open a section or a record': async tab => {
    for (const id of ['register', 'quiz', 'warsaw', 'journey']) {
      await tab.go(`#${id}`);
      await tab.until(`Math.abs(document.getElementById('${id}').getBoundingClientRect().top) < 120`, `#${id} did not scroll to its section`);
    }
    await tab.go('?country=es#journey');
    await tab.until(`App.country === 'pl' && !document.getElementById('journey').hidden`, 'A link to a Polish section did not open Poland');
    await tab.go('?country=es');
    await tab.ask(`location.hash = '#journey'`);
    await tab.until(`App.country === 'pl' && Math.abs(document.getElementById('journey').getBoundingClientRect().top) < 120`, 'A link followed on the Spanish page did not open the Polish section');
    await tab.go('?country=pl#vehicle-s103');
    await tab.isOpen('s103', 'A link to a record did not open it');
    same(await tab.ask('App.country'), 'es', 'Country of a linked Spanish record');
    await tab.tap(CLOSE);
    await tab.isShut('Close did not close a linked record');
  },
  'Rapid navigation ends in the right place': async tab => {
    await tab.go('#register');
    await tab.tap(CARD);
    const id = await tab.ask(`document.querySelector('${CARD}').dataset.dossier`);
    await tab.isOpen(id, 'The record did not open');
    for (let n = 0; n < 4; n++) {
      await tab.history(-1);
      await tab.history(1);
    }
    await tab.isOpen(id, 'The record is not open after going back and forward quickly');
    for (let n = 0; n < 5; n++) { await tab.tap('#dossier [data-go="1"]'); await wait(120); }
    const now = await tab.ask('location.hash.slice(9)');
    same(now, await tab.ask(`App.vehicles()[5].id`), 'Record after five taps on Later');
    same(await tab.ask(`document.getElementById('dname').textContent`), await tab.ask(`App.vehicle('${now}').name`), 'Name shown after five taps on Later');
    await tab.history(-1);
    await tab.isShut('Back did not close the record after five taps on Later');
    same(await tab.ask('location.hash'), '#register', 'Address after Back');
  }
};

const wanted = process.argv[2]?.toLowerCase() ?? '';
const list = Object.entries(JOURNEYS).filter(([name]) => name.toLowerCase().includes(wanted)).flatMap(([name, walk]) => [false, true].map(touch => ({name, walk, touch})));
const ran = list.length;
let failed = 0;
async function work() {
  for (let next = list.shift(); next; next = list.shift()) {
    const {name, walk, touch} = next, label = `${name}, by ${touch ? 'touch' : 'mouse'}`;
    let browser;
    try {
      browser = await launch();
      const tab = await open(browser, '?lang=en&country=pl', touch);
      await walk(tab);
      if (tab.errors.length) throw new Error(`The console shows ${tab.errors[0]}`);
      console.log(`ok      ${label}`);
    } catch (error) {
      failed++;
      console.log(`FAILED  ${label}\n        ${error.message}`);
    }
    await browser?.quit();
  }
}
// A few at a time, so that a busy computer does not disturb the timing of the taps.
await Promise.all(Array.from({length: Math.max(1, Math.min(4, Math.floor(availableParallelism() / 2)))}, work));
console.log(!ran ? `No journey is called ${wanted}.` : failed ? `${failed} of ${ran} failed.` : `All good: ${ran} journeys.`);
server.closeAllConnections();
server.close();
process.exitCode = failed || !ran ? 1 : 0;
