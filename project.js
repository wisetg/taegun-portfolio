/* project.html?id=<project id>: one case-study page per project, rendered from project-data.js.
   Pictures open in the popup (lightbox.js), never a new tab. */
const ORDER = ['frf', 'silver', 'unbound', 'fantasy', 'cloud', 'ai'];
const GAME_SET = new Set(['frf', 'silver', 'unbound']);
const LINK_LABEL = { play: 'lPlay', demo: 'lDemo', repo: 'lRepo', source: 'lRepo', paper: 'lPaper' };

function renderProject() {
 const id = new URLSearchParams(location.search).get('id');
 const p = PROJECTS.find(x => x.id === id);
 const head = document.getElementById('pHead'), body = document.getElementById('pBody');
 if (!p) { head.innerHTML = `<h1 class="p-title">${esc(Lang.t('pNotFound'))}</h1><p><a class="link" href="index.html">${esc(Lang.t('pBack'))}</a></p>`; body.innerHTML = ''; return; }
 const c = p.content[Lang.current] || p.content.en;
 document.title = `${p.title}, Taegun Park`;
 const img = PROJECT_IMAGES[p.id] || {};
 const cover = img.src;
 const links = (p.links || []).map(l => `<a class="btn btn--secondary" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(Lang.t(LINK_LABEL[l.type] || 'lOther'))}</a>`).join('');

 head.innerHTML = `
  <p class="p-crumb"><a class="link" href="index.html#${GAME_SET.has(p.id) ? 'work' : 'dev'}">${esc(Lang.t('pAll'))}</a></p>
  <div class="grid grid--top">
   <div class="span-9 stack-6">
    <p class="muted p-genre">${esc(genreOf(p))}</p>
    <h1 class="p-title">${esc(p.title)}</h1>
    <p class="t-lead p-lead">${sentHTML(c.lead)}</p>
    ${links ? `<div class="btn-row">${links}</div>` : ''}
   </div>
   <dl class="p-facts span-3 start-10">
    <div><dt>${esc(Lang.t('pRole'))}</dt><dd>${esc(roleOf(p))}</dd></div>
    <div><dt>${esc(Lang.t('pPeriod'))}</dt><dd>${esc(period(p))}</dd></div>
    <div><dt>${esc(Lang.t('pStatus'))}</dt><dd>${esc(local(p.status))}</dd></div>
   </dl>
  </div>
  ${cover ? `<a class="p-cover zoom" href="${esc(cover)}"><img src="${esc(cover)}" alt="${esc(p.title)}" style="object-position:${esc(img.position || 'center')}"></a>` : ''}`;

 const gallery = p.gallery || [];
 const video = p.video;
 const next = PROJECTS.find(x => x.id === ORDER[(ORDER.indexOf(p.id) + 1) % ORDER.length]);
 const nextImg = PROJECT_IMAGES[next.id]?.card || PROJECT_IMAGES[next.id]?.src;
 const nc = next.content[Lang.current] || next.content.en;

 body.innerHTML = `
  <section class="p-block">
   <h2 class="p-block__title">${esc(Lang.t('pTasks'))}</h2>
   <p class="p-role">${sentHTML(c.role)}</p>
   <ol class="p-tasks">${c.tasks.map(t => `<li><p>${sentHTML(t)}</p></li>`).join('')}</ol>
  </section>
  <section class="p-block">
   <h2 class="p-block__title">${esc(Lang.t('pDecisions'))}</h2>
   <div class="grid p-cards">${c.insights.map(([h, t]) => `<article class="card span-4"><h3>${esc(h)}</h3><p>${sentHTML(t)}</p></article>`).join('')}</div>
  </section>
  ${video ? `<section class="p-block"><h2 class="p-block__title">${esc(Lang.t('pClip'))}</h2><div class="p-video"><video controls muted playsinline preload="none" poster="${esc(video.poster)}" aria-label="${esc(local(video.alt))}"><source src="${esc(video.src)}" type="video/mp4"></video></div></section>` : ''}
  ${gallery.length ? `<section class="p-block"><h2 class="p-block__title">${esc(Lang.t('pScreens'))}</h2><div class="p-gallery">${gallery.map(g => `<a class="zoom" href="${esc(g.src)}"><img src="${esc(g.src)}" alt="${esc(local(g.alt))}" loading="lazy"></a>`).join('')}</div></section>` : ''}
  <section class="p-block">
   <h2 class="p-block__title">${esc(Lang.t('pStack'))}</h2>
   <ul class="p-tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
  </section>
  <section class="p-block">
   <h2 class="p-block__title">${esc(Lang.t('pNext'))}</h2>
   <a class="p-next" href="project.html?id=${esc(next.id)}">
    ${nextImg ? `<span class="p-next__media"><img src="${esc(nextImg)}" alt="" loading="lazy"></span>` : '<span></span>'}
    <span><span class="muted p-genre">${esc(genreOf(next))}</span><span class="p-next__title" style="display:block">${esc(next.title)}</span><span>${esc(nc.short)}</span></span>
   </a>
  </section>`;
}
document.addEventListener('DOMContentLoaded', () => Lang.init(renderProject));
