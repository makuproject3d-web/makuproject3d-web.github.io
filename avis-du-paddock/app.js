// Avis du paddock : logique de la page. Les données sont dans data.js, les réglages dans config.js.
{
const $ = i => document.getElementById(i), E = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';').replace(/ (?=[:;?!»€%×])/g, '\u00a0');
const CLE = 'avis-paddock', MACH = { pc: 'PC', ps: 'PlayStation', xb: 'Xbox' };
let e = { m: 'pc', i: 'support', q: 'duo', budget: '700', marque: '', w: 'voir', e: 't27', d: '70', g: 'tout', dis: 'rallye', n: '4', lv: 'seq', vd: 'gt', vb: 'Fanatec', cg: 'tout', es: 'ps2', em: 'Fanatec' };
try { e = { ...e, ...JSON.parse(localStorage.getItem(CLE) || '{}') } } catch {}
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(e)) } catch {} };
const radios = (id, k, o) => $(id).innerHTML = Object.entries(o).map(([v, t]) => `<label><input type="radio" id="${k}-${v}" name="${k}" value="${v}" ${e[k] === v ? 'checked' : ''}><span>${t}</span></label>`).join('');
radios('q-m', 'm', MACH);
radios('q-i', 'i', { bureau: 'Un bureau', support: 'Un support', cockpit: 'Un cockpit' });
radios('q-q', 'q', { duo: 'Les deux', p: 'Le pédalier', b: 'La base' });
$('budget').innerHTML = [200, 300, 450, 600, 700, 900, 1200, 2000].map(v => `<option value="${v}">${v === 2000 ? '2 000 € et plus' : v.toLocaleString('fr-FR') + ' €'}</option>`).join('');
$('marque').innerHTML = '<option value="">Je ne sais pas</option>' + ['Fanatec', 'Logitech', 'Moza', 'SimNet', 'Simagic', 'Thrustmaster', 'Autre'].map(v => `<option>${v}</option>`).join('');
$('budget').value = e.budget; $('marque').value = e.marque;

// Note : moyenne des avis, ramenée vers 0,5 quand il y en a peu
const note = p => (p.avis.reduce((s, a) => s + a[1], 0) + .5) / (p.avis.length + 1);
const MAXNM = { bureau: 9, support: 12, cockpit: 99 };
const okB = b => b.m.includes(e.m) && b.nm <= MAXNM[e.i];
const okP = p => p.m.includes(e.m) && (!p.cockpit || e.i === 'cockpit') && (e.i !== 'bureau' || p.prix <= 230);
// Sur PC, un pédalier se branche en USB, sauf ceux marqués « lie » qui demandent une base de la même marque
const relie = (mb, p) => !mb || (e.m === 'pc' && !p.lie) || (p.via || []).includes(mb);
const relieB = (b, mp) => e.m === 'pc' || !mp || b.marque === mp || (mp === 'SimNet' && /Fanatec|Thrust/.test(b.marque));

function choisir() {
  const max = +e.budget === 2000 ? 1e9 : +e.budget, use = c => .22 * Math.min(1, c / +e.budget);
  const B = BASES.filter(okB), P = PEDALES.filter(okP);
  let l = [];
  if (e.q === 'p') l = P.filter(p => relie(e.marque, p)).map(p => ({ p, c: p.prix, s: note(p) }));
  else if (e.q === 'b') l = B.filter(b => relieB(b, e.marque)).map(b => ({ b, c: b.prix, s: note(b) }));
  else { for (const b of B) {
      for (const p of P) if (relie(b.marque, p) && (!b.pack || p.marque === b.marque)) l.push({ b, p, c: b.prix + p.prix, s: (note(b) + note(p)) / 2 });
      if (b.pack) l.push({ b, c: b.prix, s: (note(b) + .35) / 2, pack: 1 });
  } }
  l = l.filter(d => d.c <= max).map(d => ({ ...d, s: d.s + use(d.c) })).sort((a, b) => b.s - a.s || a.c - b.c);
  // Trois propositions vraiment différentes : on ne répète ni la base ni le pédalier si c'est possible
  const r = [], vu = {};
  for (const strict of [2, 1]) for (const d of l) {
    const n = (d.b && vu[d.b.id] ? 1 : 0) + (d.p && vu[d.p.id] ? 1 : 0);
    if (r.length < 3 && !r.includes(d) && n < (strict === 2 ? 1 : (d.b && d.p ? 2 : 1))) { r.push(d); if (d.b) vu[d.b.id] = 1; if (d.p) vu[d.p.id] = 1; }
  }
  return r;
}

const PLAY = '<svg viewBox="0 0 58 62" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H58L46 62H0Z" fill="#c8001d"/><path d="M17 20v22l19-11z" fill="#fff"/></svg>';
const VIS = '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 2l13 7.500v15l-13 7.500l-13-7.500v-15z" fill="currentColor"/><path d="M17 10l6 3.500v7l-6 3.500l-6-3.500v-7z" fill="var(--soft)"/></svg>';
const visse = p => p.vis ? `<div class="vis">${VIS}<div>${E(p.vis[0])}<br><a href="${E(p.vis[1])}" target="_blank" rel="noopener">Notice du fabricant</a></div></div>` : '';
const video = ([id, ch, t, lg, s]) => {
  const u = `https://www.youtube.com/watch?v=${id}${s ? '&t=' + s + 's' : ''}`, d = `${PLAY}<span><b>${E(t)}</b><small>${E(ch)}${lg === 'en' ? ', en anglais' : ''}${s ? ', à ' + Math.floor(s / 60) + ' min' : ''}</small></span>`;
  return CONFIG.lecteur ? `<div><button class="v" data-id="${id}" data-s="${s || 0}" data-t="${E(t)}">${d}</button></div>` : `<a class="v" href="${u}" target="_blank" rel="noopener">${d}</a>`;
};
const fourch = ([x, y]) => x === y ? `${x} €` : `${x} à ${y} €`;
const marqueDe = p => RECOND.find(r => r.m === (p.marque || p.b || p.nom.split(' ')[0]));
// Neuf, occasion et reconditionné côte à côte
const prix3 = p => { const o = OCC[p.nom], r = REC[p.nom], m = marqueDe(p); return `<dl class="p3"><div><dt>Neuf</dt><dd>${p.prix ? '≈ ' + p.prix + ' €' : 'À vérifier'}</dd></div><div class="oc"><dt>Occasion</dt><dd>${o ? fourch(o.o) : '<small>pas assez d\'annonces</small>'}</dd>${o && (o.q || o.n < 3) ? `<dd><small>${E([o.n === 1 ? 'une seule annonce' : o.n === 2 ? 'deux annonces' : '', o.q || ''].filter(Boolean).join(', '))}</small></dd>` : ''}</div>${r ? `<div><dt>Reconditionné</dt><dd>${r[0]} €</dd><dd><small>${E(r[1])}</small></dd></div>` : m ? `<div><dt>Reconditionné</dt><dd><a href="#occasion">${m.m === 'Simagic' ? 'Chez des revendeurs' : 'Selon arrivages'}</a></dd></div>` : ''}</dl>`; };
const compte = p => { const n = p.avis.length, k = p.avis.filter(a => a[1] === 1).length; return n === 1 ? (k ? '1 avis favorable' : '1 avis partagé') : `${k} avis favorable${k > 1 ? 's' : ''} sur ${n}`; };
const barre = p => `<div class="bar" role="img" aria-label="${compte(p)}">${p.avis.map(a => `<i class="${a[1] === 1 ? 'n1' : a[1] ? 'n5' : 'n0'}"></i>`).join('')}</div>`;
const details = (p, k) => `${prix3(p)}<p class="sub">${k === 'b' ? p.nm + ' Nm. ' : E(p.frein) + '. '}${p.m.map(m => MACH[m]).join(', ')}. ${E(p.note || '')}</p>
<ul class="avis">${p.avis.map(([s, n, t, u, d]) => { const o = SOURCES[s]; return `<li><a href="${u || o[k] || o.url}" target="_blank" rel="noopener">${E(o.nom)}</a> <span class="sub">${n === 1 ? 'recommande' : n ? 'est partagé' : 'déconseille'}, ${d || o.date}${o.en ? ', en anglais' : ''}</span><br>${E(t)}</li>` }).join('')}</ul>${visse(p)}
${p.videos.length ? `<div class="vid">${p.videos.map(video).join('')}</div>` : ''}`;
const fiche = (p, k) => `<div class="fiche"><h3>${E(p.nom)}</h3><div class="note">${barre(p)}${compte(p)}</div>${details(p, k)}</div>`;
const euro = n => '≈ ' + n.toLocaleString('fr-FR') + ' €';

function dessiner() {
  $('res').className = e.q === 'duo' ? '' : 'un';
  $('fm').hidden = e.q === 'duo' || (e.m === 'pc' && e.q === 'b');
  const r = choisir();
  $('dit').textContent = r.length ? `Pour ${MACH[e.m]}, fixé sur un ${e.i}. ${e.q === 'p' ? '' : 'La roue est à ajouter, sauf si « pack » est indiqué. '}${e.i === 'bureau' && e.q !== 'b' ? 'Sur un bureau, calez bien le pédalier contre un mur.' : ''}` : '';
  $('res').innerHTML = r.map(d => `<article class="duo"><div class="pr"><span class="big">${euro(d.c)}${(l => l.length && l.every(x => OCC[x.nom] && !OCC[x.nom].v) ? `<small>neuf, ou ${fourch([0, 1].map(i => l.reduce((s, x) => s + OCC[x.nom].o[i], 0)))} d'occasion</small>` : '<small>neuf</small>')([d.p, d.b].filter(Boolean))}</span><span>${d.pack ? 'Pack : volant et pédales compris' : d.b?.pack && d.p ? 'Pack avec volant, plus un meilleur pédalier' : d.b && d.p ? 'Base et pédalier' : d.p ? 'Pédalier' : 'Base'}</span></div><div class="deux">${d.p ? fiche(d.p, 'p') : ''}${d.b ? fiche(d.b, 'b') : ''}${d.pack ? '<div class="fiche"><h3>Pédales du pack</h3><p>Suffisantes pour commencer. C\'est la première chose à améliorer ensuite.</p></div>' : ''}</div></article>`).join('')
    || '<p class="vide">Aucun matériel de notre liste ne rentre dans ces réponses. Essayez un budget un peu plus haut, ou de ne changer que le pédalier.</p>';
}
$('f').addEventListener('submit', x => x.preventDefault());
$('f').addEventListener('change', x => { e[x.target.name || x.target.id] = x.target.value; try { localStorage.setItem(CLE, JSON.stringify(e)) } catch {} dessiner(); ecran(); });

// Écran : angle couvert et place prise, vus de dessus
const angle = (x, d) => { if (!x.r) return 2 * Math.atan(x.l / 2 / d); const f = x.l / 2 / x.r; return 2 * Math.atan2(x.r * Math.sin(f), d - x.r * (1 - Math.cos(f))); };
function ecran() {
  const x = ECRANS[e.e], d = +e.d, a = angle(x, d), tot = a * x.n, deg = Math.round(tot * 180 / Math.PI);
  const rot = (px, py, t) => [px * Math.cos(t) - py * Math.sin(t), px * Math.sin(t) + py * Math.cos(t)];
  let dalles = [];
  for (const k of x.n === 3 ? [-1, 0, 1] : [0]) { const pts = [];
    for (let i = 0; i <= 20; i++) { const u = (i / 20 - .5) * x.l; pts.push(x.r ? [x.r * Math.sin(u / x.r), -d + x.r * (1 - Math.cos(u / x.r))] : rot(u, -d, k * a)); }
    dalles.push(pts); }
  const tous = dalles.flat(), larg = Math.max(...tous.map(p => p[0])) * 2, P = l => l.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L');
  $('plan').setAttribute('aria-label', `${x.nom} à ${d} cm : ${deg} degrés couverts`);
  $('plan').innerHTML = dalles.map(p => `<path d="M0 0L${P(p)}Z" fill="#ffd400" opacity=".8"/>`).join('') + dalles.map(p => `<path d="M${P(p)}" fill="none" stroke="#fff" stroke-width="4"/>`).join('')
    + '<rect x="-22" y="10" width="44" height="34" rx="8" fill="#c4001a"/><circle r="10" fill="#fff"/><path d="M-13 -34a13 5 0 1 0 26 0a13 5 0 1 0 -26 0" fill="none" stroke="#141414" stroke-width="3"/>';
  $('dv').textContent = d;
  $('chif').innerHTML = [[deg + '°', 'de vue'], [Math.round(larg / 5) * 5 + ' cm', 'de large'], [(x.px[0] * x.px[1] / 1e6).toFixed(1).replace('.', ',') + ' M', 'de pixels à calculer']].map(c => `<div><span class="big">${c[0]}</span>${c[1]}</div>`).join('');
  const b = BESOINS[e.w];
  $('wdit').textContent = e.m === 'pc' ? b[2] : `Sur ${MACH[e.m]}, partez sur un écran ou un téléviseur 16:9 classique. L'ultra large et le triple dépendent de chaque jeu : vérifiez avant d'acheter.`;
}
radios('q-w', 'w', Object.fromEntries(Object.entries(BESOINS).map(([k, v]) => [k, v[0]])));
radios('q-e', 'e', Object.fromEntries(Object.entries(ECRANS).map(([k, v]) => [k, v.nom])));
$('dist').value = e.d;
$('ecran').addEventListener('input', x => { const t = x.target; if (!t.matches('input')) return; if (t.id === 'dist') e.d = t.value; else { e[t.name] = t.value; if (t.name === 'w') { e.e = BESOINS[t.value][1]; $('e-' + e.e).checked = true; } } try { localStorage.setItem(CLE, JSON.stringify(e)) } catch {} ecran(); });
$('eavis').innerHTML = AVIS_ECRAN.map(([n, u, d, t]) => `<li><a href="${u}" target="_blank" rel="noopener">${E(n)}</a> <span class="sub">${d}</span><br>${E(t)}</li>`).join('');
$('evid').innerHTML = VIDEOS_ECRAN.map(video).join('');

$('acc').innerHTML = `<h3>Accessoires du Fanatec ClubSport V3</h3><dl>${ACC_V3.map(([n, t]) => `<dt>${E(n)}</dt><dd>${E(t)}</dd>`).join('')}</dl><p class="liens" id="sacc"></p>`;
$('comp').innerHTML = COMPRENDRE.map(video).join('');
$('tab').innerHTML = [['Pédaliers', PEDALES, 'p'], ['Bases', BASES, 'b']].map(([t, l, k]) => `<div><h3>${t}</h3>${[...l].sort((a, b) => a.prix - b.prix).map(p => `<details><summary><b>${E(p.nom)}</b>${barre(p)}<span>${p.prix} €${OCC[p.nom] && !OCC[p.nom].v ? `<small>occ. ${fourch(OCC[p.nom].o)}</small>` : ''}</span></summary><div class="fiche">${details(p, k)}</div></details>`).join('')}</div>`).join('');
$('qui').innerHTML = Object.entries(CREATEURS).map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map(([n, u, d, p]) => `<li><a href="${E(u)}" target="_blank" rel="noopener"><b>${E(n)}</b>${p ? '<em>petite chaîne</em>' : ''}<small>${E(d)}</small></a></li>`).join('')}</ul></div>`).join('');
$('pal').innerHTML = PALIERS.map(([t, a, b, c, d]) => `<div class="pal"><h3>${t}</h3><div>Neuf<span class="big">${a}</span><span>${E(b)}</span></div><div>Occasion<span class="big">${c}</span><span>${E(d)}</span></div></div>`).join('');
$('reco').innerHTML = RECOND.map(r => `<div class="fiche"><h3>${E(r.m)}</h3><p><b>${E(r.t)}</b></p><p>${E(r.x)}</p>${r.ex ? `<p>${E(r.ex)}</p>` : ''}<p class="liens">${r.l.map(([t, u]) => `<a href="${E(u)}" target="_blank" rel="noopener">${E(t)}</a>`).join('')}</p></div>`).join('');
$('olist').innerHTML = OCCASION.map(o => { const w = n => n / 6 + '%', [a, b] = o.occ || [];
  return `<div class="o"><h3>${E(o.nom)}</h3><div class="prix" role="img" aria-label="occasion ${o.occ ? a + ' à ' + b + ' euros' : 'sans prix relevé'}, neuf ${o.neuf ? o.neuf + ' euros' : 'plus vendu'}">${o.occ ? `<i style="left:${w(a)};width:${w(b - a)}"></i>` : ''}${o.neuf ? `<u style="left:${w(o.neuf)}"></u>` : ''}</div>
<p><b>${o.occ ? `${a} à ${b} €${o.pack ? ' le lot' : ''}` : 'Pas de prix relevé seul'}</b>, ${o.neuf ? 'neuf environ ' + o.neuf + ' €' : 'remplacée par la V3'}. ${E(o.vrai)}</p><p>${E(o.verif)}</p>${o.src.length ? `<p class="sub">${o.src.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${E(n)}</a>`).join(', ')}</p>` : ''}</div>`; }).join('');
$('ctl').innerHTML = CONTROLES.map(t => `<li>${E(t)}</li>`).join('');
$('elist').innerHTML = EXTREMES.map(x => `<article><h3 style="font-size:34px">${E(x.nom)}</h3><p>${E(x.t)}</p>${x.lien ? `<a class="l" href="${x.lien[1]}" target="_blank" rel="noopener">${E(x.lien[0])}</a>` : ''}${x.v ? video(x.v) : ''}</article>`).join('');
$('mail').textContent = CONFIG.contact;
$('haut').innerHTML = (CONFIG.projets ? `<a class="pro" href="${E(CONFIG.projets)}">Tous mes projets</a>` : '') + (CONFIG.don ? `<a class="btn" href="${E(CONFIG.don)}" target="_blank" rel="noopener">Faire un don</a>` : '');
$('don').innerHTML = `<p>L'outil est gratuit et le restera.${CONFIG.depot ? ` <a href="${E(CONFIG.depot)}" target="_blank" rel="noopener">Son code est public</a>.` : ''} ${CONFIG.don ? 'Un don aide à le tenir à jour. Il ne change aucun avis ni aucun classement.' : ''}</p>` + (CONFIG.don ? `<a class="btn" href="${E(CONFIG.don)}" target="_blank" rel="noopener">Faire un don</a>` : '');

// Lecteur YouTube officiel, affiché seulement après un clic. La lecture reste à lancer par le visiteur.
document.addEventListener('click', x => { const b = x.target.closest('button.v'); if (!b) return;
  const { id, s, t } = b.dataset, box = b.parentNode; box.className = 'lec';
  box.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?start=${s}" title="${E(t)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><p><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Ouvrir sur YouTube pour s'abonner ou commenter</a></p>`;
});

// VR
radios('q-g', 'g', { tout: 'Tout', c: 'Circuit', r: 'Rallye', d: 'Drift et libre' });
const QUAL = ['Pas de VR', 'À éviter ou en chantier', 'Bonne VR', 'Excellente VR'];
const src = l => 'Sources : ' + l.map(([n, u]) => `<a href="${E(u)}" target="_blank" rel="noopener">${E(n)}</a>`).join('');
function vr() { $('jeux').innerHTML = JEUX.filter(j => e.g === 'tout' || j[1].split(' ').includes(e.g)).sort((a, b) => b[2] - a[2]).map(([n, , q, ou, t]) => `<article class="jeu"><span class="et q${q}">${QUAL[q]}</span><h3>${E(n)}</h3><p>${E(t)}</p>${ou && q ? `<p class="ou">Où l'acheter : ${E(ou)}</p>` : ''}</article>`).join(''); }
$('q-g').addEventListener('change', x => { e.g = x.target.value; garde(); vr(); }); $('svr').innerHTML = src(SRC_VR);

// Jeux et volants
radios('q-cg', 'cg', { tout: 'Tout', c: 'Circuit', r: 'Rallye', a: 'Arcade', d: 'Drift', u: 'Camion et engins' });
const NIV = { 3: 'Fait pour le volant', 2: 'Pris en charge', 1: 'Avec des réserves', 0: 'Prenez une manette', '-1': 'À tester' };
const plat = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function compat() { const mots = plat($('cherche').value).split(/\s+/).filter(Boolean), l = COMPAT.filter(j => (mots.length || e.cg === 'tout' || j[1].split(' ').includes(e.cg)) && mots.every(m => plat(j[0]).includes(m) || ({ c: 'circuit', r: 'rallye', a: 'arcade', d: 'drift', u: 'camion' }[j[1][0]] || '').startsWith(m))).sort((a, b) => b[2] - a[2] || a[0].localeCompare(b[0], 'fr'));
  $('cdit').textContent = l.length ? `${l.length} jeu${l.length > 1 ? 'x' : ''}. Touchez une ligne pour le détail et les sources.` : 'Ce jeu n\'est pas encore dans la liste.';
  $('cliste').innerHTML = l.map(([n, , q, t, s]) => `<details><summary><b>${E(n)}</b><span class="et n${q < 0 ? 'x' : q}">${NIV[q]}</span></summary><p>${E(t)}</p>${s ? `<p class="sub liens">${s.split(' ').map(k => `<a href="${E(SRC_JEUX[k][1])}" target="_blank" rel="noopener">${E(SRC_JEUX[k][0])}</a>`).join('')}</p>` : ''}</details>`).join(''); }
$('q-cg').addEventListener('change', x => { e.cg = x.target.value; $('cherche').value = ''; garde(); compat(); }); $('cherche').addEventListener('input', compat);
$('cdep').innerHTML = DEPART_JEU.map(t => `<li>${E(t)}</li>`).join('');

// Accueil et émulation
$('dep').innerHTML = DEPARTS.map(([t, v, s]) => `<a href="#${v}"><b>${E(t)}</b><span>${E(s)}</span></a>`).join('');
radios('q-es', 'es', Object.fromEntries(Object.entries(EMU).map(([k, v]) => [k, v.nom]))); radios('q-em', 'em', Object.fromEntries(Object.keys(EMU_MARQUE).map(k => [k, k])));
const FFB = ['Pas de retour de force', 'Retour de force partiel', 'Retour de force'], refs = s => s ? `<p class="sub liens">${s.split(' ').map(k => `<a href="${E(SRC_EMU[k][1])}" target="_blank" rel="noopener">${E(SRC_EMU[k][0])}</a>`).join('')}</p>` : '';
function emu() { const v = EMU[e.es], f = [0, 1, 3][v.f];
  $('esys').innerHTML = `<h3 style="font-size:38px">${E(v.emu)}</h3><p style="margin:12px 0"><span class="et n${f}">${FFB[v.f]}</span></p><p>${E(v.r)}</p><ol class="pas">${v.faire.map(t => `<li>${E(t)}</li>`).join('')}</ol><dl><dt>Angle du volant</dt><dd>${E(v.angle)}</dd>${v.jeux ? `<dt>Les jeux</dt><dd>${E(v.jeux)}</dd>` : ''}${v.piege ? `<dt>Le piège</dt><dd>${E(v.piege)}</dd>` : ''}</dl>${refs(v.s)}`;
  $('emar').innerHTML = `<h3>${e.em === 'Autre' ? 'Avec un autre volant' : 'Avec un volant ' + E(e.em)}</h3><ul class="points">${EMU_MARQUE[e.em].map(t => `<li>${E(t)}</li>`).join('')}</ul>${refs({ Fanatec: 'fan fan2 rb', Moza: 'rb bat', Logitech: 'rb bat', Thrustmaster: 'rb gtp', Autre: 'rb' }[e.em])}`; }
$('q-es').addEventListener('change', x => { e.es = x.target.value; garde(); emu(); }); $('q-em').addEventListener('change', x => { e.em = x.target.value; garde(); emu(); });
$('epan').innerHTML = PANNES.map(([t, l, s]) => `<details><summary><b>${E(t)}</b><span aria-hidden="true" class="plus"></span></summary><ul class="points">${l.map(x => `<li>${E(x)}</li>`).join('')}</ul>${refs(s)}</details>`).join('');

// Frein à main
radios('q-d', 'dis', Object.fromEntries(Object.entries(DISCIPLINES).map(([k, v]) => [k, v.nom])));
radios('q-lv', 'lv', Object.fromEntries(Object.entries(LEVIERS_POS).map(([k, v]) => [k, v.nom])));
// Vue de dessus : le volant en haut, le siège en bas, les leviers à droite
function dessus(d) {
  const lx = d.px, ly = d.py, h = e.lv === 'h', p = e.lv === 'pal', bas = d.a !== null && d.a < 40, hx = bas ? lx + (p ? -8 : 0) : p ? lx + 4 : lx + (h ? 92 : 74), hy = bas ? ly + 128 : ly + (p ? 0 : h ? 30 : 8), sx = bas ? hx : 250, sy = bas ? hy + 80 : 304, an = Math.atan2(sy - hy, sx - hx) * 180 / Math.PI - 90;
  const T = (x, y, t, c = '#fff', a = 'middle') => `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-size="21" font-weight="600" font-family="Barlow,sans-serif">${t}</text>`;
  $('tplan').setAttribute('aria-label', `Vu de dessus : ${p ? 'pas de levier de vitesses' : 'levier de vitesses à droite du volant'}${d.a === null ? ', pas de frein à main' : ', frein à main ' + (p ? 'à la place du levier' : 'à droite du levier, tourné vers l\'épaule du pilote')}`);
  $('tplan').innerHTML = `<g transform="translate(0 40)"><path d="M88 236C88 214 104 206 124 206H236C256 206 272 214 272 236V346C272 370 258 380 236 380H124C102 380 88 370 88 346Z" fill="#4a4d52"/><path d="M104 330H256V362C256 372 248 376 236 376H124C112 376 104 372 104 362Z" fill="#75797f"/>
  <circle cx="180" cy="268" r="34" fill="#fff"/><path d="M98 262C98 236 124 236 146 246M262 262C262 236 236 236 214 246" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round"/></g>
  <path d="M164 50H196V104H164Z" fill="#4a4d52"/><path d="M96 118Q180 104 264 118" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M118 22H242V52H118Z" fill="#4a4d52"/>
  ${p ? '' : `<path d="M${lx - 34} ${ly - 36}H${lx + 34}V${ly + 40}H${lx - 34}Z" fill="#4a4d52"/>${h ? `<path d="M${lx - 18} ${ly - 20}V${ly + 24}M${lx} ${ly - 20}V${ly + 24}M${lx + 18} ${ly - 20}V${ly + 24}M${lx - 18} ${ly + 2}H${lx + 18}" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>` : `<path d="M${lx} ${ly - 24}V${ly + 28}M${lx - 8} ${ly - 16}l8 -9 8 9M${lx - 8} ${ly + 20}l8 9 8 -9" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`}<circle cx="${lx}" cy="${ly + 2}" r="13" fill="#ffd500"/>${T(lx, ly - 48, 'Vitesses', '#ffd500')}`}
  ${d.a === null ? '' : `<path d="M${hx} ${hy}L${sx} ${sy}" stroke="#fff" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/><g transform="translate(${hx} ${hy}) rotate(${an})"><path d="M-15 -30H15V44H-15Z" fill="#75797f"/><path d="M0 26V-34" stroke="#c8001d" stroke-width="20" stroke-linecap="round"/><circle cy="-34" r="13" fill="#ff4a5f"/></g>${bas ? T(hx + 30, hy + 8, 'Frein à main', '#ff8a96', 'start') : T(hx + 18, hy + 74, 'Frein à main', '#ff8a96')}`}`;
}
function frein() { const d = DISCIPLINES[e.dis];
  const px = 232 + (d.x || 0), py = 214 + (d.y || 0), t = (d.a || 0) * Math.PI / 180, L = 104, gx = px + Math.cos(t) * L * (d.a < 40 ? 1 : .5), gy = py - Math.sin(t) * L;
  $('fplan').setAttribute('aria-label', `${d.nom} : levier ${d.lev.toLowerCase()}`);
  $('fplan').innerHTML = `<path d="M0 292H520V330H0Z" fill="#2b2d30"/><path d="M36 60C62 50 78 70 82 96L104 226C106 238 114 242 128 242H214C230 242 230 274 214 276H92C70 276 62 262 58 244L26 90C24 76 26 66 36 60Z" fill="#4a4d52"/>
  <path d="M400 66H482V122H400ZM372 86H402V102H372Z" fill="#4a4d52"/><ellipse cx="362" cy="94" rx="11" ry="66" fill="none" stroke="#fff" stroke-width="11" transform="rotate(8 362 94)"/>
  <path d="M430 122H452V292H430ZM60 276H480V292H60Z" fill="#4a4d52"/><path d="M438 270L456 206L470 210L458 270Z" fill="#4a4d52"/>
  ${d.a === null ? '<path d="M206 118L300 212M300 118L206 212" stroke="#c8001d" stroke-width="16"/>' : `<path d="M${px - 32} ${py + 8}H${px + 32}V${Math.max(py + 30, 276)}H${px - 32}Z" fill="#75797f"/><path d="M${px} ${py}L${gx} ${gy}" stroke="#ffd500" stroke-width="13" stroke-linecap="round"/><path d="M${px + (gx - px) * .5} ${py + (gy - py) * .5}L${gx} ${gy}" stroke="#c8001d" stroke-width="25" stroke-linecap="round"/>
  <path d="${d.a < 40 ? `M${gx + 24} ${gy - 8}q4 -30 -14 -52m0 0l-4 17m4 -17l15 8` : `M${gx - 22} ${gy - 20}q-26 6 -44 30m0 0l2 -17m-2 17l17 -2`}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`}`;
  dessus(d); $('bdit').innerHTML = `<h3>La boîte de vitesses</h3><p class="big" style="color:var(--red)">${E(d.boite)}</p><p style="margin-top:12px">${E(d.bpq)}</p>${d.a === null ? '' : `<h3 style="margin-top:24px">Avec un levier ${e.lv === 'pal' ? 'au volant' : LEVIERS_POS[e.lv].nom.toLowerCase()}</h3><p style="margin-top:8px">${E(LEVIERS_POS[e.lv].t)}</p>`}`;
  $('fdit').innerHTML = `<h3>Le frein à main</h3><p class="big" style="color:var(--red)">${d.besoin}</p><dl><dt>Levier</dt><dd>${E(d.lev)}</dd><dt>Position</dt><dd>${E(d.place)}</dd><dt>Course</dt><dd>${E(d.course)}</dd><dt>Le geste</dt><dd>${E(d.geste)}</dd><dt>Les jeux</dt><dd>${E(d.jeux)}</dd></dl>`; }
$('q-d').addEventListener('change', x => { e.dis = x.target.value; e.lv = DISCIPLINES[e.dis].bv; $('lv-' + e.lv).checked = true; garde(); frein(); });
$('q-lv').addEventListener('change', x => { e.lv = x.target.value; garde(); frein(); });
$('rep').innerHTML = REPERES.map(t => `<li>${E(t)}</li>`).join('');

const fiches = (l, k) => l.map(p => `<div class="fiche"><h3>${E(p.nom)}</h3>${prix3(p)}<p class="sub">${E(p[k])}. ${E(p.m)}.</p><p>${E(p.t)}</p>${visse(p)}${p.v.length ? `<div class="vid">${p.v.map(video).join('')}</div>` : ''}</div>`).join('');
$('bliste').innerHTML = fiches(BOITES, 'type'); $('sbo').innerHTML = src(SRC_BOITE); $('sacc').innerHTML = src(SRC_V3);
$('fliste').innerHTML = FREINS.map(p => `<div class="fiche"><h3>${E(p.nom)}</h3>${prix3(p)}<p class="sub">${E(p.cap)}. ${E(p.m)}.</p><p>${E(p.t)}</p>${visse(p)}<div class="vid">${p.v.map(video).join('')}</div></div>`).join(''); $('sfr').innerHTML = src(SRC_FREIN);

// Volants
const FORMES = { rond: ['Rond', r => `<circle r="${r - 13}" fill="none" stroke="#fff" stroke-width="26"/><path d="M${-r + 24} -6H${r - 24}V16H18L12 ${r - 24}H-12L-18 16H${-r + 24}Z" fill="#75797f"/>`],
  papillon: ['Ouvert ou à méplat', r => `<path d="M${-r * .5} ${-r * .72}C${-r * 1.08} ${-r * .5} ${-r * 1.08} ${r * .4} ${-r * .55} ${r * .68}H${r * .55}C${r * 1.08} ${r * .4} ${r * 1.08} ${-r * .5} ${r * .5} ${-r * .72}" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="M${-r * .72} ${-r * .3}H${r * .72}V${r * .26}H${-r * .72}Z" fill="#75797f"/>`],
  formule: ['Rectangulaire', r => `<path d="M${-r + 12} ${-r * .4}V${r * .38}M${r - 12} ${-r * .4}V${r * .38}" stroke="#fff" stroke-width="28" stroke-linecap="round"/><path d="M${-r * .8} ${-r * .5}H${r * .8}V${r * .3}L${r * .55} ${r * .5}H${-r * .55}L${-r * .8} ${r * .3}Z" fill="#75797f"/>`] };
const roue = (f, d) => FORMES[f][1](d / 2) + `<g fill="#ffd500"><circle cx="-34" cy="-8" r="7"/><circle cx="34" cy="-8" r="7"/></g><circle cy="4" r="17" fill="#c8001d"/>`;
radios('q-vd', 'vd', Object.fromEntries(Object.entries(VOLANTS).map(([k, v]) => [k, v.nom]))); radios('q-vb', 'vb', Object.fromEntries(Object.keys(ATTACHES).map(k => [k, k])));
function volants() { const v = VOLANTS[e.vd], [a, b] = v.dm, m = (a + b) / 2, r = b / 2, q = ATTACHES[e.vb];
  $('vplan').setAttribute('aria-label', `Volant ${v.fn.toLowerCase()}, de ${a} à ${b} mm`);
  $('vplan').innerHTML = `<g transform="translate(0 -14)"><circle r="165" fill="none" stroke="#75797f" stroke-width="2" stroke-dasharray="4 8"/>${roue(v.f, m)}</g><path d="M${-m / 2} 196H${m / 2}M${-m / 2} 188v16M${m / 2} 188v16" stroke="#ffd500" stroke-width="3"/><text y="218" text-anchor="middle" fill="#ffd500" font-size="20" font-weight="600" font-family="Barlow,sans-serif">${a} à ${b} mm</text>`;
  $('vtxt').innerHTML = `<p class="big" style="color:var(--red)">${a} à ${b} mm</p><h3 style="margin-top:10px">${E(v.fn)}</h3><p style="margin-top:12px">${E(v.t)}</p><p class="sub" style="margin-top:14px">Dessin à l'échelle. Le cercle en pointillés fait 330 mm.</p>`;
  $('vatt').innerHTML = `<h3>${E(e.vb)} : ${E(/^[A-Z]{2}/.test(q[0]) ? q[0] : q[0].charAt(0).toLowerCase() + q[0].slice(1))}</h3><ul class="points">${q[1].map(t => `<li>${E(t)}</li>`).join('')}</ul><p class="liens" style="margin-top:12px">${src([['Le détail', q[2]]])}</p>`;
  const l = ROUES.filter(x => x.b === e.vb && x.d.split(' ').includes(e.vd)).sort((x, y) => (x.prix || 9e3) - (y.prix || 9e3));
  $('vliste').innerHTML = l.length ? l.map(x => `<div class="fiche"><svg viewBox="-180 -180 360 360" class="mini" aria-hidden="true">${roue(x.f, x.dm)}</svg><h3>${E(x.nom)}</h3>${prix3(x)}<p class="sub">${x.dm} mm, ${FORMES[x.f][0].toLowerCase()}. ${E(x.m)}.</p><p>${E(x.t)}</p>${x.v ? `<div class="vid">${video(x.v)}</div>` : ''}</div>`).join('') : `<p class="vide">Pas encore de volant vérifié pour ${E(v.nom.toLowerCase())} chez ${E(e.vb)}. Essayez une discipline proche ou une autre base.</p>`; }
$('q-vd').addEventListener('change', x => { e.vd = x.target.value; garde(); volants(); }); $('q-vb').addEventListener('change', x => { e.vb = x.target.value; garde(); volants(); });
$('veff').innerHTML = EFFET.map(t => `<li>${E(t)}</li>`).join(''); $('vocc').innerHTML = CTL_ROUE.map(t => `<li>${E(t)}</li>`).join(''); $('vcon').textContent = CONSOLE_ROUE; $('svo').innerHTML = src(SRC_VOLANT);

// Référentiel : rassemblé automatiquement à partir de tout ce qui est cité dans data.js
const HOTES = { 'superchicane.fr': 'SuperChicane', 'lesmeilleursvolants.fr': 'Sam et Flo', 'lapiloterie.com': 'La Piloterie', 'homeracing.fr': 'HomeRacing', 'boostedmedia.net': 'Boosted Media', 'simracingcockpit.gg': 'SimRacingCockpit', 'simracingsetup.com': 'SimRacingSetup', 'phildecaracing.com': 'Phildecaracing', 'simracingmanual.com': 'Sim Racing Manual', 'racingrigguide.com': 'Racing Rig Guide', 'simrace-her.com': 'Simrace-her', 'simstaff.net': 'SimStaff', 'simrev.com': 'SimRev', 'fpsitalia.it': 'FPS Italia', 'simgasm.com': 'Simgasm', 'simracing-pro.com': 'SRP', 'owl3d.com': 'Owl3D', 'thexrschool.com': 'The XR School', 'overtake.gg': 'Overtake', 'vtrax.by-latelier.com': 'V-TRAX', 'stealth-gamer.com': 'Stealth Gamer', 'simking.eu': 'SimKing', 'dealabs.com': 'Dealabs', 'simufy.com': 'Simufy', 'thefrenchsimracer.com': 'The French Simracer', 'adsimracing.ch': 'AD Simracing', 'mysimrig.nl': 'MySimRig', 'jsemracing.com': 'Jsem Racing', 'auto-pedia.fr': 'Auto-pedia', 'autos.yahoo.com': 'Yahoo Autos', 'controllertest.io': 'Controller Test', 'code-monet.github.io': 'Sim Gamer Kit', 'traxion.gg': 'Traxion', 'racinggames.gg': 'RacingGames', 'briankoponen.com': 'Brian Koponen', 'evezone.evetech.co.za': 'Evetech', 'steamdb.info': 'SteamDB', 'guide.lemansultimate.com': 'Le Mans Ultimate', 'ea.com': 'EA', 'forums.ea.com': 'EA', 'support.forza.net': 'Forza', 'ubisoft.com': 'Ubisoft', 'steamcommunity.com': 'Steam', 'store.steampowered.com': 'Steam', 'docs.beamng.com': 'BeamNG', 'forums.pcsx2.net': 'PCSX2', 'wiki.rpcs3.net': 'RPCS3', 'gtplanet.net': 'GTPlanet', 'wiki.retrobat.org': 'RetroBat', 'forums.dolphin-emu.org': 'Dolphin', 'forums.launchbox-app.com': 'LaunchBox', 'arcadesystems.co.uk': 'Arcade Systems', 'teknoparrot.com': 'TeknoParrot', 'forum.arcadecontrols.com': 'Arcade Controls', 'wiki.batocera.org': 'Batocera', 'hori.co.uk': 'Hori' };
const EDITEURS = /(^|\.)(ea|ubisoft|forza|steamcommunity|steampowered|steamdb|lemansultimate|beamng|pcsx2|rpcs3|github|retrobat|dolphin-emu|launchbox-app|gtplanet|teknoparrot|arcadecontrols|batocera|hori)\.(com|net|info|org|co\.uk)$/;
const MARQUES = /fanatec|mozaracing|gudsen|thrustmaster|logitech|simagic|shopify|simucube|asetek|heusinkveld/i;
const REF = { sites: new Map(), chaines: new Map(), marques: new Map(), editeurs: new Map() };
{ const vus = new Set(), met = (g, n, u, t, en) => { const m = REF[g]; if (!m.has(n)) m.set(n, { n, en, l: new Map() }); m.get(n).l.set(u, t); if (en) m.get(n).en = 1; };
  const lien = (u, t, en) => { if (/youtube\.com\/(results|@|channel|c\/)/.test(u)) return; const h = new URL(u).hostname.replace(/^www\./, ''); if (/youtube|youtu\.be/.test(h)) return; const mq = MARQUES.test(h); const n = mq ? (/fanatec/i.test(h) ? 'Fanatec' : /moza|gudsen/i.test(h) || /MOZA/i.test(u) ? 'Moza' : /thrust/i.test(h) ? 'Thrustmaster' : /logi/i.test(h) ? 'Logitech' : /simagic|Alpha_EVO/i.test(u) ? 'Simagic' : /heusinkveld/i.test(h) ? 'Heusinkveld' : h) : h === 'github.com' ? { RPCS3: 'RPCS3', PCSX2: 'PCSX2', trzy: 'Supermodel', Boomslangnz: 'FFB Arcade Plugin', flyinghead: 'Flycast', akitaonrails: 'Sega Racing Launcher' }[u.split('/')[3]] || h : HOTES[h] || h; met(mq ? 'marques' : EDITEURS.test(h) ? 'editeurs' : 'sites', n, u, t || (/\.pdf/i.test(u) ? 'Notice' : ''), en); };
  const voir = (o, ctx) => { if (typeof o === 'string') { if (/^https?:/.test(o)) lien(o, ctx.t, ctx.en); return; } if (!o || typeof o !== 'object' || vus.has(o)) return; vus.add(o);
    if (Array.isArray(o)) { if (/^[\w-]{11}$/.test(o[0]) && typeof o[2] === 'string' && /^(fr|en)$/.test(o[3])) { met('chaines', o[1], 'https://www.youtube.com/watch?v=' + o[0], o[2], o[3] === 'en'); return; } const t = o.find(x => typeof x === 'string' && !/^https?:/.test(x) && x.length < 80); o.forEach(x => voir(x, { t: o.length <= 3 && t ? t : ctx.t, en: ctx.en || /en anglais/.test(t || '') })); }
    else for (const v of Object.values(o)) voir(v, { t: o.nom || ctx.t, en: o.en || ctx.en }); };
  [SOURCES, BASES, PEDALES, COMPRENDRE, AVIS_ECRAN, VIDEOS_ECRAN, OCCASION, EXTREMES, FREINS, BOITES, ROUES, ATTACHES, SRC_VR, SRC_FREIN, SRC_VERINS, SRC_BOITE, SRC_VOLANT, SRC_V3, RECOND, SRC_JEUX, SRC_EMU].forEach(o => voir(o, {})); }
const nl = [...REF.sites.values(), ...REF.chaines.values(), ...REF.marques.values(), ...REF.editeurs.values()].reduce((s, x) => s + x.l.size, 0);
$('refn').textContent = `${REF.sites.size} sites, ${REF.chaines.size} chaînes YouTube et ${REF.marques.size} fabricants cités, plus les éditeurs, les émulateurs et leurs forums, soit ${nl} liens. En français et en anglais. Cette liste se met à jour toute seule à partir de ce que l'outil affiche.`;
$('ref').innerHTML = [['Les sites et leurs guides', 'sites'], ['Les chaînes YouTube', 'chaines'], ['Les fabricants, notices et fiches', 'marques'], ['Les jeux, les émulateurs et leurs forums', 'editeurs']].map(([t, k]) => `<div class="bloc"><h2>${t}</h2><div class="tab">${[...REF[k].values()].sort((a, b) => b.l.size - a.l.size || a.n.localeCompare(b.n)).map(x => `<details><summary class="r"><b>${E(x.n)}</b><span>${x.l.size} lien${x.l.size > 1 ? 's' : ''}</span></summary><ul class="reflien">${[...x.l].map(([u, t]) => `<li><a href="${E(u)}" target="_blank" rel="noopener">${E(t || new URL(u).pathname.split('/').filter(Boolean).pop()?.replace(/[-_]/g, ' ') || x.n)}</a></li>`).join('')}</ul></details>`).join('')}</div></div>`).join('');
$('mail2').textContent = CONFIG.contact;

// Démo : bandeau, et page personnelle d'un auteur avec ?qui=nom (tout ce qui est cité de lui)
if (CONFIG.demo) { $('demo').hidden = false; $('demo').textContent = 'Démo, en attente de l\'accord des auteurs cités. Merci de ne pas la partager. / Demo, awaiting the authors\' agreement. Please do not share.'; }
const cle = n => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const AUSSI = { 'simrace-her': 'sam-et-flo' }, qui = cle(new URLSearchParams(location.search).get('qui') || '');
if (qui) { const est = n => cle(n) === qui || AUSSI[cle(n)] === qui, r = [...REF.sites.values(), ...REF.chaines.values()].filter(x => est(x.n)), nom = r.find(x => cle(x.n) === qui)?.n;
  if (nom) { const en = new URLSearchParams(location.search).get('lang') === 'en', t = (a, b) => en ? b : a, cit = [];
    for (const x of [...BASES, ...PEDALES]) for (const v of x.avis || []) if (est(SOURCES[v[0]]?.nom || '')) cit.push([x.nom, v[2]]);
    for (const v of AVIS_ECRAN) if (est(v[0])) cit.push(['Écran', v[3]]);
    const vu = new Set(), mots = (o, n) => { if (typeof o === 'string') { if (o.length > 45 && !/^https?:/.test(o) && o.includes(nom) && !cit.some(c => c[1] === o)) cit.push([n, o]); } else if (o && typeof o === 'object' && !vu.has(o)) { vu.add(o); for (const v of Object.values(o)) mots(v, o.nom || n); } };
    [DISCIPLINES, FREINS, BOITES, ROUES, COMPRENDRE, OCCASION, ATTACHES].forEach(o => mots(o, ''));
    const liens = r.flatMap(x => [...x.l]);
    $('perso').innerHTML = `<h2>${t('Ce que l\'outil cite de', 'What the tool cites from')} ${E(nom)}</h2><p>${t('Voici vos citations et les liens vers vous. Pour corriger ou retirer quelque chose, écrivez à', 'Here are your citations and the links to you. To correct or remove anything, write to')} <b>${E(CONFIG.contact)}</b>.</p>`
      + (cit.length ? `<h3>${t('Les phrases qui s\'appuient sur vous', 'Sentences based on your work (the tool is in French)')}</h3>${cit.map(([n, x]) => `<blockquote>${n ? `<b>${E(n)}</b>` : ''}${E(x)}</blockquote>`).join('')}` : '')
      + `<h3>${t('Les liens vers vous', 'Links to you')}</h3><ul class="reflien">${liens.map(([u, x]) => `<li><a href="${E(u)}" target="_blank" rel="noopener">${E(x || u)}</a></li>`).join('')}</ul>`;
    $('perso').hidden = false; if (!location.hash) history.replaceState(null, '', location.search + '#sources'); } }

// Vérins
radios('q-n', 'n', { 2: 'Deux', 4: 'Quatre', 6: 'Six' });
function verins() { const v = VERINS[e.n]; $('vdit').innerHTML = `<h3>${E(v.t)}</h3><ul class="points">${VERINS[6].mv.map(m => `<li class="${v.mv.includes(m) ? '' : 'eteint'}">${E(m)}</li>`).join('')}</ul><p style="margin-top:20px"><b>${E(v.prix)}</b></p>`; }
$('q-n').addEventListener('change', x => { e.n = x.target.value; garde(); verins(); });
$('vav').innerHTML = AVANT_VERINS.map(t => `<li>${E(t)}</li>`).join(''); $('vvid').innerHTML = [EXTREMES.find(x => x.v && x.v[1] === 'Serial Driver').v, EXTREMES.find(x => x.v && x.v[1] === 'SimEvolved').v].map(video).join(''); $('sve').innerHTML = src(SRC_VERINS);

// Rubriques : le menu et le cockpit ouvrent la même chose
const VUES = { debut: 'Accueil', materiel: 'Base et pédalier', ecran: 'Écran', vr: 'VR', compat: 'Jeux', emu: 'Émulation', volants: 'Volants', frein: 'Boîte et frein à main', verins: 'Vérins', occasion: 'Occasion', cockpits: 'Cockpits fous', createurs: 'Créateurs', sources: 'Sources' };
const PIECE = { base: 'materiel', pedalier: 'materiel' }, vueDe = p => PIECE[p] || p;
$('menu').innerHTML = Object.entries(VUES).map(([k, t]) => `<a href="#${k}">${t}</a>`).join('');
document.querySelectorAll('#rig [data-v]').forEach(g => { const v = vueDe(g.dataset.v); g.setAttribute('role', 'link'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', g.dataset.v === 'base' ? 'Base' : g.dataset.v === 'pedalier' ? 'Pédalier' : VUES[v]);
  const go = () => { if (location.hash === '#' + v) aller(true); else location.hash = v; }; g.addEventListener('click', go); g.addEventListener('keydown', x => { if (x.key === 'Enter' || x.key === ' ') { x.preventDefault(); go(); } }); });
function aller(bouge) { const v = VUES[location.hash.slice(1)] ? location.hash.slice(1) : 'debut';
  document.querySelectorAll('.vue').forEach(s => s.hidden = s.id !== v);
  document.querySelectorAll('#menu a').forEach(a => { const on = a.hash === '#' + v; on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on) a.parentNode.scrollTo({ left: a.offsetLeft - 40 }); });
  document.querySelectorAll('#rig [data-v]').forEach(g => g.classList.toggle('on', vueDe(g.dataset.v) === v)); $('rig').classList.toggle('roule', v === 'verins');
  if (bouge) document.querySelector('nav').scrollIntoView(); }
addEventListener('hashchange', () => aller(true));
$('pied').textContent = 'Ce site n\'est affilié à aucun créateur ni à aucune marque.';
dessiner(); ecran(); vr(); compat(); emu(); volants(); frein(); verins(); aller(false);
}
