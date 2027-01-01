// The stations of note in the chosen country, in colour, filtered by region.
{
const {$, t} = App;
let region = 'all';
function draw() {
  const here = STATIONS.filter(App.local), regions = Object.entries(t('stations.regions')).filter(([key]) => key === 'all' || here.some(s => s.region === key));
  if (!regions.some(([key]) => key === region)) region = 'all';
  $('stations-intro').textContent = t(`stations.intro.${App.country}`);
  $('station-regions').innerHTML = App.choices(Object.fromEntries(regions), region);
  $('stops').innerHTML = here.filter(s => region === 'all' || s.region === region).map(({id, y, photo, at = 50}) => {
    const {name, text, facts} = t('stations.items')[id];
    return `<li>${App.exhibit(photo, at, name, `<h3>${name} <span>${y}</span></h3><p>${text}</p><ul>${facts.map(f => `<li>${f}</li>`).join('')}</ul>`)}</li>`;
  }).join('');
}
App.onChoice($('station-regions'), key => { region = key; draw(); });
App.view('stations', draw);
}
