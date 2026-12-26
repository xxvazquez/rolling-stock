// Figures for each vehicle, in order of first year. Words live in lang/, under the same id.
// kind: tram | metro | train. speed in km/h, len in metres, power in kW, total = seated and standing passengers.
// A missing field means no figure was found.
const VEHICLES = [
  {id: 'borsig', kind: 'train', y: 1850, maker: 'Borsig, Berlin', photos: ['ww']},
  {id: 'gkw', kind: 'train', y: 1853, photos: ['gkw']},
  {id: 'horse', kind: 'tram', y: 1866, years: '1866–1908', total: 30, photos: ['horse1']},
  {id: 'ok1', kind: 'train', name: 'Ok1', y: 1906, years: '1906–1923', speed: 100, len: 18.59, power: 662, photos: ['ok1']},
  {id: 'a', kind: 'tram', y: 1906, years: '1906–1912', maker: 'Falkenried / MAN', photos: ['a']},
  {id: 'ok22', kind: 'train', name: 'Ok22', y: 1923, years: '1923–1934', maker: 'Hanomag, Fablok', built: 190, speed: 100, len: 18.94, power: 720, photos: ['ok22']},
  {id: 'ekd', kind: 'train', name: 'EKD EN80', y: 1927, years: '1927–1972', maker: 'English Electric', built: 20, speed: 70, len: 13.4, power: 144, seats: 38, total: 68, photos: ['ekd']},
  {id: 'pt31', kind: 'train', name: 'Pt31', y: 1932, years: '1932–1940', maker: 'Fablok, Chrzanów', built: 110, speed: 110, len: 23.96, power: 1470, photos: ['pt31']},
  {id: 'lux', kind: 'train', name: 'Luxtorpeda', y: 1933, years: '1933–1954', maker: 'Austro-Daimler, Fablok', built: 6, speed: 115, len: 22.5, power: 184, seats: 56, photos: ['lux']},
  {id: 'pm36', kind: 'train', name: 'Pm36', y: 1937, years: '1937', maker: 'Fablok, Chrzanów', built: 2, speed: 140, len: 23.74, power: 1323, photos: ['pm36', 'pm361']},
  {id: 'k', kind: 'tram', y: 1940, years: '1940', photos: ['k']},
  {id: 'ty2', kind: 'train', name: 'Ty2', y: 1942, years: '1942–1945', speed: 80, len: 22.98, photos: ['ty2']},
  {id: 'n', kind: 'tram', name: 'Konstal N', y: 1948, years: '1948–1956', built: 516, speed: 55, len: 10.4, power: 120, seats: 16, total: 83, photos: ['n']},
  {id: 'ol49', kind: 'train', name: 'Ol49', y: 1951, years: '1951–1954', maker: 'Fablok, Chrzanów', built: 116, speed: 100, len: 20.68, power: 949, photos: ['ol49']},
  {id: '13n', kind: 'tram', name: 'Konstal 13N', y: 1959, years: '1959–1969', maker: 'Konstal, Chorzów', built: 836, speed: 68, len: 13.39, power: 166, seats: 21, total: 115, photos: ['n13']},
  {id: 'en57', kind: 'train', name: 'EN57', y: 1961, years: '1961–1993', maker: 'Pafawag, Wrocław', built: 1452, speed: 110, len: 64.97, power: 580, seats: 188, photos: ['en57', 'en571']},
  {id: 'eu07', kind: 'train', name: 'EU07', y: 1964, years: '1964–1992', maker: 'Pafawag, HCP', built: 483, speed: 125, len: 15.92, power: 2000, photos: ['eu07']},
  {id: '102na', kind: 'tram', name: 'Konstal 102Na', y: 1970, years: '1970–1973', maker: 'Konstal, Chorzów', speed: 55, len: 19.3, power: 166, seats: 32, total: 185, photos: ['k102']},
  {id: 'ep08', kind: 'train', name: 'EP08', y: 1972, years: '1972–1976', maker: 'Pafawag, Wrocław', built: 15, speed: 140, len: 15.94, power: 2000, photos: ['ep08']},
  {id: '105na', kind: 'tram', name: 'Konstal 105Na', y: 1979, years: '1979–1992', maker: 'Konstal, Chorzów', built: 2134, speed: 72, len: 13.5, power: 166, seats: 20, total: 125, photos: ['na105']},
  {id: 'ep09', kind: 'train', name: 'EP09', y: 1986, years: '1986–1997', maker: 'Pafawag, Wrocław', built: 47, speed: 160, len: 16.74, power: 2920, photos: ['ep09']},
  {id: 'm81', kind: 'metro', y: 1990, maker: 'Metrowagonmash, Wagonmash', speed: 90, len: 115.26, power: 2640, seats: 256, total: 1200, photos: ['m81']},
  {id: 'm98', kind: 'metro', name: 'Alstom Metropolis 98B', y: 2000, years: '2000–2005', built: 18, speed: 90, len: 116.74, seats: 264, total: 1454, photos: ['m98']},
  {id: 'swing', kind: 'tram', name: 'Pesa Swing', y: 2010, maker: 'Pesa, Bydgoszcz', speed: 70, len: 30.12, power: 420, photos: ['swing']},
  {id: 'en97', kind: 'train', name: 'EN97', y: 2011, years: '2011–2012', maker: 'Pesa, Bydgoszcz', built: 14, speed: 80, len: 60, power: 1440, seats: 124, total: 500, photos: ['en97']},
  {id: 'impuls', kind: 'train', name: 'Newag Impuls', y: 2012, maker: 'Newag, Nowy Sącz', speed: 160, photos: ['impuls']},
  {id: 'griffin', kind: 'train', name: 'Newag Griffin', y: 2012, maker: 'Newag', speed: 200, len: 19.9, photos: ['griffin']},
  {id: 'inspiro', kind: 'metro', name: 'Siemens Inspiro', y: 2013, years: '2013–2015', maker: 'Siemens, Newag', built: 35, speed: 90, len: 117.77, power: 2240, seats: 232, total: 1500, photos: ['inspiro']},
  {id: 'jazz', kind: 'tram', name: 'Pesa Jazz 134N', y: 2015, years: '2015', maker: 'Pesa, Bydgoszcz', built: 30, len: 19.3, seats: 27, total: 132, photos: ['jazz']},
  {id: 'ed250', kind: 'train', name: 'ED250 Pendolino', y: 2014, years: '2011–2014', maker: 'Alstom, Savigliano', built: 20, speed: 250, len: 187.4, power: 5500, seats: 402, photos: ['ed250', 'ed2501']},
  {id: 'krakowiak', kind: 'tram', name: 'Krakowiak', y: 2015, years: '2015', maker: 'Pesa, Bydgoszcz', built: 36, speed: 80, len: 42.83, power: 630, seats: 93, photos: ['twist']},
  {id: 'dart', kind: 'train', name: 'Pesa Dart', y: 2015, years: '2014–2016', maker: 'Pesa, Bydgoszcz', built: 20, speed: 160, len: 150.23, power: 2400, seats: 354, photos: ['dart1', 'dart']},
  {id: 'gamma', kind: 'tram', name: 'Moderus Gamma', y: 2016, maker: 'Modertrans, Biskupice', len: 32.01, seats: 66, total: 244, photos: ['gamma']},
  {id: 'hyundai', kind: 'tram', name: 'Hyundai Rotem 140N', y: 2021, maker: 'Hyundai Rotem, Changwon', built: 123, speed: 70, len: 32.9, seats: 31, total: 240, photos: ['hyundai']},
  {id: 'varsovia', kind: 'metro', name: 'Škoda Varsovia', y: 2022, maker: 'Škoda Transportation', built: 37, speed: 90, len: 119.01, seats: 230, total: 1440, photos: ['varsovia']}
];

// Dated events. Text and captions live in lang/ under the year, or under id when two events share a year.
const CHRONICLE = [
  {y: 1798},
  {y: 1842},
  {y: 1845, photo: 'ww2'},
  {y: 1866, photo: 'horse'},
  {y: 1893},
  {y: 1908, photo: 'x_1907'},
  {y: 1925},
  {y: 1936},
  {y: 1939, photo: 'x_barricade'},
  {y: 1951},
  {y: 1995, photo: 'x_wilson'},
  {y: 2013, photo: 'ed2501'},
  {y: 2015, photo: 'inspiro'},
  {y: 2026}
];
