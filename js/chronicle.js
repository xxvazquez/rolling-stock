// The chronicle: a sideways strip of postcards.
{
const {$, t, still} = App;
const strip = $('events');
const slide = way => strip.scrollBy({left: way * Math.min(strip.clientWidth * .85, 640), behavior: still.matches ? 'auto' : 'smooth'});
$('prev').addEventListener('click', () => slide(-1));
$('next').addEventListener('click', () => slide(1));
strip.addEventListener('keydown', e => {
  const way = {ArrowLeft: -1, ArrowRight: 1}[e.key];
  if (way && App.plainKey(e)) { e.preventDefault(); slide(way); }
});
App.view('chronicle', () => {
  strip.innerHTML = CHRONICLE.filter(App.local).map(({id, y, photo}) => {
    const {text, caption} = t('events')[id ?? y];
    return `<li>${photo ? `<div class="pic">${App.photo(photo, caption)}</div>` : ''}<b>${y}</b><p>${text}</p>${photo ? `<small>${caption}</small>` : ''}</li>`;
  }).join('');
});
}
