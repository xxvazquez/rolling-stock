// One interactive map per entry in SITE.regions.
{
const {t, date, label} = App;
const scaler = new ResizeObserver(entries => entries.forEach(e => { if (e.contentRect.width) e.target.style.setProperty('--k', 1000 / e.contentRect.width); }));
const yearOf = iso => +iso.slice(0, 4);

// Each kind gives: svg (the drawing), panel (what sits under the slider), years (stops for the play button), show and bind.
// words reads the texts of the region. future is the slider's stop after the last year, for lines that are planned and have no dates; a map without any has none.
// Anything with data-year appears from that year on, and the view hides it before.
const KINDS = {
  city(region, paths, words, future) {
    const stations = Object.values(paths.stations.reduce((all, [name, line, opened, x, y]) => {
      (all[name] ??= {name, x, y, openings: []}).openings.push({line, opened});
      return all;
    }, {}));
    const planned = paths.planned ?? {stations: [], metro: []};
    for (const [name, line, x, y] of planned.stations) {
      let s = stations.find(s => s.name === name);
      if (!s) stations.push(s = {name, x, y, openings: []});
      (s.planned ??= []).push(line);
    }
    const first = s => s.openings.length ? Math.min(...s.openings.map(o => yearOf(o.opened))) : future;
    const dot = (s, i) => `<g class="st" data-i="${i}" data-year="${first(s)}"><title>${s.name}</title>
      <circle cx="${s.x}" cy="${s.y}" r="17" fill="transparent"/><circle class="dot" cx="${s.x}" cy="${s.y}" r="${s.openings.length > 1 ? 12 : 8}"/>
      ${region.labels[s.name] ? label(s.name, s.x, s.y, region.labels[s.name], 18) : ''}</g>`;
    // The list does what a tap on a dot does. On a phone and for the keyboard it is the easier way.
    const list = line => stations.map((s, i) => [s, i]).filter(([s]) => s.openings.some(o => o.line === line) || s.planned?.includes(line)).sort(([a], [b]) => a.name.localeCompare(b.name, 'pl')).map(([s, i]) => `<option value="${i}">${s.name}</option>`).join('');
    const finder = () => `<label for="${region.id}-station">${t('map.find')}</label><select id="${region.id}-station"><option value="">${t('map.choose')}</option>${[...new Set([...paths.stations, ...planned.stations].map(s => s[1]))].sort().map(line => `<optgroup label="M${line}">${list(line)}</optgroup>`).join('')}</select>`;
    return {
      years: paths.stations.map(s => yearOf(s[2])),
      svg: () => `<path class="river" stroke-width="${region.river.width}" d="${paths.river}"/><path class="city" d="${paths.city}"/><path class="tram" d="${paths.tram}"/><path class="wkd" d="${paths.wkd}"/>
        ${paths.metro.map(([line, opened, d]) => `<path class="m${line}" data-year="${yearOf(opened)}" d="${d}"/>`).join('')}
        ${planned.metro.map(([line, d]) => `<path class="m${line} planned" data-year="${future}" d="${d}"/>`).join('')}
        ${stations.map(dot).join('')}<text class="rname past" x="${region.river.x}" y="${region.river.y}">${words('river')}</text>`,
      panel: () => `${finder()}<p class="info" aria-live="polite"></p><ul class="legend">${region.legend.map(key => `<li${region.planned?.includes(key) ? ` data-year="${future}"` : ''}><i class="${key}"></i>${words(`legend.${key}`)}</li>`).join('')}</ul>`,
      show(root, year) {
        root.querySelector('.on')?.classList.remove('on');
        root.querySelector('select').value = '';
        if (year === future) return void (root.querySelector('.info').textContent = words('future'));
        const n = stations.filter(s => first(s) <= year).length;
        const names = stations.filter(s => s.openings.some(o => yearOf(o.opened) === year)).map(s => s.name);
        root.querySelector('.info').textContent = names.length ? t('map.opened', {n, names: names.length > 4 ? t('map.range', {first: names[0], last: names.at(-1)}) : names.join(', ')})
          : !n ? words('before') : year === region.to ? words('latest') : t('map.quiet', {n});
      },
      bind(root, go, stop) {
        const pick = i => {
          const s = stations[i], g = root.querySelector(`.st[data-i="${i}"]`);
          if (g.classList.contains('hide')) go(s.openings.length ? region.to : future); else stop();
          root.querySelector('.on')?.classList.remove('on');
          g.classList.add('on');
          root.querySelector('select').value = i;
          root.querySelector('.info').textContent = `${s.name}. ${[...s.openings.map(o => t('map.station', {line: `M${o.line}`, date: date(o.opened)})), ...(s.planned ?? []).map(line => words(`planned.${line}`))].join(' ')}`;
        };
        root.querySelector('.map').addEventListener('click', e => { const g = e.target.closest('.st'); if (g) pick(g.dataset.i); });
        root.querySelector('select').addEventListener('change', e => { if (e.target.value) pick(e.target.value); });
      }
    };
  },

  country(region, paths, words, future) {
    const planned = paths.planned ?? [];
    return {
      years: paths.lines.map(line => line[0]),
      svg: () => `<clipPath id="clip-${region.id}"><path d="${paths.land}"/></clipPath><path class="land" d="${paths.land}"/>
        <g clip-path="url(#clip-${region.id})"><path class="river" stroke-width="${region.river.width}" d="${paths.rivers}"/><path class="rail" d="${paths.rail}"/></g>
        ${paths.lines.map(([year, , d, speed = '']) => `<path class="line ${speed}" data-year="${year}" d="${d}"/>`).join('')}
        ${planned.map(([, d, stage = '']) => `<path class="line planned ${stage}" data-year="${future}" d="${d}"/>`).join('')}
        ${paths.cities.map(([name, x, y]) => `<circle class="town ${region.labels[name]?.minor ? 'minor' : ''}" cx="${x}" cy="${y}" r="7"/>${label(words('cities')[name] ?? name, x, y - 15, region.labels[name], 12)}`).join('')}`,
      panel: () => `<ol class="lines"></ol><p class="small">${words('note')} ${t('map.last', {y: Math.max(...paths.lines.map(line => line[0]))})}</p>`,
      show(root, year) {
        const seen = paths.lines.filter(line => line[0] <= year), newest = year === future ? future : seen.at(-1)?.[0];
        for (const el of root.querySelectorAll('.line:not(.planned)')) el.classList.toggle('new', +el.dataset.year === newest);
        const stage = (key, lines) => `<li class="stage"><i class="${key}"></i>${words('stages')[key]}</li>${lines.map(([id]) => `<li class="soon"><b>${words('planned')[id][0]}</b><span>${words('planned')[id][1]}</span></li>`).join('')}`;
        const soon = year === future ? stage('soon', planned.filter(line => !line[2])) + stage('later', planned.filter(line => line[2])) : '';
        root.querySelector('.lines').innerHTML = soon + seen.toReversed().map(([y, id, , speed = '']) => `<li class="${speed} ${y === newest ? 'new' : ''}"><b>${y}</b><span>${words('lines')[id]}</span></li>`).join('');
      },
      bind() {}
    };
  }
};

// Stands for this script: without it there are no map sections to carry the notice.
App.view('maps', () => {});
for (const region of SITE.regions) {
  const root = document.createElement('section');
  root.id = region.id;
  root.className = `band ${region.tone}`;
  root.dataset.country = region.country;
  App.$('maps').append(root);
  let paths, kind, future, stops, year = region.to, timer = 0;
  const words = key => t(`regions.${region.id}.${key}`);

  App.view(region.id, () => {
    clearInterval(timer); timer = 0;
    root.innerHTML = `<h2>${words('title')}</h2>`;
    paths ??= MAPS[region.id];
    future ??= paths.planned && region.to + 1;
    kind ??= KINDS[region.kind](region, paths, words, future);
    stops ??= [...new Set([region.from, ...kind.years, region.to, future ?? region.to])].sort((a, b) => a - b);
    root.innerHTML = `<h2>${words('title')}</h2><p class="intro">${words('intro')}</p>
      <div class="mapwrap" style="--ratio:${paths.w / paths.h}"><svg class="map ${region.kind}" viewBox="0 0 ${paths.w} ${paths.h}" role="img" aria-label="${words('alt')}">${kind.svg()}</svg>
      <div class="side"><p class="year"></p><label for="${region.id}-year">${t('map.year')}</label>
      <input type="range" id="${region.id}-year" min="${region.from}" max="${future ?? region.to}" value="${year}">
      <button type="button" class="act">${t('map.play')}</button>${kind.panel()}<p class="small">${t('map.data')}: ${region.data.map(key => App.link(SITE.mapData[key], t(`footer.${key}`)) + (key === 'osm' ? ' (ODbL)' : '')).join(', ')}</p></div></div>`;
    const slider = root.querySelector('input'), play = root.querySelector('.side .act');
    const show = y => {
      year = y;
      slider.value = y;
      root.querySelector('.year').textContent = slider.ariaValueText = y === future ? t('map.planned') : y;
      for (const el of root.querySelectorAll('[data-year]')) el.classList.toggle('hide', +el.dataset.year > y);
      root.querySelector('.map').classList.toggle('ahead', y === future);
      kind.show(root, y);
    };
    const stop = () => { clearInterval(timer); timer = 0; play.textContent = t('map.play'); };
    slider.addEventListener('input', () => { stop(); show(+slider.value); });
    play.addEventListener('click', () => {
      if (timer) return stop();
      let i = 0;
      show(stops[0]);
      play.textContent = t('map.stop');
      timer = setInterval(() => ++i < stops.length ? show(stops[i]) : stop(), 1100);
    });
    kind.bind(root, y => { stop(); show(y); }, stop);
    scaler.disconnect();
    document.querySelectorAll('.map').forEach(map => scaler.observe(map));
    show(year);
  });
}
}
