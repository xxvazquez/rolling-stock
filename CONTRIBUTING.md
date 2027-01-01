# Contributing to Wagonarium

Rules for anyone who changes this project. Read them before the first change. The page is plain HTML, CSS and scripts, with no build step and no packages. [README.md](README.md) describes the files and how to add content.

"The owner" is the person named in [LICENSE](LICENSE). Ask through an issue on GitHub.

## One product

- The page is one product, not a set of separate screens. Every section shares the same code, styles, controls, spacing, wording and behaviour.
- Code is shared across the whole site. Before writing a helper, style or component, search `js/core.js`, `css/style.css` and the table below, and extend what exists. The same thing looks and works the same everywhere.
- Before a new feature or component, say in a sentence or two which shared parts it reuses. If none fits, say why before building a new one. Never build a second version of something that exists, or a solution for one screen only. Small corrections need no note.
- Navigation, controls, layouts and the order of importance on the screen follow the sections that exist.
- A change to a shared pattern is made once and checked in every section that uses it. One feature can break another, so look at the whole page after any change.

| Need | Use |
|---|---|
| Section | `<section class="band">`, with the tone `white`, `green`, `blue` or `red` if needed, then `h2` and `.intro` |
| Choose one of several | `.tabs` with `App.choices` and `App.onChoice` |
| Do something | `.act`; the second choice beside it is `.act.quiet` |
| Open a vehicle | `data-dossier="id"` on a button, `.way-in` when it is a text link. `register.js` listens for the whole page; `#dossier` is the only dialog |
| Photos with words | `.gallery` with `App.exhibit` |
| One photo, its credit | `App.photo`, `App.credit`; never a hand-written `<img>` in a script |
| Panel that looks like a ticket | `.slip` |
| Length or time to scale | `App.bar`, or `.bar` with `--part` in the HTML |
| Map | An entry in `SITE.regions`, drawn by `KINDS` in `js/maps.js`; `.mapwrap`, `.side`, `.legend`, `.year`; names with `App.label` |
| Side note | `.small` |
| Number, unit, time, date | `App.number`, `App.measure`, `App.UNITS`, `App.duration`, `App.date` |
| Name of a city | `App.city` |
| Search text | `App.plain` |
| Something kept in the browser | `App.saved`, `App.keep` |
| Link, address | `App.link`, `App.LINKS`, `App.address` |

## Countries and languages

- The page shows one country at a time. Never list Polish and Spanish things together.
- Data carries `country: 'es'`; without it a thing is Polish; `'both'` shows everywhere. Filter with `App.local`, never by hand.
- A section or block for one country gets `data-country` in the HTML; `main.js` hides it.
- Per-country settings live in `SITE.countries`, per-country words under a `pl`/`es` key. Never branch on a country or language code in a section's script.
- Every word on the page, `aria-label` and `alt` included, comes from `lang/` through `t()` or `data-t`. The only exceptions are in `index.html`: the page's meta tags, the name in the logo and the notices that show when scripts fail.
- A change to words or facts goes into `en`, `pl` and `es` in the same commit, with the same keys, `{marks}` and figures. Translate the meaning; never leave a copy of the English.

## Menu

- Five links at most, one per group of neighbouring sections (`MENU` in `js/main.js`). New sections join a group; the footer lists them all.
- It must fit on one row from 901px and without sideways scrolling at 375px, in every language.

## Layout and styles

- Use desktop width and height well: no fixed heights that leave blank space, no half-empty rows.
- Page margins come only from `--edge`. Colours, radius, fonts and tap size come from the variables in `:root`. A new colour is added there with `light-dark()`, never written into a rule.
- Style by shared class, not once per section. An id selector is only for what exists once on the page.
- Reuse the breakpoints in `css/style.css`: 900px for the menu, 820px for one column, 520px for phones, 680px and 1020px for the gallery.
- Hide with the `hidden` attribute.

## Accessibility

- Fields show focus on their own border, never a ring around them. Other controls keep the `:focus-visible` outline for the keyboard.
- New controls are real `button`, `a`, `select` or `input` elements, at least `--tap` high. A chosen one has `aria-pressed`; a group has `role="group"` and a label.
- Anything that can be tapped on a map also has a list or a select that does the same for the keyboard.
- A redraw that removes the focused control puts focus back with `focus({preventScroll: true})`; `App.onChoice` does it for you. Text that changes after an action is `aria-live="polite"`.
- Motion run by a script checks `App.still`. Colour is never the only sign of a state.

## Code

- Each kind of thing has one home:

| Home | Holds |
|---|---|
| `index.html` | Skeleton, no text |
| `lang/` | Words |
| `data/` | Facts and figures, no markup except the drawings and map paths |
| `data/site.js` | Settings, limits and lists that tune a feature |
| `js/core.js` | Helpers used by more than one section |
| `js/<section>.js` | One section |

- Anything used in more than one place is defined once, in that home. When a second section needs a helper, move it to `js/core.js`; don't copy it.
- A section script is one `{ }` block that takes what it needs from `App`. Sections never call each other; they meet through `App`, `data-dossier` or the address.
- Scripts stay plain files, not modules, so that the page opens from disk.
- Every view redraws through `App.view` on a language or country change. A listener goes outside the view, on an element that survives the redraw, or inside it on an element the view has just made; otherwise it is added twice.
- A new section needs its `<section>` and script tag in `index.html`, a place in `MENU`, a view under its own id, and `<id>.nav` in each language.
- `data/map-paths.js` is generated: change `tools/maps.json` or `tools/build_maps.py` and rebuild.
- Remove what a change leaves unused: styles, words, data fields, photos. No commented-out code and no temporary workarounds; if the real fix is out of reach, stop and tell the owner.
- Ask the owner before adding a dependency, a build step or a request to another server.

## Facts and future plans

- Always use official or gold-standard sources for every fact: the operator, maker, government, city, regulator, museum, archive or heritage register. Wikipedia, trade sites and search summaries may help find such a source but are never the source.
- If no such source exists, leave the fact out or ask; never pass it off as checked. `wiki: true`, and "No official source" in `SOURCES.md`, mark older facts still waiting for a source; adding to them needs the owner's approval.
- Every figure of a vehicle is repeated beside its source in `SOURCES.md`. Read the source itself before writing either; the check only sees that the two agree.
- Follow the fields described at the top of each `data/` file. Leave out a field that is unknown; never fill it with 0, a guess or an empty string. A new field is described there and, if it can be wrong, checked in `tools/check.mjs`.
- When sources disagree, record it under "Where sources disagree" in `SOURCES.md`. Estimates are called estimates on the page.
- Use only material the project may legally use.
- Anything not open yet is named "Future" on the page ("Przyszłość" or "Przyszłe", "Futuro" or "Futura"), never mixed with what runs today. Say what is built, decided or only intended, and never give a date as certain.

## Tests

| Test | Covers | Extend it with |
|---|---|---|
| `node tools/check.mjs` | Syntax of every script, texts in all languages, data, photos, credits, and figures and countries against `SOURCES.md` | `need`, and `shape` or `sameFigures` for texts |
| `node tools/browser.mjs` | Close, a double tap on Close, Back and Forward, direct links, rapid navigation, by mouse and by touch | A step in one of its journeys; a new journey only for a new kind of navigation |

- No other test scripts and no test framework. Tests are few, and none repeats another.
- New data, or a bug that wrong data caused, gets a rule in the check. A bug in moving around the page gets a step in a journey.
- Break the thing once to see the new test fail, then restore it.
- Tap in the tests as a person would, with a second tap 120 to 350 ms after the first. Instant clicks miss real faults.
- The journeys do not look at the other sections, the layout or the languages. Test those by hand in the browser, together with the other sections that share the code.
- A change updates its tests and every document it affects in the same commit.

## Check before a commit

- `node tools/check.mjs`, and `node tools/browser.mjs` after a change to scripts, styles or `index.html`. GitHub runs both on every push and publishes only if they pass.
- Ask whether each new piece of code is needed at all, and whether the next section could use it as it is.
- Read the diff against these rules: nothing copied that `App` or a shared class already does, no words outside `lang/`, no colour or setting outside its home, nothing left unused.
- Legal side in order: every new fact has its source in `SOURCES.md`; every photo, drawing and data set has a licence that allows the use, with its credit in `CREDITS.md`; nothing is copied from a protected map, text or picture; `about.privacy` still matches what the page loads and stores. If a right is unclear, ask the owner before committing.
- For a change to the page: both countries, all three languages, at 375px, about 910px and 1280px: no sideways scroll, no overlapping map names, no console errors. Changed colours in light and dark; changed controls by keyboard.
