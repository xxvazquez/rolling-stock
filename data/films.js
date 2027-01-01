// The films section. Words live in lang/ under films.items and films.newsreels.
// FILMS play in YouTube's player: video is the YouTube id, by is the channel of the archive, museum or company that published it.
// country: 'es' for Spain; without it a film is Polish. start skips the sponsors' logos, in seconds.
const FILMS = [
  {id: 'barcelona', country: 'es', video: 'FTKuV8-BbDs', by: 'Museu d’Història de Catalunya'},
  {id: 'tren', country: 'es', video: 'g1BrIXnurMI', start: 9, by: 'Revista Vía Libre'},
  {id: 'renfe', country: 'es', video: '23lApmy1aE0', start: 9, by: 'Revista Vía Libre'},
  {id: 'ruins', video: 'B-e4b84jxN0', by: 'British Pathé'},
  {id: 'traffic', video: 'psUqHwc5RA8', by: 'British Pathé'},
  {id: 'talgo', country: 'es', video: 'rNd4ScMcgds', by: 'Talgo'}
];
// NEWSREELS are only linked, because the archive forbids copying. node is the page number in its repository, added to ARCHIVE.
const ARCHIVE = 'https://repozytorium.fn.org.pl/?q=pl/node/';
const NEWSREELS = [
  {y: 1927, node: 8147},
  {y: 1946, node: 4657},
  {y: 1951, node: 6813},
  {y: 1960, node: 10109},
  {y: 1974, node: 9657}
];
