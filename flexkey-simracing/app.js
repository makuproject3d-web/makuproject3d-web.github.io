import * as T from './vendor/three.module.min.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import Module from './vendor/manifold.js';
import wasm from './vendor/manifold-wasm.js';
import { zipSync } from './vendor/fflate.js';
import { SVGLoader } from './vendor/SVGLoader.js';
import { REPO, EMAIL, CURRENT, DONATE, HOME } from './config.js';
import { t, setLang, getLang, LANGS } from './i18n.js';
import { engine, DESIGNS, GROUPS, KEY_FIELDS, CAL_FIELDS, SLOTS, BED, defaults, cleanLabel } from './geometry.js';
import { PALETTES, consoleOf } from './palettes.js';
import { LINKS } from './links.js';
import { write3mf, writeStl, meshOf } from './threemf.js';
const TAG = 'simracing-'; // own settings, apart from FlexKey for consoles on the same site
const $ = id => document.getElementById(id), DENS = { 1: 1.27, 2: 1.21, 3: 1.27, 4: 1.27 };
let E, id = 'cover', P = {}, result = null, meshes = [], dirtyCam = true; const saved = {};
try { Object.assign(saved, JSON.parse(localStorage.getItem(TAG + 'flexkey2') || '{}')); } catch {}
for (const k in DESIGNS) P[k] = { ...defaults(k), ...(saved[k] || {}) };
if (DESIGNS[saved.id]) id = saved.id;
let picked = {}; try { picked = JSON.parse(localStorage.getItem(TAG + 'flexkey-pick') || '{}') || {}; } catch {} // last preset chosen in each tab: several share the same sizes
let mine = {}; try { mine = JSON.parse(localStorage.getItem(TAG + 'flexkey-mine') || '{}') || {}; } catch {}
let storedLang; try { storedLang = localStorage.getItem('flexkey-lang'); } catch {}
const urlLang = new URLSearchParams(location.search).get('lang');
// first language of the browser or system that the page speaks, English otherwise
const autoLang = () => (navigator.languages?.length ? navigator.languages : [navigator.language || 'en']).map(l => l.slice(0, 2).toLowerCase()).find(l => LANGS[l]) || 'en';
let langChoice = [urlLang, storedLang].find(l => LANGS[l]) || 'auto';
setLang(langChoice === 'auto' ? autoLang() : langChoice);
addEventListener('languagechange', () => { if (langChoice === 'auto') { setLang(autoLang()); speak(); panel(); if (result) build(); } });
// colours: 'flexkey' (default), 'auto' (follows the preset), a console name, or 'custom'
const BASE = Object.fromEntries(Object.entries(SLOTS).map(([k, s]) => [k, s.color])); let look0 = { mode: 'flexkey', side: 'under', c: { ...BASE } };
try { const l = JSON.parse(localStorage.getItem(TAG + 'flexkey-colors') || 'null'); if (l && ['flexkey', 'auto', 'custom', ...Object.keys(PALETTES)].includes(l.mode)) look0 = { ...look0, ...l, c: { ...BASE, ...l.c } }; } catch {}
function paint() {
  const con = look0.mode === 'auto' ? P[id].con ?? consoleOf(Object.keys(DESIGNS[id].presets)[0]) : look0.mode, q = PALETTES[con];
  const c = look0.mode === 'custom' ? look0.c : q ? { 1: q[look0.side], 2: q.flex, 3: BASE[3], 4: q.accent } : BASE;
  for (const k in SLOTS) { SLOTS[k].color = c[k]; $('col' + k).value = c[k]; }
  $('palette').value = look0.mode; $('side').value = look0.side; $('sidel').hidden = !q;
  meshes.forEach(m => m.material.color.set(c[m.userData.slot])); if (result) { heads(); draw(); }
  try { localStorage.setItem(TAG + 'flexkey-colors', JSON.stringify(look0)); } catch {}
}
const keep = () => { try { localStorage.setItem(TAG + 'flexkey2', JSON.stringify({ ...P, id })); } catch {} };

// viewer
const box = $('view'); let R, no3d = false;
try { R = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); }
catch { no3d = true; R = { domElement: document.createElement('canvas'), setPixelRatio() {}, setSize() {}, render() {} }; } // no WebGL: sliders and export still work
R.setPixelRatio(Math.min(devicePixelRatio, 2)); box.prepend(R.domElement);
const S = new T.Scene(), C = new T.PerspectiveCamera(32, 1, 1, 4000), O = new OrbitControls(C, R.domElement); C.up.set(0, 0, 1);
S.add(new T.HemisphereLight(0xffffff, 0x8880aa, 2.1)); const sun = new T.DirectionalLight(0xffffff, 2.4); sun.position.set(-160, -420, 330); S.add(sun);
const bed = new T.GridHelper(BED, 9, 0x4a4370, 0x7d75a8); bed.rotation.x = Math.PI / 2; bed.position.z = -.3; bed.material.transparent = true; bed.material.opacity = .55; S.add(bed);
const group = new T.Group(), pose = new T.Group(); group.matrixAutoUpdate = false; pose.add(group); S.add(pose);
const draw = () => R.render(S, C); O.addEventListener('change', draw);
const ro = new ResizeObserver(() => { const w = box.clientWidth, h = box.clientHeight; R.setSize(w, h); C.aspect = w / h; C.updateProjectionMatrix(); if (result && !touched) frame(); draw(); }); ro.observe(box);
const geo = solid => { const { v, t } = meshOf(solid), a = new Float32Array(t.length * 3); for (let i = 0; i < t.length; i++) a.set(v[t[i]], i * 3); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.computeVertexNormals(); return g; };
let shown = 0, touched = false; O.addEventListener('start', () => touched = true);
function look() {
  const b = new T.Box3().setFromObject(group); if (b.isEmpty()) return;
  const cut = +$('cut').value, ex = +$('explode').value;
  if (cut !== shown) { shown = cut; const y = result.y0 + (result.y1 - result.y0) * cut / 100; // real cut, so the section is filled
    meshes.forEach((m, i) => { const c = cut ? result.parts[i].solid.trimByPlane([0, 1, 0], y) : null; m.visible = !c || !c.isEmpty(); if (m.visible) { m.geometry.dispose(); m.geometry = geo(c || result.parts[i].solid); } c?.delete(); }); }
  $('cutv').textContent = cut ? cut + ' %' : t('off'); $('expv').textContent = ex + ' mm';
  ghosts.forEach(m => m.visible = !cut && !ex); meshes.forEach(m => m.position.set(0, m.userData.slot > 2 ? -ex : 0, m.userData.slot === 2 && id !== 'coupons' ? -ex : 0));
  if (id === 'coupons') meshes.forEach(m => m.userData.slot === 2 && m.position.set(0, -ex, 0));
  draw();
}
function stance() { // designs that print lying down or upside down can be shown the way they are used
  const u = result?.use, on = !!u && $('used').checked; $('usedl').hidden = !u; bed.visible = !on;
  if (on) group.matrix.fromArray(u); else group.matrix.identity(); group.updateMatrixWorld(true);
}
function frame() { const b = new T.Box3().setFromObject(group), c = b.getCenter(new T.Vector3()), r = b.getSize(new T.Vector3()).length() / 2; const d = r / Math.sin(16 * Math.PI / 180) * Math.max(1, 1.15 / C.aspect); C.position.set(c.x - d * .42, c.y - d * .72, c.z + d * .52); O.target.copy(c); O.update(); }
function heads() {
  $('heads').replaceChildren(...Object.entries(SLOTS).map(([k, s]) => { const p = result.parts.find(x => x.slot == k), li = document.createElement('li'), b = document.createElement('b'); li.style.setProperty('--c', s.color); b.textContent = `T${k} ${t(s.name)}`; li.append(b, p ? `${t(s.material)}, ${t(`up to ${Math.round(p.solid.volume() / 1000 * DENS[k])} g solid`)} (${s.color})` : t('not used')); return li; }));
}
function build() {
  let r; try { r = E[id](P[id]); } catch (e) { $('msg').textContent = t('These values do not make a valid part. Move the last slider back.'); console.error(e); return; }
  if (result) result.parts.forEach(p => p.solid.delete());
  result = r; stance(); if ($('f-plate')) [...$('f-plate').options].forEach((o, i) => { o.hidden = o.disabled = i > 0 && !r.plates?.includes(o.value); }); if ($('f-plate')) $('f-plate').parentElement.hidden = !r.plates || r.plates.length < 2; for (const f of DESIGNS[id].fields) if (f.only || f.on || f.need || f.at || f.not || f.when) { const el = $('f-' + f.key); (el.closest('label') || el).hidden = !!(f.only && ![].concat(f.only).includes(P[id].kind)) || !!(f.on && !f.on.includes(P[id].mount)) || !!(f.need && !P[id][f.need]) || !!(f.at && P[id][f.at[0]] !== f.at[1]) || !!(f.not && P[id][f.not[0]] === f.not[1]) || !!(f.when && !f.when(P[id])); } // only the plates that exist
   meshes.forEach(m => { m.geometry.dispose(); m.material.dispose(); group.remove(m); }); meshes = [];
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const p of r.parts) {
    const g = geo(p.solid), s = SLOTS[p.slot], m = new T.Mesh(g, new T.MeshStandardMaterial({ color: s.color, roughness: p.slot === 2 ? .9 : .55, side: T.DoubleSide, transparent: p.slot === 3, opacity: p.slot === 3 ? .72 : 1, emissive: p.slot === 3 ? '#7fc4ff' : '#000', emissiveIntensity: .35 }));
    m.userData.slot = p.slot; group.add(m); meshes.push(m); const b = p.solid.boundingBox(); for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], b.min[i]); hi[i] = Math.max(hi[i], b.max[i]); }
  }
  ghosts.forEach(m => { m.geometry.dispose(); m.material.dispose(); group.remove(m); });
  ghosts = (r.ghosts || []).map(q => { const m = new T.Mesh(geo(q), new T.MeshStandardMaterial({ color: '#8f97b8', transparent: true, opacity: .28, depthWrite: false })); q.delete(); m.geometry.computeBoundingBox(); group.add(m); return m; }); // console and controllers, preview only
  r.y0 = lo[1]; r.y1 = hi[1]; if (dirtyCam) { group.updateMatrixWorld(true); frame(); dirtyCam = touched = false; } shown = 0;
  $('msg').textContent = hi.map((x, i) => (x - lo[i]).toFixed(0)).join(' × ') + ' mm' + (no3d ? '. ' + t('No 3D preview in this browser, but export works.') : '');
  heads(); 
  $('warn').textContent = [...r.notes, DESIGNS[id].warn].map(t).join(' '); look(); keep();
}
let ghosts = []; let timer; const later = () => { clearTimeout(timer); timer = setTimeout(build, 90); };
// SVG artwork becomes one flat colour: filled shapes add, white shapes cut. Points are scaled to 1000 units and thinned.
function readSvg(text) {
  if (text.length > 1.5e6) throw Error('This SVG is too large. Simplify it first (1.5 MB maximum).');
  let paths; try { paths = new SVGLoader().parse(text).paths; } catch { throw Error('This file could not be read as an SVG.'); }
  const s = []; let lo = [1e9, 1e9], hi = [-1e9, -1e9];
  for (const p of paths) {
    const st = p.userData.style; if (st.fill === 'none' || st.fill === 'transparent' || st.fillOpacity === 0) continue;
    const c = p.subPaths.map(q => q.getPoints(10).map(v => [v.x, -v.y])).filter(q => q.length > 2); if (!c.length) continue;
    c.flat().forEach(v => v.forEach((x, k) => { lo[k] = Math.min(lo[k], x); hi[k] = Math.max(hi[k], x); }));
    s.push({ c, r: st.fillRule === 'evenodd' ? 'EvenOdd' : 'NonZero', k: Math.min(p.color.r, p.color.g, p.color.b) > .9 ? 1 : 0 });
  }
  if (!s.length) throw Error('No filled shape in this SVG. Convert text and outlines to paths first.');
  if (s.every(q => q.k)) s.forEach(q => q.k = 0);
  const z = 1000 / Math.max(hi[0] - lo[0], hi[1] - lo[1], 1e-6);
  for (const q of s) q.c = q.c.map(c => c.map(v => [Math.round((v[0] - lo[0]) * z * 10) / 10, Math.round((v[1] - lo[1]) * z * 10) / 10]).filter((v, i, a) => !i || Math.hypot(v[0] - a[i - 1][0], v[1] - a[i - 1][1]) > .8)).filter(c => c.length > 2);
  return { s: s.filter(q => q.c.length) };
}
function field(f) {
  const l = document.createElement('label'), i = document.createElement('input'); i.id = 'f-' + f.key; l.htmlFor = i.id;
  if (f.type === 'check') { i.type = 'checkbox'; i.checked = P[id][f.key]; l.append(i, t(f.label)); i.onchange = () => { P[id][f.key] = i.checked; if (f.key === 'test') dirtyCam = true; later(); }; return l; }
  if (f.type === 'select') { const q = document.createElement('select'); q.id = i.id; q.append(...f.options.map(o => new Option(t(o), o))); q.value = P[id][f.key]; l.append(t(f.label), q); q.onchange = () => { P[id][f.key] = q.value; dirtyCam = true; later(); }; return l; }
  if (f.type === 'logo') {
    const w = document.createElement('div'), x = document.createElement('button'); Object.assign(i, { type: 'file', accept: '.svg,image/svg+xml' }); l.append(t(f.label), i); x.type = 'button'; x.className = 'mini'; x.textContent = t('Remove logo'); x.hidden = !P[id].logo; w.append(l, x);
    i.onchange = async () => { const file = i.files[0]; if (!file) return; try { P[id].logo = readSvg(await file.text()); x.hidden = false; later(); } catch (e) { $('warn').textContent = t(e.message); } };
    x.onclick = () => { P[id].logo = null; i.value = ''; x.hidden = true; later(); }; return w;
  }
  if (f.type === 'text') { i.type = 'text'; i.maxLength = 14; i.value = P[id][f.key]; l.append(t(f.label), i); i.oninput = () => { P[id][f.key] = cleanLabel(i.value); later(); }; return l; }
  const s = document.createElement('span'), b = document.createElement('b'); Object.assign(i, { type: 'range', min: f.min, max: f.max, step: f.step }); i.value = P[id][f.key];
  const show = () => b.textContent = `${+(+i.value).toFixed(2)}${f.unit && f.unit !== '°' ? ' ' : ''}${f.unit}`; show(); s.append(t(f.label), b); l.append(s, i); i.oninput = () => { P[id][f.key] = +i.value; if (f.key === 'fit') for (const k in P) P[k].fit = +i.value; show(); later(); }; return l;
}
function panel() {
  const d = DESIGNS[id]; $('dt').textContent = t(d.title); $('db').textContent = t(d.blurb);
  const tab = k => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t(DESIGNS[k].title); b.setAttribute('aria-pressed', k === id); b.onclick = () => { id = k; dirtyCam = true; $('cut').value = $('explode').value = 0; panel(); build(); }; return b; };
  $('tabs').replaceChildren(...Object.entries(GROUPS).map(([name, list]) => { const g = document.createElement('div'), h = document.createElement('span'), r = document.createElement('div'); g.setAttribute('role', 'group'); h.textContent = t(name); g.setAttribute('aria-label', t(name)); r.append(...list.map(tab)); g.append(h, r); return g; }));
  const own = mine[id] || {}, group = (name, list) => { const g = document.createElement('optgroup'); g.label = name; g.append(...list); return g; };
  $('preset').replaceChildren(new Option(t('Custom'), ''), ...Object.keys(d.presets).map(n => new Option(t(n), n)), ...(Object.keys(own).length ? [group(t('My models'), Object.keys(own).map(n => new Option(n, 'my:' + n)))] : []));
  const fits = ([, o]) => Object.entries(o).every(([k, v]) => k === 'logo' ? JSON.stringify(P[id][k]) === JSON.stringify(v) : P[id][k] === v);
  const first = (list, pre) => { const l = Object.entries(list).filter(fits); return l.find(q => pre + q[0] === picked[id]) || l[0]; }, was = first(d.presets, ''), m = was && was[0] === picked[id] ? undefined : first(own, 'my:'), b = was; $('preset').value = m ? 'my:' + m[0] : b ? b[0] : ''; $('del').hidden = !m; const see = ['stand', 'cradle', 'vr'].includes(id) && b && LINKS[b[0]]; $('see').hidden = !see; if (see) $('see').href = see;
  const keepOn = { ports: ['plate', 'mount', 'cable', 'lid'], stand: ['plate', 'mount', 'count', 'clear', 'reach', 'cord', 'named', 'spool', 'plugw', 'plugt', 'clips', 'pcols', 'prows', 'slack'], wall: ['plate', 'demo', 'clips'], vr: ['plate', 'mount', 'named', 'spool', 'cord', 'plugw', 'plugt', 'clips', 'pcols', 'prows', 'slack'], show: ['plate', 'mount', 'count', 'base', 'style', 'height', 'clear', 'space', 'reach', 'cord', 'named'], cover: ['plate', 'exit', 'vents', 'bolt2'], psu: ['plate', 'frame', 'tube', 'slotw', 'lipt', 'bolt', 'bolts', 'side', 'length', 'stop'], rim: ['plate', 'frame', 'tube', 'slotw', 'lipt', 'bolt'], phone: ['plate', 'frame', 'tube', 'slotw', 'lipt', 'bolt', 'bolts', 'reach', 'rise', 'ph', 'tilt'], cradle: ['plate', 'mount', 'named', 'pos', 'spool', 'cord', 'plugw', 'plugt', 'clips', 'pcols', 'prows', 'slack'] }[id] || [];
  $('preset').onchange = e => { const v = e.target.value, my = v.startsWith('my:'), o = my ? own[v.slice(3)] : d.presets[v]; if (!o) return; picked[id] = v; try { localStorage.setItem(TAG + 'flexkey-pick', JSON.stringify(picked)); } catch {} P[id] = { ...defaults(id), ...Object.fromEntries([...keepOn, 'fit', 'test'].map(k => [k, P[id][k]])), ...o, ...(my ? {} : { con: consoleOf(v) }) }; dirtyCam = true; panel(); build(); };
  $('del').onclick = () => { delete own[$('preset').value.slice(3)]; keepMine(); panel(); };
  $('palette').replaceChildren(new Option(t('FlexKey (materials easy to see)'), 'flexkey'), new Option(t('Custom'), 'custom'));
  $('side').replaceChildren(new Option(t('Underside'), 'under'), new Option(t('Top'), 'top')); paint();
  $('fields').replaceChildren(...d.fields.map(field)); $('keys').replaceChildren(...KEY_FIELDS.map(field)); $('cald').hidden = !d.cal; $('cal').replaceChildren(...(d.cal || []).map(field));
  $('msave').onclick = () => { const n = $('mname').value.trim().slice(0, 40); if (!n) { $('warn').textContent = t('Give your model a name first.'); return; } const { fit, test, ...o } = P[id]; (mine[id] ||= {})[n] = structuredClone(o); if (!keepMine()) return; $('mname').value = ''; panel(); };
}
const keepMine = () => { try { localStorage.setItem(TAG + 'flexkey-mine', JSON.stringify(mine)); return true; } catch { $('warn').textContent = t('This browser does not allow saving.'); return false; } };
// contact: opens a prefilled public issue (or an e-mail) with the settings in use; logo artwork is never included
function contact(kind, question) {
  const { logo, ...o } = P[id], body = `${t(question)}\n\n\n---\n${t('Settings in use:')} ${DESIGNS[id].title}\n\`${JSON.stringify(o)}\`${logo ? ' + SVG' : ''}`, title = `[${kind}] ${DESIGNS[id].title}: `;
  return { title: encodeURIComponent(title), body: encodeURIComponent(body) };
}
for (const [el, kind, q] of [['c-bug', 'Bug', 'What happened, and what did you expect?'], ['c-idea', 'Idea', 'What would you like to add or change?'], ['c-size', 'Size', 'Which object did you measure? Width, depth and height in mm, and how you measured it:']]) $(el).onclick = e => { const c = contact(kind, q); e.currentTarget.href = `${REPO}/issues/new?title=${c.title}&body=${c.body}`; };
$('c-mail').hidden = $('nogh').hidden = !EMAIL; $('c-mail').onclick = e => { const c = contact('Mail', 'What would you like to add or change?'); e.currentTarget.href = `mailto:${EMAIL}?subject=${c.title}&body=${c.body}`; };
$('palette').onchange = e => { if (e.target.value === 'custom') look0.c = Object.fromEntries(Object.entries(SLOTS).map(([k, s]) => [k, s.color])); look0.mode = e.target.value; paint(); };
$('side').onchange = e => { look0.side = e.target.value; paint(); };
for (const k in SLOTS) $('col' + k).oninput = e => { if (look0.mode !== 'custom') look0.c = Object.fromEntries(Object.entries(SLOTS).map(([k, s]) => [k, s.color])); look0.mode = 'custom'; look0.c[k] = e.target.value; paint(); };
function speak() { // apply the language to the fixed texts of the page
  document.documentElement.lang = getLang();
  $('lang').replaceChildren(new Option(`${t('Automatic')} (${LANGS[autoLang()]})`, 'auto'), ...Object.entries(LANGS).map(([k, n]) => new Option(n, k))); $('lang').value = langChoice;
  for (const el of document.querySelectorAll('[data-t]')) { el.dataset.t ||= el.textContent.trim(); el.textContent = t(el.dataset.t); }
  for (const el of document.querySelectorAll('[data-ta]')) el.setAttribute('aria-label', t(el.dataset.ta));
  $('mname').placeholder = t('Model name');
}
$('lang').onchange = e => { langChoice = e.target.value; setLang(langChoice === 'auto' ? autoLang() : langChoice); try { if (langChoice === 'auto') localStorage.removeItem('flexkey-lang'); else localStorage.setItem('flexkey-lang', langChoice); } catch {} speak(); panel(); if (result) build(); };
async function save(filename, data, type) {
  let dl = null, inClaude = !!window.claude?.use; if (inClaude) dl = await window.claude.use('downloads').catch(() => null);
  try {
    if (dl) await dl.save({ filename, data: new Blob([data], { type }) });
    else if (inClaude) { $('warn').textContent = t('Saving is not available in this shared view. Use the version hosted on the project page.'); return; }
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
    $('warn').textContent = `${filename}: ${t('The file is ready.')}`;
  } catch { $('warn').textContent = t('The file was not saved.'); }
}
const fname = () => 'flexkey-' + id + (P[id].label ? '-' + P[id].label.toLowerCase().replace(/[^a-z0-9]+/g, '-') : '') + (P[id].test && DESIGNS[id].cal ? '-fit-test' : '');
$('cut').oninput = $('explode').oninput = () => result && look();
$('used').onchange = () => { if (result) { stance(); frame(); touched = false; draw(); } };
// the assembled view is only a preview: saving it gives one 3MF per plate
const plates = () => result.plates.map(plate => { const r = E[id]({ ...P[id], plate }); return { name: 'flexkey-' + (P[id].label || id).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + plate.toLowerCase().replace(/[^a-z0-9]+/g, '-'), parts: r.parts }; });
$('dl3').onclick = () => result && result.assembled ? save(fname() + '-plates.zip', zipSync(Object.fromEntries(plates().map(q => [q.name + '.3mf', write3mf(q.name, q.parts)]))), 'application/zip') : result && save(fname() + '.3mf', write3mf(fname(), result.parts), 'model/3mf');
$('dls').onclick = () => result && result.assembled ? save(fname() + '-stl.zip', zipSync(Object.fromEntries(plates().flatMap(q => q.parts.map(p => [`${q.name}/T${p.slot}-${p.name.toLowerCase()}.stl`, writeStl(p.solid)])))), 'application/zip') : result && save(fname() + '-stl.zip', zipSync(Object.fromEntries(result.parts.map(p => [`T${p.slot}-${p.name.toLowerCase()}.stl`, writeStl(p.solid)]))), 'application/zip');
for (const [el, u] of [['give', DONATE], ['home', HOME], ['give2', DONATE], ['home2', HOME]]) { $(el).hidden = !u; if (u) $(el).href = u; }
$('next').hidden = !CURRENT; if (CURRENT) $('now').href = CURRENT;
speak(); panel();
try { const bin = Uint8Array.from(atob(wasm), c => c.charCodeAt(0)); const M = await Module({ wasmBinary: bin }); M.setup(); E = engine(M); build(); }
catch (e) { console.error(e); $('msg').textContent = t('The geometry kernel could not start in this browser.'); }
