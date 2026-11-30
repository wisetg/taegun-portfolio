/* Home: game design work (one featured, two beside) and the software list, from project-data.js. */
const GAME_IDS = ['frf', 'silver', 'unbound'];
const DEV_IDS = ['fantasy', 'cloud', 'ai'];
const byId = id => PROJECTS.find(p => p.id === id);
const href = p => `project.html?id=${encodeURIComponent(p.id)}`;
const year = p => (p.start || '').slice(0, 4);
const short = p => (p.content[Lang.current] || p.content.en).short;

function caseCard(p, feature) {
 const img = PROJECT_IMAGES[p.id] || {};
 const src = feature ? img.src : (img.card || img.tile || img.src);
 return `<article class="case${feature ? ' case--feature' : ''}">
  <a class="case__media" href="${href(p)}" tabindex="-1" aria-hidden="true"><img src="${esc(src)}" alt="" loading="${feature ? 'eager' : 'lazy'}" style="object-position:${esc(img.position || 'center')}"></a>
  <div class="case__body">
   <p class="case__meta"><span>${esc(year(p))}</span><span>${esc(genreOf(p))}</span></p>
   <h3 class="case__title"><a href="${href(p)}">${esc(p.title)}</a></h3>
   <p class="case__short">${esc(short(p))}</p>
   <p class="case__role">${esc(roleOf(p))}</p>
   <a class="link case__more" href="${href(p)}">${esc(Lang.t('readCase'))}</a>
  </div>
 </article>`;
}

function renderHome() {
 const games = GAME_IDS.map(byId);
 document.getElementById('workList').innerHTML =
  caseCard(games[0], true) + `<div class="work__pair">${games.slice(1).map(p => caseCard(p, false)).join('')}</div>`;
 document.getElementById('devList').innerHTML = DEV_IDS.map(byId).map(p => `
  <li><a class="index-row" href="${href(p)}">
   <span class="index-row__year">${esc(year(p))}</span>
   <span class="index-row__main"><span class="index-row__title">${esc(p.title)}</span><span class="index-row__desc">${esc(short(p))}</span></span>
   <span class="index-row__role">${esc(roleOf(p))}</span>
   <span class="index-row__arrow" aria-hidden="true">→</span>
  </a></li>`).join('');
}

document.addEventListener('DOMContentLoaded', () => Lang.init(renderHome));
