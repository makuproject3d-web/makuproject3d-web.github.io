'use strict';
const $ = i => document.getElementById(i);
const X = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Typographie française : apostrophes et espaces insécables
const t = s => X(s).replace(/'/g, '’').replace(/ ([:;?!»€%$])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/≈ /g, '≈\u00a0').replace(/(\d) (?=(jeux|fois|mètres|€|LED))/g, '$1\u00a0');
const NOM = Object.fromEntries(C.map(c => [c[0], c[1]]));
const liens = l => l.length ? '<div class="src">' + l.map(x => !x[1] ? `<span>${t(x[0])}</span>` : `<a href="${X(x[1])}" target="_blank" rel="noopener">${t(x[0])}</a>`).join('') + '</div>' : '';
const ecran = e => e === 'plat' ? '<span class="badge plat">Marche sur écran plat</span>' : '<span class="badge tube">Écran à tube obligatoire</span>';
const virg = n => n.toFixed(1).replace('.', ',');
const sans = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const cherch = s => ' ' + sans(s).replace(/[’']s(?![a-z])/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const trouve = (q, ...l) => { const k = cherch(q); return k === ' ' || l.some(x => cherch(x).includes(k.trim())) || l.some(x => sans(x).includes(sans(q.trim()))); };
const pl = (n, a, b) => n + '\u00a0' + (n > 1 ? b : a);

// Sur téléphone, chaque ligne de tableau devient une carte : les cellules portent leur titre
const titres = z => z.querySelectorAll('table').forEach(b => { const h = [...b.querySelectorAll('th')].map(x => x.textContent); b.querySelectorAll('tbody tr').forEach(r => [...r.children].forEach((c, i) => { c.dataset.l = h[i]; if (i) c.innerHTML = `<div>${c.innerHTML}</div>`; })); });

// Menu et vues
const MENU = [
  ['Accueil', 'Accueil', [['debut', 'Accueil', 'Accueil']]],
  ['Consoles d\'origine', 'Origine', [['ecrans', 'Quel écran ?', 'Écran'], ['consoles', 'Machines', 'Machines'], ['pistolets', 'Pistolets d\'origine', 'Pistolets'], ['gestes', 'Sans pistolet', 'Sans pistolet']]],
  ['Jeux', 'Jeux', [['jeux', 'Jeux notés', 'Jeux notés'], ['rails', 'Rail shooters sans pistolet', 'Rail shooters'], ['arcade', 'Bornes en photo', 'Bornes']]],
  ['Jouer aujourd\'hui', 'Moderne', [['modernes', 'Pistolets modernes', 'Pistolets'], ['emulation', 'Émulation', 'Émulation'], ['config', 'Configurer', 'Configurer'], ['borne', 'Monter sa borne', 'Borne']]],
  ['Communauté', 'Forums', [['forums', 'Forums et sites', 'Forums et sites'], ['sources', 'Sources', 'Sources']]],
];
const nomMenu = (l, c) => l === c ? t(l) : `<span class="long">${t(l)}</span><span class="court">${t(c)}</span>`;
function menu(v) {
  const cat = MENU.find(m => m[2].some(p => p[0] === v));
  $('menu').innerHTML = MENU.map(m => `<a href="#${m[2][0][0]}"${m === cat ? ` aria-current="${m[2].length > 1 ? 'true' : 'page'}"` : ''}>${nomMenu(m[0], m[1])}</a>`).join('');
  $('sous').hidden = cat[2].length < 2;
  $('sous').innerHTML = cat[2].map(p => `<a href="#${p[0]}"${p[0] === v ? ' aria-current="page"' : ''}>${nomMenu(p[1], p[2])}</a>`).join('');
}
function voir() {
  const [id, arg, but] = location.hash.slice(1).split('-'); const v = MENU.some(m => m[2].some(p => p[0] === id)) ? id : 'debut';
  document.querySelectorAll('.vue').forEach(s => s.hidden = s.id !== v);
  const ici = document.activeElement && document.activeElement.closest('nav a'); menu(v);
  if (ici) { const a = document.querySelector(`nav a[href="${ici.getAttribute('href')}"]`); if (a) a.focus({preventScroll: true}); }
  if (arg && v === 'jeux') { ETAT.jeux = {...ETAT.jeux, l: '', c: arg === 'arcade' ? '' : arg, k: arg === 'arcade' ? 'arcade' : '', p: '', i: '', a: '', b: '', q: but && J[but] ? J[but].n : '', e: '', g: ''}; filtresJeux(); }
  if (v === 'pistolets') { const k = /^i\d+$/.test(arg) ? +arg.slice(1) : GR.findIndex(x => x[2].includes(arg)); if (k >= 0) { ETAT.pistolets = {e: '', c: '' + k}; filtresPistolets(); const el = but && $('l-pistolets').querySelector(`[data-g="${but}"]`); if (el) return el.scrollIntoView(); } }
  if (arg && v === 'consoles' && NOM[arg]) { ETAT.consoles = {f: ''}; filtresConsoles(); const el = $('m-' + arg); if (el) return el.scrollIntoView(); }
  if (v === 'emulation' && arg === 'arcade') return $('cartes').scrollIntoView();
  scrollTo(0, 0);
}
const ETAT = {jeux: {q: '', c: '', e: '', g: '', o: 'note'}, consoles: {f: ''}, pistolets: {e: '', c: ''}, arcade: {m: '', q: ''}, rails: {q: '', k: '', m: '', o: 'nom'}, config: {g: 'sinden', o: 'batocera'}};

const opt = (l, v) => l.map(o => `<option value="${X(o[0])}"${o[0] === v ? ' selected' : ''}>${t(o[1])}</option>`).join('');
const sel = (id, nom, l, v) => `<label class="ch">${t(nom)}<select data-k="${id}">${opt(l, v)}</select></label>`;
function brancher(zone, etat, refaire) { $(zone).oninput = e => { const k = e.target.dataset.k; if (k) { etat()[k] = e.target.value; refaire(); } }; }

// Visionneuse 3D, chargée au premier appui
let vue = null, demande = 0;
const charge3D = () => window.Vue3D ? Promise.resolve() : new Promise((ok, non) => { const e = document.createElement('script'); e.src = 'vue3d.js'; e.onload = ok; e.onerror = () => { e.remove(); non(); }; document.head.append(e); });
async function voir3D(id) {
  const k = id[0], i = +id.slice(1), g = k === 'g' ? G[i] : M[i], f = FORME[k][i], tech = f === 'camera' ? 'kinect' : k === 'g' ? g[3] : TECH_M[i], tube = k === 'g' ? g[4] !== 'plat' : i === 9, moi = ++demande;
  $('v-nom').textContent = ''; $('v-nom').innerHTML = t(g[0]); $('v-etat').textContent = 'Chargement…'; $('v-pieces').innerHTML = ''; $('v-pose').innerHTML = t(POSE[tech]); $('v-zone').querySelectorAll('.num').forEach(e => e.remove());
  if (!$('vue').open) $('vue').showModal();
  try { await charge3D(); if (moi !== demande || !$('vue').open) return; vue = Vue3D.ouvrir($('v-zone'), {forme: f, tech, tube, fil: k === 'g' && !['ir', 'camera', 'gyro', 'capteur'].includes(tech)}); }
  catch (e) { $('v-etat').textContent = 'La 3D ne démarre pas sur cet appareil. Les explications restent valables.'; return; }
  $('v-etat').textContent = '';
  vue.parties.forEach((p, n) => { const e = document.createElement('span'); e.className = 'num'; e.textContent = n + 1; $('v-zone').append(e); vue.etiquette(p, e); $('v-pieces').insertAdjacentHTML('beforeend', `<li>${t(PIECES[p](tech))}</li>`); });
  montrer('pistolet');
}
function montrer(v) { $('v-choix').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === v)); $('v-a').hidden = v !== 'pistolet'; $('v-b').hidden = v === 'pistolet'; if (vue) vue.montrer(v); }
document.addEventListener('click', e => { if (e.target.closest('[data-pc]')) { e.preventDefault(); location.hash = 'borne'; setTimeout(() => $('pc').scrollIntoView(), 60); return; } const b = e.target.closest('[data-v]'); if (b) voir3D(b.dataset.v); });
$('v-choix').onclick = e => { const b = e.target.closest('button'); if (b) montrer(b.dataset.p); };
$('v-outils').onclick = e => { const b = e.target.closest('button'); if (b && vue) b.dataset.z ? vue.zoom(+b.dataset.z) : vue.tourner(+b.dataset.r); };
$('v-fermer').onclick = () => $('vue').close();
$('vue').onclick = e => { if (e.target === $('vue')) $('vue').close(); };
$('vue').onclose = () => { demande++; if (vue) { vue.fermer(); vue = null; } };

// Le lien jeu, pistolet, machine
const groupeP = (g, c) => { const gr = cherche(g, c); return gr[2][0] || 'i' + GR.indexOf(gr); };
const cherche = (g, c) => { const a = x => [...x[3], ...x[4], ...x[5], ...x[6]].includes(g); return (GR.find(x => x[2].includes(c) && a(x)) || GR.find(a) || [0, 0, [c]]); };
const lienP = (g, c, mot) => `<a href="#pistolets-${groupeP(g, c)}-${g}">${t(mot || NOMP[g])}</a>`;
const lienM = c => `<a href="#consoles-${c}">${t(NOM[c])}</a>`;
const lienJ = (i, c) => `<a href="#jeux-${c}-${i}">${t(J[i].n)}</a>`;
const armeJ = (j, c) => { const m = j.m[c]; let x = j.v[c], h = x;
  for (const g of m[0]) for (const mot of [NOMP[g], 'Top Shot Elite', 'Move', 'Aim', 'Blaster de Mad Catz', 'Mad Catz']) if (x.includes(mot) && (mot !== 'Top Shot Elite' || g === 'g25') && (mot !== 'Move' || g === 'g24') && (mot !== 'Aim' || g === 'g28') && (!/Mad Catz/.test(mot) || g === 'g20')) { const v = g === 'g25' && x.includes('Top Shot Elite') ? 'Top Shot Elite' : mot; h = h.replace(v, `\u0001${g}\u0002`); x = x.replace(v, ''); m.n = {...m.n, [g]: v}; break; }
  return t(h).replace(/\u0001(g\d+)\u0002/g, (_, g) => lienP(g, c, m.n[g])); };
const parArme = c => { const o = new Map(), add = (k, h) => o.set(k, [...(o.get(k) || []), h]);
  J.forEach((j, i) => { if (j.v[c]) add(j.m[c][0].join(',') || '-', lienJ(i, c)); }); Object.entries(AUTRES[c] || {}).forEach(([k, l]) => l.forEach(n => add([...o.keys()].find(x => x.split(',').sort().join() === k.split(',').sort().join()) || k, t(n))));
  return [...o].sort((x, y) => (x[0] === '-') - (y[0] === '-') || y[1].length - x[1].length); };
const nomsP = (k, c) => k === '-' ? t('À la manette, sans pistolet') : k.split(',').map(g => lienP(g, c)).join(' ou ');
const tableArme = c => { const l = parArme(c); return l.length ? `<h5>Quel pistolet pour quel jeu ?</h5><dl class="map">${l.map(([k, n]) => `<dt>${nomsP(k, c)}</dt><dd>${n.join(', ')}</dd>`).join('')}</dl>` : ''; };
const jeuxP = g => { const l = []; J.forEach((j, i) => Object.keys(j.v).forEach(c => { if (j.m[c][0].includes(g)) l.push([i, c]); })); return l; };
const listeP = g => { const l = jeuxP(g), n = new Set(l.map(x => x[0])).size; if (!n) return ''; const cs = [...new Set(l.map(x => x[1]))];
  return `<details class="jp-l"><summary>${t(n > 1 ? `Les ${n} jeux détaillés pour ce pistolet` : 'Le jeu détaillé pour ce pistolet')}</summary>${cs.map(c => `<p><b>${lienM(c)}.</b> ${l.filter(x => x[1] === c).map(x => lienJ(...x)).join(', ')}</p>`).join('')}</details>`; };

// Machines
const FAM = [...new Set(C.map(c => c[3]))];
const eq = id => { const e = EQ[id]; return e ? `<h5>S’équiper</h5><dl class="eq"><dt>L’essentiel</dt><dd>${t(e[0])}</dd><dt>À vérifier</dt><dd>${t(e[1])}</dd><dt>Rare ou cher</dt><dd>${t(e[2])}</dd><dt>Sur écran plat</dt><dd>${t(e[3])}</dd></dl>` : ''; };
const jeuxDe = id => J.filter(j => j.v[id]);
function filtresConsoles() { $('f-consoles').innerHTML = sel('f', 'Famille', [['', 'Toutes'], ...FAM.map(f => [f, f])], ETAT.consoles.f); listeConsoles(); }
function listeConsoles() {
  const l = C.filter(c => !ETAT.consoles.f || c[3] === ETAT.consoles.f).sort((a, b) => a[2] - b[2]);
  $('n-consoles').textContent = pl(l.length, 'famille de machines', 'familles de machines') + ', de la plus ancienne à la plus récente.';
  $('l-consoles').innerHTML = l.map(c => {
    const k = GR.findIndex(x => x[2].includes(c[0])), g = k < 0 ? [] : GR[k][3].map(r => G[+r.slice(1)]), n = jeuxDe(c[0]).length, li = LI[c[0]];
    return `<article class="mach" id="m-${c[0]}"><div class="an">${c[2]}<small>${ecran(c[4])}</small></div><div><h4>${t(c[1])}</h4><p>${t(c[5])}</p><dl><dt>Jeu conseillé</dt><dd>${t(c[6])}</dd>${g.length ? `<dt>${g.length > 1 ? 'Pistolets' : 'Pistolet'} d’origine</dt><dd>${g.map(x => t(x[0])).join(', ')}. <a href="#pistolets-${c[0]}">Voir les pistolets</a></dd>` : ''}</dl>
    ${n ? `<p><a href="#jeux-${c[0]}">${t(`Voir ${n > 1 ? 'les ' + n + ' jeux détaillés' : 'le jeu détaillé'}`)}</a></p>` : ''}${c[0] === 'ARC' ? '<p><a href="#jeux-arcade">Voir tous les jeux de borne</a></p>' : ''}
    ${eq(c[0])}
    ${tableArme(c[0])}
    ${li ? `<details><summary>La liste complète des jeux trouvés</summary>${li.split(/\. (?=[^;]{3,70} : )/).map(z => { const m = z.match(/^([^;]{3,70}) : (.+)$/), l = m ? m[2] : z; return `${m ? `<h5>${t(m[1])}</h5>` : ''}<ul class="col">${l.split(';').map(x => `<li>${t(x.trim())}</li>`).join('')}</ul>`; }).join('')}</details>` : ''}${liens(c[7])}</div></article>`;
  }).join('');
}

// Pistolets d'origine
const TECH = {lumiere: 'Lumière', tube: 'Balayage du tube', video: 'Balayage et câble vidéo', capteur: 'Balayage et boîtier sur la télé', ir: 'Repères infrarouges', camera: 'Caméra', gyro: 'Inclinaison'};
const credit = p => !p[3] ? `Photo : ${p[5] ? `<a href="${X(p[5])}" target="_blank" rel="noopener">${X(p[1])}</a>, avec son accord` : X(p[1])}` : `Photo : <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p[3])}" target="_blank" rel="noopener">${X(p[1])}</a>, ${BY[p[2]] ? `<a href="${BY[p[2]]}" target="_blank" rel="noopener">${p[2]}</a>` : p[2]}`;
const visuel = (k, i, nom) => { const p = PHOTO[k + i], f = FORME[k][i];
  return `<figure class="vis"><div class="cadre${p ? p[0].startsWith('m-') ? ' photo plein' : ' photo' : ''}"><img src="img/${p ? p[0] : 'forme-' + f}.webp" alt="${p ? 'Photo : ' : 'Dessin simplifié : '}${t(nom)}" loading="lazy" width="640" height="360"><button class="b3" data-v="${k + i}">Voir en 3D</button></div><figcaption>${p ? (p[4] ? t(p[4]) + '. ' : '') + t(credit(p)).replace(/&(amp|lt|gt|quot);/g, m => ({'&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"'}[m])) : 'Dessin simplifié, pas le vrai modèle'}</figcaption></figure>`; };
const lettreP = g => g[5] ? `<span class="lettre" title="Note de Video Game Critic">${g[5]}</span>` : '';
const carteP = (r, grand) => { const i = +r.slice(1), g = G[i];
  return `<article class="carte${grand ? ' princ' : ''}" data-g="${r}">${visuel('g', i, g[0])}<div><h4>${lettreP(g)}${t(g[0])}</h4><p class="sous">${g[1].map(x => t(NOM[x])).join(', ')}, ${g[2]}</p><p>${ecran(g[4])}</p><p>${t(g[8])}</p><dl><dt>Technique</dt><dd>${t(TECH[g[3]])}</dd>${g[11] ? `<dt>Indispensable</dt><dd><strong>${t(g[11])}</strong></dd>` : ''}<dt>Précision</dt><dd>${t(g[6])}</dd><dt>Occasion</dt><dd>${t(g[7])}</dd></dl><p><b>À savoir.</b> ${t(g[9])}</p>${listeP(r)}${liens(g[10])}</div></article>`; };
const lignesP = l => `<div class="tab"><table><thead><tr><th>Pistolet</th><th>Marque</th><th>Année</th><th>Particularité</th><th>Source</th></tr></thead><tbody>${l.map(i => G2[i]).map(g => `<tr>${g.slice(1, 5).map((x, k) => `<td>${!k && PHOTO2[x] ? `<img class="mini" src="img/${PHOTO2[x][0]}.webp" alt="Photo : ${t(x)}" loading="lazy">` : ''}${t(x || 'Inconnue')}${!k && PHOTO2[x] ? `<small class="cre">${PHOTO2[x][4] ? t(PHOTO2[x][4]) + '. ' : ''}${credit(PHOTO2[x])}</small>` : ''}</td>`).join('')}<td>${liensT([g[5]])}</td></tr>`).join('')}</tbody></table></div>`;
const sousP = (nom, l) => { if (!l.length) return ''; const c = l.filter(x => typeof x === 'string'), a = l.filter(x => typeof x !== 'string');
  return `<details class="sscat"><summary>${t(nom)} <span>${l.length}</span></summary>${c.length ? `<div class="grille">${c.map(x => carteP(x)).join('')}</div>` : ''}${a.length ? lignesP(a) : ''}</details>`; };
function filtresPistolets() {
  const s = ETAT.pistolets, fam = [...new Set(GR.map(g => g[1]))];
  $('f-pistolets').innerHTML = `<label class="ch">Console<select data-k="c"><option value="">Toutes</option>${fam.map(f => `<optgroup label="${t(f)}">${GR.map((g, i) => g[1] === f ? `<option value="${i}"${s.c === '' + i ? ' selected' : ''}>${t(g[0])}</option>` : '').join('')}</optgroup>`).join('')}</select></label>` + sel('e', 'Écran', [['', 'Tous'], ['tube', 'À tube'], ['plat', 'Plat']], s.e); listePistolets();
}
function listePistolets() {
  const s = ETAT.pistolets, l = GR.filter((g, i) => (s.c === '' || +s.c === i) && (!s.e || g[3].concat(g[4].filter(x => typeof x === 'string')).some(r => G[+r.slice(1)][4] === s.e)));
  $('n-pistolets').textContent = l.length ? pl(l.length, 'console ou famille', 'consoles ou familles') : 'Aucun pistolet ne correspond : élargissez un des deux choix.';
  let f = '';
  $('l-pistolets').innerHTML = l.map(g => { const h = g[1] !== f ? `<h3 class="fab">${t(f = g[1])}</h3>` : '';
    return `${h}<section class="console"><h4 class="cons">${t(g[0])}</h4>${g[7] ? `<p class="mot">${t(g[7])}</p>` : ''}${g[3].map(r => carteP(r, 1)).join('')}${g[3].length ? sousP('Conçus pour un jeu ou une série', g[4]) : g[4].some(x => typeof x === 'string') ? `<h5 class="spec">${t('Conçus pour un jeu ou une série')}</h5>` + g[4].map(r => carteP(r, 1)).join('') : sousP('Conçus pour un jeu ou une série', g[4])}${sousP('Autres modèles officiels', g[5])}${sousP(g[1] === 'Réalité virtuelle' ? 'Crosses et pistolets pour la VR' : 'Clones et autres marques', g[6])}</section>`; }).join('');
  titres($('l-pistolets')); if (s.c !== '') $('l-pistolets').querySelectorAll('details').forEach(d => d.open = true);
}

// Jeux
const moy = (j, c) => { const s = j.s.filter(x => x[1] === c && x[2] !== null); return s.length ? s.reduce((a, x) => a + x[2], 0) / s.length : null; };
const note = (j, k) => { const f = k && moy(j, k); if (f) return [f, k]; const m = moy(j, j.b); if (m !== null) return [m, j.b]; for (const c of Object.keys(j.v)) { const n = moy(j, c); if (n !== null) return [n, c]; } return null; };
const lettre = j => j.s.find(x => x[4] && x[1] === j.b) || j.s.find(x => x[4]);
const ECR = Object.fromEntries(C.map(c => [c[0], c[4]]));
const moyA = r => { const l = r[3]; return l.length ? l.reduce((s, x) => s + x[1], 0) / l.length : r[4] ? r[4][0] / 10 + .5 : null; };
const noteA = r => { const m = moyA(r); if (m === null) return `<div class="score vide">Sans note<small>en arcade</small></div>`;
  return `<div class="score${r[3].length ? '' : ' tr'}">${r[3].length ? virg(m) : `${r[4][0] / 10} à ${r[4][0] / 10 + 1}`}<small>sur 10, en arcade</small></div>`; };
const srcA = r => [...r[3].map(z => [`${z[0]}, borne : ${z[2]}`, z[3]]), ...(r[4] ? [[`Classement d'AntoPISA, borne : de ${r[4][0]} à ${r[4][0] + 10} sur 100 (en anglais)`, r[4][1]]] : []), ...(r[2] >= 0 ? [AG[r[2]][7]] : [])];
const photoA = r => { const p = PHOTO_A[r[0]]; return p ? `<figure class="borne"><img src="img/cadre/${p[0]}.webp" width="360" height="480" alt="${t('Photo de la borne ' + r[0])}" loading="lazy"><figcaption>${t(`Borne ${r[0]}.${p[4] ? ' ' + p[4] + '.' : ''}`)} ${credit(p)}</figcaption></figure>` : ''; };
const np = x => !x || x === 'Non précisé' ? '<span class="np">Non précisé</span>' : t(x);
function noteC(j, c) { const x = note(j, c); return `<div class="score${x || lettre(j) ? '' : ' vide'}">${x ? virg(x[0]) + `<small>sur 10, ${NOM[x[1]]}</small>` : lettre(j) ? lettre(j)[4] + `<small>Video Game Critic, ${NOM[lettre(j)[1]]}</small>` : 'Sans note'}</div>`; }
function duel(j, r) {
  const g = r[2] >= 0 ? AG[r[2]] : null, c = j.b || Object.keys(j.v)[0], m = moyA(r), n = note(j, c), l = lettre(j);
  const L = [['Sortie', t(r[1]), t('' + j.a)], ['Arme', np(g && (g[2] === 'Autre' ? g[3] : g[2])), t(j.v[c])], ['Recul', np(g && g[4]), t(/G-Con|Zapper|Phaser|Justifier|Menacer|Virtua Gun|Gamegun/.test(j.v[c]) ? 'Aucun' : 'Selon le pistolet')], ['Pédale', np(g && g[5]), 'Un bouton du pistolet ou de la manette'], ['Écran', g && /pied|position|pivot/i.test(g[3] + g[2]) ? 'Sans importance : l\'arme est à capteurs de position' : 'Celui de la borne', ECR[c] === 'plat' ? 'Télé à écran plat' : 'Télé à tube obligatoire'], ['Note', m === null ? 'Sans note' : r[3].length ? virg(m) + ' sur 10' : `${r[4][0] / 10} à ${r[4][0] / 10 + 1} sur 10`, n ? virg(n[0]) + ' sur 10' + (n[1] !== c ? `, ${t(NOM[n[1]])}` : '') : l ? l[4] : 'Sans note']].filter(x => x[0] !== 'Pédale' || (g && /^Oui/.test(g[5]))).filter(x => x[0] !== 'Recul' || (g && g[4] !== 'Non précisé'));
  return `<div class="duel"><table><thead><tr><th></th><th><span class="badge arc">Arcade</span> ${t(r[0])}</th><th><span class="badge con">Console</span> ${t(NOM[c])}</th></tr></thead><tbody>${L.map(x => `<tr><th>${t(x[0])}</th><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('')}</tbody></table></div>`;
}
const yt = (n, m) => `https://www.youtube.com/results?search_query=${encodeURIComponent(n + ' ' + m + ' gameplay')}`, mg = n => `https://www.mobygames.com/search/?q=${encodeURIComponent(n)}`;
const cleV = x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const video = (n, k) => VID[k + ' ' + cleV(n)] || VID[cleV(n)];
const PRIVE = /claude/.test(location.hostname);
const COUL = { NES: '#b3261e', SNES: '#5b4a9e', WII: '#00708a', WIIU: '#005f9e', SW: '#cc0018', SMS: '#7a1f2b', MD: '#23242b', MCD: '#4a4f63', SAT: '#39507a', DC: '#b84300', PS1: '#5a6068', PS2: '#1b2f9c', PS3: '#33363c', PS4: '#0063b8', PS5: '#3d5170', XB: '#2f6b12', X360: '#4d7c0f', XONE: '#0e6b0e', '3DO': '#8a5a00', CDI: '#00695c', A78: '#8b3a1a', XE: '#6b4f2a', AMI: '#a3195b', CPC: '#2e6f40', ZX: '#8c2f8c', PC: '#455a64' };
const pucC = (c, top) => `<a class="pcon${top ? ' top' : ''}" href="#consoles-${X(c)}" style="--c:${COUL[c] || '#455a64'}">${top ? '<span class="et" aria-hidden="true">★</span>' : ''}${t(NOM[c])}${top ? '<span class="vh"> : meilleure version</span>' : ''}</a>`;
const puces = (ks, b) => `<p class="pcons">${ks.map(c => pucC(c, ks.length > 1 && c === b)).join('')}</p>`;
const MACH = c => NOM[c] ? 'sur ' + NOM[c] : 'sur borne';
// Images groupées en paquets, chargés quand une fiche arrive à l'écran
const PAQ = {};
function recuPaquet(i, p) { PAQ[i] = p; document.querySelectorAll(`img[data-paq="${i}"]`).forEach(posePaquet); }
function posePaquet(m) { m.src = 'data:image/webp;base64,' + PAQ[m.dataset.paq][m.dataset.img]; m.removeAttribute('data-paq'); }
const veille = new IntersectionObserver(L => L.forEach(e => { if (!e.isIntersecting) return; veille.unobserve(e.target); const i = e.target.dataset.paq; if (i === undefined) return; if (PAQ[i]) return posePaquet(e.target); if (i in PAQ) return; PAQ[i] = 0; const c = document.createElement('script'); c.src = (typeof PAQUETS === 'string' ? PAQUETS : 'prive/jeux-') + i + '.js'; document.head.append(c); }), { rootMargin: '600px' });
new MutationObserver(() => document.querySelectorAll('img[data-paq]').forEach(m => veille.observe(m))).observe(document.body, { childList: true, subtree: true });
const vue1 = (g, alt, leg, brut) => `<figure><img ${g[4] === undefined ? `src="img/jeux/${g[0]}.webp"` : `data-paq="${g[4]}" data-img="${g[0]}"`} width="${g[2]}" height="${g[3]}" alt="${X(alt)}" loading="lazy"><figcaption>${t(leg)}${brut || ''}</figcaption></figure>`;
const SRCB = { a: 'ProgettoSnaps, d\'AntoPISA, trouvée sur Arcade Database', b: 'BMI Gaming', h: 'Highway Games', l: 'LaunchBox Games Database', p: 'PrimeTime Amusements', k: 'International Arcade Museum', r: 'PinRepair', w: 'Wikipédia', u: 'trouvée en ligne, auteur inconnu' };
const URLB = { a: 'https://adb.arcadeitalia.net', b: 'https://www.bmigaming.com', h: 'https://www.highwaygames.com', l: 'https://gamesdb.launchbox-app.com', p: 'https://primetimeamusements.com', k: 'https://www.arcade-museum.com', r: 'https://www.pinrepair.com', w: 'https://en.wikipedia.org' };
const lienB = g => { const k = g[1].toLowerCase(); if (k === 'a') return t(g[1] === 'A' ? 'affiche de l\'époque, ' : 'photo ') + `<a href="https://www.progettosnaps.net" target="_blank" rel="noopener">ProgettoSnaps (AntoPISA)</a>, ${t('trouvée sur')} <a href="${URLB.a}" target="_blank" rel="noopener">Arcade Database</a>`; return t(/[A-Z]/.test(g[1]) ? 'affiche de l\'époque, ' : 'photo ') + (URLB[k] ? `<a href="${URLB[k]}" target="_blank" rel="noopener">${t(SRCB[k])}</a>` : t(SRCB[k])); };
// Demande de retrait : ouvre un mail déjà rempli
const retrait = n => `mailto:${CONFIG.contact}?subject=${encodeURIComponent('Demande de retrait d\'image : ' + n)}&body=${encodeURIComponent('Bonjour,\n\nJe demande le retrait de l\'image suivante : ' + n + '\nJe suis (auteur, propriétaire, personne visible) : \n\nMerci.')}`;
// Lettre majuscule : aucune photo trouvée, on montre l'affiche de l'époque.
const credB = g => (/[A-Z]/.test(g[1]) ? 'affiche de l\'époque, ' : 'photo ') + SRCB[g[1].toLowerCase()];
const PASDEBOITE = ['The House of the Dead 4', 'Voyage of the Dead', 'Qubit\'s Quest'], AUTRENOM = { 'World Combat': ' sous son autre nom, Warzaid', 'Bronx': ' du jeu d\'origine, Cycle Shooting' };
function visuels(n, k, r) {
  const g = (IMG[k] || {})[n] || {}, a = !g.S && r && r.map(x => (IMG.A[x[0]] || {}).S).find(Boolean);
  const h = (g.B ? (PASDEBOITE.includes(n) ? vue1(g.B, 'Image de ' + n + ' dans la boutique en ligne', 'L\'image du jeu téléchargeable, ' + NOM[g.B[1]]) : vue1(g.B, 'Boîte de ' + n, 'La boîte, ' + NOM[g.B[1]])) : '') + (g.S ? vue1(g.S, 'Image du jeu ' + n, 'Le jeu ' + MACH(g.S[1])) : a ? vue1(a, 'Image du jeu ' + n + ' sur borne', 'Le jeu sur borne') : '');
  const b = (k === 'A' ? [n] : (r || []).map(x => x[0])).filter(x => !PHOTO_A[x] && (IMG.A[x] || {}).C).map(x => vue1(IMG.A[x].C, 'La borne ' + x, (k === 'A' ? 'La borne' : 'La borne ' + x) + (AUTRENOM[x] || '') + ', ', lienB(IMG.A[x].C))).join('');
  return [h + b ? `<div class="imgj">${h}${b}</div><p class="ret">${t('Images : © leurs propriétaires.')} <a href="${X(retrait(n))}">${t('Demander un retrait')}</a></p>` : k === 'A' && !PHOTO_A[n] && (IMG.X || []).includes(n) ? `<p class="voirj"><a href="https://www.google.com/search?udm=2&q=${encodeURIComponent(n + ' arcade cabinet')}" target="_blank" rel="noopener">${t('Chercher une photo de la borne')}</a></p>` : '', !!(g.S || a), !!g.B];
}
const lecteur = (n, v, court) => `<figure class="vid"><button type="button"${court ? ' class="court"' : ''} data-yt="${v[0]}" data-n="${X(n)}" aria-label="${X('Lire la vidéo de ' + n)}">${court ? '' : `<img src="https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" onerror="this.parentNode.classList.add('seul');this.remove()">`}<span>${t('Voir une partie')}</span></button><figcaption>${v[1] ? t('Version montrée : ' + v[1] + '.') + ' ' : ''}${v[2] ? t('Chaîne ' + v[2] + '.') + ' ' : ''}<a href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener">${t('Ouvrir sur YouTube')}</a></figcaption></figure>`;
const voirJeu = (n, m, k, r) => { const v = video(n, k), [vis, jeu, bte] = visuels(n, k, r), L = (bte || k === 'A') && jeu ? '' : `<a href="${X(mg(n))}" target="_blank" rel="noopener">${t('Boîte et captures')}</a>`, Y = v ? '' : `<a href="${X(yt(n, m))}" target="_blank" rel="noopener">${t('Chercher une vidéo du jeu')}</a>`; return `${vis}${v ? lecteur(n, v, jeu) : ''}${L + Y ? `<p class="voirj">${L}${Y}</p>` : ''}`; };
document.addEventListener('click', e => { const b = e.target.closest('[data-yt]'); if (!b) return; if (PRIVE || b.classList.contains('seul')) { window.open('https://www.youtube.com/watch?v=' + b.dataset.yt, '_blank', 'noopener'); return; } const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`; f.title = 'Vidéo de ' + b.dataset.n; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; b.closest('.vid').classList.add('lit'); b.replaceWith(f); f.focus(); });
const boite = j => { const p = PHOTO_P[j.n]; return p ? `<figure class="borne boite"><img src="img/${p[0]}.webp" alt="${t('Photo de la boîte du pack ' + j.n)}" loading="lazy"><figcaption>${t('La boîte du pack.')} ${credit(p)}</figcaption></figure>` : ''; };
// Arme d'origine de la borne : type (pour le filtre) et phrase (pour la fiche)
const ARME4 = { 'Skeet Shot': 'Fusil', 'Host Invaders': 'Pistolet', 'One Shot One Kill': 'Pistolet', 'Born to Fight': 'Arme sur pied' };
const typeB = r => r[2] >= 0 ? AG[r[2]][2] : ARME4[r[0]] || 'inconnue';
const TYPESB = [...new Set(AR.map(typeB))].filter(x => x !== 'inconnue').sort((a, b) => (a === 'Autre' || a[0] === 'F' && a.startsWith('Forme')) - (b === 'Autre' || b.startsWith('Forme')) || a.localeCompare(b, 'fr'));
const armeB = (r, seul) => { const g = r[2] >= 0 ? AG[r[2]] : null; if (!g) return ''; const d = x => x && x !== 'Non précisé'; return `<p><b>${t(seul ? 'L\'arme de la borne.' : `L'arme de la borne ${r[0]}.`)}</b> ${t(d(g[3]) ? g[3] : g[2])}${d(g[4]) ? '. ' + t('Recul : ' + g[4][0].toLowerCase() + g[4].slice(1)) : ''}.</p>`.replace(/\.\.<\/p>/, '.</p>'); };
function carteJ(j, s) {
  const ks = Object.keys(j.v).sort((a, b) => (b === j.b) - (a === j.b)), multi = ks.length > 1, rs = (j.r || []).map(i => AR[i]);
  return `<article class="jeu"><div class="notes">${noteC(j, s.c)}${rs.map(noteA).join('')}</div><div><h4>${t(j.n)}${rs.length ? ' <span class="badge arc">Arcade</span>' : ''} <span class="badge con">Console</span>${j.i ? ' <span class="badge jp">Japon seulement</span>' : ''}</h4>${puces(ks, j.b)}<p class="sous">${j.a}${rs.length ? ' sur console' : ''}, ${t(j.t.toLowerCase())}</p><p>${t(j.d)}</p>${voirJeu(j.n, NOM[j.b || ks[0]], 'J', rs)}
    <ul class="vers">${ks.map(c => `<li${multi && c === j.b ? ' class="best"' : ''}>${lienM(c)} : ${armeJ(j, c)}${ECR[c] === 'plat' ? ' <span class="badge plat">écran plat</span>' : ''}${j.m[c][1] ? `<small class="precis"><b>${t('Il faut ce modèle précis.')}</b> ${t(j.m[c][2])}</small>` : ''}</li>`).join('')}</ul>
    <p><b>${multi ? 'Notre choix.' : 'À savoir.'}</b> ${t(j.w)}</p>
    ${(j.p || []).map(p => `<p class="pack"><b>${t('En pack avec le pistolet.')}</b> ${t(p[0])}${p[2] ? ` <b>${t('Indispensable :')}</b> ${t(p[2][0].toLowerCase() + p[2].slice(1))}` : ''}</p>`).join('')}
    ${rs.map(x => armeB(x, rs.length === 1)).join('')}${boite(j)}${rs.map(photoA).join('')}${rs.length ? `<details class="cmp"${s.k === 'deux' ? ' open' : ''}><summary>${t('Comparer la borne et la console')}</summary>${rs.map(r => duel(j, r)).join('')}</details>` : ''}
    ${j.s.length || j.l.length || rs.length ? `<details><summary>${j.s.length ? t(pl(j.s.length, 'note console', 'notes console') + ' et sources') : 'Sources'}</summary>${liens([...j.s.map(z => [`${z[0]}, ${NOM[z[1]]} : ${z[4] || virg(z[2])}`, z[3]]), ...j.l, ...(j.p || []).map(p => p[1]), ...rs.flatMap(srcA)])}</details>` : ''}</div></article>`;
}
function carteA(r) {
  const g = r[2] >= 0 ? AG[r[2]] : null, x = TXA[r[0]], src = [...srcA(r), ...(x ? x[3] : [])];
  return `<article class="jeu"><div class="notes">${noteA(r)}</div><div><h4>${t(r[0])} <span class="badge arc">Arcade</span>${x && x[2] ? ' <span class="badge jp">Japon seulement</span>' : ''}</h4><p class="sous">${t(r[1])}, ${t('borne d\'arcade')}</p>${x ? `<p>${t(x[0])}</p>${x[1] ? `<p><b>À savoir.</b> ${t(x[1])}</p>` : ''}` : ''}
    ${g ? `<dl class="fa"><dt>Arme</dt><dd>${g[2] === 'Autre' ? np(g[3]) : t(g[2])}</dd>${g[2] === 'Autre' ? '' : `<dt>Détail</dt><dd>${np(g[3])}</dd>`}<dt>Recul</dt><dd>${np(g[4])}</dd><dt>Pédale</dt><dd>${np(g[5])}</dd><dt>Joueurs</dt><dd>${np(g[6])}</dd></dl>` : x && x[4] ? `<dl class="fa"><dt>Arme</dt><dd>${t(x[4])}</dd></dl>` : `<p class="np">${t('Arme de la borne : pas encore de source fiable.')}</p>`}${voirJeu(r[0], 'arcade', 'A')}${photoA(r)}
    ${src.length ? `<details><summary>Sources</summary>${liens(src)}</details>` : ''}</div></article>`;
}
const LIEES = new Set(J.flatMap(j => j.r || []));
let plafond = 40;
function filtresJeux() {
  const s = ETAT.jeux, ids = C.filter(c => jeuxDe(c[0]).length);
  $('f-jeux').innerHTML = `<label class="ch">Titre<input type="search" data-k="q" value="${X(s.q)}"></label>` + sel('k', 'Version', [['', 'Console et arcade'], ['console', 'Sur console'], ['arcade', 'Sur borne d\'arcade'], ['deux', 'Les deux, à comparer']], s.k || '') + sel('c', 'Machine', [['', 'Toutes'], ...ids.map(c => [c[0], c[1]])], s.c) + sel('e', 'Écran', [['', 'Tous'], ['tube', 'J\'ai un écran à tube'], ['plat', 'J\'ai un écran plat']], s.e) + sel('g', 'Genre', [['', 'Tous'], ...[...new Set(J.map(j => j.t))].map(x => [x, x])], s.g) + sel('a', 'Pistolet de console', [['', 'Tous'], ...Object.keys(NOMP).filter(g => jeuxP(g).length).map(g => [g, NOMP[g] + (NOMP[g] === 'Justifier' ? g === 'g8' ? ', Super Nintendo' : ', Mega Drive' : '')]).sort((x, y) => x[1].localeCompare(y[1], 'fr'))], s.a || '') + sel('b', 'Arme de la borne', [['', 'Toutes'], ...TYPESB.map(x => [x, x === 'Autre' ? 'Une autre forme' : x]), ['inconnue', 'Pas encore connue']], s.b || '') + sel('p', 'Pack', [['', 'Tous les jeux'], ['oui', 'Vendus avec un pistolet']], s.p || '') + sel('i', 'Pays de sortie', [['', 'Tous'], ['jp', 'Japon seulement'], ['non', 'Sans les jeux japonais']], s.i || '') + sel('o', 'Trier par', [['note', 'Note'], ['nom', 'Titre'], ['an', 'Année']], s.o);
  plafond = 40; listeJeux();
}
// Une lettre, un chiffre ou un autre signe. « The House of the Dead » se trouve à T et à H.
const CLES = ['0-9', '#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], cle1 = x => { const c = sans(x)[0].toUpperCase(); return /[0-9]/.test(c) ? '0-9' : /[A-Z]/.test(c) ? c : '#'; };
const clesDe = n => [...new Set([cle1(n), cle1(n.replace(/^the /i, ''))])];
function lettresJeux(l) {
  const s = ETAT.jeux, ici = new Set(l.flatMap(x => clesDe(x.n))), nom = {'0-9': 'Un chiffre', '#': 'Un autre signe'};
  $('a-jeux').innerHTML = ['', ...CLES].map(c => `<button type="button" data-l="${c}" aria-pressed="${(s.l || '') === c}"${c && !ici.has(c) ? ' disabled' : ''}${nom[c] ? ` aria-label="${nom[c]}" title="${nom[c]}"` : ''}>${c || 'Tous'}</button>`).join('');
}
$('a-jeux').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; ETAT.jeux.l = b.dataset.l === ETAT.jeux.l ? '' : b.dataset.l; plafond = 40; listeJeux(); $('a-jeux').querySelector('[aria-pressed="true"]').focus({preventScroll: true}); };
function listeJeux() {
  const s = ETAT.jeux, q = sans(s.q.trim()), arc = s.k === 'arcade';
  const maison = J.filter(j => (!q || trouve(s.q, j.n, ...(j.r || []).map(i => AR[i][0]))) && (!s.c || j.v[s.c]) && (!s.g || j.t === s.g) && (!s.p || j.p) && (!s.a || Object.keys(j.v).some(c => j.m[c][0].includes(s.a) && (!s.c || c === s.c))) && (!s.i || (s.i === 'jp') === !!j.i) && (!s.k || s.k === 'console' || j.r) && (!s.b || (j.r || []).some(i => typeB(AR[i]) === s.b)) && (!s.e || Object.keys(j.v).some(c => ECR[c] === s.e && (!s.c || c === s.c))));
  const seules = s.c || s.e || s.g || s.p || s.a || (s.k && !arc) ? [] : AR.filter((r, i) => !LIEES.has(i) && (!s.b || typeB(r) === s.b) && (!s.i || (s.i === 'jp') === !!(TXA[r[0]] && TXA[r[0]][2])) && (!q || trouve(s.q, r[0])));
  const nc = j => { if (arc) { const l = j.r.map(i => moyA(AR[i])).filter(x => x !== null); return l.length ? Math.max(...l) : -1; } const x = note(j, s.c); return x ? x[0] : -1; };
  let l = [...maison.map(j => ({n: j.n, a: arc ? parseInt(AR[j.r[0]][1]) : j.a, v: nc(j), h: () => carteJ(j, s)})), ...seules.map(r => ({n: r[0], a: parseInt(r[1]), v: moyA(r) ?? -1, b: 1, h: () => carteA(r)}))];
  lettresJeux(l);
  if (s.l) l = l.filter(x => clesDe(x.n).includes(s.l));
  const nB = l.filter(x => x.b).length;
  l.sort(s.o === 'nom' ? (a, b) => a.n.localeCompare(b.n, 'fr') : s.o === 'an' ? (a, b) => a.a - b.a : (a, b) => b.v - a.v || a.n.localeCompare(b.n, 'fr'));
  if (q) l.sort((a, b) => (sans(b.n) === q) - (sans(a.n) === q));
  $('n-jeux').textContent = l.length ? pl(l.length, 'jeu', 'jeux') + (s.l === '#' ? ' avec un autre signe au début' : s.l === '0-9' ? ' avec un chiffre au début' : s.l ? ` à la lettre ${s.l}` : '') + (!nB || s.k || s.c || s.e || s.g || s.p ? '' : `, dont ${nB} sur borne seulement`) : 'Aucun jeu ne correspond. Retirez un filtre, ou cherchez dans la liste complète de la page Machines.';
  const aussi = q ? RS.filter(r => trouve(s.q, r[0])) : []; $('v-rails').hidden = !aussi.length; $('v-rails').innerHTML = aussi.length ? `${t(aussi.length > 1 ? 'Aussi, sans pistolet :' : 'Aussi, sans pistolet :')} ${aussi.slice(0, 6).map(r => `<b>${t(r[0])}</b>`).join(', ')}. <a href="#rails">${t('Voir les rail shooters sans pistolet')}</a>` : '';
  $('n-arme').hidden = !s.b;
  $('cabelas').hidden = (!!s.l && s.l !== 'C') || !(!q || 'cabelas'.includes(q.replace(/[^a-z]/g, '').slice(0, 7))) || !!s.p || s.k === 'arcade' || s.k === 'deux';
  $('l-jeux').innerHTML = l.slice(0, plafond).map(x => x.h()).join('') + (l.length > plafond ? `<p><button type="button" class="suite" id="suite">${t(`Afficher la suite (${l.length - plafond})`)}</button></p>` : '');
  if ($('suite')) $('suite').onclick = () => { const k = plafond; plafond += 40; listeJeux(); const e = $('l-jeux').children[k]; e.tabIndex = -1; e.focus({preventScroll: true}); };
}

// Rail shooters sans pistolet
const CODEM = Object.fromEntries(C.map(c => [c[1], c[0]])); Object.assign(CODEM, { 'NES': 'NES', 'PlayStation 4': 'PS4', 'PlayStation 5': 'PS5', 'Amiga': 'AMI' });
const pucM = n => `<span class="pcon" style="--c:${COUL[CODEM[n]] || '#455a64'}">${t(n)}</span>`;
const moyR = r => r[7].length ? r[7].reduce((s, x) => s + x[2], 0) / r[7].length : null;
function carteR(r) {
  const m = moyR(r), u = r[1] + ' ' + (r[2] ? 'arcade' : r[3][0] || '');
  return `<article class="jeu"><div class="notes"><div class="score${m === null ? ' vide' : ''}">${m === null ? 'Sans note' : virg(m) + `<small>${t('sur 10, ' + [...new Set(r[7].map(x => x[1]))].join(' et '))}</small>`}</div></div><div><h4>${t(r[0])}${r[2] ? ' <span class="badge arc">Arcade</span>' : ''}${r[3].length ? ' <span class="badge con">Console</span>' : ''}${r[9] ? ' <span class="badge jp">Japon seulement</span>' : ''}</h4>${r[3].length ? `<p class="pcons">${r[3].map(pucM).join('')}</p>` : ''}<p class="sous">${r[1]}</p><p>${t(r[5])}</p>${r[6] ? `<p><b>${t('À savoir.')}</b> ${t(r[6])}</p>` : ''}<dl class="fa"><dt>On joue avec</dt><dd>${t(r[4])}</dd></dl><p class="voirj"><a href="${X(yt(r[0], u))}" target="_blank" rel="noopener">${t('Chercher une vidéo du jeu')}</a><a href="${X(r[2] && !r[3].length ? `https://www.google.com/search?udm=2&q=${encodeURIComponent(r[0] + ' arcade cabinet')}` : mg(r[0]))}" target="_blank" rel="noopener">${t(r[2] && !r[3].length ? 'Chercher une photo de la borne' : 'Boîte et captures')}</a></p><details><summary>Sources</summary>${liens([...r[7].map(x => [`${x[0]}, ${x[1]} : ${virg(x[2])}`, x[3]]), ...r[8]])}</details></div></article>`;
}
function filtresRails() {
  const s = ETAT.rails, M_ = [...new Set(RS.flatMap(r => r[3]))].sort((x, y) => x.localeCompare(y, 'fr'));
  $('f-rails').innerHTML = `<label class="ch">Titre<input type="search" data-k="q" value="${X(s.q)}"></label>` + sel('k', 'Version', [['', 'Console et arcade'], ['console', 'Sur console ou ordinateur'], ['arcade', 'Sur borne d\'arcade']], s.k) + sel('m', 'Machine', [['', 'Toutes'], ...M_.map(x => [x, x])], s.m) + sel('o', 'Trier par', [['nom', 'Titre'], ['note', 'Note'], ['an', 'Année']], s.o);
  listeRails();
}
function listeRails() {
  const s = ETAT.rails, l = RS.filter(r => (!s.q.trim() || trouve(s.q, r[0])) && (!s.m || r[3].includes(s.m)) && (!s.k || (s.k === 'arcade' ? r[2] : r[3].length)));
  l.sort((x, y) => (s.o === 'an' ? x[1] - y[1] : s.o === 'note' ? (moyR(y) ?? -1) - (moyR(x) ?? -1) : 0) || x[0].localeCompare(y[0], 'fr'));
  $('n-rails').textContent = l.length ? pl(l.length, 'jeu', 'jeux') : 'Aucun jeu ne correspond. Retirez un filtre, ou cherchez dans la page Jeux notés.';
  $('l-rails').innerHTML = l.map(carteR).join('');
}

// Sans pistolet
$('l-gestes').innerHTML = K.map(k => `<article class="carte"><h4>${t(k[0])}</h4><p class="sous">${t(k[1])}</p><p>${t(k[2])}</p><dl><dt>À essayer</dt><dd>${t(k[3])}</dd></dl><p><b>Bien régler.</b> ${t(k[4])}</p>${liens(k[5])}</article>`).join('');

// Pistolets modernes
const DIF = ['Aucun', 'Facile', 'Moyen', 'Bricolage'];
$('t-modernes').innerHTML = `<table><thead><tr><th>Pistolet</th><th>Précision</th><th>Recul nécessaire</th><th>Prix</th><th>Installation</th><th>Pour qui</th></tr></thead><tbody>${M.map((m, i) => `<tr><td>${PHOTO['m' + i] ? `<img class="mini" src="img/${PHOTO['m' + i][0]}.webp" alt="" loading="lazy">` : ''}${t(m[0])}</td><td>${m[2] ? String(m[2]).replace('.', ',') + ' sur 5' : 'Pas de note'}</td><td>${t(m[3])}</td><td>${t(m[4])}</td><td>${DIF[m[5]]}</td><td>${t(m[6])}</td></tr>`).join('')}</tbody></table>`;
$('l-modernes').innerHTML = M.map((m, i) => `<article class="carte">${visuel('m', i, m[0])}<h4>${t(m[0])}</h4><p>${t(m[1])}</p><p><b>On aime</b></p><ul>${m[7].map(x => `<li>${t(x)}</li>`).join('')}</ul><p><b>On aime moins</b></p><ul>${m[8].map(x => `<li>${t(x)}</li>`).join('')}</ul>${liens(m[9])}</article>`).join('');
$('src-reel').innerHTML = liens([['Démonstration sur PS2, vidéo (en anglais)', 'https://www.youtube.com/watch?v=9X8FaIIbvpM']]);

// Émulation
// Logo et site officiel de chaque programme
const imgP = n => PROG[n] && PROG[n][0] ? `<img class="lg" src="img/l-${PROG[n][0]}.webp" width="320" height="160" loading="lazy" alt="Logo ${X(n)}">` : '';
const logoP = n => !PROG[n] ? '' : PROG[n][1] ? `<a class="lgl" href="${X(PROG[n][1])}" target="_blank" rel="noopener">${imgP(n)}</a>` : imgP(n);
const sites = l => l.some(x => /^(Site officiel|Le projet sur GitHub)/.test(x[0])) ? l.filter(x => !/^(Site officiel|Le projet sur GitHub)/.test(x[0])) : l;
const offP = (n, l) => (PROG[n] ? [['Site officiel de ' + n.split(',')[0], PROG[n][1]]] : []).concat(sites(l));
const progs = s => Object.keys(PROG).filter(n => new RegExp('(^|[^A-Za-z])' + n.replace(/[!]/g, '\\$&') + '(?![A-Za-z])').test(s)).sort((a, b) => s.indexOf(a) - s.indexOf(b));
const logosP = s => progs(s).map(n => `<span class="pg">${imgP(n)}${PROG[n][1] ? `<a href="${X(PROG[n][1])}" target="_blank" rel="noopener">Site officiel de ${t(n)}</a>` : `<small>${t(n)}. ${t(PROG[n][2])}</small>`}</span>`).join('');
$('l-interfaces').innerHTML = F.map(f => `<article class="carte">${logoP(f[0])}<h4>${t(f[0])}</h4><p class="sous">${t(f[2])}. ${t(f[3])}.</p><p>${t(f[1])}</p><p>${t(f[4])}</p><p><b>À savoir.</b> ${t(f[5])}</p>${liens(offP(f[0], f[6]))}</article>`).join('');
$('l-outils').innerHTML = O.map(f => `<article class="carte">${logoP(f[0])}<h4>${t(f[0])}</h4><p>${t(f[1])}</p><p><b>Prix.</b> ${t(f[2])}</p><p><b>À savoir.</b> ${t(f[3])}</p>${liens(offP(f[0], f[4]))}</article>`).join('');
$('t-emu').innerHTML = `<table><thead><tr><th>Machine</th><th>Émulateur</th><th>À deux</th><th>Le réglage</th><th>À savoir</th><th>Guide</th></tr></thead><tbody>${E.map(e => `<tr>${e.slice(0, 5).map((x, k) => `<td>${t(x)}${k === 1 ? logosP(x) : ''}</td>`).join('')}<td>${e[5].map(x => `<a href="${X(x[1])}" target="_blank" rel="noopener">${t(x[0])}</a>`).join('')}</td></tr>`).join('')}</tbody></table>`;
$('t-pc').innerHTML = `<table><thead><tr><th>Jeu</th><th>Où</th><th>Avec un pistolet</th><th>Source</th></tr></thead><tbody>${N.map(e => `<tr>${e.slice(0, 3).map(x => `<td>${t(x)}</td>`).join('')}<td>${e[3].map(x => `<a href="${X(x[1])}" target="_blank" rel="noopener">${t(x[0])}</a>`).join('')}</td></tr>`).join('')}</tbody></table>`;

// Arcade
const mini = (p, n) => `<img class="mini" src="img/${p[0]}.webp" alt="Photo : ${t(n)}" loading="lazy">`;
const vuesB = l => { const b = Object.keys(PHOTO_A).filter(n => l.split(';').some(x => x.trim() === n)); return b.length ? `<span class="minis">${b.map(n => mini(PHOTO_A[n], n)).join('')}</span>` : ''; };
$('g-bornes').innerHTML = [...Object.keys(PHOTO_A).map(n => [n, AR.find(r => r[0] === n)]).sort((x, y) => parseInt(x[1]?.[1]) - parseInt(y[1]?.[1])).map(([n, r]) => [n, r ? r[1] : '', PHOTO_A[n]])].map(([n, s, p]) => `<figure><img src="img/cadre/${p[0]}.webp" width="360" height="480" alt="${t('Photo : ' + n)}" loading="lazy"><figcaption><b>${t(n)}</b>${t(s)}<small>${p[4] ? t(p[4]) + '. ' : ''}${credit(p)}</small></figcaption></figure>`).join('');
const AUTB = AR.filter(r => !PHOTO_A[r[0]] && (IMG.A[r[0]] || {}).C).sort((x, y) => x[0].localeCompare(y[0], 'fr'));
if (AUTB.length) { const d = $('g-autres'); d.hidden = false; d.innerHTML = `<summary>${t(`Voir ${AUTB.length} autres bornes en images`)}</summary><div class="gal"></div>`; d.ontoggle = () => { const g = d.lastChild; if (d.open && !g.firstChild) g.innerHTML = AUTB.map(r => vue1(IMG.A[r[0]].C, 'Photo de la borne ' + r[0], '§').replace(/<figcaption>.*?<\/figcaption>/, () => `<figcaption><b>${t(r[0])}</b>${t(r[1])}<small>${lienB(IMG.A[r[0]].C).replace(/^./, c => c.toUpperCase())}. <a href="${X(retrait('borne ' + r[0]))}">${t('Retrait')}</a></small></figcaption>`)).join(''); }; }
function filtresArcade() { $('f-arcade').innerHTML = `<label class="ch">Votre jeu<input type="search" data-k="q"></label>` + sel('m', 'Marque', [['', 'Toutes'], ...[...new Set(A.map(a => a[0]))].map(x => [x, x])], ETAT.arcade.m); listeArcade(); }
function listeArcade() {
  const q = sans(ETAT.arcade.q.trim()), l = A.filter(a => (!ETAT.arcade.m || a[0] === ETAT.arcade.m) && (!q || trouve(ETAT.arcade.q, a[1] + ' ' + a[3])));
  $('n-arcade').textContent = l.length ? pl(l.length, 'famille de cartes', 'familles de cartes') : 'Aucune carte ne correspond. Essayez un titre plus court, en anglais.';
  $('t-arcade').innerHTML = `<table><thead><tr><th>Marque</th><th>Carte</th><th>Années</th><th>Jeux de pistolet</th><th>Programme</th><th>État</th><th>Sources</th></tr></thead><tbody>${l.map(a => `<tr>${[a[0], a[1], a[2], a[3].replace(/;/g, ','), a[4]].map((x, k) => `<td>${k === 1 && PHOTO_C[x] ? mini(PHOTO_C[x], x) : ''}${t(x)}${k === 3 ? vuesB(a[3]) : k === 4 ? logosP(x) : ''}</td>`).join('')}<td${a[5] === 'bon' ? ' class="oui"' : ''}>${t(a[5][0].toUpperCase() + a[5].slice(1))}</td><td>${a[6].map(x => `<a href="${X(x[1])}" target="_blank" rel="noopener">${t(x[0])}</a>`).join('')}</td></tr>`).join('')}</tbody></table>`; titres($('t-arcade'));
}

// Autres pistolets
const liensT = l => l.map(x => !x[1] ? t(x[0]) : `<a href="${X(x[1])}" target="_blank" rel="noopener">${t(x[0])}</a>`).join('');

// Configuration
function filtresConfig() { const s = ETAT.config; $('f-config').innerHTML = sel('g', 'Votre pistolet', Object.entries(CFG.gun).map(([k, v]) => [k, v[0]]), s.g) + sel('o', 'Votre installation', Object.entries(CFG.os).map(([k, v]) => [k, v[0]]), s.o); listeConfig(); }
const uniq = l => [...new Map(l.map(x => [x[1], x])).values()];
const tableau = (h, l) => `<table><thead><tr>${h.map(x => `<th>${t(x)}</th>`).join('')}</tr></thead><tbody>${l.map(r => `<tr>${r.map((x, i) => x || !i ? `<td data-l="${t(h[i])}">${x.html || t(x)}</td>` : '<td class="rien"></td>').join('')}</tr>`).join('')}</tbody></table>`;
function listeConfig() {
  const g = CFG.gun[ETAT.config.g], o = CFG.os[ETAT.config.o], ol = l => `<ol>${l.map(x => `<li>${t(x)}</li>`).join('')}</ol>`;
  const R = REGL[ETAT.config.g], ul = l => `<ul>${l.map(x => `<li>${t(x)}</li>`).join('')}</ul>`;
  $('l-config').innerHTML = `<div class="conseil avant"><h4>Avant tout : le test des quatre coins</h4><p>Sur le bureau, sans aucun jeu, visez les quatre coins de l’écran. Le curseur doit suivre partout, et la gâchette doit cliquer. Si ce test échoue, aucun jeu ne marchera : restez à l’étape 1.</p></div><div class="grille"><section><h4>1. Installer le pistolet</h4>${ol(g[1])}</section><section><h4>2. Le faire reconnaître</h4>${ol(o[1][ETAT.config.g])}</section><section><h4>3. Lancer un premier jeu</h4>${ol(o[2])}</section></div>
    <h3>Les bons réglages : ${t(g[0])}</h3>${ETAT.config.g === 'sinden' ? '<p>Ce sont les valeurs du logiciel Sinden pour Windows. Batocera s’en charge lui-même : n’y touchez que si la visée pose problème.</p>' : ''}<div class="tab">${tableau(['Réglage', 'Valeur', 'À savoir'], R.v)}</div>
    <div class="duo"><div><h3>Ajouter un deuxième pistolet</h3>${ul(R.d)}</div><div><h3>Le recul</h3>${ul(R.k)}</div></div>
    <h3>Ça ne marche pas ?</h3><div>${R.p.map(p => `<details><summary>${t(p[0])}</summary>${ul(p[1])}</details>`).join('')}</div>
    ${liens(uniq([...g[2], ...o[3], ...R.s.map(k => S_[k])]))}`;
}
$('l-step').innerHTML = STEP.map(s => `<details><summary>${t(s[0])}</summary><ol>${s[1].map(x => `<li>${t(x)}</li>`).join('')}</ol>${s[2] ? `<pre>${X(s[2])}</pre>` : ''}${liens(s[3])}</details>`).join('');

// Borne
const BORNE = {g: 'sinden', d: 32};
const cas = l => l.map(x => `<dt>${t(x[0])}</dt><dd>${t(x[1])}</dd>`).join('');
const met = n => n.toFixed(2).replace('.', ',').replace(/0$/, '') + '\u00a0m', cm = n => Math.round(n) + '\u00a0cm';
function face(g) {
  const pt = (x, y) => `<g><circle cx="${x}" cy="${y}" r="9" fill="var(--orange)"/><circle cx="${x}" cy="${y}" r="3" fill="#fff"/></g>`;
  const P = {losange: [[180, 26], [180, 194], [51, 110], [309, 110]], coins: [[62, 26], [298, 26], [62, 194], [298, 194]], barre: [[158, 26], [202, 26]]}[g.led] || [];
  return `<svg viewBox="0 0 360 222" role="img" aria-label="${X('Écran vu de face : ' + (P.length ? 'emplacement des repères' : 'cadre blanc du Sinden'))}"><rect x="34" y="10" width="292" height="200" rx="4" fill="var(--mur)"/><rect x="68" y="42" width="224" height="136" fill="#0a1418"/>${g.led ? '' : '<rect x="72" y="46" width="216" height="128" fill="none" stroke="#fff" stroke-width="7"/>'}<text x="180" y="115" text-anchor="middle" fill="#fff" font-size="15">${g.led ? 'Image entière' : 'Cadre blanc'}</text>${P.map(p => pt(...p)).join('')}</svg><p class="v-note">${t({losange: 'Les points orange : un groupe de LED au milieu de chaque côté.', coins: 'Les points orange : un capteur près de chaque coin.', barre: 'Les points orange : la barre, au centre et au-dessus.'}[g.led] || 'Rien à fixer : seul le cadre blanc affiché à l\'écran compte.')}</p>`;
}
function cote(m) {
  const x = 60 + Math.min(230, Math.max(58, m * 95));
  return `<svg viewBox="0 0 360 236" role="img" aria-label="${X('Vue de côté : le joueur se tient à ' + m.toFixed(2).replace('.', ',') + ' mètre de l\'écran')}"><path d="M8 212H352" stroke="var(--line)" stroke-width="3"/><path d="M14 212V40L40 34L58 60L50 118L82 128V140L60 148V212Z" fill="var(--mur)"/><path d="M58 62L51 114" stroke="var(--jaune)" stroke-width="6"/><g fill="none" stroke="var(--ink)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><circle cx="${x + 20}" cy="62" r="9" fill="var(--ink)"/><path d="M${x + 20} 86V146L${x + 10} 208M${x + 20} 146L${x + 32} 208M${x + 20} 96L${x + 2} 102"/></g><path d="M${x + 4} 98h-18v8h12v7h7z" fill="var(--orange)"/><path d="M58 24H${x}M58 18v12M${x} 18v12" stroke="var(--orange)" stroke-width="2.5"/><text x="${(58 + x) / 2}" y="14" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${met(m)}</text><rect x="${x - 6}" y="205" width="16" height="7" fill="var(--orange)"/><text x="16" y="230" font-size="13" fill="var(--mute)">La borne</text><text x="${Math.min(x - 12, 250)}" y="230" font-size="13" fill="var(--mute)">Joueur et pédale</text></svg>`;
}
function plan() {
  const d = Number(BORNE.d), g = BG[BORNE.g];
  $('vue-face').innerHTML = face(g);
  $('l-pose').innerHTML = `<div class="conseil"><h4>${t(g.n)}</h4><ul>${g.pose.map(x => `<li>${t(x)}</li>`).join('')}</ul><dl><dt>Courant</dt><dd>${t(g.elec)}</dd><dt>USB</dt><dd>${t(g.usb)}</dd><dt>Câble</dt><dd>${t(g.cab)}</dd></dl></div><p class="v-note">Vous avez un autre pistolet ? Changez-le dans le calculateur, en haut de la page.</p>${liens(g.src.map(k => S_[k]))}`;
  if (!(d >= 10 && d <= 120)) { $('recul').innerHTML = '<p>Entrez une taille entre 10 et 120 pouces.</p>'; $('vue-cote').innerHTML = ''; return; }
  const m = d * .0254, L = m * 87.16, H = m * 49.03, int = L + 3 + 2 * g.m;
  $('recul').innerHTML = `<dl class="mes"><dt>Distance entre l’écran et vous</dt><dd>${met(m * g.k)}${g.k2 ? `<small>ou ${met(m * g.k2)} avec une lentille large</small>` : ''}</dd><dt>Taille de l’image</dt><dd>${cm(L)} sur ${cm(H)}</dd><dt>Largeur à l’intérieur du meuble</dt><dd>${cm(int)}${g.m ? '<small>avec 4 cm de chaque côté pour les repères</small>' : ''}</dd><dt>Largeur du meuble</dt><dd>${cm(int + 3.6)}<small>avec deux flancs de 18 mm</small></dd></dl><p class="v-note">Calcul pour un écran 16:9, avec 3 cm pour son cadre. Mesurez le vôtre avant de couper.</p>`;
  $('vue-cote').innerHTML = cote(m * g.k);
}
$('f-borne').innerHTML = sel('g', 'Votre pistolet', Object.entries(BG).map(([k, v]) => [k, v.n]), BORNE.g) + `<label class="ch">Diagonale de l’écran, en pouces<input data-k="d" type="number" inputmode="numeric" min="10" max="120" value="32"></label>`;
brancher('f-borne', () => BORNE, plan); plan();
$('l-formes').innerHTML = FORMES.map(f => `<article class="carte"><h4>${t(f[0])}</h4><p class="sous">${t(f[4])}</p><p>${t(f[1])}</p><p><b>Pour :</b> ${t(f[2])}</p><p><b>Contre :</b> ${t(f[3])}</p></article>`).join('');
$('t-pieces').innerHTML = tableau(['Pièce', 'Ce qu\'il faut', 'Prix'], PIECES_B);
$('l-etapes').innerHTML = ETAPES.map((e, i) => `<details${i ? '' : ' open'}><summary>Étape ${i + 1}. ${t(e[0])}</summary><ul>${e[1].map(x => `<li>${t(x)}</li>`).join('')}</ul></details>`).join('');
$('l-rates').innerHTML = cas(RATES);
$('l-borne').innerHTML = [...SRC_B.map(k => S_[k]), ['Borne multijeux et multi-pistolets, par Momosantoro sur Gamoover (en français)', 'https://www.gamoover.net/Forums/index.php?topic=44206.0'], ['Un Sinden et son support imprimé sur une borne, RetroArcab (en français)', 'https://www.retroarcab.com/2024/11/decouvrez-le-pistolet-de-tir.html'], ['A-t-on besoin d\'une pédale ? Light Gun Game (en anglais)', 'https://lightgungame.com/light-gun-pedal/']].map(x => `<li><a href="${x[1]}" target="_blank" rel="noopener">${t(x[0])}</a></li>`).join('');
// Comparer les pistolets modernes
$('l-lequel').innerHTML = cas(LEQUEL);
$('t-duel').innerHTML = tableau(['Pistolet', 'À fixer autour de l\'écran', 'Image du jeu', 'Précision, Batocera', 'Distance de jeu', 'Recul quand on tire', 'Installation', 'Dans une borne'], DUELP);
$('t-avisc').innerHTML = tableau(['Source', 'Essayés par l\'auteur ?', 'En vend-il ?', 'Ce qu\'il en dit'], AVISC.map(a => [{html: `<a href="${X(S_[a[1]][1])}" target="_blank" rel="noopener">${t(a[0])}</a>`}, a[2], a[3], a[4]]));
$('t-nbj').innerHTML = tableau(['Machine', 'Programme', 'Pistolets', 'À savoir'], NBJ);
$('l-forums').innerHTML = H.map(h => `<h3>${t(h[0])}</h3><ul class="fo">${h[1].map(x => `<li><a href="${X(x[2])}" target="_blank" rel="noopener">${t(x[0])}</a><span>${t(x[1])}</span></li>`).join('')}</ul>`).join('');
const SE = [['Comment vise le Zapper, Nicole Express (en anglais)', 'https://nicole.express/2023/bang-bang-youre-dead.html'], ['Light gun, Wikipédia (en anglais)', 'https://en.wikipedia.org/wiki/Light_gun'], ['Super Scope, Wikipédia (en anglais)', 'https://en.wikipedia.org/wiki/Super_Scope'], ['GunCon, Wikipédia (en anglais)', 'https://en.wikipedia.org/wiki/GunCon']];
$('src-ecrans').innerHTML = liens(SE);

// Accueil : le conseil
const REP = {e: 'plat', c: '', b: 'moyen'};
$('quiz').innerHTML = sel('e', 'Quel écran avez-vous ?', [['plat', 'Un écran plat'], ['tube', 'Une télé à tube']], REP.e) + sel('c', 'Sur quoi jouer ?', [['', 'Conseillez-moi'], ...C.filter(c => !['PONG', 'ODY', 'TEL', 'ARC'].includes(c[0])).map(c => [c[0], c[1]])], '') + sel('b', 'Votre budget pour viser', [['petit', 'Le moins cher possible'], ['moyen', 'Jusqu\'à 170 €'], ['grand', 'Le meilleur']], REP.b);
function conseil() {
  const {e, c, b} = REP; let r = [];
  if (!c) {
    if (e === 'tube') r = b === 'petit' ? ['Une PlayStation et un G-Con 45.', 'Le pistolet se trouve autour de 30 €, et le choix de jeux est le plus large. Premier disque : Point Blank.', 'PS1'] : ['Une PlayStation 2 et un G-Con 2.', 'C\'est le pistolet le plus précis de l\'époque. La console lit aussi les jeux PS1, avec un G-Con 45 en plus. Premier disque : Time Crisis II.', 'PS2'];
    else r = b === 'petit' ? ['Une Wii et sa manette.', 'Aucun pistolet spécial à trouver, et ça marche tout de suite sur un écran plat. Premier jeu : The House of the Dead: Overkill, pour adultes, ou Link\'s Crossbow Training en famille.', 'WII'] : b === 'moyen' ? ['Un Sinden sur votre PC, ou un G\'AIM\'E sans PC.', 'Le Sinden ouvre toute l\'émulation. Le G\'AIM\'E se branche sur la télé et contient Time Crisis : plus simple, mais limité à ses jeux.', 'PC'] : ['Un GUN4IR, ou un Retro Shooter RS3 Reaper.', 'Le premier pour la précision et le bricolage, le second pour un recul de culasse sans rien monter. Les deux demandent un PC.', 'PC'];
  } else {
    const m = C.find(x => x[0] === c), g = G.filter(x => x[1].includes(c) && x[7] !== 'À éviter');
    if (m[4] === 'tube' && e === 'plat') r = [`${m[1]} : il vous faut une télé à tube.`, 'Le pistolet d\'origine ne verra rien sur un écran plat. Deux solutions : trouver un petit tube, souvent donné, ou jouer sur PC avec un pistolet moderne et l\'émulateur de cette machine.', c, 1];
    else if (c === 'PC') r = ['Un pistolet moderne en USB.', b === 'petit' ? 'Commencez avec une manette Wii et une DolphinBar, autour de 30 €. Ce n\'est pas précis, mais cela suffit pour savoir si vous aimez.' : b === 'moyen' ? 'Le Sinden est le plus simple : rien à coller sur l\'écran.' : 'Le GUN4IR est le plus précis, le RS3 Reaper a le meilleur recul.', 'PC'];
    else r = [`${m[1]} : commencez par ${m[6]}.`, (g[0] ? `Cherchez ce pistolet : ${(g.find(x => x[0] === {PS2: 'G-Con 2', XB: 'Blaster de Mad Catz', MD: 'Justifier de Konami (Mega Drive)', MCD: 'Justifier de Konami (Mega Drive)', SNES: 'Nintendo Scope (Super Scope)', PS3: 'PlayStation Move et Sharp Shooter', PS4: 'PS VR Aim'}[c]) || g.find(x => /^(A|B)/.test(x[5])) || g[0])[0]}. ` : '') + m[5], c];
  }
  $('conseil').innerHTML = `<p><b>${t(r[0])}</b></p><p>${t(r[1])}</p><p>${r[2] === 'PC' ? '<a href="#modernes">Comparer les pistolets modernes</a>' : `<a href="#consoles-${r[2]}">${t('Voir la fiche ' + NOM[r[2]])}</a>`}${r[3] ? ' · <a href="#config">Configurer l’émulation</a>' : ''}</p>`;
}
$('quiz').oninput = e => { REP[e.target.dataset.k] = e.target.value; conseil(); };
const TOT = new Set([...Object.values(LI).join(';').split(';')].map(x => sans(x.trim())));
$('chiffres').innerHTML = [[C.length, 'familles de machines', 'consoles'], [new Set(GR.flatMap(g => g.slice(3, 7).flat())).size, 'pistolets d\'origine', 'pistolets'], [J.length + AR.length - LIEES.size, 'jeux, console et arcade', 'jeux'], [M.length, 'pistolets modernes', 'modernes'], [RS.length, 'rail shooters sans pistolet', 'rails'], [AR.length, 'jeux de borne', 'jeux-arcade']].map(x => `<a href="#${x[2]}"><b>${x[0]}</b>${t(x[1])}</a>`).join('');

// Accueil : la télé. Les images changent lentement, sans flash.
const TV = {e: 'tube', g: 'lumiere', n: 0};
const puce = (z, nom, l, v) => $(z).insertAdjacentHTML('beforeend', `<div class="pcons">${l.map(o => `<label><input type="radio" name="${nom}" value="${o[0]}"${o[0] === v ? ' checked' : ''}><span>${t(o[1])}</span></label>`).join('')}</div>`);
puce('tv-ecran', 'e', [['tube', 'Télé à tube'], ['plat', 'Écran plat']], 'tube'); puce('tv-gun', 'g', [['lumiere', 'Zapper'], ['balai', 'G-Con'], ['ir', 'Infrarouge']], 'lumiere');
const canard = (c = '') => `<g class="${c}"><g transform="translate(300 150)"><path d="M-52 8C-52 -14 -30 -20 -6 -16C6 -14 14 -20 16 -30C20 -48 48 -48 50 -28L68 -22L50 -15C46 10 28 30 -4 30C-34 30 -48 22 -70 4C-64 6 -58 8 -52 8Z" fill="#ffd23f" stroke="#0d2229" stroke-width="5" stroke-linejoin="round"/><path d="M-30 0C-12 -14 8 -6 6 8C-6 20 -24 16 -30 0Z" fill="#ff6a1a" stroke="#0d2229" stroke-width="4"/><circle cx="33" cy="-29" r="4.5" fill="#0d2229"/></g></g>`;
function tele(image) {
  const tube = TV.e === 'tube';
  $('tv').innerHTML = `<svg viewBox="0 0 600 ${tube ? 440 : 400}" role="img" aria-label="Une télé avec un canard à viser"><defs><clipPath id="vit"><rect x="70" y="40" width="460" height="${tube ? 300 : 270}" rx="${tube ? 34 : 2}"/></clipPath></defs>
  ${tube ? '<path d="M66 6H534C560 6 574 20 576 46L582 366C582 392 570 404 544 404H56C30 404 18 392 18 366L24 46C26 20 40 6 66 6Z" fill="#7b4a24" stroke="#04232b" stroke-width="6"/><path d="M90 404L74 434M510 404L526 434" stroke="#04232b" stroke-width="10" stroke-linecap="round"/><rect x="54" y="24" width="492" height="332" rx="46" fill="#1a1512"/><circle cx="500" cy="380" r="9" fill="#ffd23f"/><circle cx="470" cy="380" r="9" fill="#e9dfd2"/>' : '<rect x="60" y="30" width="480" height="290" rx="6" fill="#0a0f11" stroke="#04232b" stroke-width="6"/><path d="M300 320V352M210 358H390" stroke="#04232b" stroke-width="14" stroke-linecap="round"/>'}
  ${TV.g === 'ir' ? '<g fill="#ff6a1a"><circle cx="190" cy="34" r="6"/><circle cx="410" cy="34" r="6"/></g>' : ''}
  <g clip-path="url(#vit)" class="cible" id="zone"><rect x="70" y="40" width="460" height="300" fill="#7cc7e8"/><path d="M70 280C150 240 220 270 300 262C390 252 450 280 530 256V340H70Z" fill="#3f8f4f"/>${image || canard('vole')}</g></svg>`;
}
const noir = '<rect x="70" y="40" width="460" height="300" fill="#05080a"/>', carre = (o = 1) => `<rect x="228" y="100" width="144" height="92" fill="#fff" opacity="${o}"/>`, point = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#ff6a1a" stroke-width="5"/>`;
let minut = [];
const FILM = {
  'tube-lumiere': [[noir, 'Vous tirez : l\'image devient noire. Le pistolet ne voit plus rien, c\'est normal.'], [noir + carre() + point(300, 146), 'Un carré blanc prend la place du canard. Le pistolet voit du blanc.'], [canard() + point(300, 146), 'Touché ! Noir puis blanc, au bon moment : la console sait que vous visiez la cible.']],
  'plat-lumiere': [[canard(), 'Vous tirez : la console demande du noir, mais la télé plate prépare encore l\'image.'], [noir + point(300, 146), 'Le noir arrive en retard, juste quand le pistolet attend du blanc.'], [noir + carre(.9), 'Le carré blanc s\'affiche enfin. Trop tard : raté, même en visant bien.']],
  'tube-balai': [['<path d="M70 92H530" stroke="#fff" stroke-width="5"/>', 'Un point lumineux dessine l\'image, ligne après ligne, 50 fois par seconde.'], ['<path d="M70 146H300" stroke="#fff" stroke-width="5"/>' + point(300, 146), 'Le point passe devant le canon. Le pistolet prévient la console à cet instant précis.'], [canard() + point(300, 146), 'Touché ! L\'instant donne la position exacte, au point près.']],
  'plat-balai': [[canard(), 'Le pistolet attend le passage du point lumineux.'], [canard(), 'Une télé plate allume toute l\'image d\'un coup : aucun point ne passe.'], [canard(), 'Raté. Le pistolet n\'a rien vu, et la console ignore où vous visez.']],
  'ir': [[canard(), 'La caméra du pistolet cherche les deux repères lumineux, invisibles à l\'œil nu.'], [canard() + '<path d="M190 34L300 146L410 34" fill="none" stroke="#ff6a1a" stroke-width="4" stroke-dasharray="9 8"/>', 'Leur position dans l\'image donne l\'endroit visé.'], [canard() + point(300, 146), 'Touché ! L\'écran n\'a servi à rien : cela marche sur un tube comme sur une télé plate.']],
};
function tir() {
  minut.forEach(clearTimeout); minut = []; $('tv-auto').hidden = true; $('tv-re').hidden = false;
  const f = FILM[TV.g === 'ir' ? 'ir' : TV.e + '-' + TV.g];
  f.forEach((p, i) => minut.push(setTimeout(() => { tele(p[0]); $('tv-dit').innerHTML = `<b>${i + 1}.</b> ${t(p[1])}`; }, i * 3200)));
}
function neuf() { minut.forEach(clearTimeout); minut = []; tele(); $('tv-dit').textContent = 'Touchez le canard pour tirer et lancer l’explication.'; $('tv-auto').hidden = false; $('tv-re').hidden = true; }
$('tv').onclick = e => { if (e.target.closest('#zone') && !$('tv-auto').hidden) tir(); };
$('tv-auto').onclick = () => { tir(); $('tv-re').focus(); }; $('tv-re').onclick = () => { neuf(); $('tv-auto').focus(); };
$('tv-ecran').onchange = e => { TV.e = e.target.value; neuf(); }; $('tv-gun').onchange = e => { TV.g = e.target.value; neuf(); };

// Sources
const SITES = new Map();
document.querySelectorAll('main a[target]').forEach(a => ajoute(a.textContent, a.href));
function ajoute(n, u) { if (!u) return; const h = new URL(u).hostname.replace(/^www\./, ''); if (!SITES.has(h)) SITES.set(h, new Map()); if (!SITES.get(h).has(u)) SITES.get(h).set(u, n); }
document.querySelectorAll('#borne .tab a, #borne .v-note a').forEach(x => ajoute(x.textContent, x.href));
Object.values(PHOTO).filter(p => p[3]).forEach(p => ajoute('Photo ' + p[3].replace(/\.\w+$/, '').replace(/[_-]/g, ' ') + ', ' + p[1], 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p[3])));
AR.forEach(r => r[4] && ajoute('Classement des jeux d\'arcade d\'AntoPISA (en anglais)', r[4][1])); J.forEach(j => (j.p || []).forEach(p => p[1][1] && ajoute(...p[1]))); G2.forEach(g => g[5][1] && ajoute(...g[5])); AG.forEach(a => ajoute(...a[7]));
Object.values(S_).forEach(z => ajoute(...z)); [...STEP.map(s => s[3]), ...Object.values(CFG.gun).map(g => g[2]), ...Object.values(CFG.os).map(o => o[3])].flat().forEach(z => ajoute(...z));
[[C, 7], [G, 10], [M, 9], [F, 6], [O, 4], [E, 5], [A, 6], [N, 3], [K, 5]].forEach(([l, i]) => l.forEach(x => x[i].forEach(z => ajoute(z[0], z[1]))));
Object.values(TXA).forEach(x => x[3].forEach(z => ajoute(...z))); RS.forEach(r => { r[7].forEach(z => ajoute(`${z[0]}, notes`, z[3])); r[8].forEach(z => ajoute(...z)); });
J.forEach(j => { j.s.forEach(z => ajoute(`${z[0]}, notes`, z[3])); j.l.forEach(z => ajoute(z[0], z[1])); });
const joli = (h, u, n) => h === 'en.wikipedia.org' ? decodeURIComponent(u.split('/wiki/')[1] || n).replace(/_/g, ' ') : n;
$('refn').textContent = `${[...SITES.values()].reduce((a, m) => a + m.size, 0)} pages, sur ${SITES.size} sites.`;
$('ref').innerHTML = [...SITES].sort((a, b) => a[0].localeCompare(b[0])).map(([h, m]) => `<h3>${X(h)}</h3><ul class="col">${[...m].map(([u, n]) => `<li><a href="${X(u)}" target="_blank" rel="noopener">${t(joli(h, u, n))}</a></li>`).join('')}</ul>`).join('');

// Réglages du site
if (CONFIG.demo) { $('demo').hidden = false; $('demo').textContent = 'Version de travail : le contenu est encore en cours de relecture.'; }
document.querySelectorAll('.retrait').forEach(m => m.href = retrait(m.dataset.n || 'nom de l\'image ou du jeu'));
document.querySelectorAll('.mail').forEach(m => m.textContent = CONFIG.contact);
const ext = (u, n) => `<a href="${X(u)}" target="_blank" rel="noopener">${t(n)}</a>`;
$('haut').innerHTML = (CONFIG.projets ? ext(CONFIG.projets, 'Tous nos projets') : '') + (CONFIG.don ? ext(CONFIG.don, 'Soutenir') : '');
$('res').innerHTML = CONFIG.reseaux.map(r => ext(r[1], r[0])).join(''); $('don').innerHTML = CONFIG.don ? ext(CONFIG.don, 'Offrir un café pour soutenir le projet') : '';

brancher('f-consoles', () => ETAT.consoles, listeConsoles); brancher('f-pistolets', () => ETAT.pistolets, listePistolets); brancher('f-jeux', () => ETAT.jeux, () => { plafond = 40; if (ETAT.jeux.q !== ETAT.jeux.q0) { ETAT.jeux.q0 = ETAT.jeux.q; ETAT.jeux.l = ''; } listeJeux(); }); brancher('f-arcade', () => ETAT.arcade, listeArcade); brancher('f-rails', () => ETAT.rails, listeRails); brancher('f-config', () => ETAT.config, listeConfig);
filtresConsoles(); filtresPistolets(); filtresJeux(); filtresRails(); filtresConfig(); document.querySelectorAll('.tab:not(#t-arcade)').forEach(titres); filtresArcade();  conseil(); tele(); addEventListener('hashchange', voir); voir();

// Autres Cabela's
$('cabelas').innerHTML = `<summary>${t('Les autres Cabela\'s, à la manette')} <span>${CAB[1].length}</span></summary><p>${t('Ces jeux de chasse n\'ont pas de pistolet connu. Ils sont là pour ne pas les confondre avec ceux du dessus. Notes d\'IGN, sur 10.')}</p><div class="tab"><table><thead><tr><th>Jeu</th><th>Notes par machine</th></tr></thead><tbody>${CAB[1].map(g => `<tr><td>${t(g[0])}</td><td>${g[1].map(v => t(v[0]) + ' : ' + virg(v[1])).join(', ')}</td></tr>`).join('')}</tbody></table></div>${liens([['IGN, la base de notes (en anglais)', CAB[0]]])}`;
