// Figures for each vehicle, in order of first year. Words live in lang/, under the same id.
// kind: tram | metro | train. speed in km/h, len in metres, power in kW, total = seated and standing passengers.
// Every figure is repeated beside its source in SOURCES.md, and the check compares the two.
// wiki: true when some of the figures other than years have no official source and rest on Wikipedia, as marked in SOURCES.md; the dossier says so.
// country: 'es' for Spain. A vehicle without it is Polish. y decides the order on the page.
// made: the year the first one was built. Set it only from a source; the quiz compares ages by it and leaves out a vehicle without it.
// from: the countries where it was built, as two-letter codes of today's countries. Set it only from an official source, listed in SOURCES.md.
// years: the years of building. Years in service are words, so they are in lang/ ("since 1992").
// sound: a recording of the same type in sounds/, credited in data/credits.js; its words in lang/ are under heard.
// A missing field means no figure was found.
const VEHICLES = [
  {id: 'mataro', kind: 'train', country: 'es', y: 1848, from: ['gb'], photos: ['mataro']},
  {id: 'borsig', kind: 'train', y: 1850, maker: 'Borsig, Berlin', from: ['de'], photos: ['ww'], wiki: true},
  {id: 'gkw', kind: 'train', y: 1853, photos: ['gkw']},
  {id: 'horse', kind: 'tram', y: 1866, total: 30, photos: ['horse1'], wiki: true},
  {id: 'blau', kind: 'tram', country: 'es', name: 'Tramvia Blau', y: 1901, maker: 'Can Girona, Barcelona', from: ['es'], photos: ['blau', 'i_blau']},
  {id: 'ok1', kind: 'train', name: 'Ok1', y: 1906, made: 1906, years: '1906–1923', speed: 100, len: 18.59, power: 662, from: ['de'], photos: ['ok1'], sound: 'p8'},
  {id: 'a', kind: 'tram', y: 1906, years: '1906–1912', maker: 'Falkenried / MAN', len: 9.1, from: ['de'], photos: ['a']},
  {id: 'soller', kind: 'tram', country: 'es', y: 1913, maker: 'Carde y Escoriaza, Zaragoza', from: ['es'], photos: ['soller', 'i_sollercab'], sound: 'soller'},
  {id: 'cuatro', kind: 'metro', country: 'es', y: 1919, from: ['es'], photos: ['cuatro']},
  {id: 'ok22', kind: 'train', name: 'Ok22', y: 1923, made: 1923, years: '1923–1934', maker: 'Hanomag, Fablok', built: 190, speed: 100, len: 18.64, power: 721, from: ['pl', 'de'], photos: ['ok22']},
  {id: 'ekd', kind: 'train', name: 'EKD EN80', y: 1927, made: 1927, maker: 'English Electric', built: 20, speed: 70, len: 13.4, power: 144, seats: 38, total: 68, from: ['gb'], photos: ['ekd'], wiki: true},
  {id: 'pt31', kind: 'train', name: 'Pt31', y: 1932, made: 1932, years: '1932–1939', maker: 'Fablok, Chrzanów', built: 98, speed: 110, len: 23.96, power: 1470, from: ['pl'], photos: ['pt31'], wiki: true},
  {id: 'lux', kind: 'train', name: 'Luxtorpeda', y: 1933, made: 1933, maker: 'Austro-Daimler, Fablok', built: 6, speed: 115, len: 22.5, power: 184, seats: 56, from: ['pl', 'at'], photos: ['lux'], wiki: true},
  {id: 'pm36', kind: 'train', name: 'Pm36', y: 1937, made: 1937, years: '1937', maker: 'Fablok, Chrzanów', built: 2, speed: 140, len: 23.64, power: 1323, from: ['pl'], photos: ['pm36', 'pm361']},
  {id: 'k', kind: 'tram', y: 1940, made: 1940, years: '1940', len: 11.1, from: ['pl'], photos: ['k', 'i_k']},
  {id: 'ty2', kind: 'train', name: 'Ty2', y: 1942, made: 1942, years: '1942–1945', speed: 80, len: 22.98, power: 787, from: ['de', 'pl'], photos: ['ty2']},
  {id: 'pcc', kind: 'tram', country: 'es', name: 'Madrid PCC', y: 1944, maker: 'Fiat, CAF, MMC', len: 13.35, seats: 26, total: 100, from: ['es', 'it'], photos: ['pcc']},
  {id: 'n', kind: 'tram', name: 'Konstal N', y: 1948, made: 1948, years: '1948–1956', built: 516, speed: 55, len: 10.4, power: 120, seats: 16, total: 96, from: ['pl'], photos: ['n'], sound: 'n26', wiki: true},
  {id: 'talgo2', kind: 'train', country: 'es', name: 'Talgo II', y: 1950, made: 1949, maker: 'American Car and Foundry', speed: 120, from: ['us'], photos: ['talgo2']},
  {id: 'ol49', kind: 'train', name: 'Ol49', y: 1951, made: 1951, years: '1951–1954', maker: 'Fablok, Chrzanów', built: 116, speed: 100, len: 20.68, power: 949, from: ['pl'], photos: ['ol49']},
  {id: 'conf', kind: 'train', country: 'es', name: '242F Confederación', y: 1955, made: 1955, years: '1955–1957', maker: 'La Maquinista, Barcelona', built: 10, power: 1986, from: ['es'], photos: ['conf']},
  {id: '13n', kind: 'tram', name: 'Konstal 13N', y: 1959, made: 1959, years: '1959–1969', maker: 'Konstal, Chorzów', built: 838, speed: 68, len: 13.4, power: 166, seats: 21, total: 115, from: ['pl'], photos: ['n13', 'i_13n'], sound: 't13n', wiki: true},
  {id: 'en57', kind: 'train', name: 'EN57', y: 1961, made: 1961, years: '1961–1993', maker: 'Pafawag, Wrocław', built: 1452, speed: 110, len: 64.77, power: 608, seats: 212, from: ['pl'], photos: ['en57'], sound: 'en57'},
  {id: 'eu07', kind: 'train', name: 'EU07', y: 1964, made: 1964, years: '1964–1992', maker: 'Pafawag, HCP', built: 483, speed: 125, len: 15.92, power: 2000, from: ['pl'], photos: ['eu07'], wiki: true},
  {id: '102na', kind: 'tram', name: 'Konstal 102Na', y: 1970, made: 1970, years: '1970–1973', maker: 'Konstal, Chorzów', speed: 55, len: 19.3, power: 166, seats: 32, total: 185, from: ['pl'], photos: ['k102'], wiki: true},
  {id: 'ep08', kind: 'train', name: 'EP08', y: 1972, made: 1972, years: '1972–1976', maker: 'Pafawag, Wrocław', built: 15, speed: 140, len: 15.94, power: 2000, from: ['pl'], photos: ['ep08'], wiki: true},
  {id: 'r269', kind: 'train', country: 'es', name: 'Renfe 269', y: 1973, made: 1973, years: '1973–1985', maker: 'Mitsubishi, Westinghouse, CAF', built: 265, speed: 160, len: 17.27, power: 3100, from: ['es'], photos: ['l269'], sound: 'r269'},
  {id: 'r440', kind: 'train', country: 'es', name: 'Renfe 440', y: 1974, made: 1974, years: '1974–1985', maker: 'CAF, Macosa', built: 255, speed: 140, power: 1160, seats: 260, from: ['es'], photos: ['r440']},
  {id: '105na', kind: 'tram', name: 'Konstal 105Na', y: 1979, made: 1979, years: '1979–1992', maker: 'Konstal, Chorzów', built: 2134, speed: 70, len: 13.5, power: 166, seats: 20, total: 125, from: ['pl'], photos: ['na105'], wiki: true},
  {id: 'ep09', kind: 'train', name: 'EP09', y: 1986, made: 1986, years: '1986–1997', maker: 'Pafawag, Wrocław', built: 47, speed: 160, len: 16.74, power: 2920, from: ['pl'], photos: ['ep09'], wiki: true},
  {id: 'm81', kind: 'metro', y: 1990, maker: 'Metrowagonmash, Wagonmash', speed: 90, len: 115.26, power: 2640, seats: 256, total: 1200, from: ['ru'], photos: ['m81']},
  {id: 's100', kind: 'train', country: 'es', name: 'Renfe S-100', y: 1992, made: 1991, maker: 'Alstom', speed: 300, len: 200.15, power: 8800, photos: ['s100']},
  {id: 'bilbao', kind: 'metro', country: 'es', name: 'Bilbao 500', y: 1995, made: 1995, maker: 'CAF', speed: 80, len: 72.12, power: 2880, seats: 112, total: 600, photos: ['bil1']},
  {id: 'm98', kind: 'metro', name: 'Alstom Metropolis 98B', y: 2000, made: 2000, years: '2000–2005', built: 18, speed: 90, len: 116.74, seats: 264, total: 1454, power: 2880, from: ['pl', 'es'], photos: ['m98'], wiki: true},
  {id: 'm7000', kind: 'metro', country: 'es', name: 'Madrid 7000', y: 2002, made: 2001, years: '2001–2004', maker: 'AnsaldoBreda', speed: 110, len: 108.06, from: ['it'], photos: ['m7000', 'i_7000']},
  {id: 'civia', kind: 'train', country: 'es', name: 'Civia 465', y: 2003, maker: 'CAF, Siemens, Alstom, Bombardier', speed: 120, len: 98.05, power: 2200, seats: 277, photos: ['civia']},
  {id: 'b9000', kind: 'metro', country: 'es', name: 'Barcelona 9000', y: 2006, maker: 'Alstom', len: 85.86, seats: 112, total: 959, from: ['es'], photos: ['b9000']},
  {id: 's103', kind: 'train', country: 'es', name: 'Renfe S-103', y: 2007, maker: 'Siemens', built: 26, speed: 350, len: 200, power: 8800, seats: 404, from: ['de', 'es'], photos: ['s103', 'i_s103']},
  {id: 'swing', kind: 'tram', name: 'Pesa Swing', y: 2010, made: 2010, maker: 'Pesa, Bydgoszcz', speed: 70, len: 30.12, power: 420, seats: 40, total: 201, from: ['pl'], photos: ['swing'], wiki: true},
  {id: 'zaragoza', kind: 'tram', country: 'es', name: 'CAF Urbos 3', y: 2011, maker: 'CAF', len: 32, seats: 52, total: 200, from: ['es'], photos: ['zar2']},
  {id: 'en97', kind: 'train', name: 'EN97', y: 2011, made: 2011, years: '2011–2012', maker: 'Pesa, Bydgoszcz', built: 14, speed: 80, len: 60, power: 1440, seats: 124, total: 500, from: ['pl'], photos: ['en97']},
  {id: 'impuls', kind: 'train', name: 'Newag Impuls', y: 2012, made: 2012, maker: 'Newag, Nowy Sącz', speed: 160, from: ['pl'], photos: ['impuls']},
  {id: 'griffin', kind: 'train', name: 'Newag Griffin', y: 2012, made: 2012, maker: 'Newag', speed: 200, len: 19.9, from: ['pl'], photos: ['griffin']},
  {id: 'inspiro', kind: 'metro', name: 'Siemens Inspiro', y: 2013, years: '2013–2015', maker: 'Siemens, Newag', built: 35, speed: 90, len: 117.77, power: 2240, seats: 232, total: 1500, from: ['pl', 'at'], photos: ['inspiro']},
  {id: 'ed250', kind: 'train', name: 'ED250 Pendolino', y: 2014, made: 2013, years: '2013–2014', maker: 'Alstom, Savigliano', built: 20, speed: 250, len: 187.4, power: 5500, seats: 402, from: ['it'], photos: ['ed250', 'ed2501']},
  {id: 'jazz', kind: 'tram', name: 'Pesa Jazz 134N', y: 2015, years: '2015', maker: 'Pesa, Bydgoszcz', built: 30, len: 19.3, seats: 27, total: 132, speed: 70, from: ['pl'], photos: ['jazz']},
  {id: 'krakowiak', kind: 'tram', name: 'Krakowiak', y: 2015, years: '2015', maker: 'Pesa, Bydgoszcz', built: 36, speed: 80, len: 42.83, power: 630, seats: 93, from: ['pl'], photos: ['krakowiak'], wiki: true},
  {id: 'dart', kind: 'train', name: 'Pesa Dart', y: 2015, made: 2015, years: '2015', maker: 'Pesa, Bydgoszcz', built: 20, speed: 160, len: 150.23, power: 2400, seats: 354, from: ['pl'], photos: ['dart1', 'dart']},
  {id: 'gamma', kind: 'tram', name: 'Moderus Gamma', y: 2016, made: 2016, maker: 'Modertrans, Biskupice', len: 32.01, seats: 66, total: 244, from: ['pl'], photos: ['gamma']},
  {id: 'hyundai', kind: 'tram', name: 'Hyundai Rotem 140N', y: 2021, made: 2021, maker: 'Hyundai Rotem, Changwon', built: 123, speed: 70, len: 32.9, seats: 31, total: 240, from: ['kr'], photos: ['hyundai']},
  {id: 'varsovia', kind: 'metro', name: 'Škoda Varsovia', y: 2022, maker: 'Škoda Transportation', built: 37, speed: 90, len: 119.01, seats: 230, total: 1440, power: 2400, from: ['cz'], photos: ['varsovia', 'i_varsovia']},
  {id: 's106', kind: 'train', country: 'es', name: 'Renfe S-106', y: 2024, maker: 'Talgo', built: 30, speed: 330, len: 202, power: 8000, seats: 507, from: ['es'], photos: ['s106']}
];

// Dated events. country works as above. Text and captions live in lang/ under the year, or under id when two events share a year.
const CHRONICLE = [
  {y: 1800},
  {y: 1842},
  {y: 1845, photo: 'ww2'},
  {y: 1848, country: 'es', photo: 'mataro'},
  {y: 1866, photo: 'horse'},
  {y: 1871, country: 'es'},
  {y: 1893},
  {y: 1908, photo: 'x_1907'},
  {y: 1919, country: 'es'},
  {y: 1925},
  {y: 1936},
  {y: 1939},
  {y: 1950, country: 'es', photo: 'talgo2'},
  {y: 1951},
  {y: 1992, country: 'es', photo: 's100'},
  {y: 1995, photo: 'x_wilson'},
  {y: 2013, photo: 'ed2501'},
  {y: 2015, photo: 'inspiro'},
  {y: 2026}
];
