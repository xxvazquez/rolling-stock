// Old films in YouTube's player, which loads only when Play is pressed, and links to newsreels in the Polish film archive.
{
const {$, t} = App;
let film;
const watch = f => `https://www.youtube.com/watch?v=${f.video}`;
const words = f => t('films.items')[f.id];
function draw() {
  const list = FILMS.filter(App.local);
  if (!list.includes(film)) film = list[0];
  const {when, name, text} = words(film);
  $('screen').innerHTML = `<div class="opening"><b>${when}</b><h3>${name}</h3><p>${text}</p><button type="button" class="act">${t('films.play')}</button></div>`;
  $('reels').innerHTML = list.map(f => {
    const {when, name, about} = words(f);
    return `<li><button type="button" data-key="${f.id}" aria-pressed="${f === film}"><b>${when}</b><strong>${name}</strong><span>${about}</span></button></li>`;
  }).join('');
  $('film-source').innerHTML = `${t('films.source')}: <a href="${watch(film)}">${film.by}, YouTube</a>. ${t('films.notice')} <a href="https://www.youtube.com/t/terms">${t('films.terms')}</a>, <a href="https://policies.google.com/privacy">${t('films.privacy')}</a>.`;
  $('newsreels').innerHTML = NEWSREELS.map(({y, node}) => `<li><b>${y}</b> <a href="https://repozytorium.fn.org.pl/?q=pl/node/${node}">${t('films.newsreels')[y]}</a></li>`).join('');
}
App.onChoice($('reels'), id => {
  film = FILMS.find(f => f.id === id);
  draw();
  $('screen').scrollIntoView({block: 'nearest'});
});
$('screen').addEventListener('click', e => {
  if (!e.target.closest('button')) return;
  if (location.protocol === 'file:') return window.open(watch(film)); // YouTube does not play in a page opened from disk
  $('screen').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${film.video}?autoplay=1&rel=0&playsinline=1&start=${film.start ?? 0}" title="${words(film).name}" allow="autoplay; encrypted-media; fullscreen"></iframe>`;
  $('screen').firstChild.focus();
});
App.view('films', draw);
}
