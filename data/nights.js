// Night trains from Poland with a sleeping car or couchettes, both ways, as PKP Intercity publishes them. SOURCES.md says what was read where.
// read: the day the routes were checked. page: the operator's page on night travel.
// train: its name, or two when cars change trains on the way. ends: first and last city. stops: some of the cities between them, never all.
// short: the train ends early on some days, from a date, at one of its stops. Remove it when the change is over.
// abroad: true for a route that leaves Poland. Cities have their local names; other languages rename them under regions.poland.cities in lang/.
const NIGHTS = {
  read: '2027-01-01',
  page: 'https://www.intercity.pl/pl/site/dla-pasazera/oferty/wagony-sypialne-i-kuszetki/',
  routes: [
    {train: 'Chopin', ends: ['Warszawa', 'München'], stops: ['Wien', 'Salzburg'], abroad: true, short: {from: '2027-02-08', at: 'Salzburg'}},
    {train: 'Carpatia', ends: ['Przemyśl', 'München'], stops: ['Kraków', 'Katowice', 'Wien', 'Salzburg'], abroad: true, short: {from: '2027-02-08', at: 'Salzburg'}},
    {train: 'Carpatia, Metropol', ends: ['Przemyśl', 'Budapest'], stops: ['Kraków', 'Katowice'], abroad: true},
    {train: 'Metropol', ends: ['Warszawa', 'Budapest'], stops: [], abroad: true},
    {train: 'Baltic Express', ends: ['Gdynia', 'Praha'], stops: ['Gdańsk', 'Bydgoszcz', 'Poznań', 'Wrocław'], abroad: true},
    {train: 'Uznam', ends: ['Chełm', 'Świnoujście'], stops: ['Lublin', 'Warszawa', 'Poznań', 'Szczecin']},
    {train: 'Ursa, Uznam', ends: ['Przemyśl', 'Świnoujście'], stops: ['Kraków', 'Katowice', 'Wrocław', 'Poznań']},
    {train: 'Podhalanin', ends: ['Zakopane', 'Szczecin'], stops: ['Kraków', 'Katowice', 'Łódź', 'Poznań']},
    {train: 'Karpaty', ends: ['Zakopane', 'Gdynia'], stops: ['Kraków', 'Częstochowa', 'Warszawa']},
    {train: 'Ustronie', ends: ['Kraków', 'Kołobrzeg'], stops: []},
    {train: 'Karkonosze', ends: ['Warszawa', 'Szklarska Poręba'], stops: ['Wrocław']}
  ]
};
