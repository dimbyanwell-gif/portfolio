/* =========================================================
   Portfolio – Anwell THOMAS | JavaScript vanilla
   Sections : 1. Données  2. Rendu  3. Interface  4. Formulaire
   ========================================================= */
'use strict';
document.documentElement.classList.add('js');

/* ---------- 1. DONNÉES : voir data.js ---------- */
const TYPED_WORDS = ['informatique & web', 'bases de données', 'relation client', 'service & accueil'];

/* ---------- 2. RENDU ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const hasLink = u => u && u !== '#';

const icon = (ic, ab) => !ic ? `<span class="ico mono" aria-hidden="true">${esc(ab)}</span>`
  : ic.startsWith('http') ? `<span class="ico" aria-hidden="true"><img src="${esc(ic)}" alt="" width="30" height="30" loading="lazy"></span>`
  : `<span class="ico" aria-hidden="true"><i class="${esc(ic)} colored"></i></span>`;
const shot = p => p.image ? `<img src="${esc(p.image)}" alt="Capture d'écran du projet ${esc(p.title)}" loading="lazy" width="640" height="400">` : `<span aria-hidden="true">${esc(p.title.split(/[ –]/)[0])}</span>`;

if ($('#skills')) $('#skills').innerHTML = SKILLS.map(g => `
  <div class="skill-group reveal"><h3>${esc(g.group)}</h3>
  <ul class="skills-row">${g.items.map(([n, ic, ab]) => `<li class="card skill">${icon(ic, ab)}${esc(n)}</li>`).join('')}</ul></div>`).join('');

if ($('#projects')) $('#projects').innerHTML = PROJECTS.map(p => `
  <article class="card project reveal" data-cat="${p.cat}">
    <div class="shot">${shot(p)}</div>
    <div class="p-body">
      <span class="tag">${esc(p.label)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      <ul class="tech" aria-label="Technologies utilisées">${p.tech.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="p-actions">
        <a class="btn btn-sm" href="projet.html?p=${encodeURIComponent(p.slug)}">Voir le projet</a>
        ${hasLink(p.github) ? `<a class="link" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ''}
      </div>
    </div>
  </article>`).join('');

/* Filtre des projets */
$$('.chip').forEach(btn => btn.addEventListener('click', () => {
  $$('.chip').forEach(b => b.classList.toggle('active', b === btn));
  $$('.project').forEach(c => c.classList.toggle('hide', btn.dataset.filter !== 'all' && c.dataset.cat !== btn.dataset.filter));
}));

/* ---------- 3. INTERFACE ---------- */
// Menu hamburger
const burger = $('#burger'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Animations au défilement
const io = new IntersectionObserver((entries, o) => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

// Lien actif + ombre du header + bouton retour en haut
const links = $$('.menu a[href^="#"]:not(.btn)'), sections = links.map(a => $(a.getAttribute('href')));
const topBtn = $('#top');
const onScroll = () => {
  $('#header').classList.toggle('scrolled', scrollY > 10);
  topBtn.classList.toggle('show', scrollY > 500);
  const y = scrollY + 140;
  sections.forEach((s, i) => links[i].classList.toggle('active', s.offsetTop <= y && s.offsetTop + s.offsetHeight > y));
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// Animation de texte (machine à écrire)
const typed = $('#typed');
if (!typed) { /* page projet */ }
else if (matchMedia('(prefers-reduced-motion: reduce)').matches) { typed.textContent = TYPED_WORDS[0]; }
else {
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = TYPED_WORDS[w];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % TYPED_WORDS.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 85);
  })();
}
$('#year').textContent = new Date().getFullYear();

/* ---------- 4. FORMULAIRE (validation côté client) ---------- */
const form = $('#form') || document.createElement('form'), statusEl = $('#status') || {};
const rules = {
  name: v => v.trim().length >= 2 || 'Veuillez saisir votre nom (2 caractères minimum).',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Veuillez saisir une adresse email valide.',
  msg: v => v.trim().length >= 10 || 'Votre message doit contenir au moins 10 caractères.'
};
const check = el => {
  const r = rules[el.name](el.value), ok = r === true, f = el.closest('.field');
  f.classList.toggle('invalid', !ok); el.setAttribute('aria-invalid', !ok);
  $('.err', f).textContent = ok ? '' : r; return ok;
};
$$('input,textarea', form).forEach(el => el.addEventListener('blur', () => check(el)));
form.addEventListener('submit', e => {
  e.preventDefault(); statusEl.textContent = '';
  if (!$$('input,textarea', form).map(check).every(Boolean)) return $('.invalid input, .invalid textarea', form)?.focus();
  // Envoi via le client mail (aucun serveur requis). Remplacer par fetch() vers un service (Formspree, API PHP…) si besoin.
  const d = new FormData(form);
  location.href = `mailto:dimbyanwell@gmail.com?subject=${encodeURIComponent('Contact portfolio – ' + d.get('name'))}&body=${encodeURIComponent(d.get('msg') + '\n\n' + d.get('name') + ' – ' + d.get('email'))}`;
  statusEl.textContent = 'Merci ! Votre application de messagerie va s’ouvrir pour finaliser l’envoi.';
  form.reset();
});

/* ---------- 5. PAGE DÉTAIL D'UN PROJET (projet.html?p=slug) ---------- */
const box = $('#project');
if (box) {
  const p = PROJECTS.find(x => x.slug === new URLSearchParams(location.search).get('p'));
  if (!p) box.innerHTML = '<p>Projet introuvable. <a class="link" href="index.html#projets">Retour aux projets</a></p>';
  else {
    document.title = `${p.title} – Anwell THOMAS`;
    const sec = (t, html) => html ? `<section class="d-sec reveal"><h2>${t}</h2>${html}</section>` : '';
    box.innerHTML = `
      <a class="link" href="index.html#projets">← Tous les projets</a>
      <p class="eyebrow d-top">${esc(p.label)}</p>
      <h1>${esc(p.title)}</h1><p class="lead">${esc(p.text)}</p>
      <div class="actions">
        ${hasLink(p.github) ? `<a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">Voir le projet (GitHub)</a>` : ''}
        ${hasLink(p.report) ? `<a class="btn btn-ghost" href="${esc(p.report)}" download>Télécharger le rapport</a>` : ''}
        ${hasLink(p.demo) ? `<a class="btn btn-ghost" href="${esc(p.demo)}" target="_blank" rel="noopener">Voir en ligne</a>` : ''}
      </div>
      <div class="shot big">${shot(p)}</div>
      <div class="detail-grid">
        <div>${sec('Contexte', p.context && `<p>${esc(p.context)}</p>`)}
          ${sec('Mon rôle', p.role && `<p>${esc(p.role)}</p>`)}
          ${sec('Fonctionnalités', p.features.length && `<ul class="feat">${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>`)}
          ${sec('Aperçus', p.images.length && `<div class="gallery">${p.images.map(i => `<img src="${esc(i)}" alt="Aperçu du projet ${esc(p.title)}" loading="lazy">`).join('')}</div>`)}</div>
        <aside class="card side"><h3>Outils utilisés</h3>
          <ul class="tech">${p.tech.map(t => `<li>${esc(t)}</li>`).join('')}</ul></aside>
      </div>`;
    $$('.reveal', box).forEach(el => io.observe(el));
  }
}
