// Spanish text. Same keys as en.js.
(window.I18N ??= {}).es = {
  label: 'Español',
  locale: 'es-ES',
  title: 'Wagonarium',
  pageTitle: 'Wagonarium: tranvías, metros y trenes de Polonia y España',
  skip: 'Ir al contenido',
  trouble: 'Esta parte no se ha cargado. Vuelve a cargar la página para intentarlo de nuevo.',
  subtitle: 'Registro ilustrado de los tranvías, metros y trenes de Polonia y España',
  cover: {
    pl: {alt: 'Locomotora de vapor carenada Pm36-1 ante su depósito en 1937', caption: 'Pm36-1, construida en Chrzanów en 1937 para alcanzar 140 km/h'},
    es: {alt: 'Réplica de la primera locomotora de Barcelona a Mataró, con sus coches entre colinas secas', caption: 'Réplica de la primera locomotora de Barcelona a Mataró, vista en 1956'}
  },
  logo: {admit: 'BILLETE SENCILLO', tagline: 'Tranvías, metros y trenes'},
  language: 'Idioma',
  contents: 'Contenido',
  menu: {maps: 'Mapas', works: 'Cómo funcionan', register: 'Registro', games: 'Juegos', history: 'Historia'},
  country: 'País',
  countries: {pl: 'Polonia', es: 'España'},
  kinds: {all: 'Todos', tram: 'Tranvías', metro: 'Metros', train: 'Trenes'},
  kind: {tram: 'Tranvía', metro: 'Metro', train: 'Tren'},
  works: {
    nav: 'Cómo funcionan',
    title: 'Cómo funcionan',
    intro: 'Las ruedas de acero avanzan sobre raíles de acero casi sin esfuerzo, pero también se agarran mal y tardan mucho en detenerse. Lo que distingue a unas máquinas de otras es cómo les llega la energía. Coge el mando y compruébalo.',
    choose: 'Elige una máquina', handle: 'Mando de conducción', speed: 'Velocidad',
    drawing: 'Dibujo', changed: 'Adaptado, con marcas y movimiento añadidos.',
    acts: {on: 'Acelerar', off: 'Dejar rodar', brake: 'Frenar'}
  },
  map: {
    find: 'Busca una estación', choose: 'Elige una estación', lines: 'Líneas clave, primero las más recientes', last: 'La línea más reciente de este mapa se abrió en {y}.',
    year: 'Año', planned: 'Futuro', play: 'Ver pasar los años', stop: 'Parar',
    opened: 'Abiertas este año: {names}. Estaciones hasta ahora: {n}.', range: 'de {first} a {last}',
    quiet: 'Sin estaciones nuevas. Estaciones hasta ahora: {n}.',
    station: 'La {line} llegó aquí el {date}.',
    earlier: 'Antes llegó aquí la {line}, el {date}.', closed: 'La estación se cerró el {date}.',
    data: 'Datos del mapa'
  },
  regions: {
    warsaw: {
      nav: 'Varsovia', title: 'Varsovia sobre raíles',
      intro: 'Mueve el año para ver crecer el metro o toca una estación. Al final de la barra están las líneas que están por llegar.',
      alt: 'Mapa de la red de tranvía y metro de Varsovia',
      before: 'Todavía no hay metro. Hace once años que se excavan los túneles.',
      latest: 'Dos líneas y {n} estaciones, contando una sola vez la de transbordo. Otras tres, al oeste de Bemowo, ya están construidas y se abrirán previsiblemente a principios de 2027.',
      future: 'Las líneas discontinuas aún no están abiertas. La M2 ya está construida hasta Karolin. La ciudad quiere empezar las obras de la M3 en 2028 y tener la M4 en 2050 como muy tarde. El trazado puede cambiar. También previstas, pero sin dibujar: la M2 hasta Ursus y de Bródno a Marymont, y la M3 de Gocław a Żwirki i Wigury.',
      planned: {2: 'Estación de la M2 ya construida; se abrirá previsiblemente a principios de 2027.', 3: 'Futura línea M3. La ciudad quiere empezar las obras en 2028.', 4: 'Futura línea M4, que la ciudad quiere tener en 2050 como muy tarde.'},
      river: 'Vístula',
      legend: {m1: 'Metro M1', m2: 'Metro M2', m3: 'Futuro metro M3', m4: 'Futuro metro M4', tram: 'Tranvías hoy', wkd: 'Línea de cercanías WKD hoy'}
    },
    poland: {
      nav: 'Polonia', title: 'Las líneas que formaron la red',
      intro: 'Prusia, Rusia y Austria construyeron aquí ferrocarriles, cada una por su lado, cuando Polonia no estaba en el mapa. Las costuras aún se notan: en el oeste la red es más tupida. Mueve el año para ver cómo se abren las líneas clave. En {y} el mapa muestra la red actual, simplificada.',
      alt: 'Mapa de las aperturas históricas de líneas de ferrocarril en Polonia',
      legend: {new: 'Línea clave más reciente', key: 'Líneas clave ya abiertas', rail: 'Ferrocarriles de hoy'},
      note: 'Las líneas clave son una selección, dibujada sobre vías reales. Donde no llegan a unirse, el mapa no da el año del tramo intermedio. El trazado de las líneas de trazos es aproximado. Las de puntos unen las ciudades que nombra el plan del Gobierno, que no fija trazados exactos.',
      stages: {soon: 'Futuro, en preparación', later: 'Futuro, previsto para después de 2035'},
      planned: {
        'y-lodz': ['Alta velocidad: Varsovia – nuevo aeropuerto – Łódź', 'Se están eligiendo las constructoras. El objetivo es 2032.'],
        'y-west': ['Alta velocidad: Łódź – Breslavia y Poznań', 'El objetivo es 2035.'],
        'podleze': ['Podłęże – Tymbark y Mszana Dolna', 'En construcción, un camino más corto de Cracovia a Nowy Sącz y Zakopane. El objetivo es finales de 2030 o principios de 2031.'],
        'baltica': ['Rail Baltica: Białystok – Ełk – Lituania', 'El contrato para reconstruir la línea hasta Ełk se firmó en 2026. El resto está en proyecto.'],
        ostrava: ['Alta velocidad: Katowice – Ostrava', 'En proyecto, hasta 250 km/h. El trazado está elegido. El objetivo es 2035.'],
        north: ['Línea troncal central, norte', 'Nuevo aeropuerto – Płock – Toruń – Grudziądz – Gdańsk.'],
        warmia: ['Línea troncal de Varmia', 'Mława – Nidzica – Olsztyn y Elbląg – Gdańsk.'],
        northeast: ['Línea troncal del nordeste', 'Łomża – Grajewo y Pisz – Giżycko.'],
        east: ['Línea troncal del este', 'Varsovia – Lublin, Łętownia – Rzeszów y la reconstruida Siedlce – Małkinia.'],
        south: ['Línea troncal del sur', 'Breslavia – Opole – Gliwice – Katowice – Cracovia.'],
        west: ['Línea troncal de la Gran Polonia', 'Breslavia – Poznań, nueva o reconstruida, y Poznań – Gorzów – Szczecin.'],
        kielce: ['Líneas por Kielce', 'Końskie – Kielce – Busko-Zdrój – Cracovia o Tarnów, y Kielce – Skarżysko-Kamienna.'],
        kujawy: ['Línea troncal Báltico–Chequia', 'Gniezno – Żnin – Bydgoszcz – Świecie – Grudziądz.'],
        prague: ['Hacia Praga', 'Breslavia – Świdnica – Wałbrzych.'],
        centre: ['Línea troncal norte–sur', 'Kutno – Łódź – Bełchatów – Radomsko – Częstochowa.'],
        short: ['Líneas más cortas', 'Cracovia – Myślenice, Kruszwica – Włocławek, Trzebiatów – Kamień Pomorski, Tomaszów – Piotrków y Wieluń – Bełchatów.']
      },
      cities: {Warszawa: 'Varsovia', Kraków: 'Cracovia', Wrocław: 'Breslavia', München: 'Múnich', Wien: 'Viena', Praha: 'Praga', Salzburg: 'Salzburgo'},
      lines: {
        'opole-myslowice': 'Opole – Gliwice – Mysłowice', 'lowicz-bydgoszcz': 'Łowicz – Kutno – Toruń – Bydgoszcz',
        'deblin-dabrowa': 'Dęblin – Radom – Kielce – Tunel – Dąbrowa', 'poznan-strzalkowo': 'Poznań – Września – Strzałkowo',
        'czestochowa-opole': 'Częstochowa – Herby – Opole', 'konin-strzalkowo': 'Konin – Strzałkowo',
        'wroclaw-olawa': 'Breslavia – Oława', 'olawa-brzeg': 'Oława – Brzeg', 'brzeg-opole': 'Brzeg – Opole',
        'warszawa-grodzisk': 'Varsovia – Grodzisk', 'grodzisk-lowicz': 'Grodzisk – Skierniewice – Łowicz',
        'skierniewice-czestochowa': 'Skierniewice – Częstochowa', 'krakow-myslowice': 'Cracovia – Mysłowice',
        'czestochowa-granica': 'Częstochowa – Granica', 'szczecin-poznan': 'Szczecin – Poznań',
        'krzyz-bydgoszcz': 'Krzyż – Bydgoszcz', 'bydgoszcz-gdansk': 'Bydgoszcz – Tczew – Gdańsk',
        'poznan-wroclaw': 'Poznań – Breslavia', 'warszawa-bialystok': 'Varsovia – Białystok', 'koluszki-lodz': 'Koluszki – Łódź',
        'warszawa-lublin': 'Varsovia – Lublin', 'kutno-konin': 'Kutno – Konin', 'coal-line': 'Línea troncal del carbón',
        'radom-tunel': 'Varsovia – Radom, Tunel – Cracovia', 'cmk': 'Línea troncal central (CMK)'
      }
    },
    madrid: {
      nav: 'Madrid', title: 'Madrid bajo tierra',
      intro: 'Mueve el año para ver crecer el metro desde las ocho estaciones de 1919, o toca una estación. Al final de la barra están las dos líneas en ampliación.',
      alt: 'Mapa de la red de metro de Madrid',
      before: 'Todavía no hay metro. La primera línea se abre en 1919.',
      latest: 'Doce líneas, la corta línea R y {n} estaciones, contando una sola vez las de transbordo. Las líneas llevan los colores de hoy, incluso en los tramos que antes eran de otra línea.',
      future: 'Los tramos discontinuos están en obras: la línea 11 de Plaza Elíptica a Conde de Casal, con final de obra previsto en 2027, y la línea 5 hasta el aeropuerto, previsto en 2028. El trazado es aproximado. También decidida, pero sin dibujar: la L11 de Mar de Cristal a Valdebebas Norte.',
      planned: {5: 'Futuro final de la línea 5. Las obras acabarán previsiblemente en 2028.', 11: 'Futuro tramo de la línea 11. Las obras acabarán previsiblemente en 2027.'},
      river: 'Manzanares',
      legend: {l1: 'Línea 1', l2: 'Línea 2', l3: 'Línea 3', l4: 'Línea 4', l5: 'Línea 5', l6: 'Línea 6', l7: 'Línea 7', l8: 'Línea 8', l9: 'Línea 9', l10: 'Línea 10', l11: 'Línea 11', l12: 'Línea 12', r: 'Línea R'}
    },
    spain: {
      nav: 'España', title: 'De Mataró a la alta velocidad',
      intro: 'El primer ferrocarril de la España peninsular salía de Barcelona y seguía la costa. En 1992 se abrió la primera línea de una segunda red, la de alta velocidad. Mueve el año para ver cómo se abren las líneas clave. En {y} el mapa muestra la red actual, simplificada.',
      alt: 'Mapa de las aperturas históricas de líneas de ferrocarril en la España peninsular',
      legend: {new: 'Línea clave más reciente', key: 'Líneas clave ya abiertas', fast: 'Líneas de alta velocidad', rail: 'Ferrocarriles de hoy'},
      note: 'Las líneas clave son una selección, dibujada sobre vías reales. Donde no llegan a unirse, el mapa no da el año del tramo intermedio. Cada una aparece al abrirse su último tramo; puede haber partes más antiguas.',
      cities: {},
      lines: {
        'barcelona-tarragona': 'Barcelona – Vilafranca – Tarragona', 'medina-zamora': 'Medina del Campo – Zamora', 'bobadilla-granada': 'Bobadilla – Granada',
        'ourense-vigo': 'Ourense – Vigo', 'monforte-ourense': 'Monforte – Ourense', 'santiago-coruna': 'Santiago – A Coruña',
        'barcelona-mataro': 'Barcelona – Mataró', 'madrid-aranjuez': 'Madrid – Aranjuez', 'jerez-puerto': 'Jerez – El Puerto',
        'valencia-jativa': 'Valencia – Xàtiva', 'aranjuez-alicante': 'Aranjuez – Albacete – Alicante', 'cordoba-sevilla': 'Córdoba – Sevilla',
        'jativa-almansa': 'Xàtiva – Almansa', 'sevilla-cadiz': 'Sevilla – Cádiz', 'zaragoza-barcelona': 'Zaragoza – Lleida – Barcelona',
        'madrid-zaragoza': 'Madrid – Zaragoza', 'madrid-irun': 'Madrid – Burgos – Irún', 'albacete-cartagena': 'Albacete – Murcia – Cartagena',
        'cordoba-malaga': 'Córdoba – Málaga', 'palencia-santander': 'Palencia – Santander', 'alcazar-cordoba': 'Alcázar – Córdoba',
        'manzanares-badajoz': 'Manzanares – Badajoz', 'valencia-tarragona': 'Valencia – Tarragona', 'barcelona-portbou': 'Barcelona – Girona – Portbou',
        'palencia-coruna': 'Palencia – León – A Coruña', 'leon-gijon': 'León – Gijón', 'zamora-santiago': 'Zamora – Ourense – Santiago',
        'madrid-burgos': 'Madrid – Aranda – Burgos', 'ave-sevilla': 'Madrid – Sevilla, alta velocidad', 'ave-valladolid': 'Madrid – Segovia – Valladolid, alta velocidad', 'ave-malaga': 'Córdoba – Málaga, alta velocidad',
        'ave-barcelona': 'Madrid – Barcelona, alta velocidad', 'ave-valencia': 'Madrid – Cuenca – Valencia, alta velocidad', 'ave-albacete': 'Cuenca – Albacete, alta velocidad',
        'ave-coruna': 'Ourense – Santiago – A Coruña, alta velocidad', 'ave-figueres': 'Barcelona – Figueres, alta velocidad', 'ave-alicante': 'Albacete – Alicante, alta velocidad',
        'ave-vigo': 'Santiago – Vigo, alta velocidad', 'ave-leon': 'Valladolid – León, alta velocidad', 'ave-zamora': 'Olmedo – Zamora, alta velocidad',
        'ave-granada': 'Antequera – Granada, alta velocidad', 'ave-ourense': 'Zamora – Ourense, alta velocidad', 'ave-badajoz': 'Plasencia – Badajoz, alta velocidad',
        'ave-burgos': 'Valladolid – Burgos, alta velocidad', 'ave-murcia': 'Alicante – Murcia, alta velocidad', 'ave-asturias': 'La Robla – Pola de Lena, alta velocidad'
      }
    }
  },
  nights: {
    nav: 'Trenes nocturnos', title: 'Polonia de noche',
    intro: 'Subes al anochecer y despiertas junto al mar, en la montaña o en otro país. El coche cama tiene compartimentos para una, dos o tres personas; el de literas, para cuatro o seis. El encargado del coche te despierta antes de tu parada.',
    abroad: 'Al extranjero', home: 'Por Polonia', stops: 'De camino: {cities}.', short: 'Desde el {date}, algunos días termina en {city}.',
    source: 'Una selección de rutas, en ambos sentidos. Consultado el {date} en {operator}. Las rutas y las fechas cambian: compruébalas allí antes de viajar.'
  },
  stations: {
    nav: 'Estaciones', title: 'Estaciones con parada obligada',
    intro: {
      pl: 'Diez estaciones de Varsovia y del resto de Polonia, desde un edificio de ladrillo de la línea de Viena hasta andenes a gran profundidad.',
      es: 'Diez estaciones de Madrid y del resto de España, desde una parada de metro cerrada hasta una estación fronteriza en los Pirineos.'
    },
    filter: 'Filtrar por lugar', regions: {all: 'Todas', warsaw: 'Varsovia', poland: 'Resto de Polonia', madrid: 'Madrid', spain: 'Resto de España'},
    items: {
      wilson: {name: 'Plac Wilsona', text: 'Una estación de metro con una cúpula plana y elíptica sobre las escaleras del andén. Su arquitecto, Andrzej Chołdzyński, la llamó «el firmamento».', facts: ['Abrió el 8 de abril de 2005 sin ceremonia y antes de lo previsto, para que la gente pudiera acudir a los actos de duelo por Juan Pablo II.']},
      nowyswiat: {name: 'Nowy Świat-Uniwersytet', text: 'La estación más pequeña y más profunda del tramo central de la línea M2. El andén está 23 m por debajo de la calle.', facts: ['El pintor Wojciech Fangor diseñó las paredes situadas detrás de las vías.', 'Abrió con la línea el 8 de marzo de 2015.']},
      centralna: {name: 'Warszawa Centralna', text: 'La principal estación de larga distancia de Varsovia abrió el 5 de diciembre de 1975, tras tres años de obras. La proyectaron Arseniusz Romanowicz y Piotr Szymaniak.', facts: ['Desde 2019 está en el registro de monumentos como ejemplo de modernismo tardío.', 'La usan más de 20 millones de viajeros al año.']},
      ochota: {name: 'Warszawa Ochota', text: 'Un pequeño apeadero de cercanías de los arquitectos de Warszawa Centralna. Una fina lámina de hormigón, curvada como una silla de montar, cubre el vestíbulo acristalado.', facts: ['Los matemáticos llaman a esta forma paraboloide hiperbólico.', 'Los rótulos de neón originales se han perdido.']},
      krakow: {name: 'Kraków Główny', text: 'El edificio de la antigua estación de Cracovia se levantó entre 1844 y 1847 según el proyecto de Piotr Rosenbaum. El primer tren salió hacia Mysłowice el 13 de octubre de 1847.', facts: ['Una reforma de 1910 cambió por completo su aspecto original.', 'El edificio está en el registro de monumentos.']},
      wroclaw: {name: 'Wrocław Główny', text: 'La estación de Breslavia parece un castillo. La construyó Wilhelm Grapow entre 1855 y 1857 al modo del gótico Tudor inglés, y fue una de las mayores de Europa en su siglo.', facts: ['Los refugios de guerra que había bajo la plaza dejaron sitio a un aparcamiento antes de la Eurocopa de 2012.', 'Aquí murió el actor Zbigniew Cybulski el 8 de enero de 1967, al intentar subir de un salto a un tren en marcha.']},
      skierniewice: {name: 'Skierniewice', text: 'Una estación de ladrillo de unos 160 m de largo en el Ferrocarril Varsovia–Viena, proyectada por Jan Heurich padre y terminada en 1875.', facts: ['Ardió en 1914 y se reconstruyó entre 1919 y 1921.', 'El vestíbulo conserva unos esgrafiados de 1954.', 'Una reforma integral terminó en diciembre de 2025.']},
      przemysl: {name: 'Przemyśl Główny', text: 'Esta estación, próxima a la frontera con Ucrania, debe su aire neobarroco a una reforma de 1895.', facts: ['La restauración que empezó en 2010 costó 25 millones de eslotis. La estación se reabrió oficialmente el 26 de enero de 2012.']},
      gdansk: {name: 'Gdańsk Główny', text: 'Tras cuatro años de obras, abrió el 30 de octubre de 1900. La proyectaron Alexander Rüdell, Paul Thoemer y Georg Cuny en el estilo neorrenacentista de Gdańsk.', facts: ['Los ferrocarriles polacos cuentan entre sus estaciones gemelas la de Colmar, en Francia.']},
      lodz: {name: 'Łódź Fabryczna', text: 'Una estación subterránea con cuatro andenes. El primer tren llegó a las 5:40 del 11 de diciembre de 2016, tras más de cinco años de obras.', facts: ['Los andenes están a 16 m bajo tierra. Tres miden 400 m y uno, 300 m.', 'La luz del día les llega a través de una cubierta de vidrio y acero.']},
      atocha: {name: 'Madrid Atocha', text: 'La gran nave de hierro y cristal de 1892 mide unos 153 m de largo, 49 m de ancho y 27 m de alto. Alberto de Palacio proyectó la estación y el ingeniero Saint James calculó la cubierta.', facts: ['Desde la ampliación de Rafael Moneo, de 1985–1992, los trenes paran al lado y la antigua nave pasó a ser un jardín tropical.', 'Unas 300 tortugas, abandonadas por sus dueños en el estanque, se trasladaron a un centro de fauna en 2018.']},
      chamberi: {name: 'Chamberí', text: 'Una de las ocho primeras estaciones del metro de Madrid, abierta en 1919 y diseñada por Antonio Palacios. Cerró el 22 de mayo de 1966, porque sus andenes no se podían alargar para trenes más largos.', facts: ['Desde 2008 se visita como museo.', 'Las paredes conservan los anuncios de cerámica de los años veinte.']},
      delicias: {name: 'Madrid Delicias', text: 'La primera estación monumental de Madrid abrió el 30 de marzo de 1880, en la línea de Ciudad Real y la frontera portuguesa. La proyectó el ingeniero francés Émile Cachelièvre.', facts: ['La nave de andenes mide 170 m de largo y 35 m de ancho, sin apoyos en el centro.', 'El último tren de viajeros salió el 30 de junio de 1969. El Museo del Ferrocarril está aquí desde 1984.']},
      canfranc: {name: 'Canfranc', text: 'Una estación fronteriza en los Pirineos que llegó a ser la mayor de España. La inauguraron el 18 de julio de 1928 Alfonso XIII y el presidente francés, Gaston Doumergue.', facts: ['El edificio reunía las taquillas, la aduana, una oficina de correos y un hotel.', 'El hundimiento de un puente en el lado francés cortó la línea en 1970.', 'Los trenes de España usan desde 2021 una estación nueva, junto a la antigua.']},
      franca: {name: 'Barcelona Estació de França', text: 'La estación se inauguró en 1929 con motivo de la Exposición Internacional. Es obra del ingeniero Andreu Muntaner y del arquitecto Pedro Muguruza. Dos marquesinas metálicas cubren sus doce vías.', facts: ['En las marquesinas se emplearon 2500 toneladas de hierro y acero.', 'Se llamó Barcelona-Término hasta 1988 y reabrió en 1992, tras una profunda reforma.']},
      valencia: {name: 'València Nord', text: 'Demetrio Ribes proyectó la estación en 1906, bajo la influencia de la Secesión vienesa, y se inauguró en agosto de 1917. Flores de cerámica y emblemas de la compañía del Norte adornan la fachada.', facts: ['La cubierta de las vías mide 196 m de largo y 45 m de ancho.', 'El edificio es monumento protegido desde 1983.']},
      toledo: {name: 'Toledo', text: 'Una estación neomudéjar, con dibujos de ladrillo, arcos de herradura y una torre esbelta. La proyectó Narciso Clavería y se inauguró en 1919.', facts: ['La torre recuerda a las torres mudéjares de Teruel.', 'Artesanos de Toledo hicieron las yeserías, las lámparas y las rejas.']},
      concordia: {name: 'Bilbao La Concordia', text: 'La terminal del ferrocarril de Santander se inauguró en 1902, según el proyecto del ingeniero Valentín Gorbeña y el arquitecto Severino Achúcarro. Las vías pasan por encima del vestíbulo, sobre un viaducto metálico.', facts: ['La fachada conserva el nombre de la antigua compañía, sobre una pared de metal y vidrio.', 'Una galería de columnas mira al casco viejo, al otro lado de la ría.']},
      almeria: {name: 'Almería', text: 'La antigua estación la construyó entre 1893 y 1895 la empresa francesa Fives-Lille, según el proyecto de Laurent Farge. Un vestíbulo de hierro y cristal se alza entre dos alas de ladrillo.', facts: ['Se planteó como estación de paso, porque la línea debía seguir hasta el puerto.', 'El director de cine Sergio Leone rodó escenas aquí.']},
      zaragoza: {name: 'Zaragoza-Delicias', text: 'Una estación de cristal y hormigón para trenes y autobuses, inaugurada en mayo de 2003. Sus arquitectos fueron Carlos Ferrater, José María Valero y Félix Arranz.', facts: ['Grandes arcos en diagonal se alzan sobre la cubierta, y en la zona de andenes no hay ni un solo pilar.', 'El techo alcanza allí los 30 m.']}
    }
  },
  journey: {
    nav: 'El viaje', title: 'Llega si puedes',
    intro: 'Elige dos ciudades y un año, y cruza el país etapa a etapa. La parada más cercana no siempre es el camino más rápido. ¿Sabrás igualar la mejor ruta?',
    from: 'Desde', to: 'Hasta', surprise: 'Sorpréndeme',
    alt: 'Mapa de las conexiones entre ciudades polacas en el año elegido. Las mismas opciones aparecen en la lista de al lado.',
    modes: {train: 'Tren', coach: 'Diligencia'}, legendBest: 'La ruta más rápida, visible al llegar',
    begin: 'Sales de {city} con destino a {goal}. ¿Adónde vas primero?', at: 'Estás en {city}. ¿Y ahora, adónde?', arrived: 'Has llegado a {city}',
    estimate: 'estimación', changing: 'transbordo incluido', crossing: 'frontera, entrada en {zone}',
    zones: {kingdom: 'el Reino de Polonia', russia: 'el Imperio ruso', freeKrakow: 'la Ciudad Libre de Cracovia', prussia: 'Prusia', austria: 'Austria-Hungría', poland: 'Polonia', germany: 'Alemania'},
    ranks: {first: 'No había ruta más rápida. El jefe de estación se quita la gorra.', close: 'Muy cerca. La ruta más rápida ahorra {time}.', long: 'La ruta panorámica. La más rápida ahorra {time}.'},
    best: 'La más rápida: {route}, {time}.', compare: 'El mismo viaje por la ruta más rápida',
    back: 'Un paso atrás', again: 'Empezar de nuevo', engine: 'Sobre los raíles en estos años:',
    eras: {
      1840: 'Aún no hay ferrocarril de vapor: el primero dentro de las fronteras actuales abre en 1842. Todo el mundo va por carretera, y Prusia, Rusia y la Ciudad Libre de Cracovia vigilan cada una su frontera.',
      1870: 'El tren llega a muchas ciudades, pero no a Lublin ni a Radom. Aquí se juntan Prusia, Rusia y Austria-Hungría, así que ten a mano el pasaporte.',
      1935: 'Polonia ha vuelto al mapa y nuevas líneas unen sus partes. Breslavia, Opole, Szczecin y Krzyż están en Alemania.',
      2026: 'Ninguna frontera que cruzar y trenes rápidos en las líneas principales.'
    },
    note: 'Una red simplificada, con distancias redondeadas. Los tiempos de 2026 son los de los trenes más rápidos en el horario de {timetable}. Los de 1870 proceden de un horario alemán de junio de 1865. Las carreteras y líneas que no figuran en él se marcan como estimación. Los de 1840 y 1935 son todos estimaciones a partir de velocidades habituales. No se cuenta la espera de los enlaces. Según las reglas del juego, el transbordo entre diligencia y tren cuesta {change}. Cruzar una frontera cuesta {border}, salvo si el tiempo procede de un horario, que ya incluye la parada en ella.'
  },
  duration: {hours: '{h} h {m} min', minutes: '{m} min'},
  compare: {
    nav: 'Cara a cara', title: 'Cara a cara',
    intro: 'Pon dos vehículos uno junto al otro. En la lista no están los vehículos de longitud desconocida.',
    first: 'Primero', second: 'Segundo', surprise: 'Sorpréndeme', unknown: 'Sin datos',
    ratio: '{long} mide lo mismo que {n} × {short}.', same: 'Los dos miden más o menos lo mismo.'
  },
  race: {
    nav: 'La carrera', title: 'La carrera',
    intro: '{km} kilómetros, todos a velocidad máxima desde el primer metro.',
    start: 'Salida', add: 'Añadir un vehículo', addLabel: 'Añadir un vehículo a la carrera', remove: 'Quitar {name}'
  },
  numbers: {
    title: '¿Qué tranvía era ese?',
    text: 'Todos los tranvías de Varsovia llevan un número pintado. Escríbelo y verás el modelo y todos los tranvías anteriores que llevaron ese mismo número. Es el número del coche, no el de la línea.',
    label: 'Número del tranvía', random: 'Sorpréndeme', hint: 'Escribe un número de hasta cuatro cifras.',
    now: 'En servicio desde {from}.', past: 'En servicio de {from} a {to}.', keptFrom: 'Coche conservado, construido en {y}.', kept: 'Coche conservado.',
    none: 'En esta lista no hay ningún coche motor con el número {n}.', check: 'Buscar el {n} en la base de datos de ZTM', more: 'Sobre este modelo', moreAbout: 'Sobre el modelo {name}',
    source: 'Fuentes: base de datos de vehículos de Zarząd Transportu Miejskiego w Warszawie y Wikipedia en polaco, consultadas el {date} y agrupadas aquí en series. No incluye los remolques.'
  },
  register: {
    nav: 'El registro', title: 'El registro',
    intro: 'Elige un billete para abrir su ficha. La línea al pie del billete indica la longitud del vehículo, siempre a la misma escala.',
    filter: 'Filtrar por tipo', find: 'Buscar', placeholder: 'Nombre, ciudad o palabra',
    count: '{n} de {all} vehículos', none: {pl: 'No hay resultados. Prueba con una ciudad o un fabricante, como Cracovia o Pesa.', es: 'No hay resultados. Prueba con una ciudad o un fabricante, como Madrid o CAF.'}
  },
  inside: {
    nav: 'Por dentro', title: 'Pasa al interior',
    intro: 'Bancos de madera, un coche restaurante, una cocina sobre ruedas. Los coches de Wagons-Lits eran de una compañía internacional, así que aparecen en los dos países.',
    open: 'Abrir la ficha',
    captions: {
      i_fresa: {title: 'Coche de madera', text: 'Interior de un coche de madera del Tren de la Fresa, un tren histórico que va de Madrid a Aranjuez.'},
      c31: {title: 'Metal desnudo y madera', text: 'Un coche histórico del metro de Madrid con asientos de madera y metal remachado a la vista, en una exposición en la estación de Chamartín en 2024.'},
      i_lits: {title: 'Paneles de marquetería', text: 'Un coche de Wagons-Lits con las paredes revestidas de marquetería.'},
      i_ciwl: {title: 'Coche restaurante', text: 'El coche restaurante número 4216 de Wagons-Lits.'},
      i_kitchen: {title: 'Cocina', text: 'La cocina del coche restaurante 3348 D de Wagons-Lits, de 1928.'},
      i_wars: {title: 'Una cama para la noche', text: 'Una cama en un coche cama polaco de la compañía WARS.'},
      i_blau: {title: 'Bancos del Tramvia Blau', text: 'El coche 7 del Tramvia Blau de Barcelona, con bancos de listones y techo de madera.'},
      i_sollercab: {title: 'El puesto del conductor', text: 'Los mandos de un tranvía de Sóller, en Mallorca.'},
      i_k: {title: 'Correas de cuero', text: 'Un tranvía de tipo K de Varsovia, con paneles de madera y correas para agarrarse.'},
      i_13n: {title: 'Filas de asientos individuales', text: 'El Konstal 13N número 357 en Varsovia en abril de 2012, el último año del modelo en servicio regular.'},
      i_7000: {title: 'De punta a punta', text: 'Un tren de la serie 7000 del metro de Madrid. Se puede pasar andando de un coche a otro.'},
      i_varsovia: {title: 'Metro de Varsovia', text: 'Interior de un Škoda Varsovia, en el metro de Varsovia desde 2022.'}
    }
  },
  dossier: {
    speed: 'Velocidad máx.', len: 'Longitud', power: 'Potencia', seats: 'Asientos', total: 'Viajeros', built: 'Construidos', made: 'Primera unidad de {y}', from: 'País de fabricación',
    listen: 'Escuchar', stop: 'Parar', recording: 'Grabación',
    photo: 'Foto', platform: {pl: 'Un andén del metro de Varsovia', es: 'Un andén de la línea 6 del metro de Madrid'},
    wiki: 'Algunas de estas cifras no tienen fuente oficial y proceden de Wikipedia.', sources: 'Fuentes y dudas pendientes', earlier: 'Anterior', close: 'Cerrar', later: 'Siguiente'
  },
  films: {
    nav: 'Películas', title: 'Así era, en imágenes',
    intro: 'Tranvías, estaciones y trenes filmados en su época.',
    play: 'Reproducir', source: 'Película', notice: 'Tu navegador se conecta a YouTube solo cuando pulsas el botón. YouTube recibe entonces tu dirección IP, puede guardar datos en tu dispositivo y mostrar anuncios.', terms: 'Condiciones', privacy: 'privacidad',
    items: {
      barcelona: {when: '1909', name: 'Barcelona en tranvía', about: 'Barcelona, 1,5 minutos', text: 'La cámara viaja en la parte delantera de un tranvía, entre carros, bicicletas y gente que la saluda. La película es de Ricardo de Baños.'},
      tren: {when: '1940', name: 'El tren', about: 'España, 13,5 minutos', text: 'Estaciones, vías y coches a principios de los años cuarenta.'},
      renfe: {when: 'Años 40', name: 'Renfe en los años cuarenta', about: 'España, 3,5 minutos, muda', text: 'De los coches antiguos y las locomotoras de vapor a un tren plateado y aerodinámico.'},
      ruins: {when: '1947', name: 'El desescombro de una estación', about: 'Varsovia, 1 minuto', text: 'Obreros con picos, soldadores y grúas retiran los restos de una estación de Varsovia, dos años después de la guerra.'},
      traffic: {when: 'Años 70', name: 'El tráfico de Varsovia', about: 'Varsovia, 4 minutos, en color', text: 'Tranvías rojos y crema, mucha gente y una agente de blanco que dirige el tráfico.'},
      talgo: {when: 'Sin fecha', name: 'Talgo, el tren español', about: 'España, 13 minutos, en color', text: 'La primera de las dos partes de la película del propio fabricante, desde la construcción del Talgo I hasta el Talgo III.'}
    },
    more: 'Noticiarios en la filmoteca polaca', moreText: 'Filmoteka Narodowa ofrece estos cortos en su propia web, en polaco.',
    newsreels: {
      1927: 'El trabajo en una fábrica de locomotoras de Varsovia',
      1946: 'Los primeros trenes eléctricos de Varsovia a Otwock tras la guerra',
      1951: 'El tendido de la catenaria en las líneas de cercanías de Varsovia',
      1960: 'La estación Warszawa Gdańska, un año después de su apertura',
      1974: 'La construcción de Warszawa Centralna'
    }
  },
  quiz: {
    nav: 'El test', title: 'Billetes, por favor',
    intro: 'Diez preguntas sobre vehículos, estaciones, líneas de tren y fechas. El revisor te pica el billete por cada acierto.',
    ticket: 'Tu billete', start: 'Empezar', next: 'Siguiente pregunta', finish: 'Ver el resultado', again: 'Jugar otra vez', more: 'Abrir la ficha',
    ask: {photo: '¿Qué vehículo es este?', older: '¿Cuál se construyó primero?', faster: '¿Cuál tiene la mayor velocidad máxima?', longer: '¿Cuál es el más largo?', stronger: '¿Cuál es el más potente?',
      station: '¿Qué estación es esta?', opened: '¿Cuál es la estación más antigua?', metro: '¿Qué estación de metro abrió primero?', line: '¿Qué línea de tren se terminó primero?', event: '¿En qué año fue?'},
    correct: 'Respuesta correcta', yours: 'Tu respuesta',
    hidden: {photo: 'Primer plano de un vehículo', station: 'Una estación'}, hit: 'Correcto.', miss: 'Esta vez no.',
    score: '{n} de {all}', best: 'Tu mejor resultado hasta ahora: {n} de {all}, guardado en este navegador.',
    ranks: {first: 'Primera clase. El revisor te saluda llevándose la mano a la gorra.', second: 'Segunda clase. Tienes asiento de ventanilla.', third: 'Tercera clase. Banco de madera y buena compañía.', none: 'Sin billete válido. Haz el favor de bajar en la próxima parada.'}
  },
  chronicle: {nav: 'Crónica', title: 'Crónica', events: 'Acontecimientos por orden', earlier: 'Acontecimientos anteriores', later: 'Acontecimientos posteriores'},
  about: {
    nav: 'Acerca de', title: 'Acerca del proyecto',
    text: [
      'Wagonarium es un proyecto independiente sobre las máquinas que llevan a la gente sobre raíles: cómo funcionan, qué aspecto tienen y cuándo aparecieron. Abarca Polonia y España, con especial atención a Varsovia, y puede que lleguen otros lugares.',
      'El registro es una selección, no una lista completa. No tiene límite de años, así que los tranvías de caballos conviven con los trenes de metro más nuevos. Cuando no se ha podido encontrar un dato, se ha omitido.',
      'El proyecto es privado y educativo y no genera ingresos. No lo dirige, aprueba ni patrocina ninguna compañía ferroviaria, operador de tranvías, fabricante, museo ni archivo. Los nombres de empresas y vehículos pertenecen a sus titulares y se usan solo para decir qué se muestra.',
      'Es una referencia histórica, no una guía de viaje. No ofrece horarios, y los tiempos del juego del viaje no sirven para planear un trayecto.'
    ],
    sourcesTitle: 'Fuentes',
    sources: 'Los datos y las cifras se contrastaron en diciembre de 2026 y enero de 2027 con operadores, fabricantes, administraciones públicas y museos del ferrocarril de Polonia y España, siempre que los publican. El resto procede de artículos de Wikipedia, de las obras que citan y de algunas fuentes de aficionados o del sector. Si las fuentes no coinciden, prevalece el operador o el fabricante. La {list} dice qué se comprobó y dónde, qué se apoya solo en Wikipedia y qué es una estimación.',
    sourcesList: 'lista de fuentes (en inglés)',
    pictures: 'Las fotografías proceden de Wikimedia Commons. Se han reescalado, algunas están recortadas y la mayoría lleva un virado de color. Las estaciones y los interiores se muestran en color. De allí proceden también los dibujos de las cuatro máquinas y el grabado del logotipo, recortados o modificados. Las grabaciones de sonido proceden de Wikimedia Commons y Freesound, y algunas están acortadas.',
    credits: 'Créditos de imágenes y sonidos',
    ticketAlt: 'Abono impreso de los tranvías de Varsovia con los datos del titular, 1917',
    ticket: 'Abono de primera clase de los tranvías de Varsovia, válido hasta finales de junio de 1917',
    privacyTitle: 'Privacidad',
    privacy: {
      none: 'Wagonarium no tiene cuentas, anuncios, estadísticas ni cookies propias, y su responsable no recibe datos sobre quién lo visita.',
      hosting: 'La página está alojada en GitHub Pages. {github}, en Estados Unidos, registra por seguridad la dirección IP de cada visitante. Decide cuánto tiempo la conserva y el proyecto no puede verla. El proyecto se basa aquí en su interés legítimo en mostrar la página y mantenerla segura, artículo 6.1.f) del RGPD.',
      films: 'Las películas se reproducen desde YouTube y no se envía nada hasta que pulsas «Reproducir». Púlsalo solo si estás de acuerdo: {google} recibe entonces tu dirección IP, datos de tu navegador y la dirección de este sitio, y puede guardar datos en tu dispositivo. Para detener la película, recarga la página. Para quitar lo guardado, borra los datos de YouTube en tu navegador.',
      browser: 'El idioma y el país elegidos y tu mejor resultado del test se guardan en tu navegador para que la página los recuerde. No caducan, no se envían a nadie y desaparecen al borrar los datos de este sitio.',
      contact: 'El proyecto lo lleva {owner}, a título particular. Para cualquier pregunta: {issues}. Hace falta una cuenta de GitHub y lo que escribas será público junto con el nombre de tu cuenta, así que no incluyas datos privados. El proyecto no guarda datos de los visitantes. Lo que almacenan GitHub y Google se explica en sus páginas, enlazadas más arriba. Puedes pedir acceso a tus datos, su rectificación, supresión, limitación o portabilidad, oponerte a su uso, retirar el consentimiento y reclamar ante una autoridad de protección de datos, en Polonia {uodo}.'
    }
  },
  footer: {
    project: 'Proyecto', data: 'Mapas e imágenes',
    code: 'Código fuente', mistake: 'Avisar de un error', licence: 'Condiciones de uso', credits: 'Licencias de fotos y mapas',
    stored: 'Tu elección se guarda en este navegador.',
    osm: '© colaboradores de OpenStreetMap', earth: 'Natural Earth', commons: 'Wikimedia Commons',
    rights: '© {year} {owner}. Todos los derechos reservados. Las fotografías y los mapas conservan sus propias licencias.', top: 'Volver arriba'
  },
  machines: {
    tram: {
      label: 'Tranvía',
      caption: 'Fig. 1. Tranvía articulado TW 6000 de Hannover, de 28,28 m de largo y 80 km/h de velocidad máxima. El recorrido de la corriente dentro del coche es esquemático.',
      on: 'La corriente baja del hilo, pasa por los motores y vuelve por los raíles.',
      off: 'Los motores descansan. Sobre raíles de acero, el tranvía sigue rodando un buen trecho.',
      brake: 'Los motores se convierten en generadores. Frenan el tranvía y devuelven corriente al hilo para que la usen otros.',
      parts: [
        'El hilo de contacto lleva corriente continua. En Varsovia es de 600 V.',
        'El pantógrafo presiona el hilo desde abajo y se desliza por él.',
        'La electrónica va bajo el piso del módulo central. Corta la corriente en impulsos para regular los motores.',
        'Cada bogie extremo tiene un solo motor de 218 kW, que mueve sus dos ejes. El otro está en la punta que aquí no se ve.',
        'Los bogies centrales no llevan motor. Sostienen las articulaciones entre los módulos.',
        'Los raíles devuelven la corriente, así que las ruedas cierran el circuito.'
      ]
    },
    metro: {
      label: 'Metro',
      caption: 'Fig. 2. El coche de cabeza de un 81-717, la familia de los primeros trenes del metro de Varsovia. No hay hilo aéreo: un tercer carril junto a la vía suministra corriente continua a 750 V. El recorrido de la corriente es esquemático.',
      on: 'El patín toma corriente del tercer carril y todos los coches motores empujan a la vez.',
      off: 'Entre estaciones el tren circula sobre todo en deriva, y así ahorra energía.',
      brake: 'Los motores se convierten en generadores y frenan el tren. Los trenes más nuevos devuelven esa corriente al tercer carril, donde puede aprovecharla un tren que arranque cerca.',
      parts: [
        'El tercer carril corre junto a la vía y lleva la corriente.',
        'Un patín deslizante en el bogie toma la corriente.',
        'Los equipos de control cuelgan en cajas bajo el piso.',
        'Los motores, repartidos por todos los coches, permiten arrancar rápido entre estaciones cercanas.',
        'Los carriles de rodadura devuelven la corriente.'
      ]
    },
    train: {
      label: 'Tren eléctrico',
      caption: 'Fig. 3. Una ET22, locomotora polaca de mercancías construida de 1969 a 1989, con una velocidad máxima de 125 km/h. Toma corriente continua a 3000 V, la habitual en las líneas principales de Polonia y en las más antiguas de España. El recorrido de la corriente es esquemático.',
      on: 'Unos 3000 kilovatios pasan por la fina banda de contacto que corona el pantógrafo.',
      off: 'Sin tracción, un tren pesado puede rodar kilómetros.',
      brake: 'El aire comprimido aprieta los frenos. Las locomotoras más nuevas frenan primero con los motores. Un tren rápido puede necesitar alrededor de un kilómetro para detenerse.',
      parts: [
        'El hilo cuelga de postes. Con más tensión se pierde menos energía en las largas distancias.',
        'El pantógrafo presiona el hilo desde abajo y se desliza por él.',
        'La cámara de alta tensión, en el centro, aloja el interruptor principal y las resistencias que dejan entrar la corriente poco a poco.',
        'Cada uno de los seis ejes tiene su propio motor.',
        'Los raíles devuelven la corriente a la subestación.'
      ]
    },
    steam: {
      label: 'Vapor',
      caption: 'Fig. 4. Una locomotora de vapor de tipo 1-3-1, por fuera y en sección. Lleva a cuestas su propia central de energía.',
      on: 'El vapor empuja el pistón adelante y atrás. Hecho el trabajo, cada bocanada sale resoplando por la chimenea.',
      off: 'Con el regulador cerrado, la locomotora rueda en silencio.',
      brake: 'Unas zapatas de hierro aprietan las ruedas. Toda esa energía se pierde en forma de calor.',
      parts: [
        'El carbón arde en el hogar.',
        'Los gases calientes recorren los tubos y hacen hervir el agua que los rodea.',
        'El vapor se acumula en el domo y el regulador le da salida.',
        'En el recalentador, el vapor pasa por tubos finos metidos dentro de los tubos calientes. Cuanto más caliente, más trabajo puede hacer.',
        'En el cilindro, el vapor empuja el pistón hacia un lado y luego hacia el otro.',
        'El vapor usado sale por la tobera de escape y sube por la chimenea. A su paso arrastra los gases y aviva el fuego.',
        'La distribución decide cuándo entra y cuándo sale el vapor del cilindro.',
        'Las bielas convierten el empuje en giro y unen entre sí las ruedas motrices.'
      ]
    }
  },
  vehicles: {
    borsig: {
      name: 'Locomotora Borsig', years: 'hacia 1850', where: 'Ferrocarril Varsovia–Viena',
      lead: 'Una locomotora Borsig del Ferrocarril Varsovia–Viena, el primero del Reino de Polonia. Su tramo inaugural unió Varsovia con Grodzisk en junio de 1845.',
      facts: [
        'La línea llegó en 1848 a la frontera austriaca en Granica, hoy parte de Sosnowiec.',
        'Se construyó con ancho de 1435 mm, mientras que las líneas posteriores al este de Varsovia usaron el ancho ruso, mayor.',
        'Al principio, los promotores dudaron entre el vapor y los coches tirados por caballos.',
        'Las cinco primeras locomotoras salieron de los talleres de John Cockerill en Seraing, Bélgica.'
      ]
    },
    gkw: {
      name: 'Vía estrecha de Alta Silesia', years: 'desde 1853', where: 'Bytom y Alta Silesia',
      lead: 'Una red de 785 mm que enlazaba las minas, las fundiciones y las siderurgias de Alta Silesia. Empezó con caballos. Las primeras locomotoras de vapor llegaron en 1855.',
      facts: [
        'El ancho equivale a 30 pulgadas prusianas, redondeadas al milímetro.',
        'En 1870 ya movía más de un millón de toneladas al año.',
        'Según su operador, es el ferrocarril de vía estrecha más antiguo del mundo que ha funcionado sin interrupción.',
        'Un tramo de 21 km entre Bytom y Miasteczko Śląskie sobrevive como línea turística. La fotografía muestra una de sus locomotoras diésel posteriores.'
      ]
    },
    horse: {
      years: 'en servicio 1866–1908', name: 'Tranvía de caballos', where: 'Varsovia',
      lead: 'El primer tranvía de Varsovia fue un atajo ferroviario. La línea abrió el 11 de diciembre de 1866 para unir la estación de Viena, en la orilla izquierda, con las de San Petersburgo y Terespol, al otro lado del Vístula.',
      facts: [
        'La primera línea medía 7,6 km y en cada coche cabían unas 30 personas.',
        'Una compañía belga abrió en 1881 la primera línea pensada para los viajeros de la ciudad.',
        'En 1899 la red tenía 30 km de vía, 234 tranvías y 17 líneas.',
        'Las líneas se distinguían por colores, probablemente porque cerca de la mitad de la ciudad no sabía leer.'
      ]
    },
    ok1: {
      where: 'Toda Polonia', maker: 'Schwartzkopff y otros',
      lead: 'La P8 prusiana, una de las locomotoras de viajeros con más éxito de Europa. Se construyeron más de 3600, y en Polonia circularon cientos de ellas.',
      facts: [
        'Tras la Primera Guerra Mundial, PKP recibió 255.',
        'Después de la Segunda Guerra Mundial, PKP tenía 429.',
        'En el código de la serie, la O indica tren de viajeros y la k, el rodaje 2-3-0.'
      ],
      heard: 'La locomotora 38 2267, de la misma serie, pasa por un andén de Alemania en 2014. Nunca circuló como Ok1 polaca.'
    },
    a: {
      name: 'Tipo A', where: 'Varsovia',
      lead: 'El coche que jubiló a los caballos. El primer tranvía eléctrico salió de la plaza Krasiński a las 9:35 del 26 de marzo de 1908 y llegó a la plaza de la Unión de Lublin 25 minutos después.',
      facts: [
        'Los viajeros pasaron de 42 millones en 1908 a 76 millones en 1911.',
        'Circulaba por vía de ancho ruso, 1525 mm, que Varsovia mantuvo hasta después de la Segunda Guerra Mundial.',
        'El coche 43 está restaurado y todavía sale en viajes especiales.'
      ]
    },
    ok22: {
      where: 'Toda Polonia',
      lead: 'La primera locomotora de viajeros polaca, proyectada en 1922 por ingenieros polacos junto con la fábrica Hanomag de Hannover. Tomaron el rodaje de la P8 prusiana y le pusieron una caldera mayor, montada en alto sobre el bastidor.',
      facts: [
        'Hanomag construyó las cinco primeras en 1923 y después Fablok, en Chrzanów, hizo 185.',
        'Su hogar ancho podía quemar carbón de peor calidad.'
      ]
    },
    ekd: {
      years: 'en servicio 1927–1972', where: 'Varsovia – Podkowa Leśna – Grodzisk',
      lead: 'Coches de fabricación británica para el primer ferrocarril eléctrico de ancho normal de Polonia, abierto el 11 de diciembre de 1927. En Varsovia iban por las calles como un tranvía.',
      facts: [
        'El pedido fue de 20 coches motores y 20 remolques con caja de madera.',
        'A lo largo de la línea crecieron ciudades jardín, entre ellas Podkowa Leśna.',
        'Trabajaron 45 años. El coche 16 se conserva en Grodzisk.',
        'El ferrocarril sigue funcionando hoy con el nombre de WKD.'
      ]
    },
    pt31: {
      where: 'Toda Polonia',
      lead: 'La gran locomotora de expresos de Kazimierz Zembrzuski, hecha para remolcar trenes de hasta 650 toneladas.',
      facts: [
        'Fablok construyó 98 hasta 1939.',
        'El ténder llevaba 32 m³ de agua y 10 toneladas de carbón.',
        'La última, Pt31-49, se retiró en febrero de 1980.'
      ]
    },
    lux: {
      years: 'en servicio 1933–1954', where: 'Cracovia, Zakopane, Katowice, Varsovia',
      lead: 'Un automotor aerodinámico que iba de Cracovia a Zakopane, la localidad de montaña de moda. PKP compró uno en Austria y Fablok construyó otros cinco.',
      facts: [
        'En 1936 uno cubrió el trayecto de Cracovia a Zakopane en 2 horas y 18 minutos, en un viaje especial sin venta de billetes.',
        'Las ruedas llevaban neumáticos con aire entre el cubo y la llanta de acero.',
        'Tenía una cabina en cada extremo, así que nunca necesitó una placa giratoria.'
      ]
    },
    pm36: {
      where: 'Toda Polonia',
      lead: 'Dos hermanas construidas como experimento. La Pm36-1 llevaba un carenado perfilado en un túnel de viento de Varsovia y la Pm36-2 iba sin él, para que los ingenieros pudieran compararlas.',
      facts: [
        'La locomotora carenada pesaba 2,7 toneladas más y, aun así, era la más rápida de las dos.',
        'La Pm36-1 ganó una medalla de oro en París en 1937. Se perdió en la guerra.',
        'La Pm36-2 sobrevive con el nombre de «Bella Helena» (Piękna Helena) y tiene su base en Wolsztyn.',
        'En 2003 Helena alcanzó 128 km/h entre Leszno y Poznań.'
      ]
    },
    k: {
      name: 'Tipo K', where: 'Varsovia', maker: 'Talleres de Dánzig y Katowice',
      lead: 'Varsovia encargó estos coches antes de la guerra, pero no llegó a recibirlos. Circularon en Berlín hasta 1945, de ahí su apodo, berlinka, y llegaron a Varsovia cuando la guerra acabó.',
      facts: [
        'El primer tren con coches recuperados salió de Berlín el 22 de septiembre de 1945.',
        'A Varsovia le hacían mucha falta: en 1944 había perdido casi 600 tranvías, destruidos o requisados.',
        'El coche 403, el de la fotografía, llevó a sus primeros viajeros en Varsovia en octubre de 1946 y pertenece a la flota histórica.'
      ]
    },
    ty2: {
      where: 'Toda Polonia', maker: 'Muchas fábricas europeas',
      lead: 'La locomotora de guerra alemana, simplificada para fabricarla en masa y lo bastante ligera para vías mal asentadas. Después de 1945 arrastró las mercancías de Polonia.',
      facts: [
        'PKP se quedó con 1206 después de la guerra.',
        'PKP compró otras 200 a la Unión Soviética en 1962 y 1963.',
        'Llegó a ser la serie de vapor más numerosa del país y lo fue hasta el final del vapor.'
      ]
    },
    n: {
      where: 'Varsovia y la mayoría de las ciudades polacas', maker: 'Konstal, astillero n.º 3 de Gdańsk',
      lead: 'El primer tranvía fabricado en Polonia después de la guerra. Copiaba un sencillo modelo alemán de guerra que podía construirse deprisa y con poco material.',
      facts: [
        'El conductor manejaba una manivela con 23 posiciones de marcha y 16 de freno.',
        'Entre 1945 y 1950 Varsovia estrechó sus vías de 1525 a 1435 mm, y así pudo recibir coches como este.'
      ],
      heard: 'Dentro del coche 26, de 1949, en un viaje por Cracovia en 2014.'
    },
    ol49: {
      where: 'Toda Polonia',
      lead: 'Una locomotora de vapor de viajeros proyectada en Polonia para reforzar a las veteranas Ok1 y Ok22.',
      facts: [
        '112 fueron para PKP y 4 para Corea del Norte.',
        'El depósito de Wolsztyn aún mantiene en servicio locomotoras de esta serie.'
      ]
    },
    '13n': {
      where: 'Varsovia',
      lead: 'El primer tranvía rápido de Polonia y la cara de Varsovia durante medio siglo. Desciende del PCC estadounidense a través del Tatra T1 checoslovaco.',
      facts: [
        'Se conduce con tres pedales: marcha, freno y hombre muerto.',
        'En invierno, el calor de los motores y las resistencias calentaba a los viajeros.',
        'Su último día de servicio regular fue el 31 de diciembre de 2012.',
        'La fotografía muestra uno en la línea turística 36 en 2019.'
      ],
      heard: 'Un tranvía llega a una parada de Varsovia y arranca con el autor de la grabación a bordo.'
    },
    en57: {
      where: 'Toda Polonia',
      lead: 'El tren cotidiano de Polonia. Se fabricó de 1961 a 1993 y, según el regulador ferroviario polaco, es la serie de vehículos ferroviarios que más tiempo se ha producido en el mundo.',
      facts: [
        'Se diseñó para dar servicio tanto a andenes bajos como altos.',
        'Los aficionados lo llaman kibel, «retrete» en jerga, y lo dicen con cariño.',
        'Muchos se han reformado con motores nuevos que suben la velocidad máxima a 120 km/h.'
      ],
      heard: 'Un tren avanza despacio hacia la nave de reparaciones.'
    },
    eu07: {
      where: 'Toda Polonia',
      lead: 'Un diseño inglés con vida polaca. Se construyó con licencia de English Electric y remolca tanto trenes de viajeros como de mercancías.',
      facts: [
        'Pafawag construyó 240 hasta 1974. HCP, en Poznań, hizo otras 243 desde 1983.',
        'Es casi igual que la EU06, fabricada en Gran Bretaña, con las pulgadas redondeadas al sistema métrico.',
        'Los ferroviarios la llaman siódemka, «la siete».'
      ]
    },
    '102na': {
      where: 'Cracovia, Poznań, Breslavia, Łódź y otras',
      lead: 'Un tranvía articulado de dos cajas para las ciudades polacas más grandes, con la cara redondeada del 13N.',
      facts: [
        'Se construyeron 645 del tipo 102Na.',
        'La articulación se apoya en un bogie central sin motor.'
      ]
    },
    ep08: {
      where: 'Líneas de expresos',
      lead: 'Una EU07 de zancada más larga. Otra relación de engranajes elevó su velocidad máxima a 140 km/h para los trenes expresos.',
      facts: [
        'El plan era hacer 100. La producción se detuvo en 15 porque no había divisas para rodamientos importados.',
        'Salió de fábrica pintada de naranja vivo.'
      ]
    },
    '105na': {
      where: 'Casi todas las ciudades polacas con tranvía',
      lead: 'El tranvía cuadrado en el que han montado casi todos los polacos. Lo tuvieron todas las ciudades del país con tranvía, menos Olsztyn.',
      facts: [
        'Se construyeron 1443 de ancho normal y 691 de vía estrecha.',
        'Suelen circular en parejas. Poznań probó composiciones de cuatro.',
        'Gorzów fue la primera ciudad en retirarlo, en 2014.'
      ]
    },
    ep09: {
      where: 'Línea troncal central',
      lead: 'Una locomotora de expresos de 160 km/h, diseñada para la línea troncal central (CMK). Entró en servicio en mayo de 1988.',
      facts: [
        'El primer prototipo se terminó en septiembre de 1986. El segundo se mostró un año después en la feria de Poznań.',
        'La producción en serie empezó en 1990.'
      ]
    },
    m81: {
      name: 'Serie 81', years: 'en Varsovia desde 1990', where: 'Varsovia, línea M1',
      lead: 'El tren soviético que inauguró el metro de Varsovia. Los diez primeros coches llegaron como regalo en 1990, cinco años antes de que hubiera una línea por la que circular.',
      facts: [
        'Se prometieron noventa coches de regalo. Solo llegaron diez antes de que cambiara la situación política.',
        'Diez de los trenes más antiguos se entregaron a Kiev en 2023.',
        'El último en activo fue el tren 02, apodado Viejo Moscú. En noviembre de 2024 aún llevaba viajeros tres días por semana.'
      ]
    },
    m98: {
      where: 'Varsovia, línea M1', maker: 'Alstom, Barcelona y Chorzów',
      lead: 'El primer tren occidental del metro de Varsovia. Cuatro llegaron por mar desde Barcelona y los otros catorce se construyeron en Chorzów, en la antigua fábrica de tranvías Konstal.',
      facts: [
        'Los trenes nuevos se remolcaban de Chorzów a Varsovia, unos 260 km, a 20 km/h.',
        'Cada uno pasaba un mes en pruebas antes de llevar viajeros.'
      ]
    },
    swing: {
      years: 'desde 2010', where: 'Varsovia, Gdańsk, Szczecin y otras',
      lead: 'El tranvía que acabó con el 13N. Varsovia encargó 186 de una vez en 2009, en un pedido apodado «el contrato del siglo».',
      facts: [
        'El primero circuló con viajeros el 12 de junio de 2010 y el último se entregó en noviembre de 2013.',
        'El pedido costó unos 1500 millones de eslotis.',
        'El escalón de la puerta queda a unos 35 cm sobre el raíl.'
      ]
    },
    en97: {
      where: 'Varsovia – Grodzisk (WKD)',
      lead: 'El sucesor moderno de los coches azules del EKD, en la misma línea del centro de Varsovia a Podkowa Leśna y Grodzisk.',
      facts: [
        'Se construyó para funcionar con dos tensiones. La línea pasó de 600 V a 3000 V el 28 de mayo de 2016.'
      ]
    },
    impuls: {
      years: 'desde 2012', where: 'Líneas regionales de toda Polonia',
      lead: 'Una familia de trenes regionales de dos a seis coches, construida en Nowy Sącz.',
      facts: [
        'El 28 y 29 de agosto de 2015 un Impuls de cinco coches alcanzó 225 km/h, entonces récord para un tren diseñado y construido en Polonia.',
        'Hay versiones eléctricas, diésel e híbridas.'
      ]
    },
    griffin: {
      years: 'desde 2012', where: 'Líneas de larga distancia',
      lead: 'La locomotora que está tomando el relevo de las EU07 y EP09. La EU160 circula a 160 km/h y la EU200, a 200 km/h.',
      facts: [
        'Una Griffin alcanzó 240 km/h en pruebas en la línea troncal central en octubre de 2023.',
        'Puede arrastrar trenes de mercancías de hasta 3200 toneladas.'
      ]
    },
    inspiro: {
      where: 'Varsovia, líneas M1 y M2',
      lead: 'Este tren diáfano de Siemens lleva viajeros en Varsovia desde octubre de 2013. En 2015 inauguró la línea M2.',
      facts: [
        'Fue el primer tren del metro de Varsovia que se podía recorrer por dentro de punta a punta.',
        'El contrato ascendió a 1069 millones de eslotis.',
        'Muchos los montó Newag en Nowy Sącz.'
      ]
    },
    jazz: {
      where: 'Varsovia',
      lead: 'Un tranvía corto con el piso totalmente plano. Sus bogies no tienen ejes, así que cada rueda gira por su cuenta.',
      facts: [
        'Lleva su propio acumulador de energía.',
        'Un sistema anticolisión ayuda al conductor.'
      ]
    },
    ed250: {
      where: 'De Varsovia a Gdynia, Cracovia y Katowice',
      lead: 'El tren más rápido que ha circulado por Polonia. Lleva viajeros desde el 14 de diciembre de 2014.',
      facts: [
        'El 24 de noviembre de 2013 alcanzó 293 km/h en la línea troncal central, el récord polaco.',
        'Puede ir a 250 km/h, pero con viajeros no pasa de 200. Se prevé que corra más a partir de diciembre de 2027.',
        'A diferencia de la mayoría de los Pendolino, los polacos no se inclinan.'
      ]
    },
    krakowiak: {
      where: 'Cracovia',
      lead: 'Un gigante de la familia Pesa Twist. Con casi 43 metros, mide el triple que un 105Na.',
      facts: [
        'Ganó un premio polaco al buen diseño (Dobry Wzór) en 2015.',
        'Cracovia tiene tranvías desde 1882, al principio con ancho de 900 mm.'
      ]
    },
    dart: {
      where: 'Líneas de larga distancia desde Varsovia',
      lead: 'El tren de larga distancia de fabricación polaca, serie ED161, en servicio desde el 29 de diciembre de 2015.',
      facts: [
        'Lo dibujó Bartosz Piotrowski, que también dio forma al Swing y al Jazz.',
        'Cada tren tiene ocho coches, y su diseño ganó un iF Design Award.'
      ]
    },
    gamma: {
      years: 'desde 2016', where: 'Poznań, Łódź, Breslavia',
      lead: 'El tranvía de casa en Poznań. Su fabricante empezó reconstruyendo viejos 105Na.',
      facts: [
        'La primera idea es de 2007 y pasó seis años en un cajón.',
        'El número cien se entregó en septiembre de 2023.'
      ]
    },
    hyundai: {
      years: 'desde 2021', where: 'Varsovia', builtNote: 'con los 141N y 142N',
      lead: 'El tranvía más nuevo de Varsovia vino de Corea del Sur. Los vecinos votaron su cara y eligieron la que sonríe.',
      facts: [
        'Entró en servicio en la línea 17 el 14 de diciembre de 2021.',
        'Tiene una cabina en cada extremo. La línea a Wilanów, abierta en 2024, lo exige porque termina sin bucle de giro.'
      ]
    },
    varsovia: {
      years: 'desde 2022', where: 'Varsovia, líneas M1 y M2',
      lead: 'El tren de metro más reciente, que permitió a Varsovia retirar los coches soviéticos. El primero llevó viajeros el 28 de octubre de 2022.',
      facts: [
        'Con 119 metros, ocupa casi por completo un andén de Varsovia, que mide 120.',
        'El contrato fue de 37 trenes de seis coches.'
      ]
    },
    mataro: {
      name: 'Locomotora Mataró', where: 'Barcelona – Mataró', maker: 'Construida en Gran Bretaña',
      lead: 'La locomotora del primer ferrocarril de la España peninsular, abierto entre Barcelona y Mataró el 28 de octubre de 1848. La fotografía muestra la réplica en funcionamiento hecha para el centenario, en 1948, no la original.',
      facts: [
        'Era del tipo británico Crewe, con un eje motor entre dos ejes portantes.',
        'En 1877 la vieja locomotora se expuso en la plaza de la Universidad de Barcelona.',
        'La réplica se fotografió en 1956 y hoy pertenece al Museo del Ferrocarril de Cataluña.'
      ]
    },
    blau: {
      where: 'Barcelona',
      lead: 'El «tranvía azul» empezó a subir hacia el Tibidabo el 29 de octubre de 1901. Cuando Barcelona cerró su antigua red en 1971, fue la única línea que quedó.',
      facts: [
        'La línea mide 1276 m y salva un desnivel de 93 m.',
        'Sus cuatro primeros coches eran verdes; el azul llegó después.',
        'No circula desde el 28 de enero de 2018, cuando se detuvo para renovar la vía y la catenaria.',
        'Los coches se declararon bien patrimonial el 23 de mayo de 2023.'
      ]
    },
    soller: {
      name: 'Tranvía de Sóller', years: 'desde 1913', where: 'Sóller, Mallorca',
      lead: 'Un tranvía que une la localidad de Sóller con su puerto. Circula desde el 4 de octubre de 1913.',
      facts: [
        'Los coches 1 a 3 son los originales. Los coches 20 a 24 vinieron de Lisboa; en la foto aparece el número 21.',
        'El ancho de vía es de 914 mm, es decir, tres pies ingleses.',
        'En su día no solo llevó personas: también pescado, carbón e incluso minas y torpedos.'
      ],
      heard: 'En la plataforma entre dos coches, de camino del puerto a Sóller.'
    },
    pcc: {
      where: 'Madrid',
      lead: 'El aerodinámico tranvía estadounidense, construido con licencia. Según el consorcio de transportes de Madrid, la ciudad fue la primera de Europa en tenerlo. Los ocho primeros coches vinieron de Fiat, a partir de septiembre de 1944.',
      facts: [
        'El ejército alemán requisó el coche 1010 por el camino. La Resistencia francesa bombardeó el tren con los otros ocho, que se repararon en Madrid.',
        'Los siguientes coches vinieron de Fiat y, en España, de CAF y MMC.',
        'Los últimos tranvías de la antigua red de Madrid circularon el 1 de junio de 1972.'
      ]
    },
    talgo2: {
      years: 'en servicio 1950–1972', where: 'Madrid – Irún',
      lead: 'Un tren bajo y ligero de aluminio, con ruedas guiadas, diseñado en España y construido en Estados Unidos en 1949. Llevó viajeros por primera vez de Madrid a Irún el 14 de julio de 1950.',
      facts: [
        'Tenía aire acondicionado y asientos reclinables, y las comidas se servían en la propia plaza.',
        'Hizo su último viaje el 15 de enero de 1972, de Madrid a Palencia.',
        'La fotografía muestra sus coches en la factoría de Talgo en Rivabellosa.'
      ]
    },
    conf: {
      where: 'Ávila – Alsasua',
      lead: 'La cumbre del vapor español. En pruebas superó los 140 km/h, el récord de España para una locomotora de vapor.',
      facts: [
        'Quemaba fueloil en lugar de carbón.',
        'Por su pintura verde la apodaron «lagarto».',
        'Remolcaba hasta 18 coches, u 810 toneladas, entre Ávila y Alsasua.',
        'Sobrevive una: la 2009, retirada en 1975 y hoy en el Museo del Ferrocarril de Madrid.'
      ]
    },
    r269: {
      where: 'Toda España',
      lead: 'Una locomotora eléctrica de diseño japonés, obra de Mitsubishi, y de ahí su apodo: «Japonesa».',
      facts: [
        'La velocidad máxima es de 140 o 160 km/h, según la versión.',
        'Se fabricó durante doce años y se construyeron 265.'
      ],
      heard: 'La bocina de una locomotora al pasar por el apeadero de Universidad, en Valladolid.'
    },
    r440: {
      where: 'Cercanías y regionales de toda España',
      lead: 'El tren eléctrico con el que creció toda una generación de viajeros de cercanías.',
      facts: [
        'En 2005 la serie había recorrido más kilómetros que ningún otro automotor español.',
        'La fotografía se tomó en Cádiz.'
      ]
    },
    s100: {
      years: 'desde 1992', where: 'Madrid – Sevilla',
      lead: 'El primer tren de alta velocidad de España, derivado del TGV Atlantique francés. Lleva viajeros desde el 21 de abril de 1992.',
      facts: [
        'La línea Madrid–Sevilla se había inaugurado una semana antes, el 14 de abril.',
        'La fotografía muestra uno lejos de casa, en Lyon Part-Dieu, Francia.'
      ]
    },
    cuatro: {
      name: 'Cuatro Caminos', years: 'en servicio 1919–1989', where: 'Madrid',
      lead: 'El primer tren del metro de Madrid. En 1919 inauguró la línea entre Sol y Cuatro Caminos, y siguió llevando viajeros durante unos 70 años.',
      facts: [
        'La caja es toda de metal. Por dentro no lleva revestimiento, así que el armazón queda a la vista.',
        'Se conservan cuatro coches. La foto muestra el M-6 en la exposición de trenes históricos de la estación de Chamartín.',
        'En 2026 la Comunidad de Madrid anunció que protegerá como patrimonio la colección entera, de 14 coches históricos.'
      ]
    },
    bilbao: {
      years: 'desde 1995', where: 'Bilbao',
      lead: 'El tren que inauguró el metro de Bilbao en 1995. Circula por vía de ancho métrico, más estrecha que la de la mayoría de los metros.',
      facts: [
        'Las cifras corresponden a un tren de cuatro coches, con cuatro viajeros de pie por metro cuadrado.',
        'En 2011 se añadió un quinto coche a trece de los trenes.'
      ]
    },
    m7000: {
      where: 'Madrid, sobre todo la línea 10',
      lead: 'El primer tren italiano del metro de Madrid. Sus seis coches están comunicados, así que se puede recorrer de punta a punta.',
      facts: [
        'Pininfarina, conocida por sus deportivos, dio forma al exterior y colaboró en el interior.',
        'Parte del techo recibió un acabado de madera para que el tren resultara más cálido.'
      ]
    },
    civia: {
      years: 'desde 2003', where: 'Cercanías de toda España',
      lead: 'Un tren de cercanías español de principios de los años 2000. El 465 es la versión de cinco coches.',
      facts: [
        'Según Renfe, el primer viaje de un Civia con viajeros fue el 1 de julio de 2003, en Madrid. Los primeros trenes tenían dos o cuatro coches.',
        'La familia tiene también trenes más cortos: los 462, 463 y 464.'
      ]
    },
    b9000: {
      years: 'desde 2006', where: 'Barcelona',
      lead: 'Un tren de metro de cinco coches que puede prescindir del conductor. En las líneas 9 y 10 circula solo.',
      facts: [
        'Tiene 112 asientos; el resto de los viajeros va de pie.'
      ]
    },
    s103: {
      years: 'desde 2007', where: 'Líneas de alta velocidad desde Madrid',
      lead: 'El tren más rápido de este registro. Se diseñó para 350 km/h y lleva viajeros desde el 22 de junio de 2007.',
      facts: [
        'En pruebas, uno alcanzó 404 km/h.',
        'La segunda fotografía muestra el coche cafetería.'
      ]
    },
    zaragoza: {
      years: 'desde 2011', where: 'Zaragoza',
      lead: 'Un tranvía que prescinde de la catenaria en parte de su recorrido. Cubre así unos 2 km, con energía almacenada en supercondensadores.',
      facts: [
        'La línea abrió el 19 de abril de 2011.',
        'Los asientos son de madera.'
      ]
    },
    s106: {
      years: 'desde 2024', where: 'Líneas de alta velocidad de toda España',
      lead: 'El tren de alta velocidad de Talgo para Renfe, en servicio desde el 21 de mayo de 2024. Puede ir a 330 km/h, pero el límite en las líneas españolas es de 300.',
      facts: [
        'Los asientos indicados son los de la versión AVE. En la de bajo coste, Avlo, caben 581.',
        'La mitad de los 30 trenes puede cambiar de ancho y pasar así de la red de alta velocidad a líneas más antiguas.'
      ]
    }
  },
  events: {
    1800: {text: 'Por estos años un ferrocarril de caballos une la mina de carbón Król con la real fundición de hierro cerca de Chorzów. Es uno de los primeros en lo que hoy es suelo polaco.'},
    1842: {text: 'El 22 de mayo abre el primer ferrocarril de vapor dentro de las fronteras actuales, de Breslavia a Oława.'},
    1845: {text: 'El Ferrocarril Varsovia–Viena lleva a sus primeros viajeros.', caption: 'Estación de Skierniewice, 1872'},
    1848: {text: 'El 28 de octubre abre el primer ferrocarril de la España peninsular, de Barcelona a Mataró.', caption: 'Réplica en funcionamiento de la primera locomotora, en 1956'},
    1866: {text: 'Los tranvías de caballos llegan a las calles de Varsovia.', caption: 'Marszałkowska, dibujada por Wojciech Gerson en 1867'},
    1871: {text: 'El 31 de mayo empiezan a circular en Madrid tranvías tirados por mulas, entre los barrios de Salamanca y Pozas. Los coches, de dos pisos, son británicos y van descubiertos por arriba.'},
    1893: {text: 'Breslavia estrena un tranvía eléctrico, quince años antes que Varsovia.'},
    1908: {text: 'Varsovia pasa a los tranvías eléctricos el 26 de marzo.', caption: 'Tendido de las vías en Marszałkowska, 1907'},
    1919: {text: 'Madrid inaugura su metro el 17 de octubre, con ocho estaciones entre Sol y Cuatro Caminos.'},
    1925: {text: 'Varsovia decide encargar el proyecto de un metro. Tendrá que esperarlo setenta años.'},
    1936: {text: 'Empiezan a circular trenes eléctricos entre Otwock, Varsovia y Pruszków, por un túnel urbano que las locomotoras de vapor usaban desde 1933.'},
    1939: {text: 'Solo 160 de los 398 tranvías de Varsovia sobreviven al asedio de la ciudad.'},
    1950: {text: 'El Talgo II, un tren ligero de ruedas guiadas, empieza a circular de Madrid a Irún el 14 de julio.', caption: 'Coches del Talgo II en la factoría de Rivabellosa'},
    1951: {text: 'Unos mineros empiezan a excavar un metro profundo con un túnel bajo el Vístula. En 1953 se reduce a un tramo de pruebas y en 1957 las obras se detienen definitivamente.'},
    1992: {text: 'El 14 de abril se inaugura la primera línea de alta velocidad de España, de Madrid a Sevilla.', caption: 'El tren construido para ella, aquí en Lyon Part-Dieu'},
    1995: {text: 'El metro de Varsovia abre por fin el 7 de abril, con once estaciones.', caption: 'Plac Wilsona, añadida en 2005'},
    2013: {text: 'Un Pendolino alcanza 293 km/h, todavía el récord polaco.', caption: 'La misma serie en Warszawa Wschodnia, 2026'},
    2015: {text: 'La línea M2 pasa bajo el Vístula.', caption: 'Dworzec Wileński el día de la apertura, 8 de marzo de 2015'},
    2026: {text: 'Quedan terminadas tres nuevas estaciones de la M2: Lazurowa, Chrzanów y Karolin. Se abrirán previsiblemente a principios de 2027.'}
  }
};
