// Picture and sound credits, one per file in photos/ and sounds/, plus the engraving in the logo (img/engine.png) and the drawings in data/drawings.js (d_*). All come from Wikimedia Commons, and some sounds from Freesound.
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
  "by": "Unknown author, Narodowe Archiwum Cyfrowe",
  "lic": "Public domain",
  "licurl": "https://www.szukajwarchiwach.gov.pl/jednostka/-/jednostka/5966773",
  "page": "https://commons.wikimedia.org/wiki/File:Luxtorpeda_Fablok_Zakopane_1936.jpg",
  "w": 1000,
  "h": 691
 },
 "pm36": {
  "title": "Parowóz z otuliną aerodynamiczną serii Pm36.jpg",
  "by": "Unknown author, Narodowe Archiwum Cyfrowe",
  "lic": "Public domain",
  "licurl": "https://www.szukajwarchiwach.gov.pl/jednostka/-/jednostka/5966798",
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
 "krakowiak": {
  "title": "Krakow tramwaj HG931.jpg",
  "by": "Andrzej Otrębski",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Krakow_tramwaj_HG931.jpg",
  "w": 960,
  "h": 640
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
  "by": "Unknown author, Świat 1907 no. 29, copy by Jedrzej1224",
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
 },
 "mataro": {
  "title": "Spain Rail 004 Centenary Loco.jpg",
  "by": "Brooksbank",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Spain_Rail_004_Centenary_Loco.jpg",
  "w": 1000,
  "h": 628
 },
 "talgo2": {
  "title": "Rivabellosa, factoría de Talgo, coches de Talgo-II (1).jpg",
  "by": "Zarateman",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Rivabellosa,_factor%C3%ADa_de_Talgo,_coches_de_Talgo-II_(1).jpg",
  "w": 1000,
  "h": 534
 },
 "conf": {
  "title": "Madrid - Locomotora de vapor 242-F-2009 - 130120 102128.jpg",
  "by": "Barcex",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Madrid_-_Locomotora_de_vapor_242-F-2009_-_130120_102128.jpg",
  "w": 1000,
  "h": 666
 },
 "l269": {
  "title": "Renfe clase 269.jpg",
  "by": "Jorge González",
  "lic": "CC BY-SA 3.0",
  "licurl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Renfe_clase_269.jpg",
  "w": 1000,
  "h": 748
 },
 "r440": {
  "title": "440113 Renfe - Estacion de Cadiz - Phil Richards.jpg",
  "by": "Phil Richards from London, UK",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:440113_Renfe_-_Estacion_de_Cadiz_-_Phil_Richards.jpg",
  "w": 1000,
  "h": 619
 },
 "s100": {
  "title": "Renfe 100 Class at Lyon Part-Dieu.jpg",
  "by": "Usinex",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Renfe_100_Class_at_Lyon_Part-Dieu.jpg",
  "w": 1000,
  "h": 800
 },
 "civia": {
  "title": "Serie 465.jpg",
  "by": "SerrgioFdezz",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Serie_465.jpg",
  "w": 1000,
  "h": 595
 },
 "s103": {
  "title": "S3274 Bf Madrid Atocha, 103 xxx.jpg",
  "by": "Falk2",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:S3274_Bf_Madrid_Atocha,_103_xxx.jpg",
  "w": 1000,
  "h": 666
 },
 "s106": {
  "title": "Serie 106 de Renfe.jpg",
  "by": "FDV",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Serie_106_de_Renfe.jpg",
  "w": 1000,
  "h": 666
 },
 "bil1": {
  "title": "Metro Bilbao 503-3 Bolueta 2014-09-09 (15094789607).jpg",
  "by": "Patrick1977Bln",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Metro_Bilbao_503-3_Bolueta_2014-09-09_(15094789607).jpg",
  "w": 960,
  "h": 639
 },
 "m7000": {
  "title": "Serie 7000 Batán.jpg",
  "by": "SerrgioFdezz",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Serie_7000_Bat%C3%A1n.jpg",
  "w": 1000,
  "h": 600
 },
 "b9000": {
  "title": "Barcelona, Alstom Metropolis S9000 č. 9003.jpg",
  "by": "Oleksandr Dede",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Barcelona,_Alstom_Metropolis_S9000_%C4%8D._9003.jpg",
  "w": 1000,
  "h": 576
 },
 "blau": {
  "title": "Barcelona - Tramvia Blau (7503330402).jpg",
  "by": "IngolfBLN",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Barcelona_-_Tramvia_Blau_(7503330402).jpg",
  "w": 933,
  "h": 700
 },
 "soller": {
  "title": "Tranvia de Soller R21.jpg",
  "by": "Marc Ryckaert (MJJR)",
  "lic": "CC BY 3.0",
  "licurl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tranvia_de_Soller_R21.jpg",
  "w": 1000,
  "h": 688
 },
 "pcc": {
  "title": "MadridCAF1969.jpg",
  "by": "User Voogd075 on nl.wikipedia",
  "lic": "Public domain",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:MadridCAF1969.jpg",
  "w": 1000,
  "h": 679
 },
 "zar2": {
  "title": "ZaragozaTram.jpg",
  "by": "NoGhost",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:ZaragozaTram.jpg",
  "w": 990,
  "h": 740
 },
 "c31": {
  "title": "Chamartín, exposición de metro, 2024 (31).jpg",
  "by": "Draceane",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Chamart%C3%ADn,_exposici%C3%B3n_de_metro,_2024_(31).jpg",
  "w": 1000,
  "h": 666
 },
 "i_fresa": {
  "title": "Interior de un coche de madera - Tren de la fresa - Madrid 01.jpg",
  "by": "Javier Perez Montes",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Interior_de_un_coche_de_madera_-_Tren_de_la_fresa_-_Madrid_01.jpg",
  "w": 1000,
  "h": 1500
 },
 "i_lits": {
  "title": "Interior de un Wagon-Lit.jpg",
  "by": "Tamorlan",
  "lic": "CC BY 3.0",
  "licurl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Interior_de_un_Wagon-Lit.jpg",
  "w": 1000,
  "h": 1500
 },
 "i_ciwl": {
  "title": "CIWL 4216 intérieur.jpg",
  "by": "A1AA1A",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:CIWL_4216_int%C3%A9rieur.jpg",
  "w": 1000,
  "h": 666
 },
 "i_kitchen": {
  "title": "CIWL Dining Car Kitchen.jpg",
  "by": "Pechristener",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:CIWL_Dining_Car_Kitchen.jpg",
  "w": 1000,
  "h": 750
 },
 "cuatro": {
  "title": "Chamartín, exposición de metro, 2024 (34).jpg",
  "by": "Draceane",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Chamart%C3%ADn,_exposici%C3%B3n_de_metro,_2024_(34).jpg",
  "w": 1280,
  "h": 853
 },
 "i_k": {
  "title": "Berlinka interior.jpg",
  "by": "Kamionki Jezioro 2",
  "lic": "CC BY 3.0",
  "licurl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Berlinka_interior.jpg",
  "w": 1280,
  "h": 960
 },
 "i_13n": {
  "title": "13N 357 wnętrze.jpg",
  "by": "AndyWorck",
  "lic": "CC BY-SA 2.5",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.5",
  "page": "https://commons.wikimedia.org/wiki/File:13N_357_wn%C4%99trze.jpg",
  "w": 1280,
  "h": 960
 },
 "i_blau": {
  "title": "Old tram at Barcelona pic11.JPG",
  "by": "AlfvanBeem",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Old_tram_at_Barcelona_pic11.JPG",
  "w": 1280,
  "h": 960
 },
 "i_wars": {
  "title": "Wagon sypialny WARS.jpg",
  "by": "Travelarz",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Wagon_sypialny_WARS.jpg",
  "w": 1000,
  "h": 750
 },
 "i_s103": {
  "title": "202112 Interior of the Cafeteria Car of Renfe S-103.jpg",
  "by": "MNXANL",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:202112_Interior_of_the_Cafeteria_Car_of_Renfe_S-103.jpg",
  "w": 1000,
  "h": 750
 },
 "i_7000": {
  "title": "Metro de Madrid interior de un 7000.jpg",
  "by": "Carlitos Manuel Ronquillo Ordóñez",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Metro_de_Madrid_interior_de_un_7000.jpg",
  "w": 1000,
  "h": 516
 },
 "i_sollercab": {
  "title": "Cabina Mandos Tranvia Soller.jpg",
  "by": "Vgmarimon",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Cabina_Mandos_Tranvia_Soller.jpg",
  "w": 1000,
  "h": 579
 },
 "i_varsovia": {
  "title": "2022 Warszawa pociąg Škoda Varsovia, wnętrze, 1.jpg",
  "by": "Cybularny",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:2022_Warszawa_poci%C4%85g_%C5%A0koda_Varsovia,_wn%C4%99trze,_1.jpg",
  "w": 1000,
  "h": 750
 },
 "s_nowyswiat": {
  "title": "2020 Warszawa Metro Nowy Świat-Uniwersytet.jpg",
  "by": "Cybularny",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:2020_Warszawa_Metro_Nowy_%C5%9Awiat-Uniwersytet.jpg",
  "w": 1000,
  "h": 667
 },
 "s_centralna": {
  "title": "Dworzec Centralny w Warszawie 2025.jpg",
  "by": "Adrian Grycuk",
  "lic": "CC BY 3.0 pl",
  "licurl": "https://creativecommons.org/licenses/by/3.0/pl/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Dworzec_Centralny_w_Warszawie_2025.jpg",
  "w": 1000,
  "h": 652
 },
 "s_ochota": {
  "title": "Warszawa, Przystanek kolejowy Warszawa Ochota - fotopolska.eu (197449).jpg",
  "by": "KazimierzP / fotopolska.eu",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Warszawa,_Przystanek_kolejowy_Warszawa_Ochota_-_fotopolska.eu_(197449).jpg",
  "w": 988,
  "h": 576
 },
 "s_krakow": {
  "title": "Former Kraków Główny railway station, 1844 design. Peter Rosenbaum, 1-3 Jan Nowak-Jeziorański square, Kraków, Poland.jpg",
  "by": "Zygmunt Put",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Former_Krak%C3%B3w_G%C5%82%C3%B3wny_railway_station,_1844_design._Peter_Rosenbaum,_1-3_Jan_Nowak-Jeziora%C5%84ski_square,_Krak%C3%B3w,_Poland.jpg",
  "w": 1000,
  "h": 448
 },
 "s_wroclaw": {
  "title": "Wroclaw Glowny - budynek dworca.jpg",
  "by": "Jar.ciurus",
  "lic": "CC BY-SA 3.0 pl",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Wroclaw_Glowny_-_budynek_dworca.jpg",
  "w": 1000,
  "h": 617
 },
 "s_skierniewice": {
  "title": "WK14 Skierniewice (01) Travelarz.jpg",
  "by": "Travelarz",
  "lic": "CC BY-SA 3.0 pl",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:WK14_Skierniewice_(01)_Travelarz.jpg",
  "w": 1000,
  "h": 667
 },
 "s_przemysl": {
  "title": "Railway Station Building in Przemyśl (01).jpg",
  "by": "Michał Bulsa",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Railway_Station_Building_in_Przemy%C5%9Bl_(01).jpg",
  "w": 1000,
  "h": 867
 },
 "s_gdansk": {
  "title": "2024-08-23 Gdańsk Główny - 1 - orig.jpg",
  "by": "Paju~commonswiki",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:2024-08-23_Gda%C5%84sk_G%C5%82%C3%B3wny_-_1_-_orig.jpg",
  "w": 1000,
  "h": 700
 },
 "s_lodz": {
  "title": "New Łódź Fabryczna station, main entrance, oct 2016.jpg",
  "by": "Adam Rędzikowski",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:New_%C5%81%C3%B3d%C5%BA_Fabryczna_station,_main_entrance,_oct_2016.jpg",
  "w": 1000,
  "h": 572
 },
 "s_atocha": {
  "title": "Estación de Atocha (Madrid) 19.jpg",
  "by": "Luis García (Zaqarbal)",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Atocha_(Madrid)_19.jpg",
  "w": 1000,
  "h": 450
 },
 "s_chamberi": {
  "title": "Andén 0 Estación de Chamberí en septiembre de 2022 21.jpg",
  "by": "Emilio J. Rodríguez Posada",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:And%C3%A9n_0_Estaci%C3%B3n_de_Chamber%C3%AD_en_septiembre_de_2022_21.jpg",
  "w": 1000,
  "h": 750
 },
 "s_delicias": {
  "title": "Madrid - Estación Delicias - 130120 123012.jpg",
  "by": "Barcex",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Madrid_-_Estaci%C3%B3n_Delicias_-_130120_123012.jpg",
  "w": 1000,
  "h": 666
 },
 "s_canfranc": {
  "title": "Estación de Canfranc-1.jpg",
  "by": "JLVwiki",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Canfranc-1.jpg",
  "w": 1000,
  "h": 750
 },
 "s_franca": {
  "title": "620 Estació de França, av. Marquès de l'Argentera 6-20 (Barcelona).jpg",
  "by": "Enric",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:620_Estaci%C3%B3_de_Fran%C3%A7a,_av._Marqu%C3%A8s_de_l%27Argentera_6-20_(Barcelona).jpg",
  "w": 1000,
  "h": 750
 },
 "s_valencia": {
  "title": "Estación del Norte, Valencia, España, 2014-06-30, DD 122.JPG",
  "by": "Diego Delso",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_del_Norte,_Valencia,_Espa%C3%B1a,_2014-06-30,_DD_122.JPG",
  "w": 1000,
  "h": 473
 },
 "s_toledo": {
  "title": "Estación de trenes de Toledo (15056863702).jpg",
  "by": "Francisco Anzola",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_trenes_de_Toledo_(15056863702).jpg",
  "w": 1000,
  "h": 687
 },
 "s_concordia": {
  "title": "La Concordia geltokia (1895-1902) - Estación de La Concordia - Bilbo - Euskal Herria - Spain (51074621101).jpg",
  "by": "Jens Cederskjold",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:La_Concordia_geltokia_(1895-1902)_-_Estaci%C3%B3n_de_La_Concordia_-_Bilbo_-_Euskal_Herria_-_Spain_(51074621101).jpg",
  "w": 1000,
  "h": 666
 },
 "s_almeria": {
  "title": "Estación de ferrocarril de Almería.jpg",
  "by": "Matías!",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_ferrocarril_de_Almer%C3%ADa.jpg",
  "w": 1000,
  "h": 667
 },
 "s_zaragoza": {
  "title": "Zaragoza - Estación de Delicias 05.jpg",
  "by": "Zarateman",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Zaragoza_-_Estaci%C3%B3n_de_Delicias_05.jpg",
  "w": 1000,
  "h": 665
 },
 "d_metro": {
  "title": "Metrowagonmash, 81-717, technical drawing, v2.svg",
  "by": "Christo",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Metrowagonmash,_81-717,_technical_drawing,_v2.svg",
  "w": 2350,
  "h": 800
 },
 "d_train": {
  "title": "Elektrowóz.png",
  "by": "Malyszkz",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Elektrow%C3%B3z.png",
  "w": 2000,
  "h": 620
 },
 "d_tram": {
  "title": "Technical drawing TW6000.svg",
  "by": "Ivangricenko at ru.wikipedia",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Technical_drawing_TW6000.svg",
  "w": 1557,
  "h": 498
 },
 "d_steam": {
  "title": "Steam locomotive.svg",
  "by": "Jooja, after a drawing by Panther (CC BY-SA 3.0)",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Steam_locomotive.svg",
  "w": 512,
  "h": 362
 },
 "p8": {
  "title": "WWS PrussianpassengersteamlocomotiveP-8.ogg",
  "by": "Work With Sounds / Konrad Gutkowski",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:WWS_PrussianpassengersteamlocomotiveP-8.ogg"
 },
 "n26": {
  "title": "WWS Ntram8211carinterior.ogg",
  "by": "Work With Sounds / Museum of Municipal Engineering",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:WWS_Ntram8211carinterior.ogg"
 },
 "t13n": {
  "title": "Tram Konstal 13N Warsaw",
  "by": "MaciekKubera",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/",
  "page": "https://freesound.org/people/MaciekKubera/sounds/790967/"
 },
 "en57slow": {
  "title": "Vintage polish train, type EN57 - slow pass",
  "by": "alexdarek",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/",
  "page": "https://freesound.org/people/alexdarek/sounds/697983/"
 },
 "sollerride": {
  "title": "Tram Port-de-Soller - Soller",
  "by": "SKrafft",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/",
  "page": "https://freesound.org/people/SKrafft/sounds/681373/"
 },
 "r269": {
  "title": "renfe269_horn.ogg",
  "by": "Fercraft64",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/",
  "page": "https://freesound.org/people/Fercraft64/sounds/684651/"
 }
};
