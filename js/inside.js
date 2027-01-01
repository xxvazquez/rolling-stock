// The gallery of interiors, in colour. Its buttons open a dossier through the listener in register.js.
{
const {$, t} = App;
App.view('inside', () => {
  $('rooms').innerHTML = INTERIORS.filter(App.local).map(({photo, vehicle, at = 50}) => {
    const {title, text} = t('inside.captions')[photo];
    return `<li>${App.exhibit(photo, at, title, `<h3>${title}</h3><p>${text}</p>`)}
      ${vehicle ? `<button type="button" class="way-in" data-dossier="${vehicle}" aria-label="${t('inside.open')}: ${App.vehicle(vehicle).name}">${t('inside.open')}</button>` : ''}</li>`;
  }).join('');
});
}
