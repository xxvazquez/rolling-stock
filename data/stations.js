// The stations section, in the order shown. y is the year on the card and photo a key in data/credits.js; the words live in lang/ under stations.items.
// country as in data/vehicles.js. region groups the stations of a country: warsaw | poland, madrid | spain. at is the part of the photo to keep in the crop, as in data/interiors.js.
const STATIONS = [
  {id: 'wilson', region: 'warsaw', y: 2005, photo: 'x_wilson'},
  {id: 'nowyswiat', region: 'warsaw', y: 2015, photo: 's_nowyswiat'},
  {id: 'centralna', region: 'warsaw', y: 1975, photo: 's_centralna'},
  {id: 'ochota', region: 'warsaw', y: 1963, photo: 's_ochota'},
  {id: 'krakow', region: 'poland', y: 1847, photo: 's_krakow'},
  {id: 'wroclaw', region: 'poland', y: 1857, photo: 's_wroclaw'},
  {id: 'skierniewice', region: 'poland', y: 1875, photo: 's_skierniewice'},
  {id: 'przemysl', region: 'poland', y: 1895, photo: 's_przemysl'},
  {id: 'gdansk', region: 'poland', y: 1900, photo: 's_gdansk'},
  {id: 'lodz', region: 'poland', y: 2016, photo: 's_lodz'},
  {id: 'atocha', country: 'es', region: 'madrid', y: 1892, photo: 's_atocha'},
  {id: 'chamberi', country: 'es', region: 'madrid', y: 1919, photo: 's_chamberi'},
  {id: 'delicias', country: 'es', region: 'madrid', y: 1880, photo: 's_delicias'},
  {id: 'canfranc', country: 'es', region: 'spain', y: 1928, photo: 's_canfranc'},
  {id: 'franca', country: 'es', region: 'spain', y: 1929, photo: 's_franca'},
  {id: 'valencia', country: 'es', region: 'spain', y: 1917, photo: 's_valencia'},
  {id: 'toledo', country: 'es', region: 'spain', y: 1919, photo: 's_toledo'},
  {id: 'concordia', country: 'es', region: 'spain', y: 1902, photo: 's_concordia'},
  {id: 'almeria', country: 'es', region: 'spain', y: 1895, photo: 's_almeria'},
  {id: 'zaragoza', country: 'es', region: 'spain', y: 2003, photo: 's_zaragoza'}
];
