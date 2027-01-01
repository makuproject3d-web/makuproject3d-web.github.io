// Français / anglais. Le site reste écrit en français ; ce fichier remplace le texte affiché par sa traduction (langue-en.js).
// Choix gardé sous « maku-langue », comme sur la page d'accueil. ?lang=en ou ?lang=fr l'emporte.
(() => {
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  const param = new URLSearchParams(location.search).get('lang');
  let l = /^fr/i.test(navigator.language || 'fr') ? 'fr' : 'en';
  try { l = localStorage.getItem('maku-langue') || l; } catch {}
  if (param === 'fr' || param === 'en') l = param;
  window.LANGUE = l;
  const choisir = v => { try { localStorage.setItem('maku-langue', v); } catch {} const u = new URL(location.href); u.searchParams.set('lang', v); try { history.replaceState(null, '', u); } catch {} if (window.changerLangue) window.changerLangue(v); else location.reload(); };

  // Bouton FR / EN
  const style = document.createElement('style');
  style.textContent = '.choix-langue{display:inline-flex;gap:2px;align-items:center}.choix-langue button{min-width:44px;min-height:44px;padding:0 8px;margin:0;font:inherit;font-weight:700;background:none;border:0;border-radius:6px;color:inherit;opacity:.72;cursor:pointer;box-shadow:none}.choix-langue button[aria-pressed=true]{opacity:1;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:3px}';
  document.head.append(style);
  const bouton = () => {
    const d = document.createElement('div'); d.className = 'choix-langue'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Langue / Language'); d.dataset.brut = '';
    for (const [v, n] of [['fr', 'Français'], ['en', 'English']]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = v.toUpperCase(); b.lang = v; b.setAttribute('aria-label', n); b.setAttribute('aria-pressed', v === l); b.onclick = () => v !== l && choisir(v); d.append(b); }
    const z = document.querySelector('[data-langue]'); if (z) z.append(d); else document.body.prepend(d);
  };
  const pret = f => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f) : f();
  pret(bouton);
  const RELEVE = window.RELEVE;              // outil de relevé des textes
  if (l !== 'en' && !RELEVE) return;
  if (!RELEVE) { document.documentElement.lang = 'en'; document.documentElement.style.visibility = 'hidden'; setTimeout(() => document.documentElement.style.visibility = '', 4000); }

  const LIGNE = new Set('A B STRONG EM I SPAN SMALL SUP SUB CODE ABBR TIME MARK U S Q CITE KBD WBR BR'.split(' '));
  const SAUT = new Set('SCRIPT STYLE TEXTAREA NOSCRIPT IFRAME CANVAS CODE KBD PRE'.split(' '));
  const ATTR = ['title', 'alt', 'aria-label', 'placeholder', 'data-l', 'label'];
  const LETTRE = /\p{L}|€/u;
  const norme = s => s.replace(/[’ʼ]/g, "'").replace(/[\s\u00a0\u202f]+/g, ' ');
  const modele = k => { const n = []; return [k.replace(/<\/?\d+\/?>|\d{1,3}(?: \d{3})+(?!\d)|\d+(?:[.,]\d+)*/g, x => x[0] === '<' ? x : (n.push(x), '{' + n.length + '}')), n]; };
  const chiffre = x => /^\d+,\d{1,2}$/.test(x) ? x.replace(',', '.') : x.replace(/ /g, ',');
  let D = {}, R = [];
  const faits = new WeakMap();
  const cherche = k => {
    if (D[k] !== undefined) return D[k];
    const [m, n] = modele(k);
    if (n.length && D[m] !== undefined) return D[m].replace(/\{(\d+)\}/g, (_, i) => chiffre(n[i - 1]));
    for (const [re, f] of R) { const x = k.match(re); if (x) return f(x, s => { const v = cherche(s); return v === undefined ? s : v; }); }
  };
  const manque = (k, ou) => { if (RELEVE && !RELEVE.has(k)) RELEVE.set(k, ou); };
  const seul = e => LIGNE.has(e.tagName) && !e.hasAttribute('data-brut') && [...e.childNodes].every(n => n.nodeType !== 1 || seul(n));

  function texteSeul(n, ou) {
    const v = n.nodeValue; if (!LETTRE.test(v) || faits.get(n) === v) return;
    const k = norme(v).trim(), r = cherche(k);
    if (r === undefined) return manque(k, ou);
    const nv = v.match(/^[\s\u00a0]*/)[0] + r + v.match(/[\s\u00a0]*$/)[0]; faits.set(n, nv); if (nv !== v) n.nodeValue = nv;
  }
  // Une phrase avec des liens ou du gras est traduite en entier : <1>…</1> garde la place de chaque élément
  function phrase(e) {
    const t = []; 
    const lire = p => [...p.childNodes].map(n => { if (n.nodeType === 3) return n.nodeValue; if (n.nodeType !== 1) return ''; t.push(n); const i = t.length; return !n.childNodes.length || !seul(n) || SAUT.has(n.tagName) ? `<${i}/>` : `<${i}>${lire(n)}</${i}>`; }).join('');
    const brut = lire(e); return [norme(brut).trim(), t, brut];
  }
  function bloc(e) {
    if (SAUT.has(e.tagName) || e.hasAttribute('data-brut') || e.isContentEditable) return;
    if (e.tagName === 'OPTION' && !e.hasAttribute('value')) e.setAttribute('value', e.textContent);
    for (const a of ATTR) { const v = e.getAttribute(a); if (v && LETTRE.test(v)) { const c = faits.get(e) || {}; if (c[a] === v) continue; const k = norme(v).trim(), r = cherche(k); if (r === undefined) manque(k, '@' + a); else { c[a] = r; faits.set(e, c); if (r !== v) e.setAttribute(a, r); } } }
    const enf = [...e.childNodes], txt = enf.filter(n => n.nodeType === 3 && LETTRE.test(n.nodeValue)), els = enf.filter(n => n.nodeType === 1);
    const ou = e.tagName.toLowerCase();
    if (txt.length && els.length && els.every(x => LIGNE.has(x.tagName)) && els.length <= 8) {
      const [k, t] = phrase(e);
      if (faits.get(txt[0]) === txt[0].nodeValue && txt.every(n => faits.get(n) === n.nodeValue)) return els.forEach(bloc);
      const r = cherche(k);
      if (r !== undefined) { poser(e, r, t); els.forEach(x => { if (!seul(x)) bloc(x); else attrs(x); }); return; }
      manque(k, ou);
    } else txt.forEach(n => texteSeul(n, ou));
    els.forEach(bloc);
  }
  const attrs = x => { for (const c of x.querySelectorAll('*')) attr1(c); attr1(x); };
  const attr1 = e => { for (const a of ATTR) { const v = e.getAttribute(a); if (v && LETTRE.test(v)) { const r = cherche(norme(v).trim()); if (r !== undefined && r !== v) { const c = faits.get(e) || {}; c[a] = r; faits.set(e, c); e.setAttribute(a, r); } } } };
  function poser(e, r, t) {
    const pile = [e], neuf = new Map([[e, []]]);
    for (const m of r.split(/(<\/?\d+\/?>)/)) {
      const b = m.match(/^<(\/?)(\d+)(\/?)>$/);
      if (!b) { if (m) { const n = document.createTextNode(m); faits.set(n, m); neuf.get(pile.at(-1)).push(n); } continue; }
      const x = t[b[2] - 1]; if (!x) continue;
      if (b[1]) { if (pile.length > 1) pile.pop(); } else { neuf.get(pile.at(-1)).push(x); if (!b[3]) { neuf.set(x, []); pile.push(x); } }
    }
    for (const [x, l] of neuf) x.replaceChildren(...l);
  }
  const titre = () => { const v = document.title, r = cherche(norme(v).trim()); if (r === undefined) manque(norme(v).trim(), 'title'); else if (r !== v) document.title = r; };
  let obs;
  const passe = l => { for (const e of l) if (e.isConnected) bloc(e); obs && obs.takeRecords(); };
  const suivre = () => { obs = new MutationObserver(ms => {
      const s = new Set();
      for (const m of ms) { let e = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!e || e.closest('script,style,[data-brut]')) continue; while (e.parentElement && LIGNE.has(e.tagName)) e = e.parentElement; s.add(e); }
      passe([...s].filter(e => { for (let p = e.parentElement; p; p = p.parentElement) if (s.has(p)) return false; return true; }));
    }); obs.observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR}); };
  const lancer = () => { const E = window.EN || {}; D = E.d || {}; R = (E.r || []).map(([a, f]) => [new RegExp(a, 'u'), f]); titre(); bloc(document.body); suivre(); document.documentElement.style.visibility = ''; };
  if (window.EN || RELEVE && !RELEVE.avecEN) return pret(lancer);
  const s = document.createElement('script'); s.src = BASE + 'langue-en.js' + (window.VERSION_LANGUE ? '?v=' + window.VERSION_LANGUE : ''); s.onload = () => pret(lancer); s.onerror = () => document.documentElement.style.visibility = ''; document.head.append(s);
})();
