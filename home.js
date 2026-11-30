/* Home page: renders the project tiles, the software rows and the nav's project menu from project-data.js. */
const GAME_IDS = ['frf', 'silver', 'unbound'];
const SOFT_IDS = ['ai', 'cloud', 'fantasy'];
const byId = id => PROJECTS.find(p => p.id === id);
const href = p => `project.html?id=${encodeURIComponent(p.id)}`;
const year = p => (p.start || '').slice(0, 4);

function renderHome() {
 const tileImg = p => PROJECT_IMAGES[p.id]?.tile || coverOf(p);
 document.getElementById('gameTiles').innerHTML = GAME_IDS.map(byId).map(p => `
  <a class="tile span-4" href="${href(p)}">
   <div class="tile__media"><img src="${esc(tileImg(p))}" alt="${esc(p.title)}: ${esc(genreOf(p))}" loading="lazy" style="object-position:${esc(PROJECT_IMAGES[p.id]?.position || 'center')}"></div>
   <div class="tile__head"><h3>${esc(p.title)}</h3><span class="tile__price">${esc(year(p))}</span></div>
   <p>${esc(p.content[Lang.current]?.short || p.content.en.short)}</p>
   <p class="tile__facts">${esc(roleOf(p))}</p>
  </a>`).join('');

 document.getElementById('softRows').innerHTML = SOFT_IDS.map(byId).map(p => `
  <li><a class="rows__name" href="${href(p)}">${esc(p.title)}</a><p>${esc(genreOf(p))}</p><span class="rows__value">${esc(year(p))}</span></li>`).join('');

 const col = (label, ids) => `<div class="menu-col span-3"><p class="t-label">${esc(label)}</p>${ids.map(byId).map(p => `<a href="${href(p)}">${esc(p.title)}<span>${esc(menuLine(p))}</span></a>`).join('')}</div>`;
 const frf = byId('frf');
 document.getElementById('megaMenu').innerHTML =
  col(Lang.t('fGames'), GAME_IDS) +
  col(Lang.t('fSoft'), SOFT_IDS) +
  `<a class="menu-card span-3 start-10" href="${href(frf)}"><div class="panel"><img class="frame__img" src="${esc(coverOf(frf))}" alt="Film Room Football 26 title screen"></div><span class="t-card">${esc(frf.title)}</span><span class="t-small muted">${esc(local(frf.status))}</span></a>`;
}
/* the menu's grey line: at most about 30 characters, the genre cut at its first comma */
function menuLine(p) { const g = genreOf(p).split(/[,，、]/)[0]; return g.length > 34 ? g.slice(0, 32) + '…' : g; }

document.addEventListener('DOMContentLoaded', () => Lang.init(renderHome));
