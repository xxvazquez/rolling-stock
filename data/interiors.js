// The interiors gallery, in the order shown. photo is a key in data/credits.js; its title and text live in lang/ under inside.captions.
// vehicle links to a dossier when the vehicle is in the register. at is the part of a tall photo to keep in the crop: 0 is the top, 100 the bottom.
// country: 'es' for Spain, 'both' for the international Wagons-Lits cars. Without it an interior is Polish.
const INTERIORS = [
  {photo: 'i_fresa', country: 'es', at: 80},
  {photo: 'c31', country: 'es'},
  {photo: 'i_lits', country: 'both', at: 20},
  {photo: 'i_ciwl', country: 'both'},
  {photo: 'i_kitchen', country: 'both'},
  {photo: 'i_wars'},
  {photo: 'i_blau', country: 'es', vehicle: 'blau'},
  {photo: 'i_sollercab', country: 'es', vehicle: 'soller'},
  {photo: 'i_k', vehicle: 'k'},
  {photo: 'i_13n', vehicle: '13n'},
  {photo: 'i_7000', country: 'es', vehicle: 'm7000'},
  {photo: 'i_varsovia', vehicle: 'varsovia'}
];
