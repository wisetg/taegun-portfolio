# Taegun Park — Portfolio v11

Static site (HTML / CSS / JS, no build step) published with GitHub Pages. English is the default; Korean and Japanese are on the language switch (`?lang=ko`, `?lang=ja` also work).

## Structure

| File | What it is |
|---|---|
| `index.html` | Home: hero, game projects, software and research, process, background, awards, contact |
| `project.html?id=<id>` | One page per project (`frf`, `silver`, `unbound`, `ai`, `cloud`, `fantasy`) |
| `project-data.js` | All project text in EN / KO / JA, galleries, the SilverBullet clip |
| `image-config.js` | Cover image and crop for each project |
| `i18n.js` | Korean and Japanese text for the page; English lives in the HTML |
| `home.js`, `project.js` | Render the project tiles, rows, menu and project pages |
| `page.css` | Page-specific styles on top of the kit |
| `assets/system.css`, `assets/system.js`, `assets/motion/`, `assets/layout/`, `assets/ui/` | The design-taste-frontend (taste-skill) kit: grid, type, buttons, nav, hover motion |
| `.nojekyll` | Tells GitHub Pages not to run Jekyll, so every asset is served as is |

## Design

Built with the design-taste-frontend skill: kind *service*; dealt hero `photo`, nav `nav-mega`, close `close-photo`, footer `footer-columns`, rhythm `surface-pairs`, buttons `arrow`, mark `dots`; palette *teal on paper*; type Schibsted Grotesk (Pretendard for Korean, Noto Sans JP for Japanese). Each section is one screen tall. Links, buttons, tiles, cards, rows, frames, tags and the language switch all respond to hover.

Copy rules: Korean follows fluent-korean (sentences end on a predicate, no em dash), Japanese follows natural-japanese and humanize-ja (one claim per sentence, です・ます throughout).

## Film Room Football screenshots

The project page shows six screens from `assets/projects/frf/`. To use your own captures, save them over these files (JPG, 16:9, about 1600–1920 px wide):

`match.jpg` · `analysis.jpg` · `office.jpg` · `staff.jpg` · `standings.jpg` · `player.jpg` (and `cover.jpg` for the title art)

## Deploy

Push to `main`; GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root) publishes it through its built-in Actions workflow. Hard-refresh (`Ctrl+Shift+R`) if an old version shows.
