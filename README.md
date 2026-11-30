# Taegun Park — Portfolio v12

Static site (HTML / CSS / JS, no build step) published with GitHub Pages. English is the default; Korean and Japanese are on the language switch (`?lang=ko`, `?lang=ja` also work).

## Structure

| File | What it is |
|---|---|
| `index.html` | Home: intro, game design work (main track), software development (second track), about and process, awards, contact |
| `project.html?id=<id>` | One page per project (`frf`, `silver`, `unbound`, `ai`, `cloud`, `fantasy`) |
| `project-data.js` | All project text in EN / KO / JA, galleries, the SilverBullet clip |
| `image-config.js` | Cover image and crop for each project |
| `i18n.js` | Korean and Japanese text for the page; English lives in the HTML |
| `home.js`, `project.js` | Render the game cases, the software list and the project pages |
| `lightbox.js` | Image popup: certificates, covers and screenshots open over the page instead of a new tab |
| `page.css` | Page-specific styles on top of the kit |
| `assets/system.css`, `assets/system.js`, `assets/motion/`, `assets/ui/` | The design-taste-frontend (taste-skill) kit: grid, type, buttons, nav, hover motion |
| `.nojekyll` | Tells GitHub Pages not to run Jekyll, so every asset is served as is |

## Design

Built on the design-taste-frontend kit (palette *teal on paper*, Schibsted Grotesk for English, Pretendard for Korean, Noto Sans JP for Japanese) and laid out as a portfolio: game design first, software second, few pictures. Sections grow with their content, so nothing overlaps on short screens. Links, buttons, cards, rows, pictures, tags and the language switch all respond to hover. The pages carry `translate="no"` so browsers do not machine-translate the Korean and Japanese versions.

Copy rules: Korean follows fluent-korean (sentences end on a predicate, no em dash), Japanese follows natural-japanese and humanize-ja (one claim per sentence, です・ます throughout).

## Film Room Football screenshots

The project page shows six screens from `assets/projects/frf/`. To use your own captures, save them over these files (JPG, 16:9, about 1600–1920 px wide):

`match.jpg` · `analysis.jpg` · `office.jpg` · `staff.jpg` · `standings.jpg` · `player.jpg` (and `cover.jpg` for the title art)

## Deploy

Push to `main`; GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root) publishes it through its built-in Actions workflow. Hard-refresh (`Ctrl+Shift+R`) if an old version shows.
