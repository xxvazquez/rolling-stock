// Polish text. Same keys as en.js.
(window.I18N ??= {}).pl = {
  label: 'Polski',
  locale: 'pl-PL',
  title: 'Wagonarium',
  pageTitle: 'Wagonarium: tramwaje, metro i pociągi Polski i Hiszpanii',
  skip: 'Przejdź do treści',
  trouble: 'Ta część się nie wczytała. Odśwież stronę, aby spróbować ponownie.',
  subtitle: 'Ilustrowany rejestr tramwajów, metra i pociągów Polski i Hiszpanii',
  cover: {
    pl: {alt: 'Parowóz Pm36-1 w opływowej otulinie przed parowozownią w 1937 roku', caption: 'Pm36-1, zbudowany w Chrzanowie w 1937 roku na prędkość 140 km/h'},
    es: {alt: 'Replika pierwszej lokomotywy linii Barcelona–Mataró z wagonami wśród suchych wzgórz', caption: 'Replika pierwszej lokomotywy linii Barcelona–Mataró, widziana w 1956 roku'}
  },
  logo: {admit: 'BILET WSTĘPU', tagline: 'Tramwaje, metro i pociągi'},
  language: 'Język',
  contents: 'Spis treści',
  menu: {maps: 'Mapy', works: 'Jak to działa', register: 'Rejestr', games: 'Gry', history: 'Historia'},
  country: 'Kraj',
  countries: {pl: 'Polska', es: 'Hiszpania'},
  kinds: {all: 'Wszystkie', tram: 'Tramwaje', metro: 'Metro', train: 'Pociągi'},
  kind: {tram: 'Tramwaj', metro: 'Metro', train: 'Pociąg'},
  works: {
    nav: 'Jak to działa',
    title: 'Jak to działa',
    intro: 'Stalowe koła toczą się po stalowych szynach prawie bez oporu, ale mają słabą przyczepność, więc droga hamowania jest długa. Maszyny różni przede wszystkim to, skąd biorą energię. Chwyć nastawnik i sprawdź.',
    choose: 'Wybierz maszynę', handle: 'Nastawnik jazdy', speed: 'Prędkość',
    drawing: 'Rysunek', changed: 'Zmieniony: dodano oznaczenia i ruch.',
    acts: {on: 'Przyspiesz', off: 'Z rozpędu', brake: 'Hamuj'}
  },
  map: {
    find: 'Znajdź stację', choose: 'Wybierz stację', lines: 'Główne linie, od najnowszej', last: 'Najnowszą linię na tej mapie otwarto w {y} roku.',
    year: 'Rok', planned: 'Przyszłość', play: 'Pokaż rok po roku', stop: 'Zatrzymaj',
    opened: 'Otwarte w tym roku: {names}. Liczba stacji: {n}.', range: '{first} – {last}',
    quiet: 'Bez nowych stacji. Liczba stacji: {n}.',
    station: 'Linia {line}: otwarcie {date}.',
    earlier: 'Najpierw była tu linia {line}: otwarcie {date}.', closed: 'Stację zamknięto {date}.',
    data: 'Dane mapy'
  },
  regions: {
    warsaw: {
      nav: 'Warszawa', title: 'Warszawa na szynach',
      intro: 'Przesuwaj rok i patrz, jak rośnie metro, albo dotknij stacji. Na końcu suwaka są linie, które dopiero powstaną.',
      alt: 'Mapa sieci tramwajowej i metra w Warszawie',
      before: 'Metra jeszcze nie ma. Tunele drąży się od jedenastu lat.',
      latest: 'Dwie linie i {n} stacji, licząc przesiadkową raz. Trzy kolejne, na zachód od Bemowa, są już zbudowane i mają zostać otwarte na początku 2027 roku.',
      future: 'Linie przerywane nie są jeszcze otwarte. M2 zbudowano już do Karolina. Budowę M3 miasto chce zacząć w 2028 roku, a M4 ukończyć do 2050 roku. Przebieg może się zmienić. W planach, lecz nie na mapie: M2 do Ursusa i z Bródna na Marymont oraz M3 z Gocławia do stacji Żwirki i Wigury.',
      planned: {2: 'Stacja linii M2 jest zbudowana i ma zostać otwarta na początku 2027 roku.', 3: 'Przyszła linia M3. Miasto chce zacząć budowę w 2028 roku.', 4: 'Przyszła linia M4. Miasto chce ją ukończyć do 2050 roku.'},
      river: 'Wisła',
      legend: {m1: 'Metro M1', m2: 'Metro M2', m3: 'Przyszłe metro M3', m4: 'Przyszłe metro M4', tram: 'Tramwaje dziś', wkd: 'Podmiejska linia WKD dziś'}
    },
    poland: {
      nav: 'Polska', title: 'Linie, z których powstała sieć',
      intro: 'Prusy, Rosja i Austria budowały tu koleje po swojemu, gdy Polski nie było na mapie. Szwy widać do dziś: na zachodzie sieć jest gęstsza. Przesuwaj rok i patrz, jak otwierano główne linie. W {y} roku mapa pokazuje dzisiejszą sieć, w uproszczeniu.',
      alt: 'Mapa otwarć historycznych linii kolejowych w Polsce',
      legend: {new: 'Najnowsza główna linia', key: 'Główne linie już otwarte', rail: 'Dzisiejsze linie kolejowe'},
      note: 'Mapa pokazuje wybrane główne linie, poprowadzone wzdłuż prawdziwych torów. Tam, gdzie się nie stykają, mapa nie podaje roku otwarcia odcinka między nimi. Przebieg linii przerywanych jest przybliżony. Kropkowane łączą miasta z rządowego planu, który nie wyznacza dokładnych tras.',
      stages: {soon: 'Przyszłość, w przygotowaniu', later: 'Przyszłość, plany po 2035 roku'},
      planned: {
        'y-lodz': ['Kolej Dużych Prędkości: Warszawa – nowe lotnisko – Łódź', 'Trwa wybór wykonawców. Planowany termin to 2032 rok.'],
        'y-west': ['Kolej Dużych Prędkości: Łódź – Wrocław i Poznań', 'Planowany termin to 2035 rok.'],
        'podleze': ['Podłęże – Tymbark i Mszana Dolna', 'Linia w budowie, krótsza droga z Krakowa do Nowego Sącza i Zakopanego. Planowany termin to przełom 2030 i 2031 roku.'],
        'baltica': ['Rail Baltica: Białystok – Ełk – Litwa', 'Umowę na przebudowę linii do Ełku podpisano w 2026 roku. Reszta jest projektowana.'],
        ostrava: ['Kolej Dużych Prędkości: Katowice – Ostrawa', 'W projektowaniu, do 250 km/h. Wariant trasy jest wybrany. Planowany termin to 2035 rok.'],
        north: ['Centralna Magistrala Kolejowa – Północ', 'Nowe lotnisko – Płock – Toruń – Grudziądz – Gdańsk.'],
        warmia: ['Magistrala Warmińska', 'Mława – Nidzica – Olsztyn oraz Elbląg – Gdańsk.'],
        northeast: ['Magistrala Północno-Wschodnia', 'Łomża – Grajewo oraz Pisz – Giżycko.'],
        east: ['Magistrala Wschodnia', 'Warszawa – Lublin, Łętownia – Rzeszów oraz odbudowana Siedlce – Małkinia.'],
        south: ['Magistrala Południowa', 'Wrocław – Opole – Gliwice – Katowice – Kraków.'],
        west: ['Magistrala Wielkopolska', 'Wrocław – Poznań, nowa lub przebudowana, oraz Poznań – Gorzów – Szczecin.'],
        kielce: ['Linie przez Kielce', 'Końskie – Kielce – Busko-Zdrój – Kraków lub Tarnów oraz Kielce – Skarżysko-Kamienna.'],
        kujawy: ['Magistrala Bałtyk – Czechy', 'Gniezno – Żnin – Bydgoszcz – Świecie – Grudziądz.'],
        prague: ['W stronę Pragi', 'Wrocław – Świdnica – Wałbrzych.'],
        centre: ['Magistrala Północ – Południe', 'Kutno – Łódź – Bełchatów – Radomsko – Częstochowa.'],
        short: ['Krótsze linie', 'Kraków – Myślenice, Kruszwica – Włocławek, Trzebiatów – Kamień Pomorski, Tomaszów – Piotrków i Wieluń – Bełchatów.']
      },
      cities: {München: 'Monachium', Wien: 'Wiedeń', Praha: 'Praga', Budapest: 'Budapeszt'},
      lines: {
        'opole-myslowice': 'Opole – Gliwice – Mysłowice', 'lowicz-bydgoszcz': 'Łowicz – Kutno – Toruń – Bydgoszcz',
        'deblin-dabrowa': 'Dęblin – Radom – Kielce – Tunel – Dąbrowa', 'poznan-strzalkowo': 'Poznań – Września – Strzałkowo',
        'czestochowa-opole': 'Częstochowa – Herby – Opole', 'konin-strzalkowo': 'Konin – Strzałkowo',
        'wroclaw-olawa': 'Wrocław – Oława', 'olawa-brzeg': 'Oława – Brzeg', 'brzeg-opole': 'Brzeg – Opole',
        'warszawa-grodzisk': 'Warszawa – Grodzisk', 'grodzisk-lowicz': 'Grodzisk – Skierniewice – Łowicz',
        'skierniewice-czestochowa': 'Skierniewice – Częstochowa', 'krakow-myslowice': 'Kraków – Mysłowice',
        'czestochowa-granica': 'Częstochowa – Granica', 'szczecin-poznan': 'Szczecin – Poznań',
        'krzyz-bydgoszcz': 'Krzyż – Bydgoszcz', 'bydgoszcz-gdansk': 'Bydgoszcz – Tczew – Gdańsk',
        'poznan-wroclaw': 'Poznań – Wrocław', 'warszawa-bialystok': 'Warszawa – Białystok', 'koluszki-lodz': 'Koluszki – Łódź',
        'warszawa-lublin': 'Warszawa – Lublin', 'kutno-konin': 'Kutno – Konin', 'coal-line': 'Magistrala Węglowa',
        'radom-tunel': 'Warszawa – Radom, Tunel – Kraków', 'cmk': 'Centralna Magistrala Kolejowa (CMK)'
      }
    },
    madrid: {
      nav: 'Madryt', title: 'Madryt pod ziemią',
      intro: 'Przesuwaj rok i patrz, jak metro rośnie od ośmiu stacji w 1919 roku, albo dotknij stacji. Na końcu suwaka są dwie linie w rozbudowie.',
      alt: 'Mapa sieci metra w Madrycie',
      before: 'Metra jeszcze nie ma. Pierwsza linia ruszy w 1919 roku.',
      latest: 'Dwanaście linii, krótka linia R i {n} stacje, licząc każdą przesiadkową raz. Linie mają dzisiejsze kolory, także tam, gdzie odcinek należał najpierw do innej linii.',
      future: 'Odcinki zaznaczone linią przerywaną są w budowie: linia L11 z Plaza Elíptica do Conde de Casal (koniec prac planowany na 2027 rok) i linia L5 na lotnisko (plan na 2028 rok). Przebieg jest przybliżony. Zdecydowano też o odcinku, którego nie ma na mapie: L11 z Mar de Cristal do Valdebebas Norte.',
      planned: {5: 'Przyszła stacja końcowa linii L5. Prace mają się skończyć w 2028 roku.', 11: 'Przyszły odcinek linii L11. Prace mają się skończyć w 2027 roku.'},
      river: 'Manzanares',
      legend: {l1: 'Linia L1', l2: 'Linia L2', l3: 'Linia L3', l4: 'Linia L4', l5: 'Linia L5', l6: 'Linia L6', l7: 'Linia L7', l8: 'Linia L8', l9: 'Linia L9', l10: 'Linia L10', l11: 'Linia L11', l12: 'Linia L12', r: 'Linia R'}
    },
    spain: {
      nav: 'Hiszpania', title: 'Od Mataró do dużych prędkości',
      intro: 'Pierwsza kolej w kontynentalnej Hiszpanii biegła z Barcelony wzdłuż wybrzeża. W 1992 roku otwarto pierwszą linię drugiej sieci, dla pociągów dużych prędkości. Przesuwaj rok i patrz, jak otwierano główne linie. W {y} roku mapa pokazuje dzisiejszą sieć, w uproszczeniu.',
      alt: 'Mapa otwarć historycznych linii kolejowych w kontynentalnej Hiszpanii',
      legend: {new: 'Najnowsza główna linia', key: 'Główne linie już otwarte', fast: 'Linie dużych prędkości', rail: 'Dzisiejsze linie kolejowe'},
      note: 'Mapa pokazuje wybrane główne linie, poprowadzone wzdłuż prawdziwych torów. Tam, gdzie się nie stykają, mapa nie podaje roku otwarcia odcinka między nimi. Każda pojawia się w roku otwarcia ostatniego odcinka; inne odcinki mogą być starsze.',
      cities: {Sevilla: 'Sewilla', Córdoba: 'Kordoba', Valencia: 'Walencja', Madrid: 'Madryt', Zaragoza: 'Saragossa', Cádiz: 'Kadyks', Málaga: 'Malaga', Cartagena: 'Kartagena', Granada: 'Grenada'},
      lines: {
        'barcelona-tarragona': 'Barcelona – Vilafranca – Tarragona', 'medina-zamora': 'Medina del Campo – Zamora', 'bobadilla-granada': 'Bobadilla – Grenada',
        'ourense-vigo': 'Ourense – Vigo', 'monforte-ourense': 'Monforte – Ourense', 'santiago-coruna': 'Santiago – A Coruña',
        'barcelona-mataro': 'Barcelona – Mataró', 'madrid-aranjuez': 'Madryt – Aranjuez', 'jerez-puerto': 'Jerez – El Puerto',
        'valencia-jativa': 'Walencja – Xàtiva', 'aranjuez-alicante': 'Aranjuez – Albacete – Alicante', 'cordoba-sevilla': 'Kordoba – Sewilla',
        'jativa-almansa': 'Xàtiva – Almansa', 'sevilla-cadiz': 'Sewilla – Kadyks', 'zaragoza-barcelona': 'Saragossa – Lleida – Barcelona',
        'madrid-zaragoza': 'Madryt – Saragossa', 'madrid-irun': 'Madryt – Burgos – Irún', 'albacete-cartagena': 'Albacete – Murcia – Kartagena',
        'cordoba-malaga': 'Kordoba – Malaga', 'palencia-santander': 'Palencia – Santander', 'alcazar-cordoba': 'Alcázar – Kordoba',
        'manzanares-badajoz': 'Manzanares – Badajoz', 'valencia-tarragona': 'Walencja – Tarragona', 'barcelona-portbou': 'Barcelona – Girona – Portbou',
        'palencia-coruna': 'Palencia – León – A Coruña', 'leon-gijon': 'León – Gijón', 'zamora-santiago': 'Zamora – Ourense – Santiago',
        'madrid-burgos': 'Madryt – Aranda – Burgos', 'ave-sevilla': 'Madryt – Sewilla, duże prędkości', 'ave-valladolid': 'Madryt – Segovia – Valladolid, duże prędkości', 'ave-malaga': 'Kordoba – Malaga, duże prędkości',
        'ave-barcelona': 'Madryt – Barcelona, duże prędkości', 'ave-valencia': 'Madryt – Cuenca – Walencja, duże prędkości', 'ave-albacete': 'Cuenca – Albacete, duże prędkości',
        'ave-coruna': 'Ourense – Santiago – A Coruña, duże prędkości', 'ave-figueres': 'Barcelona – Figueres, duże prędkości', 'ave-alicante': 'Albacete – Alicante, duże prędkości',
        'ave-vigo': 'Santiago – Vigo, duże prędkości', 'ave-leon': 'Valladolid – León, duże prędkości', 'ave-zamora': 'Olmedo – Zamora, duże prędkości',
        'ave-granada': 'Antequera – Grenada, duże prędkości', 'ave-ourense': 'Zamora – Ourense, duże prędkości', 'ave-badajoz': 'Plasencia – Badajoz, duże prędkości',
        'ave-burgos': 'Valladolid – Burgos, duże prędkości', 'ave-murcia': 'Alicante – Murcia, duże prędkości', 'ave-asturias': 'La Robla – Pola de Lena, duże prędkości'
      }
    }
  },
  nights: {
    nav: 'Nocne pociągi', title: 'Polska nocą',
    intro: 'Wsiadasz wieczorem, a budzisz się nad morzem, w górach albo w innym kraju. Wagon sypialny ma przedziały dla jednej, dwóch lub trzech osób, kuszetka dla czterech lub sześciu. Konduktor budzi przed stacją docelową.',
    abroad: 'Za granicę', home: 'Przez Polskę', stops: 'Po drodze: {cities}.', short: 'Od {date} w niektóre dni kursuje tylko do stacji {city}.',
    source: 'Wybrane trasy, obsługiwane w obie strony. Sprawdzono {date} na stronach {operator}. Trasy i terminy się zmieniają, więc przed podróżą zajrzyj tam ponownie.'
  },
  stations: {
    nav: 'Dworce i stacje', title: 'Stacje warte postoju',
    intro: {
      pl: 'Dziesięć stacji z Warszawy i reszty Polski: od ceglanego dworca Kolei Wiedeńskiej po perony głęboko pod ziemią.',
      es: 'Dziesięć stacji z Madrytu i reszty Hiszpanii: od zamkniętej stacji metra po dworzec graniczny w Pirenejach.'
    },
    filter: 'Filtruj według miejsca', regions: {all: 'Wszystkie', warsaw: 'Warszawa', poland: 'Reszta Polski', madrid: 'Madryt', spain: 'Reszta Hiszpanii'},
    items: {
      wilson: {name: 'Plac Wilsona', text: 'Stacja metra z płaską, eliptyczną kopułą nad schodami na peron. Jej architekt, Andrzej Chołdzyński, nazwał ją nieboskłonem.', facts: ['Otwarto ją 8 kwietnia 2005 roku bez ceremonii i wcześniej, niż planowano, aby ludzie mogli dojechać na uroczystości żałobne po śmierci Jana Pawła II.']},
      nowyswiat: {name: 'Nowy Świat-Uniwersytet', text: 'Najmniejsza i najgłębsza stacja centralnego odcinka linii M2. Peron leży 23 m pod ulicą.', facts: ['Ściany za torami zaprojektował malarz Wojciech Fangor.', 'Stację otwarto razem z linią 8 marca 2015 roku.']},
      centralna: {name: 'Warszawa Centralna', text: 'Główny dworzec dalekobieżny Warszawy otwarto 5 grudnia 1975 roku po trzech latach budowy. Zaprojektowali go Arseniusz Romanowicz i Piotr Szymaniak.', facts: ['Od 2019 roku jest w rejestrze zabytków jako przykład późnego modernizmu.', 'Korzysta z niego ponad 20 milionów pasażerów rocznie.']},
      ochota: {name: 'Warszawa Ochota', text: 'Mały przystanek podmiejski, dzieło architektów Dworca Centralnego. Przeszklony pawilon kasowy nakrywa cienka betonowa łupina wygięta jak siodło.', facts: ['Matematycy nazywają ten kształt paraboloidą hiperboliczną.', 'Oryginalne neony się nie zachowały.']},
      krakow: {name: 'Kraków Główny', text: 'Budynek starego dworca powstał w latach 1844–1847 według projektu Piotra Rosenbauma. Pierwszy pociąg odjechał do Mysłowic 13 października 1847 roku.', facts: ['Przebudowa z 1910 roku gruntownie zmieniła jego pierwotny wygląd.', 'Budynek jest wpisany do rejestru zabytków.']},
      wroclaw: {name: 'Wrocław Główny', text: 'Dworzec jak zamek, zbudowany w latach 1855–1857 według projektu Wilhelma Grapowa, w duchu angielskiego gotyku Tudorów. W XIX wieku należał do największych w Europie.', facts: ['Wojenne schrony pod placem ustąpiły miejsca parkingowi przed Euro 2012.', 'Tu 8 stycznia 1967 roku zginął aktor Zbigniew Cybulski, próbując wskoczyć do jadącego pociągu.']},
      skierniewice: {name: 'Skierniewice', text: 'Ceglany dworzec Kolei Warszawsko-Wiedeńskiej, długi na około 160 m. Zaprojektował go Jan Heurich starszy, a budowę ukończono w 1875 roku.', facts: ['Spłonął w 1914 roku, odbudowano go w latach 1919–1921.', 'W hali kasowej zachowały się sgraffita z 1954 roku.', 'Gruntowny remont zakończył się w grudniu 2025 roku.']},
      przemysl: {name: 'Przemyśl Główny', text: 'Dworzec blisko granicy z Ukrainą zawdzięcza neobarokowy wygląd przebudowie z 1895 roku.', facts: ['Remont rozpoczęty w 2010 roku kosztował 25 milionów złotych. Dworzec oficjalnie otwarto ponownie 26 stycznia 2012 roku.']},
      gdansk: {name: 'Gdańsk Główny', text: 'Po czterech latach budowy dworzec otwarto 30 października 1900 roku. Zaprojektowali go Alexander Rüdell, Paul Thoemer i Georg Cuny w stylu gdańskiego neorenesansu.', facts: ['PKP zaliczają do jego bliźniaczych dworców ten w Colmar we Francji.']},
      lodz: {name: 'Łódź Fabryczna', text: 'Podziemna stacja kolejowa z czterema peronami. Pierwszy pociąg wjechał 11 grudnia 2016 roku o 5:40, po ponad pięciu latach budowy.', facts: ['Perony leżą 16 m pod ziemią. Trzy mają po 400 m długości, a jeden 300 m.', 'Światło dzienne wpada przez dach ze szkła i stali.']},
      atocha: {name: 'Madrid Atocha', text: 'Wielka hala z żelaza i szkła z 1892 roku ma około 153 m długości, 49 m szerokości i 27 m wysokości. Dworzec zaprojektował Alberto de Palacio, a dach obliczył inżynier Saint James.', facts: ['Od rozbudowy według projektu Rafaela Moneo z lat 1985–1992 pociągi zatrzymują się obok, a w starej hali urządzono ogród tropikalny.', 'Około 300 żółwi, porzuconych przez właścicieli w tutejszym stawie, przeniesiono w 2018 roku do ośrodka dla dzikich zwierząt.']},
      chamberi: {name: 'Chamberí', text: 'Jedna z ośmiu pierwszych stacji madryckiego metra, otwarta w 1919 roku i zaprojektowana przez Antonia Palaciosa. Zamknięto ją 22 maja 1966 roku, bo peronów nie dało się przedłużyć na potrzeby dłuższych pociągów.', facts: ['Od 2008 roku można ją zwiedzać jako muzeum.', 'Na ścianach zachowały się ceramiczne reklamy z lat dwudziestych.']},
      delicias: {name: 'Madrid Delicias', text: 'Pierwszy monumentalny dworzec Madrytu otwarto 30 marca 1880 roku na linii do Ciudad Real i granicy z Portugalią. Zaprojektował go francuski inżynier Émile Cachelièvre.', facts: ['Hala peronowa ma 170 m długości i 35 m szerokości, bez podpór pośrodku.', 'Ostatni pociąg pasażerski odjechał 30 czerwca 1969 roku. Od 1984 roku mieści się tu Muzeum Kolejnictwa.']},
      canfranc: {name: 'Canfranc', text: 'Stacja graniczna w Pirenejach, niegdyś największa w Hiszpanii. Otworzyli ją 18 lipca 1928 roku król Alfons XIII i prezydent Francji Gaston Doumergue.', facts: ['Obok kas mieściły się w niej urząd celny, poczta i hotel.', 'W 1970 roku linię przerwało zawalenie się mostu po francuskiej stronie.', 'Od 2021 roku pociągi z Hiszpanii korzystają z nowej stacji obok.']},
      franca: {name: 'Barcelona Estació de França', text: 'Dworzec otwarto w 1929 roku na Wystawę Międzynarodową. To dzieło inżyniera Andreu Muntanera i architekta Pedra Muguruzy. Dwa metalowe dachy nakrywają dwanaście torów.', facts: ['Na dachy zużyto 2500 ton żelaza i stali.', 'Do 1988 roku nosił nazwę Barcelona-Término, a po gruntownym remoncie otwarto go ponownie w 1992 roku.']},
      valencia: {name: 'València Nord', text: 'Demetrio Ribes zaprojektował dworzec w 1906 roku pod wpływem secesji wiedeńskiej, a otwarto go w sierpniu 1917 roku. Fasadę zdobią ceramiczne kwiaty i godła kolei Norte.', facts: ['Dach nad torami ma 196 m długości i 45 m szerokości.', 'Od 1983 roku budynek jest chronionym zabytkiem.']},
      toledo: {name: 'Toledo', text: 'Dworzec w stylu neomudejar, z ceglanymi wzorami, podkowiastymi łukami i wysoką wieżą. Zaprojektował go Narciso Clavería, a otwarto go w 1919 roku.', facts: ['Wieża przypomina wieże w stylu mudejar w Teruelu.', 'Sztukaterie, lampy i kraty wykonali rzemieślnicy z Toledo.']},
      concordia: {name: 'Bilbao La Concordia', text: 'Końcowy dworzec kolei z Santanderu otwarto w 1902 roku. Zaprojektowali go inżynier Valentín Gorbeña i architekt Severino Achúcarro. Tory biegną nad holem, po metalowym wiadukcie.', facts: ['Na fasadzie, nad ścianą z metalu i szkła, wciąż widnieje nazwa dawnej spółki.', 'Z galerii z kolumnami widać stare miasto po drugiej stronie rzeki.']},
      almeria: {name: 'Almería', text: 'Stary dworzec zbudowała w latach 1893–1895 francuska firma Fives-Lille według projektu Laurenta Farge’a. Hala z żelaza i szkła stoi między dwoma ceglanymi skrzydłami.', facts: ['Zaplanowano go jako stację przelotową, bo linia miała biec dalej do portu.', 'Reżyser Sergio Leone kręcił tu sceny filmowe.']},
      zaragoza: {name: 'Zaragoza-Delicias', text: 'Dworzec ze szkła i betonu dla pociągów i autobusów, otwarty w maju 2003 roku. Zaprojektowali go Carlos Ferrater, José María Valero i Félix Arranz.', facts: ['Nad dachem wznoszą się wielkie ukośne łuki, a w strefie peronów nie ma ani jednego filara.', 'Strop sięga tam 30 m.']}
    }
  },
  journey: {
    nav: 'Podróż', title: 'Dojedź, jeśli potrafisz',
    intro: 'Wybierz dwa miasta i rok, a potem jedź przez kraj etap po etapie. Najbliższy przystanek nie zawsze leży na najszybszej drodze. Czy znajdziesz najszybszą trasę?',
    from: 'Skąd', to: 'Dokąd', surprise: 'Wylosuj trasę',
    alt: 'Mapa połączeń między polskimi miastami w wybranym roku. Te same możliwości są na liście obok.',
    modes: {train: 'Pociąg', coach: 'Dyliżans'}, legendBest: 'Najszybsza trasa, widoczna po dotarciu do celu',
    begin: 'Start: {city}. Cel: {goal}. Dokąd najpierw?', at: 'Jesteś tutaj: {city}. Dokąd dalej?', arrived: 'Cel osiągnięty: {city}',
    estimate: 'szacunek', changing: 'w tym przesiadka', crossing: 'granica, wjazd: {zone}',
    zones: {kingdom: 'Królestwo Polskie', russia: 'Cesarstwo Rosyjskie', freeKrakow: 'Wolne Miasto Kraków', prussia: 'Prusy', austria: 'Austro-Węgry', poland: 'Polska', germany: 'Niemcy'},
    ranks: {first: 'Szybciej się nie dało. Zawiadowca uchyla czapki.', close: 'Bardzo blisko. Najszybsza trasa jest krótsza o {time}.', long: 'Trasa widokowa. Najszybsza jest krótsza o {time}.'},
    best: 'Najszybciej: {route}, {time}.', compare: 'Ta sama podróż najszybszą trasą',
    back: 'Cofnij etap', again: 'Od początku', engine: 'Na torach w tych latach:',
    eras: {
      1840: 'Kolei parowej jeszcze nie ma: pierwsza w dzisiejszych granicach ruszy w 1842 roku. Wszyscy jadą drogami, a Prusy, Rosja i Wolne Miasto Kraków pilnują swoich granic.',
      1870: 'Pociągi docierają do wielu miast, ale jeszcze nie do Lublina ani Radomia. Spotykają się tu Prusy, Rosja i Austro-Węgry, więc przygotuj paszport.',
      1935: 'Polska wróciła na mapę, a nowe linie łączą jej części. Wrocław, Opole, Szczecin i Krzyż leżą w Niemczech.',
      2026: 'Żadnych granic po drodze i szybkie pociągi na głównych liniach.'
    },
    note: 'Sieć jest uproszczona, a odległości zaokrąglone. Czasy dla 2026 roku to czasy najszybszych pociągów w rozkładzie jazdy {timetable}. Czasy dla 1870 roku pochodzą z niemieckiego rozkładu z czerwca 1865 roku. Drogi i linie, których w nim nie ma, są oznaczone jako szacunek. Wszystkie czasy dla lat 1840 i 1935 oszacowano na podstawie typowych prędkości. Czasu oczekiwania na połączenie nie wliczono. Zgodnie z zasadami gry przesiadka między dyliżansem a pociągiem trwa {change}. Przekroczenie granicy trwa {border}, chyba że czas pochodzi z rozkładu, który już uwzględnia postój na granicy.'
  },
  duration: {hours: '{h} godz. {m} min', minutes: '{m} min'},
  compare: {
    nav: 'Obok siebie', title: 'Obok siebie',
    intro: 'Zestaw ze sobą dwa pojazdy. Na liście nie ma pojazdów o nieznanej długości.',
    first: 'Pierwszy', second: 'Drugi', surprise: 'Wylosuj parę', unknown: 'Brak danych',
    ratio: '{long} ma taką długość jak {n} × {short}.', same: 'Oba mają mniej więcej tę samą długość.'
  },
  race: {
    nav: 'Wyścig', title: 'Wyścig',
    intro: 'Dystans: {km} km. Wszyscy jadą z prędkością maksymalną od pierwszego metra.',
    start: 'Start', add: 'Dodaj pojazd', addLabel: 'Dodaj pojazd do wyścigu', remove: 'Usuń: {name}'
  },
  numbers: {
    title: 'Co to za tramwaj?',
    text: 'Każdy warszawski tramwaj ma wymalowany numer. Wpisz go, a zobaczysz model i wszystkie starsze tramwaje, które nosiły ten sam numer. Chodzi o numer wagonu, a nie linii.',
    label: 'Numer tramwaju', random: 'Zaskocz mnie', hint: 'Wpisz numer, najwyżej cztery cyfry.',
    now: 'W ruchu od {from} roku.', past: 'W ruchu w latach {from}–{to}.', keptFrom: 'Zachowany wagon z {y} roku.', kept: 'Zachowany wagon.',
    none: 'Na tej liście nie ma wagonu silnikowego o numerze {n}.', check: 'Sprawdź {n} w bazie ZTM', more: 'O tym typie', moreAbout: 'O typie: {name}',
    source: 'Źródła: baza pojazdów Zarządu Transportu Miejskiego w Warszawie i polska Wikipedia, stan na {date}, tutaj pogrupowane w serie. Bez wagonów doczepnych.'
  },
  register: {
    nav: 'Rejestr', title: 'Rejestr',
    intro: 'Wybierz bilet, aby otworzyć kartę pojazdu. Kreska u dołu biletu pokazuje długość pojazdu, w jednej skali dla wszystkich.',
    filter: 'Filtruj według rodzaju', find: 'Szukaj', placeholder: 'Nazwa, miasto lub słowo',
    count: 'Pokazano {n} z {all} pojazdów', none: {pl: 'Brak wyników. Spróbuj wpisać miasto lub producenta, na przykład Kraków albo Pesa.', es: 'Brak wyników. Spróbuj wpisać miasto lub producenta, na przykład Madryt albo CAF.'}
  },
  inside: {
    nav: 'Wnętrza', title: 'Zajrzyj do środka',
    intro: 'Drewniane ławki, wagon restauracyjny, kuchnia na kołach. Wagony Wagons-Lits należały do międzynarodowego towarzystwa, więc są pokazane przy obu krajach.',
    open: 'Otwórz kartę pojazdu',
    captions: {
      i_fresa: {title: 'Drewniany wagon', text: 'Wnętrze drewnianego wagonu Pociągu Truskawkowego, zabytkowego składu kursującego z Madrytu do Aranjuezu.'},
      c31: {title: 'Goły metal i drewno', text: 'Zabytkowy wagon madryckiego metra z drewnianymi siedzeniami i odsłoniętym nitowanym metalem, na wystawie na stacji Chamartín w 2024 roku.'},
      i_lits: {title: 'Intarsjowane ściany', text: 'Wagon towarzystwa Wagons-Lits, ze ścianami wyłożonymi intarsjowanym drewnem.'},
      i_ciwl: {title: 'Wagon restauracyjny', text: 'Wagon restauracyjny Wagons-Lits numer 4216.'},
      i_kitchen: {title: 'Kuchnia', text: 'Kuchnia w wagonie restauracyjnym Wagons-Lits numer 3348 D z 1928 roku.'},
      i_wars: {title: 'Łóżko na noc', text: 'Łóżko w polskim wagonie sypialnym firmy WARS.'},
      i_blau: {title: 'Ławki Niebieskiego Tramwaju', text: 'Wagon nr 7 linii Tramvia Blau w Barcelonie, z ławkami z listew i drewnianym sufitem.'},
      i_sollercab: {title: 'Miejsce motorniczego', text: 'Pulpit tramwaju w Sóller na Majorce.'},
      i_k: {title: 'Skórzane uchwyty', text: 'Warszawski tramwaj typu K z drewnianą boazerią i paskami zwisającymi z drążka.'},
      i_13n: {title: 'Rzędy pojedynczych siedzeń', text: 'Konstal 13N nr 357 w Warszawie w kwietniu 2012 roku, ostatnim roku regularnej służby tego typu.'},
      i_7000: {title: 'Metro bez drzwi między wagonami', text: 'Pociąg serii 7000 madryckiego metra. Można przejść z jednego wagonu do drugiego.'},
      i_varsovia: {title: 'Warszawskie metro', text: 'Wnętrze pociągu Škoda Varsovia, który jeździ w warszawskim metrze od 2022 roku.'}
    }
  },
  dossier: {
    speed: 'Prędkość maks.', len: 'Długość', power: 'Moc', seats: 'Miejsca siedzące', total: 'Pasażerowie', built: 'Zbudowano', made: 'Pierwszy zbudowany w {y} roku', from: 'Kraj produkcji',
    listen: 'Posłuchaj', stop: 'Zatrzymaj', recording: 'Nagranie',
    photo: 'Zdjęcie', platform: {pl: 'Peron warszawskiego metra', es: 'Peron linii 6 metra w Madrycie'},
    wiki: 'Część tych danych nie ma oficjalnego źródła i pochodzi z Wikipedii.', sources: 'Źródła i sprawy otwarte', earlier: 'Wcześniejszy', close: 'Zamknij', later: 'Późniejszy'
  },
  films: {
    nav: 'Filmy', title: 'Dawne czasy na filmie',
    intro: 'Tramwaje, dworce i pociągi na filmach z epoki.',
    play: 'Odtwórz', source: 'Film', notice: 'Przeglądarka łączy się z YouTube dopiero po naciśnięciu przycisku. YouTube otrzymuje wtedy adres IP, może zapisać dane na urządzeniu i wyświetlić reklamy.', terms: 'Warunki', privacy: 'prywatność',
    items: {
      barcelona: {when: '1909', name: 'Barcelona z tramwaju', about: 'Barcelona, 1,5 minuty', text: 'Kamera jedzie z przodu tramwaju, wśród wozów, rowerów i machających do niej ludzi. Film nakręcił Ricardo de Baños.'},
      tren: {when: '1940', name: 'Pociąg', about: 'Hiszpania, 13,5 minuty', text: 'Dworce, tory i wagony z początku lat 40.'},
      renfe: {when: 'Lata 40.', name: 'Renfe w latach 40.', about: 'Hiszpania, 3,5 minuty, niemy', text: 'Od starych wagonów i parowozów po srebrny opływowy pociąg.'},
      ruins: {when: '1947', name: 'Rozbiórka zniszczonego dworca', about: 'Warszawa, 1 minuta', text: 'Robotnicy z kilofami, spawacze i dźwigi usuwają szczątki warszawskiego dworca, dwa lata po wojnie.'},
      traffic: {when: 'Lata 70.', name: 'Ruch uliczny w Warszawie', about: 'Warszawa, 4 minuty, w kolorze', text: 'Czerwono-kremowe tramwaje, tłumy i milicjantka w bieli kierująca ruchem.'},
      talgo: {when: 'Bez daty', name: 'Talgo, hiszpański pociąg', about: 'Hiszpania, 13 minut, w kolorze', text: 'Pierwsza z dwóch części filmu nakręconego przez producenta, od budowy Talgo I po Talgo III.'}
    },
    more: 'Kroniki w Filmotece Narodowej', moreText: 'Filmoteka Narodowa udostępnia te krótkie filmy na swojej stronie.',
    newsreels: {
      1927: 'Praca w warszawskiej fabryce parowozów',
      1946: 'Pierwsze po wojnie pociągi elektryczne z Warszawy do Otwocka',
      1951: 'Zakładanie sieci trakcyjnej na podwarszawskich liniach',
      1960: 'Dworzec Gdański w rok po otwarciu',
      1974: 'Budowa Dworca Centralnego'
    }
  },
  quiz: {
    nav: 'Quiz', title: 'Bilety do kontroli',
    intro: 'Dziesięć pytań o pojazdy, stacje, linie kolejowe i daty. Za każdą dobrą odpowiedź konduktor kasuje kolejne pole na bilecie.',
    ticket: 'Twój bilet', start: 'Zacznij quiz', next: 'Następne pytanie', finish: 'Zobacz wynik', again: 'Zagraj jeszcze raz', more: 'Otwórz kartę pojazdu',
    ask: {photo: 'Co to za pojazd?', older: 'Co zbudowano najwcześniej?', faster: 'Co ma największą prędkość maksymalną?', longer: 'Co jest najdłuższe?', stronger: 'Co ma największą moc?',
      station: 'Co to za stacja?', opened: 'Która stacja jest najstarsza?', metro: 'Którą stację metra otwarto najwcześniej?', line: 'Którą linię kolejową ukończono najwcześniej?', event: 'W którym roku to było?'},
    correct: 'Dobra odpowiedź', yours: 'Twoja odpowiedź',
    hidden: {photo: 'Zbliżenie pojazdu', station: 'Stacja'}, hit: 'Dobrze.', miss: 'Tym razem nie.',
    score: 'Wynik: {n} z {all}', best: 'Najlepszy wynik do tej pory: {n} z {all}, zapisany w tej przeglądarce.',
    ranks: {first: 'Pierwsza klasa. Konduktor salutuje.', second: 'Druga klasa. Miejsce przy oknie jest Twoje.', third: 'Trzecia klasa. Drewniana ławka, ale dobre towarzystwo.', none: 'Brak ważnego biletu. Prosimy wysiąść na następnym przystanku.'}
  },
  chronicle: {nav: 'Kronika', title: 'Kronika', events: 'Wydarzenia po kolei', earlier: 'Wcześniejsze wydarzenia', later: 'Późniejsze wydarzenia'},
  about: {
    nav: 'O projekcie', title: 'O projekcie',
    text: [
      'Wagonarium to niezależny projekt o maszynach, które wożą ludzi po szynach: jak działają, jak wyglądają i kiedy się pojawiły. Obejmuje Polskę i Hiszpanię, ze szczególnym miejscem dla Warszawy, a z czasem mogą dojść inne miejsca.',
      'Rejestr jest wyborem, a nie pełną listą. Nie ogranicza się do wybranych lat, więc tramwaje konne stoją obok najnowszych pociągów metra. Jeśli jakiejś liczby nie udało się ustalić, została pominięta.',
      'Projekt jest prywatny, ma charakter edukacyjny i nie przynosi dochodu. Nie prowadzi go, nie zatwierdza ani nie sponsoruje żaden przewoźnik kolejowy ani tramwajowy, producent, muzeum ani archiwum. Nazwy firm i pojazdów należą do ich właścicieli i służą tylko do opisania tego, co pokazano.',
      'To źródło wiedzy o historii, a nie przewodnik dla podróżnych. Nie ma tu rozkładów jazdy, a czasy w grze o podróży nie służą do planowania przejazdu.'
    ],
    sourcesTitle: 'Źródła',
    sources: 'Fakty i liczby sprawdzono w grudniu 2026 i styczniu 2027 roku u przewoźników, producentów, w urzędach i w muzeach kolejnictwa w Polsce i Hiszpanii, jeśli je publikują. Pozostałe pochodzą z artykułów Wikipedii, cytowanych w nich prac oraz kilku źródeł hobbystycznych i branżowych. Gdy źródła są sprzeczne, pierwszeństwo ma przewoźnik lub producent. {list} podaje, co i gdzie sprawdzono, co opiera się tylko na Wikipedii, a co jest szacunkiem.',
    sourcesList: 'Lista źródeł (po angielsku)',
    pictures: 'Zdjęcia pochodzą z Wikimedia Commons. Zostały przeskalowane, niektóre przycięte, a większość zabarwiona. Stacje i wnętrza są pokazane w kolorze. Z Wikimedia Commons pochodzą też rysunki czterech maszyn i rycina w logo, przycięte lub zmienione. Nagrania dźwięku pochodzą z Wikimedia Commons i Freesound, a niektóre skrócono.',
    credits: 'Autorzy zdjęć, rysunków i nagrań',
    ticketAlt: 'Drukowany bilet okresowy na warszawskie tramwaje z danymi posiadacza, 1917',
    ticket: 'Bilet okresowy pierwszej klasy na warszawskie tramwaje, ważny do końca czerwca 1917 roku',
    privacyTitle: 'Prywatność',
    privacy: {
      none: 'Wagonarium nie ma kont, reklam, statystyk ani własnych plików cookie, a jego właściciel nie otrzymuje danych o tym, kto odwiedza stronę.',
      hosting: 'Strona jest umieszczona w serwisie GitHub Pages. {github}, w Stanach Zjednoczonych, zapisuje ze względów bezpieczeństwa adres IP każdego odwiedzającego. Sam decyduje, jak długo go przechowuje, a projekt nie ma do niego dostępu. Projekt powołuje się tu na prawnie uzasadniony interes, czyli wyświetlenie strony i jej bezpieczeństwo, art. 6 ust. 1 lit. f RODO.',
      films: 'Filmy są odtwarzane z YouTube i nic nie jest tam wysyłane przed naciśnięciem przycisku „Odtwórz”. Naciśnij go tylko, jeśli się na to zgadzasz: {google} otrzymuje wtedy adres IP, dane o przeglądarce i adres tej strony oraz może zapisać dane na urządzeniu. Aby to przerwać, odśwież stronę. Aby usunąć zapisane dane, wyczyść w przeglądarce dane YouTube.',
      browser: 'Wybrany język i kraj oraz najlepszy wynik quizu są zapisywane w przeglądarce, żeby strona je pamiętała. Nie mają daty ważności, nie są nikomu wysyłane i znikają po wyczyszczeniu danych tej strony.',
      contact: 'Projekt prowadzi {owner}, osoba prywatna. Pytania można zadać tutaj: {issues}. Potrzebne jest do tego konto GitHub, a wpis jest publiczny razem z nazwą konta, więc nie podawaj tam prywatnych informacji. Sam projekt nie przechowuje danych o odwiedzających. To, co zapisują GitHub i Google, opisują ich strony, do których prowadzą linki powyżej. Możesz żądać dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania lub przeniesienia, wnieść sprzeciw, wycofać zgodę oraz złożyć skargę do organu ochrony danych, w Polsce {uodo}.'
    }
  },
  footer: {
    project: 'Projekt', data: 'Mapy i zdjęcia',
    code: 'Kod źródłowy', mistake: 'Zgłoś błąd', licence: 'Zasady korzystania', credits: 'Licencje zdjęć i map',
    stored: 'Wybór jest zapisywany w tej przeglądarce.',
    osm: '© autorzy OpenStreetMap', earth: 'Natural Earth', commons: 'Wikimedia Commons',
    rights: '© {year} {owner}. Wszelkie prawa zastrzeżone. Zdjęcia i mapy są objęte własnymi licencjami.', top: 'Do góry'
  },
  machines: {
    tram: {
      label: 'Tramwaj',
      caption: 'Rys. 1. Przegubowy tramwaj TW 6000 z Hanoweru: 28,28 m długości i prędkość maksymalna 80 km/h. Droga prądu wewnątrz wagonu jest schematyczna.',
      on: 'Prąd płynie z przewodu w dół, przez silniki, i wraca szynami.',
      off: 'Silniki odpoczywają. Po stalowych szynach tramwaj toczy się jeszcze bardzo długo.',
      brake: 'Silniki stają się prądnicami. Spowalniają tramwaj i oddają prąd do sieci, gdzie mogą go zużyć inni.',
      parts: [
        'Przewód jezdny nad torem doprowadza prąd stały. W Warszawie ma on napięcie 600 V.',
        'Pantograf dociska się od dołu do przewodu i ślizga się po nim.',
        'Elektronika mieści się pod podłogą środkowego członu. Dzieli prąd na impulsy i tak steruje silnikami.',
        'W każdym skrajnym wózku jest jeden silnik o mocy 218 kW, który napędza obie osie. Drugi taki wózek jest na końcu, którego tu nie widać.',
        'Środkowe wózki nie mają silników. Podpierają przeguby między członami.',
        'Szyny odprowadzają prąd, więc koła zamykają obwód.'
      ]
    },
    metro: {
      label: 'Metro',
      caption: 'Rys. 2. Wagon czołowy 81-717, z rodziny pierwszych pociągów warszawskiego metra. Nad torem nie ma przewodu. Prąd stały o napięciu 750 V dostarcza trzecia szyna ułożona obok toru. Droga prądu jest schematyczna.',
      on: 'Odbierak zbiera prąd z trzeciej szyny i wszystkie wagony silnikowe ruszają naraz.',
      off: 'Między stacjami pociąg jedzie głównie wybiegiem, a to oszczędza energię.',
      brake: 'Silniki stają się prądnicami i spowalniają pociąg. Nowsze pociągi oddają ten prąd do trzeciej szyny. Może z niego skorzystać pociąg, który właśnie rusza w pobliżu.',
      parts: [
        'Trzecia szyna biegnie obok toru i doprowadza prąd.',
        'Prąd zbiera ślizgowy odbierak na wózku.',
        'Aparatura sterująca wisi w skrzyniach pod podłogą.',
        'Silniki we wszystkich wagonach zapewniają szybki rozruch na krótkich odcinkach między stacjami.',
        'Szyny jezdne odprowadzają prąd.'
      ]
    },
    train: {
      label: 'Pociąg elektryczny',
      caption: 'Rys. 3. ET22, polska lokomotywa towarowa budowana w latach 1969–1989, o prędkości do 125 km/h. Pobiera prąd stały o napięciu 3000 V, standardowym na głównych liniach w Polsce i na starszych w Hiszpanii. Droga prądu jest schematyczna.',
      on: 'Przez cienką nakładkę ślizgową na szczycie pantografu przechodzi około 3000 kilowatów.',
      off: 'Po wyłączeniu napędu ciężki pociąg może toczyć się kilometrami.',
      brake: 'Hamulce dociska sprężone powietrze. Nowsze lokomotywy hamują najpierw silnikami. Szybki pociąg może potrzebować na zatrzymanie około kilometra.',
      parts: [
        'Przewód wisi na słupach. Wyższe napięcie oznacza mniejsze straty na długich odcinkach.',
        'Pantograf dociska się do przewodu od dołu i ślizga się po nim.',
        'W przedziale wysokiego napięcia pośrodku mieszczą się wyłącznik szybki i oporniki rozruchowe, dzięki którym prąd rośnie stopniowo.',
        'Każda z sześciu osi ma własny silnik trakcyjny.',
        'Szyny odprowadzają prąd do podstacji.'
      ]
    },
    steam: {
      label: 'Parowóz',
      caption: 'Rys. 4. Parowóz o układzie osi 1-3-1, z zewnątrz i w przekroju. Wozi ze sobą własną elektrownię.',
      on: 'Para przesuwa tłok tam i z powrotem. Po wykonaniu pracy każda jej porcja z sapnięciem ulatuje kominem.',
      off: 'Przy zamkniętej przepustnicy parowóz toczy się cicho.',
      brake: 'Żeliwne klocki dociskają się do kół. Cała energia ucieka jako ciepło.',
      parts: [
        'W palenisku spala się węgiel.',
        'Gorące spaliny płyną rurami i doprowadzają do wrzenia wodę wokół nich.',
        'Para zbiera się w kołpaku u góry, a wypuszcza ją przepustnica.',
        'W przegrzewaczu para płynie cienkimi rurkami wewnątrz gorących rur. Im gorętsza, tym więcej pracy może wykonać.',
        'W cylindrze para pcha tłok w jedną stronę, potem w drugą.',
        'Zużyta para uchodzi dyszą do komina. Po drodze porywa spaliny i podsyca ogień.',
        'Stawidło decyduje, kiedy para wpływa do cylindra i kiedy z niego wypływa.',
        'Korbowody i wiązary zamieniają ten ruch na obrót i łączą koła napędne ze sobą.'
      ]
    }
  },
  vehicles: {
    borsig: {
      name: 'Parowóz Borsiga', years: 'ok. 1850', where: 'Droga Żelazna Warszawsko-Wiedeńska',
      lead: 'Parowóz Borsiga z Drogi Żelaznej Warszawsko-Wiedeńskiej, pierwszej kolei w Królestwie Polskim. Jej pierwszy odcinek, z Warszawy do Grodziska, ruszył w czerwcu 1845 roku.',
      facts: [
        'W 1848 roku linia dotarła do granicy austriackiej na stacji Granica, dziś w Sosnowcu.',
        'Zbudowano ją o rozstawie 1435 mm, a późniejsze linie na wschód od Warszawy miały szerszy rozstaw rosyjski.',
        'Projektanci najpierw rozważali, czy wybrać parę, czy wagony ciągnięte przez konie.',
        'Pierwsze pięć parowozów dostarczyły zakłady Johna Cockerilla w Seraing w Belgii.'
      ]
    },
    gkw: {
      name: 'Górnośląska wąskotorówka', years: 'od 1853', where: 'Bytom i Górny Śląsk',
      lead: 'Sieć o rozstawie 785 mm, która połączyła kopalnie i huty Górnego Śląska. Zaczynała od koni. Pierwsze parowozy pojawiły się w 1855 roku.',
      facts: [
        'Rozstaw szyn to 30 cali pruskich w zaokrągleniu do milimetra.',
        'W 1870 roku sieć przewoziła już ponad milion ton rocznie.',
        'Według operatora to najstarsza na świecie kolej wąskotorowa działająca bez przerwy.',
        'Odcinek o długości 21 km z Bytomia do Miasteczka Śląskiego przetrwał jako linia turystyczna. Na zdjęciu jedna z późniejszych lokomotyw spalinowych.'
      ]
    },
    horse: {
      years: 'w ruchu 1866–1908', name: 'Tramwaj konny', where: 'Warszawa',
      lead: 'Pierwszy warszawski tramwaj był kolejowym skrótem. Linię otwarto 11 grudnia 1866 roku, aby połączyć Dworzec Wiedeński na lewym brzegu Wisły z dworcami Petersburskim i Terespolskim na prawym.',
      facts: [
        'Pierwsza trasa miała 7,6 km, a wagon zabierał około 30 osób.',
        'Pierwszą linię zbudowaną z myślą o pasażerach miejskich otworzyła w 1881 roku spółka belgijska.',
        'W 1899 roku sieć miała 30 km torów, 234 tramwaje i 17 linii.',
        'Linie oznaczano kolorami, prawdopodobnie dlatego, że około połowa mieszkańców nie umiała czytać.'
      ]
    },
    ok1: {
      where: 'Cała Polska', maker: 'Schwartzkopff i inni',
      lead: 'Pruska P8, jeden z najbardziej udanych parowozów osobowych w Europie. Zbudowano ich ponad 3600, a w Polsce jeździły setki.',
      facts: [
        'Po pierwszej wojnie światowej PKP otrzymały 255 sztuk.',
        'Po drugiej wojnie światowej PKP miały ich 429.',
        'W oznaczeniu serii O to parowóz osobowy, a k to układ osi 2-3-0.'
      ],
      heard: 'Parowóz 38 2267 tej samej serii mija peron w Niemczech w 2014 roku. Nigdy nie jeździł jako polski Ok1.'
    },
    a: {
      name: 'Typ A', where: 'Warszawa',
      lead: 'Wagon, który zastąpił konie. Pierwszy tramwaj elektryczny odjechał z placu Krasińskich 26 marca 1908 roku o 9:35 i po 25 minutach dotarł na plac Unii Lubelskiej.',
      facts: [
        'Liczba pasażerów wzrosła z 42 milionów w 1908 roku do 76 milionów w 1911.',
        'Jeździł po torach o rosyjskim rozstawie 1525 mm, który utrzymał się w Warszawie jeszcze po drugiej wojnie światowej.',
        'Odrestaurowany wagon 43 nadal wyjeżdża na specjalne przejazdy.'
      ]
    },
    ok22: {
      where: 'Cała Polska',
      lead: 'Pierwszy polski parowóz osobowy, opracowany w 1922 roku przez polskich inżynierów wspólnie z zakładami Hanomag w Hanowerze. Konstruktorzy wzięli podwozie pruskiej P8 i dali mu większy kocioł, osadzony wysoko na ostoi.',
      facts: [
        'Pierwsze pięć zbudował Hanomag w 1923 roku, a kolejne 185 Fablok w Chrzanowie.',
        'W szerokim palenisku można było spalać gorsze gatunki węgla.'
      ]
    },
    ekd: {
      years: 'w ruchu 1927–1972', where: 'Warszawa – Podkowa Leśna – Grodzisk',
      lead: 'Brytyjskie wagony dla pierwszej w Polsce normalnotorowej kolei elektrycznej, otwartej 11 grudnia 1927 roku. W Warszawie jeździły ulicami jak tramwaj.',
      facts: [
        'Zamówienie objęło 20 wagonów silnikowych i 20 doczepnych z drewnianymi pudłami.',
        'Wzdłuż linii wyrosły miasta ogrody, wśród nich Podkowa Leśna.',
        'Wagony służyły 45 lat. Wagon 16 zachował się w Grodzisku.',
        'Kolej działa do dziś jako WKD.'
      ]
    },
    pt31: {
      where: 'Cała Polska',
      lead: 'Ciężki parowóz pospieszny Kazimierza Zembrzuskiego, stworzony do prowadzenia pociągów o masie do 650 ton.',
      facts: [
        'Do 1939 roku Fablok zbudował 98 sztuk.',
        'Tender mieścił 32 m³ wody i 10 ton węgla.',
        'Ostatni, Pt31-49, zakończył służbę w lutym 1980 roku.'
      ]
    },
    lux: {
      years: 'w ruchu 1933–1954', where: 'Kraków, Zakopane, Katowice, Warszawa',
      lead: 'Opływowy wagon spalinowy, który jeździł z Krakowa do modnego Zakopanego. PKP kupiły jeden w Austrii, a Fablok zbudował pięć kolejnych.',
      facts: [
        'W 1936 roku jeden z nich pokonał trasę z Krakowa do Zakopanego w 2 godziny i 18 minut, w specjalnym przejeździe niedostępnym dla podróżnych.',
        'Koła miały opony z powietrzem między piastą a stalową obręczą.',
        'Miał kabiny na obu końcach, więc nie potrzebował obrotnicy.'
      ]
    },
    pm36: {
      where: 'Cała Polska',
      lead: 'Dwie siostry zbudowane na próbę. Pm36-1 dostała opływową otulinę, której kształt opracowano w warszawskim tunelu aerodynamicznym. Pm36-2 jeździła bez niej, aby inżynierowie mogli je porównać.',
      facts: [
        'Parowóz z otuliną był cięższy o 2,7 tony, a mimo to szybszy od siostry.',
        'Pm36-1 zdobyła złoty medal w Paryżu w 1937 roku. Przepadła w czasie wojny.',
        'Pm36-2 przetrwała. Znana jako „Piękna Helena”, stacjonuje w Wolsztynie.',
        'W 2003 roku Helena osiągnęła 128 km/h między Lesznem a Poznaniem.'
      ]
    },
    k: {
      name: 'Typ K', where: 'Warszawa', maker: 'Zakłady w Gdańsku i Katowicach',
      lead: 'Warszawa zamówiła te wagony przed wojną, ale ich nie dostała. Do 1945 roku jeździły w Berlinie, stąd przydomek „berlinka”. Do Warszawy trafiły dopiero po wojnie.',
      facts: [
        'Pierwszy transport odzyskanych wagonów wyruszył z Berlina 22 września 1945 roku.',
        'Były bardzo potrzebne: w 1944 roku zniszczono lub wywieziono prawie 600 warszawskich tramwajów.',
        'Wagon 403 ze zdjęcia zabrał pierwszych warszawskich pasażerów w październiku 1946 roku. Dziś należy do taboru historycznego.'
      ]
    },
    ty2: {
      where: 'Cała Polska', maker: 'Wiele fabryk w Europie',
      lead: 'Niemiecki parowóz wojenny, uproszczony na potrzeby masowej produkcji i dość lekki, by jeździć po kiepskich torach. Po 1945 roku ciągnął w Polsce pociągi towarowe.',
      facts: [
        'Po wojnie PKP przejęły 1206 sztuk.',
        'W latach 1962–1963 PKP dokupiły 200 od Związku Radzieckiego.',
        'Stał się najliczniejszą serią parowozów w kraju i pozostał nią do końca trakcji parowej.'
      ]
    },
    n: {
      where: 'Warszawa i większość polskich miast', maker: 'Konstal, Stocznia nr 3 w Gdańsku',
      lead: 'Pierwszy tramwaj wyprodukowany w Polsce po wojnie. Był kopią prostej niemieckiej konstrukcji wojennej, którą dało się budować szybko i z małej ilości materiału.',
      facts: [
        'Motorniczy kręcił korbą nastawnika, która miała 23 pozycje jazdy i 16 hamowania.',
        'W latach 1945–1950 Warszawa zwęziła tory z 1525 do 1435 mm i dzięki temu mogła przyjąć takie wagony.'
      ],
      heard: 'We wnętrzu wagonu 26 z 1949 roku, podczas przejazdu przez Kraków w 2014 roku.'
    },
    ol49: {
      where: 'Cała Polska',
      lead: 'Parowóz osobowy zaprojektowany w Polsce, by wesprzeć wysłużone Ok1 i Ok22.',
      facts: [
        '112 sztuk trafiło do PKP, a 4 do Korei Północnej.',
        'Parowozownia Wolsztyn nadal utrzymuje parowozy tej serii pod parą.'
      ]
    },
    '13n': {
      where: 'Warszawa',
      lead: 'Pierwszy polski szybki tramwaj i przez pół wieku twarz Warszawy. Wywodzi się od amerykańskiego wagonu PCC przez czechosłowacką Tatrę T1.',
      facts: [
        'Motorniczy prowadzi go trzema pedałami: jazdy, hamulca i czuwaka.',
        'Zimą pasażerów ogrzewało ciepło z silników i oporników.',
        'Ostatni dzień w ruchu liniowym to 31 grudnia 2012 roku.',
        'Na zdjęciu wagon na linii turystycznej 36 w 2019 roku.'
      ],
      heard: 'Tramwaj podjeżdża na przystanek w Warszawie, a potem rusza z autorem nagrania na pokładzie.'
    },
    en57: {
      where: 'Cała Polska',
      lead: 'Codzienny pociąg Polaków. Produkowano go od 1961 do 1993 roku. Według Urzędu Transportu Kolejowego to najdłużej produkowany seryjnie pojazd szynowy na świecie.',
      facts: [
        'Zaprojektowano go do obsługi zarówno niskich, jak i wysokich peronów.',
        'Miłośnicy kolei mówią na niego „kibel”, i to z czułością.',
        'Wiele sztuk zmodernizowano. Nowe silniki podniosły prędkość maksymalną do 120 km/h.'
      ],
      heard: 'Pociąg powoli toczy się do hali napraw.'
    },
    eu07: {
      where: 'Cała Polska',
      lead: 'Angielska konstrukcja z polskim życiorysem. Budowano ją na licencji English Electric. Prowadzi pociągi pasażerskie i towarowe.',
      facts: [
        'Pafawag zbudował 240 sztuk do 1974 roku. Od 1983 roku w poznańskim HCP zbudowano kolejne 243.',
        'Jest prawie taka sama jak brytyjska EU06, tylko cale zaokrąglono do miar metrycznych.',
        'Kolejarze mówią na nią „siódemka”.'
      ]
    },
    '102na': {
      where: 'Kraków, Poznań, Wrocław, Łódź i inne',
      lead: 'Dwuczłonowy tramwaj przegubowy dla większych polskich miast, z zaokrąglonym czołem 13N.',
      facts: [
        'Zbudowano 645 sztuk typu 102Na.',
        'Przegub opiera się na środkowym wózku tocznym, bez napędu.'
      ]
    },
    ep08: {
      where: 'Linie ekspresowe',
      lead: 'EU07 w szybszym wydaniu. Zmiana przełożenia podniosła prędkość maksymalną do 140 km/h, z myślą o ekspresach.',
      facts: [
        'Planowano 100 sztuk. Skończyło się na 15, bo zabrakło dewiz na importowane łożyska.',
        'Fabrykę opuszczała w jaskrawopomarańczowym malowaniu.'
      ]
    },
    '105na': {
      where: 'Prawie wszystkie polskie miasta z tramwajami',
      lead: 'Kanciasty tramwaj, którym jechał prawie każdy Polak. Jeździł we wszystkich miastach z tramwajami w kraju oprócz Olsztyna.',
      facts: [
        'Zbudowano 1443 wagony normalnotorowe i 691 wąskotorowych.',
        'Zwykle jeżdżą parami. Poznań testował składy z czterech wagonów.',
        'Jako pierwszy wycofał je Gorzów, w 2014 roku.'
      ]
    },
    ep09: {
      where: 'Centralna Magistrala Kolejowa',
      lead: 'Elektrowóz ekspresowy na 160 km/h, zaprojektowany dla Centralnej Magistrali Kolejowej. Wszedł do służby w maju 1988 roku.',
      facts: [
        'Pierwszy prototyp ukończono we wrześniu 1986 roku. Drugi pokazano rok później na targach w Poznaniu.',
        'Produkcja seryjna ruszyła w 1990 roku.'
      ]
    },
    m81: {
      name: 'Seria 81', years: 'w Warszawie od 1990', where: 'Warszawa, linia M1',
      lead: 'Radziecki pociąg, który otworzył warszawskie metro. Pierwsze dziesięć wagonów przyjechało w darze w 1990 roku, pięć lat przed otwarciem linii, po której mogły jeździć.',
      facts: [
        'Obiecano dziewięćdziesiąt darowanych wagonów. Zanim zmieniła się sytuacja polityczna, dotarło tylko dziesięć.',
        'Dziesięć starszych pociągów przekazano Kijowowi w 2023 roku.',
        'Najdłużej jeździł pociąg 02, zwany Starą Moskwą. W listopadzie 2024 roku nadal woził pasażerów trzy dni w tygodniu.'
      ]
    },
    m98: {
      where: 'Warszawa, linia M1', maker: 'Alstom, Barcelona i Chorzów',
      lead: 'Pierwszy zachodni pociąg warszawskiego metra. Cztery przypłynęły morzem z Barcelony, a pozostałe czternaście zbudowano w Chorzowie, w dawnej fabryce tramwajów Konstal.',
      facts: [
        'Nowe pociągi holowano z Chorzowa do Warszawy, około 260 km, z prędkością 20 km/h.',
        'Każdy przechodził miesiąc prób, zanim zabrał pasażerów.'
      ]
    },
    swing: {
      years: 'od 2010', where: 'Warszawa, Gdańsk, Szczecin i inne',
      lead: 'Tramwaj, który zakończył epokę 13N. W 2009 roku Warszawa zamówiła od razu 186 sztuk. Zamówienie nazwano kontraktem stulecia.',
      facts: [
        'Pierwszy wyjechał z pasażerami 12 czerwca 2010 roku, a ostatni dostarczono w listopadzie 2013.',
        'Zamówienie kosztowało około 1,5 miliarda złotych.',
        'Próg drzwi znajduje się około 35 cm nad główką szyny.'
      ]
    },
    en97: {
      where: 'Warszawa – Grodzisk (WKD)',
      lead: 'Nowoczesny następca niebieskich wagonów EKD, na tej samej linii z centrum Warszawy do Podkowy Leśnej i Grodziska.',
      facts: [
        'Zbudowano go do jazdy pod dwoma napięciami. Linię przełączono z 600 V na 3000 V 28 maja 2016 roku.'
      ]
    },
    impuls: {
      years: 'od 2012', where: 'Linie regionalne w całej Polsce',
      lead: 'Rodzina pociągów regionalnych, od dwóch do sześciu członów, budowana w Nowym Sączu.',
      facts: [
        'W dniach 28–29 sierpnia 2015 roku pięcioczłonowy Impuls osiągnął 225 km/h. Był to wtedy rekord pociągu zaprojektowanego i zbudowanego w Polsce.',
        'Istnieją wersje elektryczne, spalinowe i hybrydowe.'
      ]
    },
    griffin: {
      years: 'od 2012', where: 'Linie dalekobieżne',
      lead: 'Lokomotywa, która przejmuje dziś pracę po EU07 i EP09. EU160 rozwija do 160 km/h, a EU200 do 200 km/h.',
      facts: [
        'W październiku 2023 roku Griffin osiągnął w próbach na Centralnej Magistrali Kolejowej 240 km/h.',
        'Może ciągnąć pociągi towarowe o masie do 3200 ton.'
      ]
    },
    inspiro: {
      where: 'Warszawa, linie M1 i M2',
      lead: 'Jednoprzestrzenny pociąg Siemensa wozi warszawskich pasażerów od października 2013 roku. W 2015 roku otworzył linię M2.',
      facts: [
        'Był pierwszym pociągiem metra w Warszawie, przez który dało się przejść od końca do końca.',
        'Kontrakt był wart 1,069 miliarda złotych.',
        'Wiele sztuk zmontował Newag w Nowym Sączu.'
      ]
    },
    jazz: {
      where: 'Warszawa',
      lead: 'Krótki tramwaj z całkowicie płaską podłogą. Jego wózki nie mają osi, więc każde koło obraca się osobno.',
      facts: [
        'Ma własny zasobnik energii.',
        'Motorniczego wspiera system antykolizyjny.'
      ]
    },
    ed250: {
      where: 'Z Warszawy do Gdyni, Krakowa i Katowic',
      lead: 'Najszybszy pociąg, jaki kiedykolwiek jeździł w Polsce. Wozi pasażerów od 14 grudnia 2014 roku.',
      facts: [
        '24 listopada 2013 roku osiągnął 293 km/h na Centralnej Magistrali Kolejowej. To rekord Polski.',
        'Może jechać 250 km/h, ale pasażerów wozi z prędkością do 200 km/h. Szybsza jazda jest planowana od grudnia 2027 roku.',
        'W odróżnieniu od większości Pendolino polskie nie mają wychylnego pudła.'
      ]
    },
    krakowiak: {
      where: 'Kraków',
      lead: 'Olbrzym z rodziny Pesa Twist. Ma prawie 43 metry, trzy razy więcej niż 105Na.',
      facts: [
        'W 2015 roku zdobył nagrodę Dobry Wzór.',
        'Tramwaje jeżdżą w Krakowie od 1882 roku, początkowo po torach o rozstawie 900 mm.'
      ]
    },
    dart: {
      where: 'Linie dalekobieżne z Warszawy',
      lead: 'Polski pociąg dalekobieżny rodzimej konstrukcji, seria ED161, w ruchu od 29 grudnia 2015 roku.',
      facts: [
        'Zaprojektował go Bartosz Piotrowski, który nadał kształt także tramwajom Swing i Jazz.',
        'Skład ma osiem członów, a projekt zdobył nagrodę iF Design Award.'
      ]
    },
    gamma: {
      years: 'od 2016', where: 'Poznań, Łódź, Wrocław',
      lead: 'Własny tramwaj Poznania. Jego producent zaczynał od przebudowy starych wagonów 105Na.',
      facts: [
        'Pierwszy pomysł pochodzi z 2007 roku i na sześć lat trafił do szuflady.',
        'Setny tramwaj dostarczono we wrześniu 2023 roku.'
      ]
    },
    hyundai: {
      years: 'od 2021', where: 'Warszawa', builtNote: 'razem z 141N i 142N',
      lead: 'Najnowszy warszawski tramwaj przyjechał z Korei Południowej. Mieszkańcy głosowali nad wyglądem jego przodu i wybrali ten, który się uśmiecha.',
      facts: [
        '14 grudnia 2021 roku wszedł do ruchu na linii 17.',
        'Ma kabiny na obu końcach. Wymaga tego otwarta w 2024 roku trasa do Wilanowa, która kończy się bez pętli.'
      ]
    },
    varsovia: {
      years: 'od 2022', where: 'Warszawa, linie M1 i M2',
      lead: 'Najnowszy pociąg metra, dzięki któremu Warszawa mogła wycofać radzieckie wagony. Pierwszy zabrał pasażerów 28 października 2022 roku.',
      facts: [
        'Ma 119 metrów i niemal dokładnie wypełnia 120-metrowy warszawski peron.',
        'Kontrakt obejmował 37 pociągów po sześć wagonów.'
      ]
    },
    mataro: {
      name: 'Parowóz z Mataró', where: 'Barcelona – Mataró', maker: 'Zbudowany w Wielkiej Brytanii',
      lead: 'Parowóz pierwszej kolei w kontynentalnej Hiszpanii, otwartej między Barceloną a Mataró 28 października 1848 roku. Na zdjęciu jest czynna replika zbudowana na stulecie w 1948 roku, a nie oryginał.',
      facts: [
        'Należał do brytyjskiego typu Crewe: jedna oś napędna między dwiema tocznymi.',
        'W 1877 roku stary parowóz wystawiono w Barcelonie na Plaza de la Universidad.',
        'Replikę sfotografowano w 1956 roku. Dziś należy do Muzeum Kolejnictwa Katalonii.'
      ]
    },
    blau: {
      where: 'Barcelona',
      lead: '„Niebieski tramwaj” zaczął kursować w stronę wzgórza Tibidabo 29 października 1901 roku. Gdy w 1971 roku Barcelona zamknęła dawną sieć, została tylko ta linia.',
      facts: [
        'Linia ma 1276 m długości i pokonuje 93 m różnicy wysokości.',
        'Pierwsze cztery wagony były zielone, niebieskie stały się później.',
        'Nie kursuje od 28 stycznia 2018 roku, kiedy stanęła na czas wymiany torów i sieci trakcyjnej.',
        '23 maja 2023 roku wagony wpisano na listę zabytków.'
      ]
    },
    soller: {
      name: 'Tramwaj w Sóller', years: 'od 1913', where: 'Sóller, Majorka',
      lead: 'Tramwaj, który łączy miasteczko Sóller z portem. Jeździ od 4 października 1913 roku.',
      facts: [
        'Wagony od 1 do 3 są oryginalne. Wagony od 20 do 24 przyjechały z Lizbony; na zdjęciu jest wóz numer 21.',
        'Rozstaw szyn wynosi 914 mm, czyli trzy stopy angielskie.',
        'Woził nie tylko ludzi, ale też ryby, węgiel, a nawet miny i torpedy.'
      ],
      heard: 'Na pomoście między wagonami, w drodze z portu do Sóller.'
    },
    pcc: {
      where: 'Madryt',
      lead: 'Opływowy tramwaj amerykański budowany na licencji. Według madryckiego zarządu transportu żadne miasto w Europie nie miało go wcześniej. Pierwsze osiem wagonów Fiat dostarczał od września 1944 roku.',
      facts: [
        'Wagon 1010 zarekwirowało po drodze wojsko niemieckie. Pociąg z pozostałymi ośmioma zbombardował francuski ruch oporu, a wagony naprawiono w Madrycie.',
        'Kolejne wagony dostarczyły Fiat oraz hiszpańskie CAF i MMC.',
        'Ostatnie tramwaje dawnej sieci wyjechały na ulice Madrytu 1 czerwca 1972 roku.'
      ]
    },
    talgo2: {
      years: 'w ruchu 1950–1972', where: 'Madryt – Irún',
      lead: 'Niski, lekki pociąg aluminiowy na prowadzonych kołach, zaprojektowany w Hiszpanii i zbudowany w 1949 roku w Stanach Zjednoczonych. Pierwszych pasażerów powiózł z Madrytu do Irún 14 lipca 1950 roku.',
      facts: [
        'Miał klimatyzację i rozkładane fotele, a posiłki podawano pasażerom na ich miejscach.',
        'Ostatni kurs odbył 15 stycznia 1972 roku, z Madrytu do Palencii.',
        'Na zdjęciu jego wagony w zakładach Talgo w Rivabellosa.'
      ]
    },
    conf: {
      where: 'Ávila – Alsasua',
      lead: 'Szczytowe osiągnięcie hiszpańskich parowozów. Na próbach przekroczył 140 km/h, co jest hiszpańskim rekordem wśród parowozów.',
      facts: [
        'Zamiast węgla spalał olej.',
        'Zielony kolor dał mu przydomek „lagarto”, czyli jaszczurka.',
        'Między Ávilą a Alsasuą ciągnął do 18 wagonów, czyli 810 ton.',
        'Zachował się jeden: numer 2009, wycofany w 1975 roku, dziś w madryckim Muzeum Kolejnictwa.'
      ]
    },
    r269: {
      where: 'Cała Hiszpania',
      lead: 'Lokomotywa elektryczna japońskiej konstrukcji Mitsubishi, stąd jej przydomek „Japonesa”, czyli Japonka.',
      facts: [
        'Prędkość maksymalna to 140 albo 160 km/h, zależnie od wersji.',
        'Budowano ją przez dwanaście lat i powstało 265 sztuk.'
      ],
      heard: 'Sygnał lokomotywy mijającej przystanek Universidad w Valladolid.'
    },
    r440: {
      where: 'Linie podmiejskie i regionalne w całej Hiszpanii',
      lead: 'Pociąg elektryczny, z którym dorastało pokolenie hiszpańskich pasażerów.',
      facts: [
        'Do 2005 roku seria przejechała więcej kilometrów niż jakikolwiek inny hiszpański zespół trakcyjny.',
        'Zdjęcie zrobiono w Kadyksie.'
      ]
    },
    s100: {
      years: 'od 1992', where: 'Madryt – Sewilla',
      lead: 'Pierwszy hiszpański pociąg dużych prędkości, rozwinięcie francuskiego TGV Atlantique. Wozi pasażerów od 21 kwietnia 1992 roku.',
      facts: [
        'Linię z Madrytu do Sewilli otwarto tydzień wcześniej, 14 kwietnia.',
        'Na zdjęciu pociąg daleko od domu, na stacji Lyon Part-Dieu we Francji.'
      ]
    },
    cuatro: {
      name: 'Cuatro Caminos', years: 'w ruchu 1919–1989', where: 'Madryt',
      lead: 'Pierwszy pociąg madryckiego metra. W 1919 roku otworzył linię między Sol a Cuatro Caminos, a potem woził pasażerów przez około 70 lat.',
      facts: [
        'Pudło jest całe z metalu. Wnętrza niczym nie obudowano, więc szkielet pozostaje na widoku.',
        'Zachowały się cztery wagony. Zdjęcie przedstawia M-6 na wystawie historycznych pociągów na stacji Chamartín.',
        'W 2026 roku władze regionu zapowiedziały, że obejmą ochroną całą kolekcję 14 zabytkowych wagonów.'
      ]
    },
    bilbao: {
      years: 'od 1995', where: 'Bilbao',
      lead: 'Pociąg, który w 1995 roku otworzył metro w Bilbao. Jeździ po torach o rozstawie jednego metra, węższych niż w większości sieci metra na świecie.',
      facts: [
        'Dane dotyczą składu z czterech wagonów, przy czterech osobach stojących na metr kwadratowy.',
        'W 2011 roku trzynaście pociągów dostało piąty wagon.'
      ]
    },
    m7000: {
      where: 'Madryt, głównie linia 10',
      lead: 'Pierwszy pociąg madryckiego metra z Włoch. Wszystkie sześć wagonów jest połączonych, więc można przejść od końca do końca.',
      facts: [
        'Kształt nadało mu studio Pininfarina, znane ze sportowych samochodów. Pracowało też nad wnętrzem.',
        'Część sufitu wykończono na wzór drewna, żeby w pociągu było przytulniej.'
      ]
    },
    civia: {
      years: 'od 2003', where: 'Linie podmiejskie w całej Hiszpanii',
      lead: 'Hiszpański pociąg podmiejski z początku lat 2000. Seria 465 to wersja z pięcioma wagonami.',
      facts: [
        'Według Renfe pierwszy kurs pociągu Civia z pasażerami odbył się 1 lipca 2003 roku w Madrycie. Pierwsze pociągi miały dwa lub cztery wagony.',
        'W rodzinie są też krótsze pociągi: 462, 463 i 464.'
      ]
    },
    b9000: {
      years: 'od 2006', where: 'Barcelona',
      lead: 'Pięciowagonowy pociąg metra, który radzi sobie bez maszynisty. Na liniach 9 i 10 jeździ sam.',
      facts: [
        'Ma 112 miejsc siedzących, reszta pasażerów stoi.'
      ]
    },
    s103: {
      years: 'od 2007', where: 'Linie dużych prędkości z Madrytu',
      lead: 'Najszybszy pociąg w tym rejestrze. Zaprojektowano go na 350 km/h, a pasażerów wozi od 22 czerwca 2007 roku.',
      facts: [
        'Na próbach jeden z nich osiągnął 404 km/h.',
        'Na drugim zdjęciu wagon barowy.'
      ]
    },
    zaragoza: {
      years: 'od 2011', where: 'Saragossa',
      lead: 'Tramwaj, który na części trasy obywa się bez przewodu nad torami. Przejeżdża tak około 2 km, korzystając z energii z superkondensatorów.',
      facts: [
        'Linię otwarto 19 kwietnia 2011 roku.',
        'Siedzenia są z drewna.'
      ]
    },
    s106: {
      years: 'od 2024', where: 'Linie dużych prędkości w całej Hiszpanii',
      lead: 'Pociąg dużych prędkości firmy Talgo dla Renfe, w ruchu od 21 maja 2024 roku. Może jechać 330 km/h, ale na hiszpańskich liniach obowiązuje limit 300.',
      facts: [
        'Podana liczba miejsc dotyczy wersji AVE. Tańszy Avlo mieści 581.',
        'Połowa z 30 pociągów może zmieniać rozstaw kół, więc może zjeżdżać z sieci dużych prędkości na starsze linie.'
      ]
    }
  },
  events: {
    1800: {text: 'Mniej więcej w tym czasie kolej konna łączy kopalnię Król z królewską hutą koło Chorzowa. To jedna z pierwszych na dzisiejszych ziemiach polskich.'},
    1842: {text: '22 maja rusza pierwsza kolej parowa w dzisiejszych granicach Polski, z Wrocławia do Oławy.'},
    1845: {text: 'Droga Żelazna Warszawsko-Wiedeńska wiezie pierwszych pasażerów.', caption: 'Dworzec w Skierniewicach, 1872'},
    1848: {text: '28 października rusza pierwsza kolej w kontynentalnej Hiszpanii, z Barcelony do Mataró.', caption: 'Czynna replika pierwszego parowozu, 1956'},
    1866: {text: 'Tramwaje konne wyjeżdżają na ulice Warszawy.', caption: 'Marszałkowska na rysunku Wojciecha Gersona z 1867 roku'},
    1871: {text: '31 maja w Madrycie ruszają tramwaje ciągnięte przez muły, między dzielnicami Salamanca i Pozas. Wagony są brytyjskie, z odkrytym piętrem.'},
    1893: {text: 'We Wrocławiu jeździ tramwaj elektryczny, piętnaście lat wcześniej niż w Warszawie.'},
    1908: {text: '26 marca Warszawa przechodzi na tramwaje elektryczne.', caption: 'Układanie torów na Marszałkowskiej, 1907'},
    1919: {text: '17 października Madryt otwiera metro. Między Sol a Cuatro Caminos jest osiem stacji.'},
    1925: {text: 'Warszawa postanawia opracować projekt metra. Poczeka na nie siedemdziesiąt lat.'},
    1936: {text: 'Ruszają pociągi elektryczne z Otwocka przez Warszawę do Pruszkowa. Jadą tunelem, z którego od 1933 roku korzystały parowozy.'},
    1939: {text: 'Oblężenie Warszawy przetrwało tylko 160 z 398 tramwajów.'},
    1950: {text: '14 lipca z Madrytu do Irún wyrusza Talgo II, lekki pociąg na prowadzonych kołach.', caption: 'Wagony Talgo II w zakładach w Rivabellosa'},
    1951: {text: 'Górnicy zaczynają drążyć głębokie metro od tunelu pod Wisłą. W 1953 roku budowa zostaje ograniczona do odcinka doświadczalnego, a w 1957 wstrzymana na dobre.'},
    1992: {text: '14 kwietnia rusza pierwsza hiszpańska linia dużych prędkości, z Madrytu do Sewilli.', caption: 'Zbudowany dla niej pociąg, tu na stacji Lyon Part-Dieu'},
    1995: {text: '7 kwietnia wreszcie rusza warszawskie metro, z jedenastoma stacjami.', caption: 'Plac Wilsona, stacja otwarta w 2005 roku'},
    2013: {text: 'Pendolino osiąga 293 km/h. To wciąż rekord Polski.', caption: 'Pociąg tej samej serii na stacji Warszawa Wschodnia, 2026'},
    2015: {text: 'Linia M2 przechodzi pod Wisłą.', caption: 'Dworzec Wileński w dniu otwarcia, 8 marca 2015'},
    2026: {text: 'Gotowe są trzy nowe stacje M2: Lazurowa, Chrzanów i Karolin. Mają zostać otwarte na początku 2027 roku.'}
  }
};
