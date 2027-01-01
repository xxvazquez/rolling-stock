// The route game: cities, who ruled them, and the ways between them. Words live in lang/ under journey.
// Times come from timetables where there are any, and from average speeds elsewhere. SOURCES.md says where each was read.
const JOURNEY = {
  change: 60, // minutes to change between coach and train
  border: 60, // minutes for passports and customs
  timetable: 'https://rozklad.plk-sa.pl', // PKP PLK asks for this link where its times are used
  start: {year: 1870, from: 'Lublin', to: 'Szczecin'},
  // Average speeds in km/h, stops included. engine is a vehicle of the day from the register.
  // zones lists the cities on each side of the borders; none means there is nothing to cross.
  years: {
    1840: {coach: 8, zones: {kingdom: ['Warszawa', 'Łódź', 'Częstochowa', 'Radom', 'Lublin'], russia: ['Białystok'], freeKrakow: ['Kraków'], prussia: ['Wrocław', 'Opole', 'Poznań', 'Szczecin', 'Bydgoszcz', 'Gdańsk', 'Krzyż']}},
    // Its times are those of 1865. Lines and roads that are not in that timetable are estimates.
    1870: {coach: 8, train: 32, engine: 'borsig', zones: {russia: ['Warszawa', 'Łódź', 'Częstochowa', 'Radom', 'Lublin', 'Białystok'], austria: ['Kraków'], prussia: ['Wrocław', 'Opole', 'Poznań', 'Szczecin', 'Bydgoszcz', 'Gdańsk', 'Krzyż']}},
    // The Free City of Danzig shared a customs area with Poland, so it counts as the same side here.
    1935: {train: 65, engine: 'pt31', zones: {poland: ['Warszawa', 'Łódź', 'Częstochowa', 'Radom', 'Lublin', 'Białystok', 'Kraków', 'Poznań', 'Bydgoszcz', 'Gdańsk'], germany: ['Wrocław', 'Opole', 'Szczecin', 'Krzyż']}},
    2026: {engine: 'ed250', zones: {}}
  },
  // side is where the name sits. A stop can be passed through but is not offered as a start or a destination.
  cities: {
    Warszawa: {}, Łódź: {side: 'left'}, Kraków: {}, Częstochowa: {side: 'above'}, Wrocław: {side: 'left'}, Opole: {side: 'left'}, Poznań: {side: 'left'},
    Szczecin: {}, Bydgoszcz: {side: 'above'}, Gdańsk: {}, Białystok: {side: 'above'}, Lublin: {side: 'below'}, Radom: {}, Krzyż: {side: 'left', stop: true}
  },
  // coach: km by road. rail: km by rail. from: year the railway could be used all the way; coaches stop then, or in the year until.
  // times: minutes at the fastest in the timetable for a year, any stop at a border included. km: distances that differed in one year.
  ways: [
    {ends: ['Warszawa', 'Łódź'], coach: 135, rail: 135, from: 1866, times: {2026: 60}},
    {ends: ['Warszawa', 'Częstochowa'], coach: 225, rail: 230, from: 1846, times: {1870: 356, 2026: 117}},
    {ends: ['Warszawa', 'Kraków'], rail: 290, from: 1977, times: {2026: 134}},
    {ends: ['Warszawa', 'Radom'], coach: 100, rail: 100, from: 1934, times: {2026: 58}},
    {ends: ['Warszawa', 'Lublin'], coach: 165, rail: 175, from: 1877, times: {2026: 110}},
    {ends: ['Warszawa', 'Białystok'], coach: 190, rail: 185, from: 1862, times: {2026: 91}},
    {ends: ['Warszawa', 'Bydgoszcz'], coach: 255, rail: 300, from: 1862, times: {1870: 557, 2026: 158}},
    // Between the wars the short way led through East Prussia, so this one goes round by Grudziądz.
    {ends: ['Warszawa', 'Gdańsk'], coach: 340, rail: 330, from: 1877, times: {2026: 147}, km: {1935: 400}},
    {ends: ['Warszawa', 'Poznań'], coach: 310, rail: 305, from: 1921, times: {2026: 136}},
    {ends: ['Łódź', 'Częstochowa'], coach: 125, rail: 150, from: 1866, times: {2026: 74}},
    {ends: ['Łódź', 'Poznań'], coach: 215, rail: 250, from: 1906, times: {2026: 164}},
    {ends: ['Łódź', 'Wrocław'], coach: 215, rail: 260, from: 1906, times: {2026: 178}},
    {ends: ['Łódź', 'Radom'], coach: 135, until: 1885},
    {ends: ['Częstochowa', 'Kraków'], coach: 130, rail: 155, from: 1848, times: {1870: 326, 2026: 86}},
    {ends: ['Częstochowa', 'Opole'], coach: 100, rail: 95, from: 1905, times: {2026: 48}},
    {ends: ['Radom', 'Kraków'], coach: 190, rail: 220, from: 1934, times: {2026: 151}},
    {ends: ['Radom', 'Lublin'], coach: 110, rail: 130, from: 1885, times: {2026: 70}},
    {ends: ['Lublin', 'Białystok'], coach: 250, until: 1900},
    {ends: ['Kraków', 'Opole'], coach: 180, rail: 190, from: 1847, times: {1870: 389, 2026: 119}},
    {ends: ['Opole', 'Wrocław'], coach: 85, rail: 82, from: 1843, times: {1870: 106, 2026: 36}},
    {ends: ['Wrocław', 'Poznań'], coach: 170, rail: 165, from: 1856, times: {1870: 265, 2026: 76}},
    {ends: ['Poznań', 'Szczecin'], coach: 235, until: 1848},
    {ends: ['Poznań', 'Krzyż'], rail: 83, from: 1848, times: {1870: 117, 2026: 37}},
    {ends: ['Krzyż', 'Szczecin'], rail: 130, from: 1848, times: {1870: 190, 2026: 65}},
    {ends: ['Krzyż', 'Bydgoszcz'], rail: 145, from: 1851, times: {1870: 156, 2026: 109}},
    {ends: ['Szczecin', 'Bydgoszcz'], coach: 255, until: 1851},
    {ends: ['Poznań', 'Bydgoszcz'], coach: 130, rail: 150, from: 1872, times: {1870: 1045, 2026: 78}},
    {ends: ['Bydgoszcz', 'Gdańsk'], coach: 165, rail: 160, from: 1852, times: {1870: 216, 2026: 85}},
    {ends: ['Szczecin', 'Gdańsk'], coach: 340, rail: 370, from: 1870, times: {2026: 278}}
  ]
};
