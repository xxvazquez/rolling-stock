// English text. Every language file has the same keys; tools/check.mjs compares them.
(window.I18N ??= {}).en = {
  label: 'English',
  locale: 'en-GB',
  title: 'Wagonarium',
  pageTitle: 'Wagonarium: trams, metros and trains of Poland and Spain',
  skip: 'Skip to the content',
  trouble: 'This part did not load. Reload the page to try again.',
  subtitle: 'An illustrated register of the trams, metros and trains of Poland and Spain',
  cover: {
    pl: {alt: 'Streamlined steam locomotive Pm36-1 outside its shed in 1937', caption: 'Pm36-1, built at Chrzanów in 1937 for 140 km/h'},
    es: {alt: 'Replica of the first Barcelona to Mataró engine, pulling carriages through dry hills', caption: 'Replica of the first engine from Barcelona to Mataró, seen in 1956'}
  },
  logo: {admit: 'ADMIT ONE', tagline: 'Trams, metros and trains'},
  language: 'Language',
  contents: 'Contents',
  menu: {maps: 'Maps', works: 'How they work', register: 'Register', games: 'Games', history: 'History'},
  country: 'Country',
  countries: {pl: 'Poland', es: 'Spain'},
  kinds: {all: 'All', tram: 'Trams', metro: 'Metros', train: 'Trains'},
  kind: {tram: 'Tram', metro: 'Metro', train: 'Train'},
  works: {
    nav: 'How they work',
    title: 'How they work',
    intro: 'Steel wheels on steel rails roll almost without effort, but they also grip poorly and take a long time to stop. What sets the machines apart is how the power gets in. Take the handle and see.',
    choose: 'Choose a machine', handle: 'Driver’s handle', speed: 'Speed',
    drawing: 'Drawing', changed: 'Adapted, with markings and movement added.',
    acts: {on: 'Speed up', off: 'Roll', brake: 'Brake'}
  },
  map: {
    find: 'Find a station', choose: 'Choose a station', lines: 'Key lines, newest first', last: 'The newest line on this map opened in {y}.',
    year: 'Year', planned: 'Future', play: 'Play the years', stop: 'Stop',
    opened: 'Opened this year: {names}. Stations so far: {n}.', range: '{first} to {last}',
    quiet: 'No new stations. Stations so far: {n}.',
    station: 'Line {line} opened here on {date}.',
    earlier: 'Line {line} came here first, on {date}.', closed: 'The station closed on {date}.',
    data: 'Map data'
  },
  regions: {
    warsaw: {
      nav: 'Warsaw', title: 'Warsaw by rail',
      intro: 'Move the year to watch the metro grow, or tap a station. The last stop on the slider shows the lines still to come.',
      alt: 'Map of the Warsaw tram and metro network',
      before: 'No metro yet. Tunnelling has been under way for eleven years.',
      latest: 'Two lines and {n} stations, counting the interchange once. Three more, west of Bemowo, are built and due to open in early 2027.',
      future: 'Dashed lines are not open yet. M2 is built as far as Karolin. The city wants to start building M3 in 2028 and to have M4 by 2050. Routes may change. Also planned, but not drawn: M2 on to Ursus and from Bródno to Marymont, and M3 on from Gocław to Żwirki i Wigury.',
      planned: {2: 'Built, and due to open on line M2 in early 2027.', 3: 'Future line M3. The city wants to start building in 2028.', 4: 'Future line M4, which the city wants to have by 2050.'},
      river: 'Vistula',
      legend: {m1: 'Metro M1', m2: 'Metro M2', m3: 'Metro M3, future', m4: 'Metro M4, future', tram: 'Trams today', wkd: 'WKD suburban line today'}
    },
    poland: {
      nav: 'Poland', title: 'The lines that made the network',
      intro: 'Prussia, Russia and Austria each built railways here while Poland was off the map. The seams still show in the denser web of the west. Move the year to see key lines open. In {y} the map shows today’s network, simplified.',
      alt: 'Map of historic railway openings in Poland',
      legend: {new: 'Newest key line', key: 'Key lines already open', rail: 'Today’s railways'},
      note: 'Key lines are a selection, drawn along real tracks. Where they stop short of each other, the map gives no year for the stretch between. Dashed routes are approximate. Dotted lines join the towns named in the government’s plan, which sets no exact routes.',
      stages: {soon: 'Future, in preparation', later: 'Future, planned for after 2035'},
      planned: {
        'y-lodz': ['High-speed line: Warsaw – new airport – Łódź', 'Contractors are being chosen. The target is 2032.'],
        'y-west': ['High-speed line: Łódź – Wrocław and Poznań', 'The target is 2035.'],
        'podleze': ['Podłęże – Tymbark and Mszana Dolna', 'Under construction, a shorter way from Kraków to Nowy Sącz and Zakopane. The target is late 2030 or early 2031.'],
        'baltica': ['Rail Baltica: Białystok – Ełk – Lithuania', 'The contract to rebuild the line to Ełk was signed in 2026. The rest is being designed.'],
        ostrava: ['High-speed line: Katowice – Ostrava', 'Being designed, up to 250 km/h. The route is chosen. The target is 2035.'],
        north: ['Central Trunk Line North', 'New airport – Płock – Toruń – Grudziądz – Gdańsk.'],
        warmia: ['Warmia Trunk Line', 'Mława – Nidzica – Olsztyn and Elbląg – Gdańsk.'],
        northeast: ['North-Eastern Trunk Line', 'Łomża – Grajewo and Pisz – Giżycko.'],
        east: ['Eastern Trunk Line', 'Warsaw – Lublin, Łętownia – Rzeszów and the rebuilt Siedlce – Małkinia.'],
        south: ['Southern Trunk Line', 'Wrocław – Opole – Gliwice – Katowice – Kraków.'],
        west: ['Greater Poland Trunk Line', 'Wrocław – Poznań, new or rebuilt, and Poznań – Gorzów – Szczecin.'],
        kielce: ['Lines through Kielce', 'Końskie – Kielce – Busko-Zdrój – Kraków or Tarnów, and Kielce – Skarżysko-Kamienna.'],
        kujawy: ['Baltic–Czechia Trunk Line', 'Gniezno – Żnin – Bydgoszcz – Świecie – Grudziądz.'],
        prague: ['Towards Prague', 'Wrocław – Świdnica – Wałbrzych.'],
        centre: ['North–South Trunk Line', 'Kutno – Łódź – Bełchatów – Radomsko – Częstochowa.'],
        short: ['Shorter lines', 'Kraków – Myślenice, Kruszwica – Włocławek, Trzebiatów – Kamień Pomorski, Tomaszów – Piotrków and Wieluń – Bełchatów.']
      },
      cities: {Warszawa: 'Warsaw', München: 'Munich', Wien: 'Vienna', Praha: 'Prague'},
      lines: {
        'opole-myslowice': 'Opole – Gliwice – Mysłowice', 'lowicz-bydgoszcz': 'Łowicz – Kutno – Toruń – Bydgoszcz',
        'deblin-dabrowa': 'Dęblin – Radom – Kielce – Tunel – Dąbrowa', 'poznan-strzalkowo': 'Poznań – Września – Strzałkowo',
        'czestochowa-opole': 'Częstochowa – Herby – Opole', 'konin-strzalkowo': 'Konin – Strzałkowo',
        'wroclaw-olawa': 'Wrocław – Oława', 'olawa-brzeg': 'Oława – Brzeg', 'brzeg-opole': 'Brzeg – Opole',
        'warszawa-grodzisk': 'Warsaw – Grodzisk', 'grodzisk-lowicz': 'Grodzisk – Skierniewice – Łowicz',
        'skierniewice-czestochowa': 'Skierniewice – Częstochowa', 'krakow-myslowice': 'Kraków – Mysłowice',
        'czestochowa-granica': 'Częstochowa – Granica', 'szczecin-poznan': 'Szczecin – Poznań',
        'krzyz-bydgoszcz': 'Krzyż – Bydgoszcz', 'bydgoszcz-gdansk': 'Bydgoszcz – Tczew – Gdańsk',
        'poznan-wroclaw': 'Poznań – Wrocław', 'warszawa-bialystok': 'Warsaw – Białystok', 'koluszki-lodz': 'Koluszki – Łódź',
        'warszawa-lublin': 'Warsaw – Lublin', 'kutno-konin': 'Kutno – Konin', 'coal-line': 'Coal Trunk Line',
        'radom-tunel': 'Warsaw – Radom, Tunel – Kraków', 'cmk': 'Central Trunk Line (CMK)'
      }
    },
    madrid: {
      nav: 'Madrid', title: 'Madrid underground',
      intro: 'Move the year to watch the metro grow from eight stations in 1919, or tap a station. The last stop on the slider shows two lines being extended.',
      alt: 'Map of the Madrid metro network',
      before: 'No metro yet. The first line opens in 1919.',
      latest: 'Twelve lines, the short line R and {n} stations, counting each interchange once. Lines have today’s colours, even where a stretch first belonged to another line.',
      future: 'Dashed stretches are being built: line L11 from Plaza Elíptica to Conde de Casal, with work due to end in 2027, and line L5 to the airport, due to end in 2028. Routes are approximate. Also decided, but not drawn: L11 from Mar de Cristal to Valdebebas Norte.',
      planned: {5: 'Future end of line L5. Work on the extension is due to end in 2028.', 11: 'Future stretch of line L11. Work is due to end in 2027.'},
      river: 'Manzanares',
      legend: {l1: 'Line L1', l2: 'Line L2', l3: 'Line L3', l4: 'Line L4', l5: 'Line L5', l6: 'Line L6', l7: 'Line L7', l8: 'Line L8', l9: 'Line L9', l10: 'Line L10', l11: 'Line L11', l12: 'Line L12', r: 'Line R'}
    },
    spain: {
      nav: 'Spain', title: 'From Mataró to high speed',
      intro: 'The first railway in mainland Spain ran along the coast from Barcelona. In 1992 the first line of a second network opened, for high-speed trains. Move the year to see key lines open. In {y} the map shows today’s network, simplified.',
      alt: 'Map of historic railway openings in mainland Spain',
      legend: {new: 'Newest key line', key: 'Key lines already open', fast: 'High-speed lines', rail: 'Today’s railways'},
      note: 'Key lines are a selection, drawn along real tracks. Where they stop short of each other, the map gives no year for the stretch between. Each appears when its last stretch opened; parts may be older.',
      cities: {Sevilla: 'Seville'},
      lines: {
        'barcelona-tarragona': 'Barcelona – Vilafranca – Tarragona', 'medina-zamora': 'Medina del Campo – Zamora', 'bobadilla-granada': 'Bobadilla – Granada',
        'ourense-vigo': 'Ourense – Vigo', 'monforte-ourense': 'Monforte – Ourense', 'santiago-coruna': 'Santiago – A Coruña',
        'barcelona-mataro': 'Barcelona – Mataró', 'madrid-aranjuez': 'Madrid – Aranjuez', 'jerez-puerto': 'Jerez – El Puerto',
        'valencia-jativa': 'Valencia – Xàtiva', 'aranjuez-alicante': 'Aranjuez – Albacete – Alicante', 'cordoba-sevilla': 'Córdoba – Seville',
        'jativa-almansa': 'Xàtiva – Almansa', 'sevilla-cadiz': 'Seville – Cádiz', 'zaragoza-barcelona': 'Zaragoza – Lleida – Barcelona',
        'madrid-zaragoza': 'Madrid – Zaragoza', 'madrid-irun': 'Madrid – Burgos – Irún', 'albacete-cartagena': 'Albacete – Murcia – Cartagena',
        'cordoba-malaga': 'Córdoba – Málaga', 'palencia-santander': 'Palencia – Santander', 'alcazar-cordoba': 'Alcázar – Córdoba',
        'manzanares-badajoz': 'Manzanares – Badajoz', 'valencia-tarragona': 'Valencia – Tarragona', 'barcelona-portbou': 'Barcelona – Girona – Portbou',
        'palencia-coruna': 'Palencia – León – A Coruña', 'leon-gijon': 'León – Gijón', 'zamora-santiago': 'Zamora – Ourense – Santiago',
        'madrid-burgos': 'Madrid – Aranda – Burgos', 'ave-sevilla': 'Madrid – Seville, high speed', 'ave-valladolid': 'Madrid – Segovia – Valladolid, high speed', 'ave-malaga': 'Córdoba – Málaga, high speed',
        'ave-barcelona': 'Madrid – Barcelona, high speed', 'ave-valencia': 'Madrid – Cuenca – Valencia, high speed', 'ave-albacete': 'Cuenca – Albacete, high speed',
        'ave-coruna': 'Ourense – Santiago – A Coruña, high speed', 'ave-figueres': 'Barcelona – Figueres, high speed', 'ave-alicante': 'Albacete – Alicante, high speed',
        'ave-vigo': 'Santiago – Vigo, high speed', 'ave-leon': 'Valladolid – León, high speed', 'ave-zamora': 'Olmedo – Zamora, high speed',
        'ave-granada': 'Antequera – Granada, high speed', 'ave-ourense': 'Zamora – Ourense, high speed', 'ave-badajoz': 'Plasencia – Badajoz, high speed',
        'ave-burgos': 'Valladolid – Burgos, high speed', 'ave-murcia': 'Alicante – Murcia, high speed', 'ave-asturias': 'La Robla – Pola de Lena, high speed'
      }
    }
  },
  nights: {
    nav: 'Night trains', title: 'Poland by night',
    intro: 'Board in the evening, wake up by the sea, in the mountains or in another country. A sleeping car has compartments for one to three people, a couchette car for four or six. The attendant wakes you before your stop.',
    abroad: 'Across the border', home: 'Across Poland', stops: 'On the way: {cities}.', short: 'From {date} it ends in {city} on some days.',
    source: 'A selection of routes, which run both ways. Checked on {date} at {operator}. Routes and dates change, so check there before you travel.'
  },
  stations: {
    nav: 'Stations', title: 'Stations worth the stop',
    intro: {
      pl: 'Ten stations from Warsaw and the rest of Poland, from a brick hall on the Vienna line to platforms deep underground.',
      es: 'Ten stations from Madrid and the rest of Spain, from a closed metro stop to a border station in the Pyrenees.'
    },
    filter: 'Filter by place', regions: {all: 'All', warsaw: 'Warsaw', poland: 'Rest of Poland', madrid: 'Madrid', spain: 'Rest of Spain'},
    items: {
      wilson: {name: 'Plac Wilsona', text: 'A metro station with a flat elliptical dome over the stairs to the platform. Its architect, Andrzej Chołdzyński, called it the firmament.', facts: ['It opened on 8 April 2005 without a ceremony, sooner than planned, so that people could reach the mourning ceremonies for Pope John Paul II.']},
      nowyswiat: {name: 'Nowy Świat-Uniwersytet', text: 'The smallest and deepest station on the central part of line M2. The platform lies 23 m below the street.', facts: ['The painter Wojciech Fangor designed the walls behind the tracks.', 'It opened with the line on 8 March 2015.']},
      centralna: {name: 'Warszawa Centralna', text: 'Warsaw’s main long-distance station opened on 5 December 1975 after three years of work. Arseniusz Romanowicz and Piotr Szymaniak designed it.', facts: ['It has been on the heritage register since 2019, as an example of late modernism.', 'More than 20 million passengers a year use it.']},
      ochota: {name: 'Warszawa Ochota', text: 'A small suburban stop by the architects of Warszawa Centralna. A thin concrete shell, curved like a saddle, covers the glass ticket hall.', facts: ['Mathematicians call the shape a hyperbolic paraboloid.', 'Its original neon signs are lost.']},
      krakow: {name: 'Kraków Główny', text: 'The old station building went up in 1844–1847, to a design by Piotr Rosenbaum. The first train left for Mysłowice on 13 October 1847.', facts: ['A rebuilding in 1910 thoroughly changed its original look.', 'The building is on the heritage register.']},
      wroclaw: {name: 'Wrocław Główny', text: 'A station that looks like a castle, built in 1855–1857 by Wilhelm Grapow in the manner of English Tudor Gothic. It was one of the largest in Europe in the nineteenth century.', facts: ['Wartime shelters under the square made way for a car park before Euro 2012.', 'The actor Zbigniew Cybulski died here on 8 January 1967, trying to jump onto a moving train.']},
      skierniewice: {name: 'Skierniewice', text: 'A brick station about 160 m long on the Warsaw–Vienna Railway, designed by Jan Heurich the elder and finished in 1875.', facts: ['It burned down in 1914 and was rebuilt in 1919–1921.', 'The ticket hall keeps wall pictures scratched into the plaster in 1954.', 'A full renovation ended in December 2025.']},
      przemysl: {name: 'Przemyśl Główny', text: 'The station near the Ukrainian border owes its neo-baroque look to a rebuilding in 1895.', facts: ['A renovation begun in 2010 cost 25 million zloty. The station reopened officially on 26 January 2012.']},
      gdansk: {name: 'Gdańsk Główny', text: 'Four years of work ended with the opening on 30 October 1900. Alexander Rüdell, Paul Thoemer and Georg Cuny designed it in the neo-Renaissance style of Gdańsk.', facts: ['Polish State Railways counts Colmar in France among its twin stations.']},
      lodz: {name: 'Łódź Fabryczna', text: 'An underground station with four platforms. The first train arrived at 5:40 on 11 December 2016, after more than five years of building.', facts: ['The platforms are 16 m below ground. Three are 400 m long and one is 300 m.', 'Daylight reaches them through a roof of glass and steel.']},
      atocha: {name: 'Madrid Atocha', text: 'The great iron and glass hall of 1892 is about 153 m long, 49 m wide and 27 m high. Alberto de Palacio designed the station and the engineer Saint James worked out the roof.', facts: ['After Rafael Moneo’s enlargement of 1985–1992 the trains stop next door, and the old hall became a tropical garden.', 'About 300 terrapins, abandoned by their owners in its pond, moved to a wildlife centre in 2018.']},
      chamberi: {name: 'Chamberí', text: 'One of the first eight stations of the Madrid metro, opened in 1919 and designed by Antonio Palacios. It closed on 22 May 1966, because its platforms could not be made longer for longer trains.', facts: ['It has been open as a museum since 2008.', 'The walls keep their ceramic advertisements from the twenties.']},
      delicias: {name: 'Madrid Delicias', text: 'Madrid’s first monumental station opened on 30 March 1880, on the line to Ciudad Real and the Portuguese border. The French engineer Émile Cachelièvre designed it.', facts: ['The train hall is 170 m long and 35 m wide, with no supports in the middle.', 'The last passenger train left on 30 June 1969. The Railway Museum has been here since 1984.']},
      canfranc: {name: 'Canfranc', text: 'A border station in the Pyrenees that was once the largest in Spain. King Alfonso XIII and the French president, Gaston Doumergue, opened it on 18 July 1928.', facts: ['Customs, a post office and a hotel shared the building with the ticket hall.', 'A bridge collapse on the French side cut the line in 1970.', 'Trains from Spain have used a new station beside it since 2021.']},
      franca: {name: 'Barcelona Estació de França', text: 'The station opened in 1929 for the International Exposition, the work of the engineer Andreu Muntaner and the architect Pedro Muguruza. Two metal roofs cover its twelve tracks.', facts: ['The roofs took 2,500 tonnes of iron and steel.', 'It was called Barcelona-Término until 1988, and reopened in 1992 after a thorough renovation.']},
      valencia: {name: 'València Nord', text: 'Demetrio Ribes drew the station in 1906 under the influence of the Vienna Secession, and it opened in August 1917. Ceramic flowers and the emblems of the Norte railway company decorate the front.', facts: ['The roof over the tracks is 196 m long and 45 m wide.', 'The building has been a protected monument since 1983.']},
      toledo: {name: 'Toledo', text: 'A station in the neo-Mudéjar style, with brick patterns, horseshoe arches and a tall tower. Narciso Clavería designed it, and it opened in 1919.', facts: ['The tower recalls the Mudéjar towers of Teruel.', 'Craftsmen from Toledo made the plasterwork, the lamps and the ironwork.']},
      concordia: {name: 'Bilbao La Concordia', text: 'The terminus of the railway from Santander opened in 1902, to a design by the engineer Valentín Gorbeña and the architect Severino Achúcarro. The tracks run above the entrance hall, on a metal viaduct.', facts: ['The front still carries the name of the old company, over a wall of metal and glass.', 'A gallery of columns looks across the river to the old town.']},
      almeria: {name: 'Almería', text: 'The old station was built in 1893–1895 by the French company Fives-Lille, to a design by Laurent Farge. A hall of iron and glass stands between two brick wings.', facts: ['It was laid out as a through station, because the line was to go on to the port.', 'The film director Sergio Leone shot scenes here.']},
      zaragoza: {name: 'Zaragoza-Delicias', text: 'A station of glass and concrete for trains and buses, opened in May 2003. Its architects were Carlos Ferrater, José María Valero and Félix Arranz.', facts: ['Great diagonal arches rise above the roof, and not a single pillar stands in the platform area.', 'The ceiling there rises to 30 m.']}
    }
  },
  journey: {
    nav: 'The journey', title: 'Get there if you can',
    intro: 'Pick two cities and a year, then cross the country leg by leg. The nearest stop is not always the quickest way. Can you match the fastest route?',
    from: 'From', to: 'To', surprise: 'Surprise me',
    alt: 'Map of the ways between Polish cities in the chosen year. The same choices are listed beside it.',
    modes: {train: 'Train', coach: 'Stagecoach'}, legendBest: 'Fastest route, shown when you arrive',
    begin: 'Leaving {city} for {goal}. Where first?', at: 'You are in {city}. Where next?', arrived: 'You made it to {city}',
    estimate: 'estimate', changing: 'change included', crossing: 'border, into {zone}',
    zones: {kingdom: 'the Kingdom of Poland', russia: 'the Russian Empire', freeKrakow: 'the Free City of Kraków', prussia: 'Prussia', austria: 'Austria-Hungary', poland: 'Poland', germany: 'Germany'},
    ranks: {first: 'The fastest route there was. The stationmaster takes off his hat.', close: 'Very close. The fastest route saves {time}.', long: 'The scenic route. The fastest one saves {time}.'},
    best: 'Fastest: {route}, {time}.', compare: 'The same trip at its fastest',
    back: 'Step back', again: 'Start again', engine: 'On the rails in these years:',
    eras: {
      1840: 'No steam railway yet: the first within today’s borders opens in 1842. Everyone goes by road, and Prussia, Russia and the Free City of Kraków each guard their borders.',
      1870: 'Trains reach many cities, but not Lublin or Radom. Prussia, Russia and Austria-Hungary meet here, so expect to show your passport.',
      1935: 'Poland is back on the map and new lines join its parts. Wrocław, Opole, Szczecin and Krzyż are in Germany.',
      2026: 'No borders to cross and fast trains on the main lines.'
    },
    note: 'A simplified network with rounded distances. Times for 2026 are those of the fastest trains in the timetable of {timetable}. Times for 1870 come from a German timetable of June 1865. The roads and lines it leaves out are marked as estimates. Times for 1840 and 1935 are all estimates from typical speeds. Waiting for a connection is not counted. By the rules of the game, changing between coach and train costs {change}. A border costs {border}, unless the time comes from a timetable, which already counts the stop there.'
  },
  duration: {hours: '{h} h {m} min', minutes: '{m} min'},
  compare: {
    nav: 'Side by side', title: 'Side by side',
    intro: 'Put two vehicles next to each other. Vehicles without a known length are not on the list.',
    first: 'First', second: 'Second', surprise: 'Surprise me', unknown: 'Not known',
    ratio: '{long} is as long as {n} × {short}.', same: 'Both are about the same length.'
  },
  race: {
    nav: 'The race', title: 'The race',
    intro: '{km} kilometres, everyone at top speed from the first metre.',
    start: 'Start', add: 'Add a vehicle', addLabel: 'Add a vehicle to the race', remove: 'Remove {name}'
  },
  numbers: {
    title: 'Which tram was that?',
    text: 'Every Warsaw tram has a number painted on it. Type it in to see the model, and every older tram that wore the same number. This is the number of the car, not of the line.',
    label: 'Tram number', random: 'Surprise me', hint: 'Type a number of up to four digits.',
    now: 'In service since {from}.', past: 'In service from {from} to {to}.', keptFrom: 'Preserved car, built in {y}.', kept: 'Preserved car.',
    none: 'No motor tram numbered {n} is on this list.', check: 'Look up {n} in ZTM’s database', more: 'About this type', moreAbout: 'About the {name}',
    source: 'Sources: vehicle database of Zarząd Transportu Miejskiego w Warszawie and Polish Wikipedia, read on {date} and grouped here. No trailers.'
  },
  register: {
    nav: 'The register', title: 'The register',
    intro: 'Pick a ticket to open its dossier. The line at the foot of a ticket shows the vehicle’s length, all to one scale.',
    filter: 'Filter by kind', find: 'Find', placeholder: 'Name, city or any word',
    count: '{n} of {all} vehicles', none: {pl: 'Nothing matches. Try a city or a maker, such as Kraków or Pesa.', es: 'Nothing matches. Try a city or a maker, such as Madrid or CAF.'}
  },
  inside: {
    nav: 'Inside', title: 'Step inside',
    intro: 'Wooden benches, a dining car, a kitchen on wheels. The Wagons-Lits cars belonged to an international company, so they show under both countries.',
    open: 'Open the dossier',
    captions: {
      i_fresa: {title: 'Wooden carriage', text: 'Inside a wooden carriage of the Strawberry Train, a heritage train that runs from Madrid to Aranjuez.'},
      c31: {title: 'Bare metal and wood', text: 'A historic Madrid metro car with wooden seats and riveted metal left in view, at an exhibition in Chamartín station in 2024.'},
      i_lits: {title: 'Inlaid panels', text: 'A Wagons-Lits carriage, its walls panelled in inlaid wood.'},
      i_ciwl: {title: 'Dining car', text: 'Wagons-Lits dining car number 4216.'},
      i_kitchen: {title: 'Kitchen', text: 'The kitchen of Wagons-Lits dining car 3348 D, from 1928.'},
      i_wars: {title: 'A bed for the night', text: 'A bed in a Polish sleeping car of the WARS company.'},
      i_blau: {title: 'Benches of the Blue Tram', text: 'Car 7 of the Tramvia Blau in Barcelona, with slatted wooden benches and a wooden ceiling.'},
      i_sollercab: {title: 'The driver’s place', text: 'The controls of a Sóller tram, on Mallorca.'},
      i_k: {title: 'Leather loops', text: 'A Type K tram in Warsaw, with wooden panelling and straps hanging from the rail.'},
      i_13n: {title: 'Rows of single seats', text: 'Konstal 13N car 357 in Warsaw in April 2012, the last year of the type in regular service.'},
      i_7000: {title: 'Walk-through metro', text: 'A Series 7000 train of the Madrid metro. You can walk from one car to the next.'},
      i_varsovia: {title: 'Warsaw metro', text: 'Inside a Škoda Varsovia, on the Warsaw metro since 2022.'}
    }
  },
  dossier: {
    speed: 'Top speed', len: 'Length', power: 'Power', seats: 'Seats', total: 'Passengers', built: 'Built', made: 'First built in {y}', from: 'Made in',
    listen: 'Listen', stop: 'Stop', recording: 'Recording',
    photo: 'Photo', platform: {pl: 'A Warsaw metro platform', es: 'A platform on line 6 of the Madrid metro'},
    wiki: 'Some of these figures have no official source and rest on Wikipedia.', sources: 'Sources and open questions', earlier: 'Earlier', close: 'Close', later: 'Later'
  },
  films: {
    nav: 'Films', title: 'How it was, on film',
    intro: 'Trams, stations and trains filmed in their own time.',
    play: 'Play', source: 'Film', notice: 'Your browser contacts YouTube only when you press Play. YouTube then gets your IP address, may store data on your device and may show adverts.', terms: 'Terms', privacy: 'privacy',
    items: {
      barcelona: {when: '1909', name: 'Barcelona by tram', about: 'Barcelona, 1½ minutes', text: 'The camera rides at the front of a tram, among carts, bicycles and people waving at it. Ricardo de Baños made the film.'},
      tren: {when: '1940', name: 'The train', about: 'Spain, 13½ minutes', text: 'Stations, yards and carriages at the start of the 1940s.'},
      renfe: {when: '1940s', name: 'Renfe in the 1940s', about: 'Spain, 3½ minutes, silent', text: 'From old carriages and steam engines to a silver streamlined train.'},
      ruins: {when: '1947', name: 'Clearing a ruined station', about: 'Warsaw, 1 minute', text: 'Workers with picks, welders and cranes clear the wreck of a Warsaw railway station, two years after the war.'},
      traffic: {when: '1970s', name: 'Warsaw in traffic', about: 'Warsaw, 4 minutes, in colour', text: 'Red and cream trams, crowds, and a policewoman in white directing the traffic.'},
      talgo: {when: 'Undated', name: 'Talgo, the Spanish train', about: 'Spain, 13 minutes, in colour', text: 'The first of two parts of the maker’s own film, from the building of the Talgo I to the Talgo III.'}
    },
    more: 'Newsreels at the Polish film archive', moreText: 'Filmoteka Narodowa shows these short films on its own site, in Polish.',
    newsreels: {
      1927: 'At work in a Warsaw locomotive factory',
      1946: 'The first electric trains from Warsaw to Otwock after the war',
      1951: 'Putting up the wires over Warsaw’s suburban lines',
      1960: 'Warszawa Gdańska station, a year after it opened',
      1974: 'Building Warszawa Centralna'
    }
  },
  quiz: {
    nav: 'The quiz', title: 'Tickets, please',
    intro: 'Ten questions about vehicles, stations, railway lines and dates. The conductor punches your ticket for each right answer.',
    ticket: 'Your ticket', start: 'Start the quiz', next: 'Next question', finish: 'See the result', again: 'Play again', more: 'Open the dossier',
    ask: {photo: 'Which vehicle is this?', older: 'Which was built first?', faster: 'Which has the highest top speed?', longer: 'Which is the longest?', stronger: 'Which is the most powerful?',
      station: 'Which station is this?', opened: 'Which station is the oldest?', metro: 'Which metro station opened first?', line: 'Which railway line was finished first?', event: 'In which year was this?'},
    correct: 'Right answer', yours: 'Your answer',
    hidden: {photo: 'Close-up of a vehicle', station: 'A station'}, hit: 'Right.', miss: 'Not this time.',
    score: '{n} out of {all}', best: 'Your best so far: {n} out of {all}, kept in this browser.',
    ranks: {first: 'First class. The conductor salutes you.', second: 'Second class. A window seat is yours.', third: 'Third class. Wooden bench, good company.', none: 'No valid ticket. Please leave at the next stop.'}
  },
  chronicle: {nav: 'Chronicle', title: 'Chronicle', events: 'Events in order', earlier: 'Earlier events', later: 'Later events'},
  about: {
    nav: 'About', title: 'About',
    text: [
      'Wagonarium is an independent project about the machines that carry people on rails: how they work, what they look like and when they arrived. It covers Poland and Spain, with a closer look at Warsaw, and other places may follow.',
      'The register is a selection, not a full list. It has no year limit, so horse trams stand beside the newest metro trains. Where a figure could not be found, it is left out.',
      'The project is private and educational, and earns no money. It is not run, approved or sponsored by any railway, tram operator, manufacturer, museum or archive. Names of companies and vehicles belong to their owners and are used only to say what is shown.',
      'This is a history reference, not a travel guide. It gives no timetables, and the times in the journey game are not meant for planning a trip.'
    ],
    sourcesTitle: 'Sources',
    sources: 'Facts and figures were checked in December 2026 and January 2027 against operators, makers, public authorities and railway museums in Poland and Spain wherever they publish them. The rest comes from Wikipedia articles, the works they cite and a few enthusiast or trade sources. Where sources disagree, the operator or maker comes first. The {list} says what was checked where, what rests on Wikipedia alone and what is an estimate.',
    sourcesList: 'list of sources',
    pictures: 'Photographs come from Wikimedia Commons. They have been scaled, some are cropped and most are tinted. The stations and interiors are shown in colour. The drawings of the four machines and the engraving in the logo come from there too, and were cropped or changed. The sound recordings come from Wikimedia Commons and Freesound, and some were shortened.',
    credits: 'Picture and sound credits',
    ticketAlt: 'Printed season ticket for Warsaw trams with the holder’s details, 1917',
    ticket: 'First-class season ticket for the Warsaw trams, valid to the end of June 1917',
    privacyTitle: 'Privacy',
    privacy: {
      none: 'Wagonarium has no accounts, adverts, analytics or cookies of its own, and its owner receives no data about who visits.',
      hosting: 'The page is stored on GitHub Pages. {github}, in the United States, logs the IP address of each visitor for security. It decides how long to keep it, and the project cannot see it. The project relies here on its legitimate interest in showing the page and keeping it safe, Article 6(1)(f) of the GDPR.',
      films: 'Films play from YouTube, and nothing is sent there until you press Play. Press it only if you agree: {google} then receives your IP address, details of your browser and the address of this site, and may store data on your device. To stop, reload the page. To remove what was stored, clear your browser’s data for YouTube.',
      browser: 'Your choice of language and country and your best quiz score are kept in your browser so that the page remembers them. They have no end date, are sent to nobody, and go when you clear the data of this site.',
      contact: '{owner}, a private person, runs the project. For questions, use {issues}. You need a GitHub account for it, and what you write there is public together with your account name, so leave out private details. The project itself holds no visitor data. What GitHub and Google store is described on their pages, linked above. You may ask for access to your data, its correction or erasure, a limit on its use or a copy of it, object to its use, withdraw consent, and complain to a data protection authority, in Poland {uodo}.'
    }
  },
  footer: {
    project: 'Project', data: 'Maps and pictures',
    code: 'Source code', mistake: 'Report a mistake', licence: 'Terms of use', credits: 'Photo and map licences',
    stored: 'Your choice is kept in this browser.',
    osm: '© OpenStreetMap contributors', earth: 'Natural Earth', commons: 'Wikimedia Commons',
    rights: '© {year} {owner}. All rights reserved. Photographs and maps keep their own licences.', top: 'Back to top'
  },
  machines: {
    tram: {
      label: 'Tram',
      caption: 'Fig. 1. An articulated TW 6000 tram from Hanover, 28.28 m long, with a top speed of 80 km/h. The path of the current inside the car is schematic.',
      on: 'Current runs down from the wire, through the motors and home along the rails.',
      off: 'The motors rest. On steel rails the tram rolls on for a long way.',
      brake: 'The motors become generators. They slow the tram and push current back up the wire for others to use.',
      parts: [
        'The overhead wire carries direct current. In Warsaw it is 600 V.',
        'The pantograph presses up against the wire and slides along it.',
        'The electronics sit under the floor of the middle section. They chop the current into pulses to control the motors.',
        'Each end bogie has a single 218 kW motor that drives both its axles. The other one is at the end you cannot see here.',
        'The middle bogies have no motors. They carry the joints between the sections.',
        'The rails carry the current back, so the wheels complete the circuit.'
      ]
    },
    metro: {
      label: 'Metro',
      caption: 'Fig. 2. The end car of an 81-717, from the family of Warsaw’s first metro trains. There is no wire overhead: a third rail beside the track supplies 750 V direct current. The path of the current is schematic.',
      on: 'The shoe picks up current from the third rail and every motor car pushes at once.',
      off: 'Between stations the train mostly coasts, which saves energy.',
      brake: 'The motors become generators and slow the train. Newer trains feed that current back to the third rail, where a train pulling away nearby can use it.',
      parts: [
        'The third rail runs beside the track and carries the current.',
        'A sliding shoe on the bogie picks the current up.',
        'The control equipment hangs in boxes under the floor.',
        'Motors on every car give quick starts between close stations.',
        'The running rails take the current back.'
      ]
    },
    train: {
      label: 'Electric train',
      caption: 'Fig. 3. An ET22, a Polish freight locomotive built from 1969 to 1989, with a top speed of 125 km/h. It takes 3,000 V direct current, the standard on main lines in Poland and on older ones in Spain. The path of the current is schematic.',
      on: 'About 3,000 kilowatts pass through the thin contact strip on top of the pantograph.',
      off: 'With the power off, a heavy train can roll for kilometres.',
      brake: 'Compressed air presses the brakes on. Newer locomotives brake with their motors first. A fast train can need about a kilometre to stop.',
      parts: [
        'The wire hangs from masts. A higher voltage means less is lost over long distances.',
        'The pantograph presses up against the wire and slides along it.',
        'The high-voltage room in the middle holds the main switch and the resistors that let the current in step by step.',
        'Each of the six axles has its own motor.',
        'The rails return the current to the substation.'
      ]
    },
    steam: {
      label: 'Steam engine',
      caption: 'Fig. 4. A 2-6-2 steam locomotive, from outside and cut open. It carries its own power station.',
      on: 'Steam pushes the piston back and forth. Each spent breath leaves through the chimney with a chuff.',
      off: 'With the regulator shut the engine rolls quietly.',
      brake: 'Iron blocks press on the wheels. All that energy is lost as heat.',
      parts: [
        'Coal burns in the firebox.',
        'Hot gas passes through tubes and boils the water around them.',
        'Steam gathers in the dome and is let out by the regulator.',
        'In the superheater the steam runs through thin pipes inside the hot tubes. The hotter it gets, the more work it can do.',
        'In the cylinder, steam pushes the piston one way, then the other.',
        'Used steam leaves through the blastpipe and up the chimney. On its way it pulls the hot gas along and fans the fire.',
        'The valve gear decides when steam enters and leaves the cylinder.',
        'Rods turn the push into rotation and join the driving wheels together.'
      ]
    }
  },
  vehicles: {
    borsig: {
      name: 'Borsig engine', years: 'c. 1850', where: 'Warsaw–Vienna Railway',
      lead: 'A Borsig locomotive of the Warsaw–Vienna Railway, the first railway in the Kingdom of Poland. Its opening section ran from Warsaw to Grodzisk in June 1845.',
      facts: [
        'The line reached the Austrian border at Granica, now part of Sosnowiec, in 1848.',
        'It was built to the 1435 mm gauge, while later lines east of Warsaw used the wider Russian gauge.',
        'The planners first weighed up steam against carriages pulled by horses.',
        'The first five engines came from John Cockerill’s works at Seraing in Belgium.'
      ]
    },
    gkw: {
      name: 'Upper Silesian narrow gauge', years: 'since 1853', where: 'Bytom and Upper Silesia',
      lead: 'A 785 mm network that tied together the mines, smelters and ironworks of Upper Silesia. It began with horses. The first steam engines arrived in 1855.',
      facts: [
        'The gauge is 30 Prussian inches, rounded to the millimetre.',
        'By 1870 it moved more than a million tonnes a year.',
        'Its operator calls it the oldest narrow-gauge railway in the world to have run without a break.',
        'A 21 km stretch from Bytom to Miasteczko Śląskie survives as a tourist line. The photograph shows one of its later diesels.'
      ]
    },
    horse: {
      years: 'in service 1866–1908', name: 'Horse tram', where: 'Warsaw',
      lead: 'Warsaw’s first tram was a railway shortcut. The line opened on 11 December 1866 to join the Vienna station on the left bank to the Petersburg and Terespol stations across the Vistula.',
      facts: [
        'The first route was 7.6 km long and a car took about 30 people.',
        'A Belgian company opened the first line built for city passengers in 1881.',
        'By 1899 the network had 30 km of track, 234 trams and 17 lines.',
        'Lines were marked by colour, probably because about half the city could not read.'
      ]
    },
    ok1: {
      where: 'All Poland', maker: 'Schwartzkopff and others',
      lead: 'The Prussian P8, one of the most successful passenger engines in Europe. More than 3,600 were built, and Poland ran hundreds of them.',
      facts: [
        'PKP received 255 of them after the First World War.',
        'After the Second World War PKP had 429.',
        'In the class code, O means passenger train and k means the 4-6-0 wheel arrangement.'
      ],
      heard: 'Engine 38 2267 of the same class passes a platform in Germany in 2014. It never ran as a Polish Ok1.'
    },
    a: {
      name: 'Type A', where: 'Warsaw',
      lead: 'The car that replaced the horses. The first electric tram left Krasiński Square at 9:35 on 26 March 1908 and reached Union of Lublin Square 25 minutes later.',
      facts: [
        'Passenger numbers rose from 42 million in 1908 to 76 million in 1911.',
        'It ran on 1525 mm Russian-gauge track, which Warsaw kept until after the Second World War.',
        'Car 43 has been restored and still comes out for special runs.'
      ]
    },
    ok22: {
      where: 'All Poland',
      lead: 'The first Polish passenger locomotive, drawn up in 1922 by Polish engineers with the Hanomag works in Hanover. They took the running gear of the Prussian P8 and gave it a larger boiler set high on the frame.',
      facts: [
        'Hanomag built the first five in 1923, then Fablok in Chrzanów built 185.',
        'Its wide firebox could burn poorer grades of coal.'
      ]
    },
    ekd: {
      years: 'in service 1927–1972', where: 'Warsaw – Podkowa Leśna – Grodzisk',
      lead: 'British-built cars for Poland’s first standard-gauge electric railway, opened on 11 December 1927. In Warsaw they ran through the streets like a tram.',
      facts: [
        'The order was for 20 motor cars and 20 trailers with wooden bodies.',
        'Garden suburbs grew up along the line, Podkowa Leśna among them.',
        'They worked for 45 years. Car 16 is preserved in Grodzisk.',
        'The railway still runs today as the WKD.'
      ]
    },
    pt31: {
      where: 'All Poland',
      lead: 'Kazimierz Zembrzuski’s heavy express engine, made to haul trains of up to 650 tonnes.',
      facts: [
        'Fablok built 98 up to 1939.',
        'The tender carried 32 m³ of water and 10 tonnes of coal.',
        'The last one, Pt31-49, retired in February 1980.'
      ]
    },
    lux: {
      years: 'in service 1933–1954', where: 'Kraków, Zakopane, Katowice, Warsaw',
      lead: 'A streamlined railcar that ran from Kraków to the fashionable mountain resort of Zakopane. PKP bought one from Austria and Fablok built five more.',
      facts: [
        'In 1936 one covered Kraków to Zakopane in 2 hours 18 minutes, on a special run that passengers could not book.',
        'The wheels had air-filled tyres between the hub and the steel rim.',
        'It had a cab at each end, so it never needed a turntable.'
      ]
    },
    pm36: {
      where: 'All Poland',
      lead: 'Two sisters built as an experiment. Pm36-1 wore a streamlined shell shaped in a Warsaw wind tunnel, and Pm36-2 went without so that engineers could compare them.',
      facts: [
        'The streamlined engine was 2.7 tonnes heavier, yet it was the faster of the two.',
        'Pm36-1 won a gold medal in Paris in 1937. It was lost in the war.',
        'Pm36-2 survives as “Beautiful Helena” (Piękna Helena) and is based at Wolsztyn.',
        'In 2003 Helena reached 128 km/h between Leszno and Poznań.'
      ]
    },
    k: {
      name: 'Type K', where: 'Warsaw', maker: 'Danzig and Katowice works',
      lead: 'Warsaw ordered these cars before the war but never received them. They ran in Berlin until 1945, which is why they are nicknamed berlinka, and came to Warsaw once the war was over.',
      facts: [
        'The first train of recovered cars left Berlin on 22 September 1945.',
        'Warsaw needed them badly: almost 600 of its trams had been destroyed or taken away in 1944.',
        'Car 403, in the photograph, carried its first Warsaw passengers in October 1946 and belongs to the historic fleet.'
      ]
    },
    ty2: {
      where: 'All Poland', maker: 'Many European works',
      lead: 'The German war locomotive, simplified for mass production and light enough for badly laid track. After 1945 it hauled Poland’s freight.',
      facts: [
        'PKP took over 1,206 of them after the war.',
        'PKP bought 200 more from the Soviet Union in 1962 and 1963.',
        'It became the most numerous steam class in the country and stayed so to the end of steam.'
      ]
    },
    n: {
      where: 'Warsaw and most Polish cities', maker: 'Konstal, Gdańsk shipyard no. 3',
      lead: 'The first tram made in Poland after the war. It was a copy of a plain German wartime design that could be built quickly with little material.',
      facts: [
        'The driver worked a hand crank with 23 positions for power and 16 for braking.',
        'Warsaw narrowed its tracks from 1525 to 1435 mm between 1945 and 1950, which let it take cars like this.'
      ],
      heard: 'Inside car 26 of 1949, on a ride through Kraków in 2014.'
    },
    ol49: {
      where: 'All Poland',
      lead: 'A passenger steam engine designed in Poland to support the ageing Ok1 and Ok22.',
      facts: [
        '112 went to PKP and 4 to North Korea.',
        'Wolsztyn depot still keeps engines of this class in steam.'
      ]
    },
    '13n': {
      where: 'Warsaw',
      lead: 'Poland’s first fast tram and the face of Warsaw for half a century. It descends from the American PCC car by way of the Czechoslovak Tatra T1.',
      facts: [
        'The driver works it with three pedals: power, brake and a dead-man’s device.',
        'In winter, heat from the motors and resistors warmed the passengers.',
        'The last day in regular service was 31 December 2012.',
        'The photograph shows one on tourist line 36 in 2019.'
      ],
      heard: 'A tram pulls in at a stop in Warsaw, then sets off with the recordist on board.'
    },
    en57: {
      where: 'All Poland',
      lead: 'The everyday train of Poland. It was built from 1961 to 1993, and Poland’s rail regulator calls it the longest-produced rail vehicle series in the world.',
      facts: [
        'It was designed to serve both low and high platforms.',
        'Enthusiasts affectionately call it kibel, slang for a toilet.',
        'Many have been rebuilt with new motors that lift the top speed to 120 km/h.'
      ],
      heard: 'A train rolls slowly to the repair hall.'
    },
    eu07: {
      where: 'All Poland',
      lead: 'An English design with a Polish life. It was built under licence from English Electric and hauls passenger and freight trains alike.',
      facts: [
        'Pafawag built 240 up to 1974. HCP in Poznań built 243 more from 1983.',
        'It is almost the same as the British-made EU06, with the inches rounded to metric.',
        'Railway people call it siódemka, the seven.'
      ]
    },
    '102na': {
      where: 'Kraków, Poznań, Wrocław, Łódź and others',
      lead: 'A two-part articulated tram for the larger Polish cities, with the rounded face of the 13N.',
      facts: [
        '645 of the 102Na were built.',
        'The joint rests on an unpowered middle bogie.'
      ]
    },
    ep08: {
      where: 'Express lines',
      lead: 'An EU07 with longer legs. A change of gearing raised its top speed to 140 km/h for express trains.',
      facts: [
        'The plan was for 100. Work stopped at 15 because there was no foreign currency for imported bearings.',
        'It left the factory in bright orange.'
      ]
    },
    '105na': {
      where: 'Almost every Polish tram city',
      lead: 'The boxy tram that nearly every Pole has ridden. Every tram city in the country used it except Olsztyn.',
      facts: [
        '1,443 were built for standard gauge and 691 for narrow gauge.',
        'They usually run in pairs. Poznań tested trains of four.',
        'Gorzów was the first city to retire it, in 2014.'
      ]
    },
    ep09: {
      where: 'Central Trunk Line',
      lead: 'A 160 km/h express locomotive designed for the Central Trunk Line. It entered service in May 1988.',
      facts: [
        'The first prototype was ready in September 1986. The second was shown at the Poznań trade fair a year later.',
        'Series production began in 1990.'
      ]
    },
    m81: {
      name: 'Series 81', years: 'in Warsaw from 1990', where: 'Warsaw, line M1',
      lead: 'The Soviet train that opened the Warsaw metro. The first ten cars came as a gift in 1990, five years before there was a line to run them on.',
      facts: [
        'Ninety gift cars were promised. Only ten arrived before politics changed.',
        'Ten older trains were handed to Kyiv in 2023.',
        'Train 02, nicknamed Old Moscow, was the last in use. In November 2024 it still carried passengers three days a week.'
      ]
    },
    m98: {
      where: 'Warsaw, line M1', maker: 'Alstom, Barcelona and Chorzów',
      lead: 'Warsaw’s first western metro train. Four came by sea from Barcelona and the other fourteen were built in the old Konstal tram works at Chorzów.',
      facts: [
        'New trains were towed from Chorzów to Warsaw, about 260 km, at 20 km/h.',
        'Each one spent a month in tests before carrying passengers.'
      ]
    },
    swing: {
      years: 'since 2010', where: 'Warsaw, Gdańsk, Szczecin and others',
      lead: 'The tram that ended the 13N. Warsaw ordered 186 at once in 2009, an order nicknamed the contract of the century.',
      facts: [
        'The first ran with passengers on 12 June 2010 and the last was delivered in November 2013.',
        'The order cost about 1.5 billion zloty.',
        'The step at the door is about 35 cm above the rail.'
      ]
    },
    en97: {
      where: 'Warsaw – Grodzisk (WKD)',
      lead: 'The modern successor to the blue EKD cars, on the same line from central Warsaw to Podkowa Leśna and Grodzisk.',
      facts: [
        'It was built to run on two voltages. The line changed from 600 V to 3,000 V on 28 May 2016.'
      ]
    },
    impuls: {
      years: 'since 2012', where: 'Regional lines across Poland',
      lead: 'A family of regional trains from two to six cars long, built in Nowy Sącz.',
      facts: [
        'On 28–29 August 2015 a five-car Impuls reached 225 km/h, then a record for a train designed and built in Poland.',
        'There are electric, diesel and hybrid versions.'
      ]
    },
    griffin: {
      years: 'since 2012', where: 'Intercity lines',
      lead: 'The locomotive now taking over from the EU07 and EP09. The EU160 runs at 160 km/h and the EU200 at 200 km/h.',
      facts: [
        'A Griffin reached 240 km/h in tests on the Central Trunk Line in October 2023.',
        'It can pull freight trains of up to 3,200 tonnes.'
      ]
    },
    inspiro: {
      where: 'Warsaw, lines M1 and M2',
      lead: 'Siemens’ walk-through train has carried passengers in Warsaw since October 2013. It opened line M2 in 2015.',
      facts: [
        'It was the first metro train in Warsaw that you could walk through from end to end.',
        'The contract was worth 1.069 billion zloty.',
        'Many were assembled by Newag in Nowy Sącz.'
      ]
    },
    jazz: {
      where: 'Warsaw',
      lead: 'A short tram with a completely flat floor. Its bogies have no axles, so each wheel turns on its own.',
      facts: [
        'It carries its own energy store.',
        'An anti-collision system helps the driver.'
      ]
    },
    ed250: {
      where: 'Warsaw to Gdynia, Kraków, Katowice',
      lead: 'The fastest train ever to run in Poland. It has carried passengers since 14 December 2014.',
      facts: [
        'On 24 November 2013 it reached 293 km/h on the Central Trunk Line, the Polish record.',
        'It can do 250 km/h but passengers travel at up to 200. Faster running is planned from December 2027.',
        'Unlike most Pendolinos, the Polish ones do not tilt.'
      ]
    },
    krakowiak: {
      where: 'Kraków',
      lead: 'A giant from the Pesa Twist family. At nearly 43 metres it is three times as long as a 105Na.',
      facts: [
        'It won a Polish Good Design award in 2015.',
        'Kraków has had trams since 1882, at first on a 900 mm gauge.'
      ]
    },
    dart: {
      where: 'Intercity lines from Warsaw',
      lead: 'Poland’s home-grown long-distance train, class ED161, in service since 29 December 2015.',
      facts: [
        'It was drawn by Bartosz Piotrowski, who also shaped the Swing and the Jazz.',
        'Eight cars make up one train, and the design won an iF Design Award.'
      ]
    },
    gamma: {
      years: 'since 2016', where: 'Poznań, Łódź, Wrocław',
      lead: 'Poznań’s own tram. Its maker began by rebuilding old 105Na cars.',
      facts: [
        'The first idea dates from 2007 and was shelved for six years.',
        'The hundredth was delivered in September 2023.'
      ]
    },
    hyundai: {
      years: 'since 2021', where: 'Warsaw', builtNote: 'with the 141N and 142N',
      lead: 'Warsaw’s newest tram came from South Korea. Residents voted on its face and chose the one that smiles.',
      facts: [
        'It entered service on line 17 on 14 December 2021.',
        'It has a cab at each end, which the line to Wilanów, opened in 2024, needs because it ends without a turning loop.'
      ]
    },
    varsovia: {
      years: 'since 2022', where: 'Warsaw, lines M1 and M2',
      lead: 'The latest metro train, which allowed Warsaw to retire the Soviet cars. The first carried passengers on 28 October 2022.',
      facts: [
        'At 119 metres it fills a 120-metre Warsaw platform almost exactly.',
        'The contract was for 37 trains of six cars.'
      ]
    },
    mataro: {
      name: 'Mataró engine', where: 'Barcelona – Mataró', maker: 'Built in Britain',
      lead: 'The engine of the first railway in mainland Spain, opened between Barcelona and Mataró on 28 October 1848. The photograph shows the working replica made for the centenary in 1948, not the original.',
      facts: [
        'It was of the British Crewe type, with one driving axle between two carrying axles.',
        'In 1877 the old engine was put on show in Barcelona’s Plaza de la Universidad.',
        'The replica was photographed in 1956 and now belongs to the Railway Museum of Catalonia.'
      ]
    },
    blau: {
      where: 'Barcelona',
      lead: 'The “blue tram” began climbing towards Tibidabo on 29 October 1901. When Barcelona closed its old network in 1971, this was the only line left.',
      facts: [
        'The line is 1,276 m long and rises 93 m.',
        'Its first four cars were green; the blue came later.',
        'It has not run since 28 January 2018, when it stopped for the track and wires to be renewed.',
        'The cars were listed as heritage on 23 May 2023.'
      ]
    },
    soller: {
      name: 'Sóller tram', years: 'since 1913', where: 'Sóller, Mallorca',
      lead: 'A tram that links the town of Sóller with its harbour. It has run since 4 October 1913.',
      facts: [
        'Cars 1 to 3 are the originals. Cars 20 to 24 came from Lisbon; the photograph shows number 21.',
        'The gauge is 914 mm, or three English feet.',
        'It once carried more than people: fish, coal, and mines and torpedoes too.'
      ],
      heard: 'On the platform between two cars, on the way from the harbour to Sóller.'
    },
    pcc: {
      where: 'Madrid',
      lead: 'The streamlined American tram, built under licence. Madrid’s transport authority calls the city the first in Europe to run it. The first eight cars came from Fiat, starting in September 1944.',
      facts: [
        'The German army seized car 1010 on the way. The French resistance bombed the train with the other eight, which were repaired in Madrid.',
        'Later cars came from Fiat, and from CAF and MMC in Spain.',
        'The last trams of Madrid’s old network ran on 1 June 1972.'
      ]
    },
    talgo2: {
      years: 'in service 1950–1972', where: 'Madrid – Irún',
      lead: 'A low, light aluminium train on guided wheels, designed in Spain and built in the United States in 1949. It first carried passengers from Madrid to Irún on 14 July 1950.',
      facts: [
        'It had air conditioning and reclining seats, and meals were served at your place.',
        'It made its last run on 15 January 1972, from Madrid to Palencia.',
        'The photograph shows its cars at the Talgo works in Rivabellosa.'
      ]
    },
    conf: {
      where: 'Ávila – Alsasua',
      lead: 'The peak of Spanish steam. In tests it passed 140 km/h, the Spanish record for a steam engine.',
      facts: [
        'It burned oil instead of coal.',
        'Green paint earned it the nickname “lagarto”, the lizard.',
        'It hauled up to 18 coaches, or 810 tonnes, between Ávila and Alsasua.',
        'One survives: No. 2009, withdrawn in 1975, now in Madrid’s Railway Museum.'
      ]
    },
    r269: {
      where: 'All Spain',
      lead: 'An electric locomotive with a Japanese design by Mitsubishi, which is why it is nicknamed “Japonesa”.',
      facts: [
        'The top speed is 140 or 160 km/h, depending on the version.',
        'It stayed in production for twelve years, and 265 were built.'
      ],
      heard: 'The horn of an engine passing through the Universidad halt in Valladolid.'
    },
    r440: {
      where: 'Suburban and regional lines across Spain',
      lead: 'The electric train that a generation of Spanish commuters grew up with.',
      facts: [
        'By 2005 the class had covered more kilometres than any other Spanish multiple unit.',
        'The photograph was taken at Cádiz.'
      ]
    },
    s100: {
      years: 'since 1992', where: 'Madrid – Seville',
      lead: 'Spain’s first high-speed train, developed from the French TGV Atlantique. It has carried passengers since 21 April 1992.',
      facts: [
        'The Madrid–Seville line had been opened a week earlier, on 14 April.',
        'The photograph shows one far from home, at Lyon Part-Dieu in France.'
      ]
    },
    cuatro: {
      name: 'Cuatro Caminos', years: 'in service 1919–1989', where: 'Madrid',
      lead: 'The first train of the Madrid metro. It opened the line between Sol and Cuatro Caminos in 1919 and went on carrying passengers for about 70 years.',
      facts: [
        'The body is all metal. Inside there is no lining, so the frame stays in plain sight.',
        'Four cars are kept. The photograph shows M-6 in the exhibition of historic trains at Chamartín station.',
        'In 2026 the region announced that it would protect the whole collection of 14 historic cars as heritage.'
      ]
    },
    bilbao: {
      years: 'since 1995', where: 'Bilbao',
      lead: 'The train that opened the Bilbao metro in 1995. It runs on metre-gauge track, narrower than most metros use.',
      facts: [
        'The figures are for a train of four cars, with four standing passengers to a square metre.',
        'In 2011 thirteen of the trains were given a fifth car.'
      ]
    },
    m7000: {
      where: 'Madrid, mainly line 10',
      lead: 'The first Madrid metro train from Italy. All six cars are open to each other, so you can walk from end to end.',
      facts: [
        'Pininfarina, known for its sports cars, shaped the outside and helped with the inside.',
        'Part of the ceiling was given a wood finish to make the train feel warmer.'
      ]
    },
    civia: {
      years: 'since 2003', where: 'Suburban lines across Spain',
      lead: 'A Spanish commuter train of the early 2000s. The 465 is the version with five cars.',
      facts: [
        'Renfe dates the first trip of a Civia with passengers to 1 July 2003, in Madrid. The first trains had two or four cars.',
        'The family also has shorter trains: the 462, 463 and 464.'
      ]
    },
    b9000: {
      years: 'since 2006', where: 'Barcelona',
      lead: 'A five-car metro train that can do without a driver. On lines 9 and 10 it runs by itself.',
      facts: [
        'It has 112 seats; everyone else stands.'
      ]
    },
    s103: {
      years: 'since 2007', where: 'High-speed lines from Madrid',
      lead: 'The fastest train in this register. It was designed for 350 km/h and has carried passengers since 22 June 2007.',
      facts: [
        'In tests one reached 404 km/h.',
        'The second photograph shows the cafeteria car.'
      ]
    },
    zaragoza: {
      years: 'since 2011', where: 'Zaragoza',
      lead: 'A tram that does without the overhead wire for part of its route. It covers about 2 km that way, on energy stored in supercapacitors.',
      facts: [
        'The line opened on 19 April 2011.',
        'The seats are made of wood.'
      ]
    },
    s106: {
      years: 'since 2024', where: 'High-speed lines across Spain',
      lead: 'Talgo’s high-speed train for Renfe, in service since 21 May 2024. It can do 330 km/h, but the limit on Spanish lines is 300.',
      facts: [
        'The seats given here are for the AVE version. The low-cost Avlo seats 581.',
        'Half of the 30 trains can change gauge, so they can leave the high-speed network for older lines.'
      ]
    }
  },
  events: {
    1800: {text: 'Around this time a horse-drawn railway joins the Król coal mine to the royal ironworks near Chorzów. It is one of the first on what is now Polish land.'},
    1842: {text: 'The first steam railway within today’s borders opens on 22 May, from Wrocław to Oława.'},
    1845: {text: 'The Warsaw–Vienna Railway carries its first passengers.', caption: 'Skierniewice station, 1872'},
    1848: {text: 'The first railway in mainland Spain opens on 28 October, from Barcelona to Mataró.', caption: 'Working replica of the first engine, seen in 1956'},
    1866: {text: 'Horse trams reach the streets of Warsaw.', caption: 'Marszałkowska, drawn by Wojciech Gerson in 1867'},
    1871: {text: 'Trams pulled by mules start in Madrid on 31 May, between the districts of Salamanca and Pozas. The double-deck cars are British and open on top.'},
    1893: {text: 'Wrocław runs an electric tram, fifteen years ahead of Warsaw.'},
    1908: {text: 'Warsaw switches to electric trams on 26 March.', caption: 'Laying the tracks at Marszałkowska, 1907'},
    1919: {text: 'Madrid opens its metro on 17 October, with eight stations between Sol and Cuatro Caminos.'},
    1925: {text: 'Warsaw resolves to draw up plans for a metro. It will wait seventy years for one.'},
    1936: {text: 'Electric trains start between Otwock, Warsaw and Pruszków, through a city tunnel that steam engines had used since 1933.'},
    1939: {text: 'Only 160 of Warsaw’s 398 trams survive the siege of the city.'},
    1950: {text: 'The Talgo II, a light train on guided wheels, starts running from Madrid to Irún on 14 July.', caption: 'Talgo II cars at the works in Rivabellosa'},
    1951: {text: 'Miners start a deep metro with a tunnel under the Vistula. In 1953 it is cut back to a test section, and in 1957 the work stops for good.'},
    1992: {text: 'Spain’s first high-speed line opens on 14 April, from Madrid to Seville.', caption: 'The train built for it, here at Lyon Part-Dieu'},
    1995: {text: 'The Warsaw metro opens at last on 7 April, with eleven stations.', caption: 'Plac Wilsona, added in 2005'},
    2013: {text: 'A Pendolino reaches 293 km/h, still the Polish record.', caption: 'The same class at Warszawa Wschodnia, 2026'},
    2015: {text: 'Line M2 passes under the Vistula.', caption: 'Dworzec Wileński on opening day, 8 March 2015'},
    2026: {text: 'Three new M2 stations are finished: Lazurowa, Chrzanów and Karolin. They are due to open in early 2027.'}
  }
};
