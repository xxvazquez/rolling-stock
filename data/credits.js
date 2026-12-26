// Picture credits, one per file in photos/, plus the engraving in the logo (img/engine.png). All images come from Wikimedia Commons.
const CREDITS = {
 "engine": {
  "title": "Early steam locomotive pulling open passenger carriages (Kolej zelazna), ca. 1840-1850 engraving (Polona G.5578-I).jpg",
  "by": "Unknown author, National Library of Poland",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Early_steam_locomotive_pulling_open_passenger_carriages_(Kolej_zelazna),_ca._1840-1850_engraving_(Polona_G.5578-I).jpg",
  "w": 499,
  "h": 600
 },
 "horse1": {
  "title": "Tramwaj konny w Warszawie.jpg",
  "by": "Unknown author",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Tramwaj_konny_w_Warszawie.jpg",
  "w": 1000,
  "h": 710
 },
 "ww": {
  "title": "Borsig steam locomotive.jpg",
  "by": "Unknown author",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Borsig_steam_locomotive.jpg",
  "w": 579,
  "h": 489
 },
 "gkw": {
  "title": "Bytom, GKW.jpg",
  "by": "Mariuszjbie",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Bytom,_GKW.jpg",
  "w": 845,
  "h": 634
 },
 "ok1": {
  "title": "Ok1-359 comes off the Sulechow branch, Wolsztyn May 1991 (4144539536).jpg",
  "by": "Felix O",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ok1-359_comes_off_the_Sulechow_branch,_Wolsztyn_May_1991_(4144539536).jpg",
  "w": 1000,
  "h": 669
 },
 "a": {
  "title": "Tramwaj Falkenried Tramwaje Warszawskie 2021.jpg",
  "by": "Adrian Grycuk",
  "lic": "CC BY-SA 3.0 pl",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Tramwaj_Falkenried_Tramwaje_Warszawskie_2021.jpg",
  "w": 1000,
  "h": 647
 },
 "ok22": {
  "title": "Ok22-31 locomotive.jpg",
  "by": "Qbas81",
  "lic": "CC BY-SA 3.0",
  "licurl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Ok22-31_locomotive.jpg",
  "w": 600,
  "h": 450
 },
 "ekd": {
  "title": "2021-09-19 EN80 Grodzisk Mazowiecki Hala WKD.jpg",
  "by": "Borowiecki.km",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:2021-09-19_EN80_Grodzisk_Mazowiecki_Hala_WKD.jpg",
  "w": 1000,
  "h": 542
 },
 "pt31": {
  "title": "Pt31-64 Chabówka (Nemo5576).jpg",
  "by": "Tomasz Górny (Nemo5576)",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pt31-64_Chab%C3%B3wka_(Nemo5576).jpg",
  "w": 1000,
  "h": 513
 },
 "lux": {
  "title": "Luxtorpeda Fablok Zakopane 1936.jpg",
  "by": "Unknown author",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Luxtorpeda_Fablok_Zakopane_1936.jpg",
  "w": 1000,
  "h": 691
 },
 "pm36": {
  "title": "Parowóz z otuliną aerodynamiczną serii Pm36.jpg",
  "by": "Narodowe Archiwum Cyfrowe",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Parow%C3%B3z_z_otulin%C4%85_aerodynamiczn%C4%85_serii_Pm36.jpg",
  "w": 1280,
  "h": 878
 },
 "pm361": {
  "title": "Parowoz Pm36-2.jpg",
  "by": "Qbas81",
  "lic": "CC BY-SA 3.0",
  "licurl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Parowoz_Pm36-2.jpg",
  "w": 640,
  "h": 534
 },
 "k": {
  "title": "K-403.JPG",
  "by": "TWMichal",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:K-403.JPG",
  "w": 1000,
  "h": 750
 },
 "ty2": {
  "title": "Ty2 muzeum kolejnictwa.jpg",
  "by": "Thecmelion",
  "lic": "CC BY 3.0",
  "licurl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ty2_muzeum_kolejnictwa.jpg",
  "w": 1000,
  "h": 750
 },
 "n": {
  "title": "Konstal N, -674, Tramwaje Warszawskie (26738966220).jpg",
  "by": "Janusz Jakubowski from Warsaw, Poland",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Konstal_N,_-674,_Tramwaje_Warszawskie_(26738966220).jpg",
  "w": 1000,
  "h": 750
 },
 "ol49": {
  "title": "Ol49-59 Wolsztyn 05.16 066.JPG",
  "by": "Marek Mróz",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ol49-59_Wolsztyn_05.16_066.JPG",
  "w": 1000,
  "h": 671
 },
 "n13": {
  "title": "Tramwaj Konstal 13 na linii 36 w Warszawie 2019b.jpg",
  "by": "Adrian Grycuk",
  "lic": "CC BY-SA 3.0 pl",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Tramwaj_Konstal_13_na_linii_36_w_Warszawie_2019b.jpg",
  "w": 1000,
  "h": 681
 },
 "en57": {
  "title": "EN57-1703 (1), Grodzisk Mazowiecki, 2017-01-19.jpg",
  "by": "Ficek",
  "lic": "CC BY 2.5 pl",
  "licurl": "https://creativecommons.org/licenses/by/2.5/pl/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:EN57-1703_(1),_Grodzisk_Mazowiecki,_2017-01-19.jpg",
  "w": 800,
  "h": 511
 },
 "en571": {
  "title": "EN57-001.jpg",
  "by": "Domański E., Kowalczyk E., Skoniecki J.",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:EN57-001.jpg",
  "w": 1000,
  "h": 710
 },
 "eu07": {
  "title": "PKP EU07 between Stare Bojanowo and Górka Duchowna.jpg",
  "by": "Kabelleger / David Gubler",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:PKP_EU07_between_Stare_Bojanowo_and_G%C3%B3rka_Duchowna.jpg",
  "w": 1000,
  "h": 617
 },
 "k102": {
  "title": "Konstal 102Na 606, Museum of Technology and Transport, Szczecin, 2022.jpg",
  "by": "Szczecinolog",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Konstal_102Na_606,_Museum_of_Technology_and_Transport,_Szczecin,_2022.jpg",
  "w": 1000,
  "h": 750
 },
 "ep08": {
  "title": "EP08-006.JPG",
  "by": "wolinlbn",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:EP08-006.JPG",
  "w": 1000,
  "h": 750
 },
 "na105": {
  "title": "105Na 1252+1251.jpg",
  "by": "Krzysztof J1",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:105Na_1252%2B1251.jpg",
  "w": 1000,
  "h": 750
 },
 "ep09": {
  "title": "EP09-022, Ciechanów, 2015-07-17.jpg",
  "by": "Muri",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:EP09-022,_Ciechan%C3%B3w,_2015-07-17.jpg",
  "w": 900,
  "h": 600
 },
 "m81": {
  "title": "81-572 № 005 at station Ratusz Arsenał.jpg",
  "by": "Mateusz Włodarczyk",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:81-572_%E2%84%96_005_at_station_Ratusz_Arsena%C5%82.jpg",
  "w": 1000,
  "h": 666
 },
 "m98": {
  "title": "Alstom Metropolis 98B, Wilanowska, 2014-10-25.jpg",
  "by": "Jakub Murat",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Alstom_Metropolis_98B,_Wilanowska,_2014-10-25.jpg",
  "w": 900,
  "h": 600
 },
 "swing": {
  "title": "PESA 120Na-Warsaw001.jpg",
  "by": "Mateusz Włodarczyk",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:PESA_120Na-Warsaw001.jpg",
  "w": 1000,
  "h": 666
 },
 "en97": {
  "title": "EN97-002, Warszawa Salomea, 2014-07-27.jpg",
  "by": "Muri",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:EN97-002,_Warszawa_Salomea,_2014-07-27.jpg",
  "w": 900,
  "h": 600
 },
 "impuls": {
  "title": "45WE-004+002.jpg",
  "by": "kolejarzwarszawski",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:45WE-004%2B002.jpg",
  "w": 1000,
  "h": 666
 },
 "griffin": {
  "title": "EU160-016 Warszawa Zachodnia 2025-09-12.jpg",
  "by": "RAIL P (RAIL.PHOTOGRAPHY)",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:EU160-016_Warszawa_Zachodnia_2025-09-12.jpg",
  "w": 1000,
  "h": 665
 },
 "inspiro": {
  "title": "Siemens Inspiro, Metro Warszawskie (16753246185).jpg",
  "by": "Janusz Jakubowski from Warsaw, Poland",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Siemens_Inspiro,_Metro_Warszawskie_(16753246185).jpg",
  "w": 1000,
  "h": 750
 },
 "jazz": {
  "title": "134N-3801 - przód, Warszawa, 2015-08-01.jpg",
  "by": "Muri",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:134N-3801_-_prz%C3%B3d,_Warszawa,_2015-08-01.jpg",
  "w": 960,
  "h": 640
 },
 "ed250": {
  "title": "ED250-014 PL-PKPIC Cieplewo.jpg",
  "by": "Petr Štefek",
  "lic": "CC BY-SA 3.0 cz",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0/cz/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:ED250-014_PL-PKPIC_Cieplewo.jpg",
  "w": 1000,
  "h": 666
 },
 "ed2501": {
  "title": "ED250-011, Warsaw East.jpg",
  "by": "RAIL P (RAIL.PHOTOGRAPHY)",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:ED250-011,_Warsaw_East.jpg",
  "w": 1000,
  "h": 665
 },
 "twist": {
  "title": "Twist Rondo Mickiewicza.jpg",
  "by": "Igor Kmiecik",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Twist_Rondo_Mickiewicza.jpg",
  "w": 1000,
  "h": 750
 },
 "dart": {
  "title": "ED161-010 w Błoniu.JPG",
  "by": "Brill7",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:ED161-010_w_B%C5%82oniu.JPG",
  "w": 1000,
  "h": 750
 },
 "dart1": {
  "title": "ED161-008 Lublin Główny.jpg",
  "by": "Wrmnouz",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:ED161-008_Lublin_G%C5%82%C3%B3wny.jpg",
  "w": 1000,
  "h": 750
 },
 "gamma": {
  "title": "Moderus Gamma LF 02 AC 612, tram line 5, Poznań, 2021.jpg",
  "by": "Szczecinolog",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Moderus_Gamma_LF_02_AC_612,_tram_line_5,_Pozna%C5%84,_2021.jpg",
  "w": 1000,
  "h": 765
 },
 "hyundai": {
  "title": "2022 Warszawa Jana Pawła II, tramwaj Hyundai Rotem 140N na linii 17, 1.jpg",
  "by": "Cybularny",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:2022_Warszawa_Jana_Paw%C5%82a_II,_tramwaj_Hyundai_Rotem_140N_na_linii_17,_1.jpg",
  "w": 1000,
  "h": 666
 },
 "varsovia": {
  "title": "Skoda Varsovia 59WE, Warszawa, Stacja metra Bródno.jpg",
  "by": "Lisowokeris2000",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Skoda_Varsovia_59WE,_Warszawa,_Stacja_metra_Br%C3%B3dno.jpg",
  "w": 1000,
  "h": 563
 },
 "x_ticket": {
  "title": "Bilet1917tramwajeWarszawa.jpg",
  "by": "User:Julo",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Bilet1917tramwajeWarszawa.jpg",
  "w": 1000,
  "h": 605
 },
 "x_barricade": {
  "title": "Barykada z wozów tramwajowych w Warszawie we wrześniu 1939 roku.jpg",
  "by": "Unknown author",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Barykada_z_woz%C3%B3w_tramwajowych_w_Warszawie_we_wrze%C5%9Bniu_1939_roku.jpg",
  "w": 500,
  "h": 389
 },
 "x_wilson": {
  "title": "Warsaw Metro Plac Wilsona 2.jpg",
  "by": "tomo (foTOmo) from warsaw / wroclaw, poland",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Warsaw_Metro_Plac_Wilsona_2.jpg",
  "w": 960,
  "h": 720
 },
 "x_1907": {
  "title": "Electric tramway establishment, Warsaw Marszałkowska Street and Jerusalem Avenue crossing, 1907.jpg",
  "by": "Jedrzej1224",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Electric_tramway_establishment,_Warsaw_Marsza%C5%82kowska_Street_and_Jerusalem_Avenue_crossing,_1907.jpg",
  "w": 1000,
  "h": 713
 },
 "ww2": {
  "title": "Skierniewice rail station 1872.jpg",
  "by": "Unknown author",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Skierniewice_rail_station_1872.jpg",
  "w": 644,
  "h": 413
 },
 "horse": {
  "title": "Warszawa - Marszałkowska1867.jpg",
  "by": "Wojciech Gerson",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Warszawa_-_Marsza%C5%82kowska1867.jpg",
  "w": 450,
  "h": 305
 }
};
