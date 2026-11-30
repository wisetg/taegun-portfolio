/* Image popup: any element with data-lightbox="<image path>" (or an <a class="zoom"> around an image)
   opens the picture in a dialog over the page instead of a new tab. Esc, the close button or a click
   on the backdrop closes it; focus returns to what opened it. */
(() => {
 const dlg = document.createElement('dialog');
 dlg.className = 'lightbox';
 dlg.innerHTML = '<button type="button" class="lightbox__close" aria-label="Close">×</button><img class="lightbox__img" alt="">';
 const img = dlg.querySelector('img');
 let opener = null;
 const label = () => (typeof Lang !== 'undefined' ? Lang.t('close') : 'Close');
 function open(src, alt, from) {
  opener = from || document.activeElement;
  img.src = src; img.alt = alt || '';
  dlg.querySelector('.lightbox__close').setAttribute('aria-label', label());
  if (!dlg.isConnected) document.body.appendChild(dlg);
  dlg.showModal();
  document.documentElement.classList.add('has-lightbox');
 }
 function close() { dlg.close(); }
 dlg.addEventListener('close', () => { document.documentElement.classList.remove('has-lightbox'); img.removeAttribute('src'); opener?.focus?.(); });
 dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('lightbox__close')) close(); });
 document.addEventListener('click', e => {
  const el = e.target.closest('[data-lightbox], a.zoom');
  if (!el) return;
  e.preventDefault();
  const src = el.dataset.lightbox || el.getAttribute('href');
  const key = el.dataset.lightboxAlt;
  const alt = key && typeof Lang !== 'undefined' ? Lang.t(key) : (el.querySelector('img')?.alt || '');
  open(src, alt, el);
 });
 window.Lightbox = { open, close };
})();
