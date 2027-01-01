// Site settings. To add a city or country: add it to tools/maps.json, rebuild the paths,
// then add an entry to regions here and its words to each file in lang/.
const SITE = {
  repo: 'https://github.com/xxvazquez/rolling-stock',
  owner: 'Laura',
  // Where the map data comes from; each region names its sources.
  mapData: {osm: 'https://www.openstreetmap.org/copyright', earth: 'https://www.naturalearthdata.com/'},
  year: 2026,
  language: 'en',
  // The countries of the switch in the menu; the first one opens by default. starters begin the race and pair opens the comparison. at is the part of the cover photo kept in the crop.
  // platform: metres, shown beside the length of the country's vehicles.
  countries: {
    pl: {cover: {photo: 'pm36', at: '60% 40%'}, starters: ['n', 'ok22', 'pm36', 'inspiro', 'ed250'], pair: ['n', 'ed250'], platform: 120},
    es: {cover: {photo: 'mataro', at: '60% 62%'}, starters: ['bilbao', 'talgo2', 'r440', 's100', 's103'], pair: ['pcc', 's106'], platform: 115}
  },
  race: {km: 100, most: 7},
  // zoom is how closely the mystery photo is cropped. Skipped: a later diesel stands in for gkw, m81 is dated by its arrival in Warsaw, and the photo of conf is itself a close-up.
  quiz: {rounds: 10, zoom: 2.6, skip: ['gkw', 'm81', 'conf'],
    // Never the subject of a photo question: the type can be read on the photo, or nothing else on the page looks like it.
    telltale: ['ekd', 'ep08', 'ep09', 'en97', 'griffin', 'r269', 'swing', 'blau', 'horse', 'mataro', 'cuatro', 'zaragoza', 'lux'],
    // Trains that look alike; the wrong names under a photo come from the same group. Trams and metros are groups of their own.
    looks: {steam: ['mataro', 'borsig', 'ok1', 'ok22', 'pt31', 'pm36', 'ty2', 'ol49', 'conf'], engine: ['eu07', 'ep08', 'ep09', 'r269', 'griffin']},
    // telltale: the photo shows the name. rebuilt: the year on the card is not that of the opening, so the age is not asked.
    stations: {telltale: ['krakow', 'wroclaw', 'gdansk', 'zaragoza', 'franca', 'concordia'], rebuilt: ['skierniewice', 'przemysl']},
    // Events whose words give the year away, or that have no exact year or are not over.
    events: {skip: [1800, 1893, 1925, 1936, 1951, 2026]}},

  // country is where the map shows. kind 'city' shows stations by opening date; kind 'country' shows lines by opening year.
  // labels: side is where the name sits (left, right, above or below the dot), dx and dy nudge it, minor names are hidden on phones, past ones beside the planned lines.
  // prefix: what stands before the number of a metro line. scale: how large its dots and lines are drawn, 1 if left out.
  // legend: the kinds of line explained beside the map.
  // planned: the lines in the legend of a city that show only at the slider's last stop, after the year in to.
  regions: [
    {
      id: 'warsaw', country: 'pl', kind: 'city', data: ['osm'], tone: '', from: 1994, to: 2026, prefix: 'M',
      river: {width: 20, x: 625, y: 590},
      legend: ['m1', 'm2', 'm3', 'm4', 'tram', 'wkd'], planned: ['m3', 'm4'],
      labels: {
        Kabaty: {side: 'right'}, Wilanowska: {side: 'right', minor: true}, Politechnika: {side: 'right', minor: true},
        Młociny: {side: 'left'}, 'Plac Wilsona': {side: 'left', dy: 22, minor: true, past: true}, Świętokrzyska: {side: 'left', dy: 40, past: true},
        Bemowo: {side: 'above'}, Bródno: {side: 'left'}, 'Dworzec Wileński': {side: 'right', minor: true, past: true},
        Karolin: {side: 'right', dy: 12}, Gocław: {side: 'right', dy: -14}, Myśliborska: {side: 'left'}, Wilanów: {side: 'right'}
      }
    },
    {
      id: 'poland', country: 'pl', kind: 'country', data: ['osm', 'earth'], tone: 'white', from: 1842, to: 2026,
      river: {width: 5},
      legend: ['new', 'key', 'rail'],
      labels: {
        Oława: {minor: true, dy: 12}, Opole: {minor: true}, Krzyż: {minor: true}, Radom: {minor: true}, Łowicz: {minor: true},
        Granica: {minor: true, side: 'left'}, Gdynia: {minor: true, side: 'left'}, Białystok: {side: 'above'}
      }
    },
    {
      id: 'madrid', country: 'es', kind: 'city', data: ['osm'], tone: '', from: 1918, to: 2026, prefix: 'L', scale: .6,
      river: {width: 8, x: 120, y: 200},
      legend: ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9', 'l10', 'l11', 'l12', 'r'],
      labels: {
        Valdecarros: {side: 'right'}, 'Villaverde Alto': {side: 'right', dx: 8, minor: true}, 'Casa de Campo': {side: 'left', minor: true},
        'Alameda de Osuna': {side: 'right', minor: true}, Pitis: {side: 'left'}, 'Hospital del Henares': {side: 'below'}, 'Aeropuerto T4': {side: 'above'}, 'Arganda del Rey': {side: 'left'},
        'Hospital Infanta Sofía': {side: 'left'}, 'La Fortuna': {side: 'left', minor: true}, 'Hospital de Fuenlabrada': {side: 'below', minor: true}
      }
    },
    {
      id: 'spain', country: 'es', kind: 'country', data: ['osm', 'earth'], tone: 'white', from: 1848, to: 2026,
      river: {width: 5},
      legend: ['new', 'key', 'fast', 'rail'],
      labels: {
        Portbou: {side: 'left', minor: true}, Vigo: {side: 'above'}, Santiago: {minor: true}, Irún: {minor: true}, Gijón: {minor: true}, Zaragoza: {side: 'left'}, Cádiz: {side: 'left'}, Tarragona: {minor: true, dy: 16}, Albacete: {side: 'above', minor: true}, Ourense: {minor: true},
        Zamora: {side: 'left', minor: true}, Barcelona: {side: 'left'}, Málaga: {side: 'below'}
      }
    }
  ]
};
