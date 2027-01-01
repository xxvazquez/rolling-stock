# Wagonarium

An illustrated register of the trams, metros and trains of Poland and Spain, from the first horse and steam railways to today. In English, Polish and Spanish.

![The cover of the page](docs/cover.jpg)

| Map of Warsaw | The register |
| --- | --- |
| ![Warsaw metro and tram map with a year slider](docs/map.jpg) | ![Vehicle cards that look like tickets](docs/register.jpg) |

## What is on the page

A switch in the menu chooses Poland or Spain, and the whole page follows it: cover, maps, register, interiors, games, films and chronicle. How they work is the same for both.

| Section | Country | What you can do |
| --- | --- | --- |
| Map of Warsaw | Poland | Slide through the years and watch the metro grow, see the future lines at the end of the slider, or tap a station or pick it from a list |
| Map of Poland | Poland | See the main railway lines appear between 1842 and 1977, then today’s network in 2026 and the future lines at the end of the slider |
| Map of Madrid | Spain | Slide through the years from 1919 and watch twelve metro lines and the short line R grow, or look up when a station opened |
| Map of Spain | Spain | Follow mainland lines from Barcelona to Mataró in 1848 to the Pajares tunnels in 2023 |
| Night trains | Poland | See which cities you can sleep your way to, abroad and within the country |
| Stations | Both | Read about ten stations in Warsaw and the rest of Poland, or ten in Madrid and the rest of Spain |
| How they work | Both | Drive a cutaway tram, metro, electric train or steam engine |
| The register | Both | Open 35 vehicles from Poland or 17 from Spain with photos, figures and facts, listen to six of them, filter them by kind and search names, places and descriptions. For Poland, type a Warsaw tram number to see every tram that has worn it |
| Inside | Both | Look at wooden seats, a sleeping car, a kitchen, a driver’s cab and other interiors in colour |
| Side by side | Both | Compare any two vehicles: lengths to one scale, then speed, power, seats and the rest |
| The race | Both | Send vehicles down 100 km at top speed |
| The journey | Poland | Cross Poland leg by leg in 1840, 1870, 1935 or 2026 and try to match the fastest route |
| The quiz | Both | Answer ten questions about vehicles, stations, lines and dates and get your ticket punched |
| Films | Both | Watch old films, two from Warsaw and four from Spain. For Poland, find newsreels at the Polish film archive |
| Chronicle | Both | Browse dated events from 1800 to 2026 |

## Open it

Open `index.html` in a browser. There is nothing to install or build. An internet connection is needed only for the films. YouTube does not play inside a page opened from disk, so there the films open on YouTube instead.

`?lang=en`, `?lang=pl` or `?lang=es` at the end of the address picks the language. Otherwise the page uses the last choice, then the browser's language. `?country=pl` or `?country=es` picks the country in the same way; without a choice it is Poland.

Every vehicle has its own address, such as `#vehicle-ed250`, which opens its dossier and its country. The address changes as dossiers open, so it can be copied from the browser.

If a script fails to load, only its section is replaced by a short notice; the rest of the page keeps working. The dossiers belong to the register, so without `js/register.js` no button opens one.

## Put it online with GitHub Pages

1. On GitHub, open **Settings → Pages** and under **Source** choose **GitHub Actions**. This is needed once. With **Deploy from a branch**, GitHub publishes every push without checking it.
2. Push the `main` branch.

`.github/workflows/publish.yml` then runs the check and the browser tests on the pushed commit and publishes that commit only if both pass. If one fails, the site stays as it was, and the **Actions** tab on GitHub shows the failed step with its message.

The site appears at `https://<user>.github.io/<repository name>/`. It sits beside any other Pages site on the same account.

## How it is organised

```text
index.html          page skeleton, no text
css/style.css       all styling, light and dark
lang/               every word on the page, one file per language
data/site.js        settings: countries, maps, race, links, default language
data/vehicles.js    figures for each vehicle, and the dates of the chronicle
data/nights.js      night trains: routes, names and the day they were checked
data/stations.js    the stations section: order, years and photos
data/trams.js       Warsaw tram numbers by series, from the first electric cars to today
data/interiors.js   the interiors gallery: photos and the vehicles they belong to
data/films.js       the films and the links to newsreels
data/credits.js     photo and drawing authors and licences
data/journey.js     the route game: cities, borders, roads and railways by year
data/map-paths.js   map drawings, generated
data/drawings.js    drawings of the four machines
js/core.js          shared helpers: language, country, text, photos
js/*.js             one file per section; main.js runs last
photos/             one JPG per photo
sounds/             one MP3 per recording
fonts/              the two typefaces, with their licences
img/engine.png      the engraving in the big ticket logo
img/et22.png        drawing of the electric locomotive
icon.svg            browser tab icon
CONTRIBUTING.md     rules for changing the project
tools/              map builder, data check and browser tests
.github/workflows/  checks and publishes every push to main
docs/               pictures for this file
```

The scripts are plain files, not modules, so the page also works when opened straight from disk.

## Add something

[CONTRIBUTING.md](CONTRIBUTING.md) holds the rules for code, design, texts and sources. Read it before the first change.

**A vehicle**

1. Put the photo in `photos/` and its author and licence in `data/credits.js` and `CREDITS.md`.
2. Add a line with the figures to `data/vehicles.js`. `made` is the year the first one was built; without a source for it, leave it out and the quiz will not ask about the vehicle's age. Vehicles from Spain have `country: 'es'`; without it a vehicle counts as Polish. `from` lists the countries where it was built, such as `['pl', 'de']`; take it from an official source, and leave it out if there is none. Add `wiki: true` if any figure other than a year rests on Wikipedia.
3. In SOURCES.md, repeat every figure beside its source under "Figures of each vehicle", and add the country, or the reason why there is none, under "Country of manufacture". The check compares both with the data.
4. Add the words under the same id in each file in `lang/`.

**A sound**

1. Use only a recording of the same type as the vehicle, under a licence that allows it. Put it in `sounds/` as MP3, under a name that no photo has, and credit it as for a photo.
2. Add its name as `sound` to the vehicle in `data/vehicles.js`.
3. Say what is heard, where and when under `heard` in the vehicle's words in each file in `lang/`.

**A series of Warsaw trams**

1. Add a line to `data/trams.js` with its name, years and numbers. Leave out `to` while it still runs.
2. Change `read` there to the day the numbers were checked.

**An interior**

1. Add the photo and its credit as for a vehicle.
2. Add a line to `data/interiors.js`, with the vehicle's id if it is in the register, and `country: 'es'` for Spain or `'both'` for both countries.
3. Add a title and text under `inside.captions` in each file in `lang/`.

**A station**

1. Add the photo and its credit as for a vehicle.
2. Add a line to `data/stations.js`, with `country: 'es'` for Spain.
3. Add the name, text and facts under `stations.items` in each file in `lang/`.

**A night train**

1. Take the route from PKP Intercity and add a line to `data/nights.js`. List what was read where in SOURCES.md.
2. Check the other routes there too, and change `read` to that day.
3. If a new city has another name in a language, add it under `regions.poland.cities` in that file in `lang/`.

**A film**

1. Use only a video published by its owner, an archive or a museum, and that allows embedding.
2. Add a line to `data/films.js`, with `country: 'es'` for Spain.
3. Add the words under `films.items` in each file in `lang/`.

**A language**

1. Copy `lang/en.js`, for example to `lang/de.js`, and translate the text. Keep the keys and the `{marks}`.
2. Load the new file in `index.html` next to the others. The language button appears by itself.

**A city or country map**

1. Describe it in `tools/maps.json`, then run `python3 tools/build_maps.py`. The first run downloads about 50 MB of open map data.
2. Add an entry to `regions` in `data/site.js`, with its country, the keys of its sources in `mapData` as `data`, and its words to each file in `lang/`.

A country map can show future railways: list them under `planned` with a `future` query, and put a name and a status for each under `planned` in `lang/`.

| Key | How the stretch is drawn |
|---|---|
| `via` | Along the planned route in OpenStreetMap |
| `today` | Along existing tracks |
| `straight` | Straight from town to town, for a plan that names no route |
| `later: true` | Dotted, in the second group of the list |

The railways of today come from the `today` query. Key lines follow those tracks, or older ones from Natural Earth where a stretch is closed.

A country map can take high-speed tracks from OpenStreetMap: give it a `fast` query and mark those lines with `"fast": true`.

City maps need a river, the city border and the metro. Trams, one suburban line and planned metro are optional. A metro line is a number, shown after the `prefix` of the city, or a letter of its own. In `tools/maps.json` a city can also have:

| Key | What it is for |
|---|---|
| `places` | The position of a station that OpenStreetMap does not show as one |
| `loops` | Lines whose last station joins the first |
| `earlier` | A stretch older than its stations: `track` in use since `from`, and the `stops` another `line` served first |
| `closed` | Stations that have closed, with the day |
| `unnumbered` | Use planned tracks in OpenStreetMap that carry no line number |

**A planned metro line, or one that has opened**

1. Planned stops are listed by line under `planned` in `tools/maps.json`, without dates. When a stretch opens, move its stops to `metro` with the date, and rebuild.
2. A new line also needs its key in `legend` and `planned` in `data/site.js`, a colour in `css/style.css` under its prefix and number, and its words under `regions` in each file in `lang/`.

**Before you commit**, run the check. It finds scripts that do not parse, missing translations, photos, credits and map labels, and figures that differ from SOURCES.md.

```bash
node tools/check.mjs
```

For a change to scripts or styles, also run the browser tests. They open, close and link records and sections in Google Chrome or Chromium, by mouse and by touch, and take about ten seconds.

```bash
node tools/browser.mjs
```

Both need [Node.js](https://nodejs.org/) 22 or newer and install nothing. The check also needs Python 3, to read the map builder.

## Privacy

- The page loads nothing from other servers until someone presses Play on a film. Then YouTube's player loads from `youtube-nocookie.com`. The data check fails if `index.html` or the stylesheet asks another server for a file.
- It sets no cookies. The browser keeps the chosen language and country and the best quiz score in local storage.
- GitHub logs visitors' IP addresses as the host. The About section tells visitors all of this under `about.privacy` in `lang/`; change it there when the page starts to load or store anything else.

## Sources

Facts and figures were checked in December 2026 and January 2027 against operators, makers, public authorities and museums. [SOURCES.md](SOURCES.md) lists what was checked where, what has no official source yet, and where sources disagree. Maps are drawn from [OpenStreetMap](https://www.openstreetmap.org/copyright) and [Natural Earth](https://www.naturalearthdata.com/). Photographs come from [Wikimedia Commons](https://commons.wikimedia.org/), sounds from there and from [Freesound](https://freesound.org/).

## Licence

| Part | Terms |
| --- | --- |
| Code, texts, translations, page design | © 2026 Laura, all rights reserved. Please ask before reuse. See [LICENSE](LICENSE) |
| Photographs, sounds, logo engraving | The licence of each picture, or public domain. See [CREDITS.md](CREDITS.md) |
| Drawings of the tram, the electric train and the steam engine | CC BY-SA 3.0 and CC BY-SA 4.0, changed versions included |
| Drawing of the metro car | CC0 |
| Warsaw tram numbers in `data/trams.js` | Partly from Polish Wikipedia, which is under CC BY-SA 4.0 |
| Map paths | ODbL 1.0, © OpenStreetMap contributors, with public domain data from Natural Earth |
| Typefaces | SIL Open Font License 1.1, in `fonts/` |

Wagonarium is a private, educational project that earns no money. No railway, operator, manufacturer, museum or archive runs, approves or sponsors it.
