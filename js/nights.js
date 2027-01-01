// Night trains from Poland: routes abroad and within the country, each on its own panel.
{
const {$, t, city} = App;
const {read, page, routes} = NIGHTS;
const row = ({train, ends, stops, short}) => `<li><b>${ends.map(city).join(' – ')}</b><span>${[`${train}.`, stops.length && t('nights.stops', {cities: stops.map(city).join(', ')}), short && t('nights.short', {date: App.date(short.from), city: city(short.at)})].filter(Boolean).join(' ')}</span></li>`;
const panel = (key, list) => `<div class="slip"><h3>${t(`nights.${key}`)}</h3><ul>${list.map(row).join('')}</ul></div>`;
App.view('nights', () => {
  $('night-routes').innerHTML = panel('abroad', routes.filter(r => r.abroad)) + panel('home', routes.filter(r => !r.abroad));
  $('night-source').innerHTML = t('nights.source', {date: App.date(read), operator: App.link(page, 'PKP Intercity')});
});
}
