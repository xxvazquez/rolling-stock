// The gallery of interiors, in colour. Its buttons open a dossier through the listener in register.js.
{
const {$, t} = App;
App.view(() => {
  $('rooms').innerHTML = INTERIORS.map(({photo, vehicle, at = 50}) => {
    const {title, text} = t('inside.captions')[photo], c = CREDITS[photo];
    return `<li><figure style="--at:${at}%">${App.photo(photo, title)}<figcaption><h3>${title}</h3><p>${text}</p><small>${t('dossier.photo')}: ${c.by}, <a href="${c.page}">${c.lic}</a></small></figcaption></figure>
      ${vehicle ? `<button type="button" data-dossier="${vehicle}" aria-label="${t('inside.open')}: ${App.vehicle(vehicle).name}">${t('inside.open')}</button>` : ''}</li>`;
  }).join('');
});
}
