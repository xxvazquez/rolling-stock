// The stations of note, in colour, filtered by region.
{
const {$, t} = App;
let region = 'all';
function draw() {
  $('station-regions').innerHTML = App.choices(t('stations.regions'), region);
  $('stops').innerHTML = STATIONS.filter(s => region === 'all' || s.region === region).map(({id, y, photo, at = 50}) => {
    const {name, text, facts} = t('stations.items')[id];
    return `<li>${App.exhibit(photo, at, name, `<h3>${name} <span>${y}</span></h3><p>${text}</p><ul>${facts.map(f => `<li>${f}</li>`).join('')}</ul>`)}</li>`;
  }).join('');
}
App.onChoice($('station-regions'), key => { region = key; draw(); });
App.view('stations', draw);
}
