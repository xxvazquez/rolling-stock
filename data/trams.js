// Warsaw's motor trams by fleet number. A number is often used again, so one number can match several series.
// numbers: single cars and [first, last] ranges. from, to: years in service in Warsaw; no to means still running.
// kept: preserved cars on ZTM's list, with the year each was built (null when unknown). tag: a preserved car's full number, where it has an ending to tell it from a later car. vehicle: the type's entry in the register.
const TRAMS = {
  read: '2026-12-31', // the day the numbers were read
  look: 'https://www.ztm.waw.pl/baza-danych-pojazdow/?ztm_traction=4&ztm_vehicle_number=',
  first: 43, // shown before anything is typed
  series: [
    {name: 'Hyundai Rotem 142N', from: 2023, numbers: [[4001, 4020]], vehicle: 'hyundai'},
    {name: 'Hyundai Rotem 141N', from: 2022, numbers: [[4101, 4118]], vehicle: 'hyundai'},
    {name: 'Hyundai Rotem 140N', from: 2021, numbers: [[4201, 4285]], vehicle: 'hyundai'},
    {name: 'Pesa Jazz 134N', from: 2015, numbers: [[3801, 3830]], vehicle: 'jazz'},
    {name: 'Pesa Jazz Duo 128N', from: 2014, numbers: [[3601, 3650]]},
    {name: 'Pesa Swing Duo 120NaDuo', from: 2012, numbers: [[3501, 3506]]},
    {name: 'Pesa Swing 120Na', from: 2010, numbers: [[3116, 3295]], vehicle: 'swing'},
    {name: 'Pesa Tramicus 120N', from: 2007, numbers: [[3101, 3115]]},
    {name: 'HCP 123N', from: 2007, numbers: [[2136, 2165]]},
    {name: 'Konstal 105N2k/2000', from: 2001, numbers: [[2074, 2135]]},
    {name: 'Konstal 116Na', from: 1999, numbers: [[3002, 3030]]},
    {name: 'Konstal 112N', from: 1996, numbers: [3001]},
    {name: 'Konstal 105N2k', from: 1995, numbers: [[2024, 2027], [2030, 2035], 2037, [2040, 2046], [2048, 2064], [2066, 2073]]},
    {name: 'Konstal 105Na', from: 1984, numbers: [[1251, 1252], [1275, 1276], [1281, 1286], [1289, 1290], [1293, 1341], [1343, 1346], [1349, 1374], [1377, 1381], [1383, 1470], [2006, 2023], [2028, 2029], [2038, 2039]], vehicle: '105na'},
    {name: 'Konstal 105N', from: 1975, to: 1993, numbers: [[1000, 1099]], kept: {1000: 1975, 1001: 1975, 1006: 1990}},
    {name: 'Konstal 102N', numbers: [], kept: {5: 1969}},
    {name: 'Konstal 102Na', numbers: [], kept: {42: 1971}, vehicle: '102na'},
    {name: 'Konstal 13N', from: 1961, to: 2012, numbers: [[1, 500], [503, 840]], kept: {407: 1967, 503: 1959, 504: 1959, 534: 1968, 535: 1968, 642: 1968, 795: 1969, 818: 1969, 821: 1969}, vehicle: '13n'},
    {name: 'Konstal 4N', from: 1956, to: 1969, numbers: [817, [823, 878]], kept: {838: 1957, 873: 1961}},
    {name: 'Tatra T1', from: 1956, to: 1968, numbers: [[501, 502]]},
    {name: '4EGTw (Credé)', numbers: [], kept: {205: 1956}},
    {name: 'Konstal N', from: 1949, to: 1969, numbers: [[601, 816], [818, 822]], kept: {607: 1949, 716: 1953, 734: 1952, 775: 1955}, vehicle: 'n'},
    {name: 'Lw (Linke-Hofmann)', from: 1949, to: 1968, numbers: [[526, 540]], kept: {541: 1925}},
    {name: 'L (Falkenried)', from: 1946, to: 1955, numbers: [[500, 525]]},
    {name: 'K (Danzig, Katowice)', from: 1946, to: 1975, numbers: [[403, 453]], kept: {403: 1940, 445: 1940, 446: 1940}, tag: {403: '403-1'}, vehicle: 'k'},
    {name: 'J (Katowice)', from: 1938, to: 1968, numbers: [[391, 402]]},
    {name: 'H (Katowice)', from: 1936, to: 1968, numbers: [[372, 390]]},
    {name: 'G (Scemia)', from: 1933, to: 1944, numbers: [371]},
    {name: 'F (Danzig, Lilpop)', from: 1929, to: 1968, numbers: [[322, 370]]},
    {name: 'E (Lilpop)', from: 1928, to: 1955, numbers: [[311, 312], [314, 321]]},
    {name: 'D (Zieleniewski)', from: 1925, to: 1966, numbers: [[271, 310]]},
    {name: 'C (Lilpop)', from: 1925, to: 1956, numbers: [[241, 270]], kept: {257: 1925}},
    {name: 'B (Falkenried)', from: 1914, to: 1953, numbers: [[205, 212], [214, 240]]},
    {name: 'A (Falkenried, MAN)', from: 1908, to: 1958, numbers: [[1, 12], [14, 112], [114, 204]], kept: {43: 1906}, vehicle: 'a'}
  ]
};
