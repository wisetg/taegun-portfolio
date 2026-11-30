/* project.html?id=<project id>: one page per project, rendered from project-data.js. */
const ORDER = ['frf', 'silver', 'unbound', 'ai', 'cloud', 'fantasy'];
const LINK_LABEL = { play: 'lPlay', demo: 'lDemo', repo: 'lRepo', source: 'lRepo', paper: 'lPaper' };
const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

function renderProject() {
 const id = new URLSearchParams(location.search).get('id');
 const p = PROJECTS.find(x => x.id === id);
 const head = document.getElementById('pHead'), body = document.getElementById('pBody');
 if (!p) { head.innerHTML = `<h1>${esc(Lang.t('pNotFound'))}</h1><p><a class="link" href="index.html#games">${esc(Lang.t('pAll'))}</a></p>`; body.innerHTML = ''; return; }
 const c = p.content[Lang.current] || p.content.en;
 document.title = `${p.title}, Taegun Park`;
 const cover = coverOf(p);
 const links = (p.links || []).map((l, i) => `<a class="btn ${i === 0 ? 'btn--secondary' : 'btn--secondary'}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(Lang.t(LINK_LABEL[l.type] || 'lOther'))}</a>`).join('');

 head.innerHTML = `
  <p class="p-crumb"><a class="link" href="index.html#${GAME_SET.has(p.id) ? 'games' : 'software'}">${esc(Lang.t('pAll'))}</a></p>
  <div class="grid grid--top">
   <div class="span-7 stack-6">
    <p class="muted p-genre">${esc(genreOf(p))}</p>
    <h1>${esc(p.title)}</h1>
    <p class="t-lead measure">${esc(c.lead)}</p>
    ${links ? `<div class="btn-row">${links}</div>` : ''}
   </div>
   <dl class="p-facts span-4 start-9">
    <div><dt>${esc(Lang.t('pRole'))}</dt><dd>${esc(roleOf(p))}</dd></div>
    <div><dt>${esc(Lang.t('pPeriod'))}</dt><dd>${esc(period(p))}</dd></div>
    <div><dt>${esc(Lang.t('pStatus'))}</dt><dd>${esc(local(p.status))}</dd></div>
   </dl>
  </div>
  ${cover ? `<a class="frame frame--photo p-cover" href="${esc(cover)}" target="_blank" rel="noopener"><img class="frame__img" src="${esc(cover)}" alt="${esc(p.title)}" style="object-position:${esc(PROJECT_IMAGES[p.id]?.position || 'center')}"></a>` : ''}`;

 const gallery = p.gallery || [];
 const video = p.video;
 const next = PROJECTS.find(x => x.id === ORDER[(ORDER.indexOf(p.id) + 1) % ORDER.length]);
 const nextImg = PROJECT_IMAGES[next.id]?.tile || coverOf(next);

 body.innerHTML = `
  <div class="grid grid--top p-block">
   <h2 class="span-4">${esc(Lang.t('pTasks'))}</h2>
   <div class="span-8 stack-6">
    <p class="measure">${esc(c.role)}</p>
    <ul class="rows p-tasks">${c.tasks.map(t => `<li><p>${esc(t)}</p></li>`).join('')}</ul>
   </div>
  </div>
  <div class="p-block">
   <h2>${esc(Lang.t('pDecisions'))}</h2>
   <div class="grid p-cards">${c.insights.map(([h, t]) => `<article class="card span-4"><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join('')}</div>
  </div>
  ${video ? `<div class="p-block"><h2>${esc(Lang.t('pClip'))}</h2><div class="frame frame--photo p-video m-zoom"><video controls muted playsinline preload="none" poster="${esc(video.poster)}" aria-label="${esc(local(video.alt))}"><source src="${esc(video.src)}" type="video/mp4"></video></div></div>` : ''}
  ${gallery.length ? `<div class="p-block"><h2>${esc(Lang.t('pScreens'))}</h2><div class="grid p-gallery">${gallery.map(g => `<a class="frame frame--photo span-6" href="${esc(g.src)}" target="_blank" rel="noopener"><img class="frame__img" src="${esc(g.src)}" alt="${esc(local(g.alt))}" loading="lazy"></a>`).join('')}</div></div>` : ''}
  <div class="grid grid--top p-block">
   <h2 class="span-4">${esc(Lang.t('pStack'))}</h2>
   <ul class="p-tags span-8">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
  </div>
  <div class="p-block">
   <h2>${esc(Lang.t('pNext'))}</h2>
   <div class="grid">
    <a class="tile span-6 p-next" href="project.html?id=${esc(next.id)}">
     ${nextImg ? `<div class="tile__media"><img src="${esc(nextImg)}" alt="${esc(next.title)}" loading="lazy"></div>` : ''}
     <div class="tile__head"><h3>${esc(next.title)}</h3><span class="tile__price">${esc((next.start || '').slice(0, 4))}</span></div>
     <p>${esc((next.content[Lang.current] || next.content.en).short)}</p>
    </a>
   </div>
  </div>`;
}
const GAME_SET = new Set(['frf', 'silver', 'unbound']);
document.addEventListener('DOMContentLoaded', () => Lang.init(renderProject));
