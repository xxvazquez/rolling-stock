// One interactive map per entry in SITE.regions.
{
const {t, date} = App;
const scaler = new ResizeObserver(entries => entries.forEach(e => { if (e.contentRect.width) e.target.style.setProperty('--k', 1000 / e.contentRect.width); }));
const yearOf = iso => +iso.slice(0, 4);

function label(name, x, y, {side = 'right', dx = 0, dy = 0, minor} = {}, gap) {
  const [shift, lift, anchor] = {right: [gap, 0, 'start'], left: [-gap, 0, 'end'], above: [0, -gap, 'middle']}[side];
  return `<text class="${minor ? 'minor' : ''}" x="${x + shift + dx}" y="${y + lift + dy}" text-anchor="${anchor}">${name}</text>`;
}

// Each kind gives: svg (the drawing), panel (what sits under the slider), years (stops for the play button) and bind.
const KINDS = {
  city(region, paths) {
    const stations = Object.values(paths.stations.reduce((all, [name, line, opened, x, y]) => {
      (all[name] ??= {name, x, y, openings: []}).openings.push({line, opened});
      return all;
    }, {}));
    const first = s => Math.min(...s.openings.map(o => yearOf(o.opened)));
    const dot = (s, i) => `<g class="st" data-i="${i}" data-year="${first(s)}" tabindex="0" role="button" aria-label="${s.name}">
      <circle cx="${s.x}" cy="${s.y}" r="17" fill="transparent"/><circle class="dot" cx="${s.x}" cy="${s.y}" r="${s.openings.length > 1 ? 12 : 8}"/>
      ${region.labels[s.name] ? label(s.name, s.x, s.y + 6, region.labels[s.name], 18) : ''}</g>`;
    const words = key => t(`regions.${region.id}.${key}`);
    return {
      years: [region.from, ...new Set(paths.stations.map(s => yearOf(s[2])).sort()), region.to],
      svg: () => `<path class="river" stroke-width="${region.river.width}" d="${paths.river}"/><path class="city" d="${paths.city}"/><path class="tram" d="${paths.tram}"/><path class="wkd" d="${paths.wkd}"/>
        ${paths.metro.map(([line, opened, d]) => `<path class="m${line}" data-year="${yearOf(opened)}" d="${d}"/>`).join('')}
        ${stations.map(dot).join('')}<text class="rname" x="${region.river.x}" y="${region.river.y}">${words('river')}</text>`,
      panel: () => `<p class="info" aria-live="polite"></p><ul class="legend">${region.legend.map(key => `<li><i class="${key}"></i>${words(`legend.${key}`)}</li>`).join('')}</ul>`,
      show(root, year) {
        for (const el of root.querySelectorAll('[data-year]')) el.classList.toggle('hide', +el.dataset.year > year);
        root.querySelector('.on')?.classList.remove('on');
        const n = stations.filter(s => first(s) <= year).length;
        const names = stations.filter(s => s.openings.some(o => yearOf(o.opened) === year)).map(s => s.name);
        root.querySelector('.info').textContent = names.length ? t('map.opened', {n, names: names.length > 4 ? t('map.range', {first: names[0], last: names.at(-1)}) : names.join(', ')})
          : !n ? words('before') : year === region.to ? words('latest') : t('map.quiet', {n});
      },
      bind(root) {
        const pick = g => {
          const s = stations[g.dataset.i];
          root.querySelector('.on')?.classList.remove('on');
          g.classList.add('on');
          root.querySelector('.info').textContent = `${s.name}. ${s.openings.map(o => t('map.station', {line: `M${o.line}`, date: date(o.opened)})).join(' ')}`;
        };
        const map = root.querySelector('.map');
        map.addEventListener('click', e => { const g = e.target.closest('.st'); if (g) pick(g); });
        map.addEventListener('keydown', e => {
          const g = e.target.closest('.st');
          if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g); }
        });
      }
    };
  },

  country(region, paths) {
    const words = key => t(`regions.${region.id}.${key}`);
    return {
      years: [...new Set(paths.lines.map(line => line[0]))],
      svg: () => `<clipPath id="clip-${region.id}"><path d="${paths.land}"/></clipPath><path class="land" d="${paths.land}"/>
        <g clip-path="url(#clip-${region.id})"><path class="river" stroke-width="${region.river.width}" d="${paths.rivers}"/><path class="rail" d="${paths.rail}"/></g>
        ${paths.lines.map(([year, , d, speed = '']) => `<path class="line ${speed}" data-year="${year}" d="${d}"/>`).join('')}
        ${paths.cities.map(([name, x, y]) => `<circle class="town ${region.labels[name]?.minor ? 'minor' : ''}" cx="${x}" cy="${y}" r="7"/>${label(words('cities')[name] ?? name, x, y - 8, region.labels[name], 12)}`).join('')}`,
      panel: () => `<ol class="lines"></ol><p class="small">${words('note')}</p>`,
      show(root, year) {
        const seen = paths.lines.filter(line => line[0] <= year), newest = seen.at(-1)?.[0];
        for (const el of root.querySelectorAll('.line')) {
          el.classList.toggle('hide', +el.dataset.year > year);
          el.classList.toggle('new', +el.dataset.year === newest);
        }
        root.querySelector('.lines').innerHTML = seen.toReversed().map(([y, id, , speed = '']) => `<li class="${speed} ${y === newest ? 'new' : ''}"><b>${y}</b><span>${words('lines')[id]}</span></li>`).join('');
      },
      bind() {}
    };
  }
};

for (const region of SITE.regions) {
  const paths = MAPS[region.id], kind = KINDS[region.kind](region, paths);
  const root = document.createElement('section');
  root.id = region.id;
  root.className = `band ${region.tone}`;
  root.dataset.country = region.country;
  App.$('maps').append(root);
  let year = region.start, timer = 0;

  App.view(() => {
    clearInterval(timer); timer = 0;
    const words = key => t(`regions.${region.id}.${key}`);
    root.innerHTML = `<h2>${words('title')}</h2><p class="intro">${words('intro')}</p>
      <div class="mapwrap" style="--ratio:${paths.w / paths.h}"><svg class="map ${region.kind}" viewBox="0 0 ${paths.w} ${paths.h}" role="group" aria-label="${words('alt')}">${kind.svg()}</svg>
      <div class="side"><p class="year"></p><label for="${region.id}-year">${t('map.year')}</label>
      <input type="range" id="${region.id}-year" min="${region.from}" max="${region.to}" value="${year}">
      <button type="button">${t('map.play')}</button>${kind.panel()}<p class="small">${t('map.data')}: ${region.data.map(key => App.link(SITE.mapData[key], t(`footer.${key}`)) + (key === 'osm' ? ' (ODbL)' : '')).join(', ')}</p></div></div>`;
    const slider = root.querySelector('input'), play = root.querySelector('.side button');
    const show = y => { year = y; slider.value = y; root.querySelector('.year').textContent = y; kind.show(root, y); };
    const stop = () => { clearInterval(timer); timer = 0; play.textContent = t('map.play'); };
    slider.addEventListener('input', () => { stop(); show(+slider.value); });
    play.addEventListener('click', () => {
      if (timer) return stop();
      let i = 0;
      show(kind.years[0]);
      play.textContent = t('map.stop');
      timer = setInterval(() => ++i < kind.years.length ? show(kind.years[i]) : stop(), 1100);
    });
    kind.bind(root);
    scaler.disconnect();
    document.querySelectorAll('.map').forEach(map => scaler.observe(map));
    show(year);
  });
}
}
