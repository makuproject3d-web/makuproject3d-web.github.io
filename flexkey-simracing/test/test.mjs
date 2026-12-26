// Checks every preset plus slider extremes: valid solids, no shared volume, on the bed, inside the printer, one piece.
import Module from '../vendor/manifold.js'; import wasm from '../vendor/manifold-wasm.js';
import { engine, DESIGNS, KEY_FIELDS, CAL_FIELDS, defaults, BED } from '../geometry.js'; import { write3mf, writeStl, meshOf } from '../threemf.js'; import fs from 'fs';
fs.mkdirSync('out', { recursive: true });
const M = await Module({ wasmBinary: Buffer.from(wasm, 'base64') }); M.setup(); const E = engine(M);
const LOGO = { s: [{ c: [[[0, 0], [40, 0], [40, 20], [0, 20]]] }, { k: 1, c: [[[10, 5], [30, 5], [30, 15], [10, 15]]] }, { r: 'EvenOdd', c: [[[50, 0], [70, 0], [60, 20]]] }] };
let bad = 0, count = 0; const only = process.argv[2];
// Weld the vertices as a slicer reading the 32-bit STL would, then look for edges not shared by exactly two faces.
function openEdges(solid) {
  const { v, t } = meshOf(solid), ids = new Map(), id = v.map(q => { const k = q.map(Math.fround).join(); if (!ids.has(k)) ids.set(k, ids.size); return ids.get(k); }), e = new Map();
  for (let i = 0; i < t.length; i += 3) { const f = [0, 1, 2].map(j => id[t[i + j]]); if (new Set(f).size < 3) continue; for (let j = 0; j < 3; j++) { const a = f[j], b = f[(j + 1) % 3], k = a < b ? a + ',' + b : b + ',' + a; e.set(k, (e.get(k) || 0) + 1); } }
  return [...e.values()].filter(c => c !== 2).length;
}
function check(tag, id, p, save) {
  count++; let r; try { r = E[id](p); } catch (e) { bad++; return console.log('FAIL', tag, e.message || e); }
  const err = [], b = E.Manifold.union(r.parts.map(x => x.solid)).boundingBox();
  for (const x of r.parts) { if (x.solid.status() !== 'NoError') err.push(x.name + ' ' + x.solid.status()); if (!(x.solid.volume() > 0)) err.push(x.name + ' empty'); }
  for (let i = 0; i < r.parts.length; i++) for (let j = i + 1; j < r.parts.length; j++) { const v = r.parts[i].solid.intersect(r.parts[j].solid).volume(); if (v > .05) err.push(`${r.parts[i].name}/${r.parts[j].name} share ${v.toFixed(2)} mm3`); }
  for (const x of r.parts) { const o = openEdges(x.solid); if (o) err.push(`${x.name} STL has ${o} bad edges`); }
  const sz = b.max.map((x, i) => x - b.min[i]); if (Math.abs(b.min[2]) > .001) err.push('off bed z=' + b.min[2]);
  if (!r.assembled && sz.some(x => x > BED) && !r.notes.some(n => /Too/.test(n))) err.push('too big ' + sz);
  for (const q of r.ghosts || []) for (const x of r.parts) { const v = q.intersect(x.solid).volume(); if (v > 30) err.push(`${x.name} hits the console or controller, ${v.toFixed(0)} mm3`); }
  const loose = r.parts[0].solid.decompose(), pieces = loose.length; loose.forEach(x => x.delete()); const want = r.bodies ?? (id === 'coupons' ? 6 : 1); if (want && pieces !== want) err.push(`body in ${pieces} pieces`);
  if (err.length) { bad++; console.log('FAIL', tag, err.join('; ')); }
  if (save) { console.log('ok?', tag, sz.map(x => x.toFixed(1)).join('x'), r.parts.map(x => `${x.name} ${(x.solid.volume() / 1000).toFixed(1)}cm3`).join(', '), r.notes.join(' ')); const f = 'out/' + tag.replace(/[^a-z0-9]+/gi, '-'); fs.writeFileSync(f + '.3mf', write3mf(tag, r.parts)); r.parts.forEach(x => fs.writeFileSync(`${f}.${x.slot}.stl`, writeStl(x.solid))); }
  r.parts.forEach(x => x.solid.delete()); (r.ghosts || []).forEach(x => x.delete()); E.free();
}
for (const [id, d] of Object.entries(DESIGNS)) { if (only && !only.split(',').includes(id)) continue; // npm test runs everything; node test/test.mjs dock,clip runs a part
  for (const [n, o] of Object.entries(d.presets)) check(`${id} ${n}`, id, { ...defaults(id), ...o }, true);
  for (const x of [...d.fields, ...KEY_FIELDS]) { if (x.type === 'check') { check(`${id} no ${x.key}`, id, { ...defaults(id), [x.key]: false }); continue; } if (x.type === 'select') { for (const v of x.options) for (const l of [true, false]) check(`${id} ${x.key}=${v} light=${l}`, id, { ...defaults(id), [x.key]: v, light: l }); continue; } if (x.type === 'logo') { check(`${id} logo`, id, { ...defaults(id), logo: LOGO }, true); check(`${id} thin logo`, id, { ...defaults(id), logo: { s: [{ c: [[[0, 0], [100, 0], [100, .1], [0, .1]]] }] } }); continue; } if (x.type === 'text') { for (const t of ['', 'A', 'ABCDEFGHIJKLMN']) check(`${id} label "${t}"`, id, { ...defaults(id), label: t }); continue; } for (const v of [x.min, x.max]) check(`${id} ${x.key}=${v}`, id, { ...defaults(id), [x.key]: v }); }
  if (id === 'ports') for (const [n, o] of Object.entries(d.presets)) for (const mount of d.fields.find(x => x.key === 'mount').options) for (const lid of [true, false]) for (const plate of d.fields[0].options) check(`${id} ${n} ${mount} lid=${lid} ${plate}`, id, { ...defaults(id), ...o, mount, lid, plate }, n === 'Mega Drive' && lid && mount === 'Free-standing');
  if (id === 'show' || id === 'stand') for (const [i, [n, o]] of Object.entries(d.presets).entries()) for (const mount of d.fields.find(x => x.key === 'mount').options.slice(0, id === 'show' && i > 8 ? 1 : 9)) for (const count of [1, 2]) for (const [plate, extra] of [...d.fields[0].options.map(q => [q, {}]), [d.fields[0].options[0], { reach: 80 }], ...(id === 'show' ? [['Side legs', { style: 'Light legs' }], ['Cross bars', { style: 'Light legs' }]] : [])]) check(`${id} ${n} ${mount} x${count} ${plate}${JSON.stringify(extra)}`, id, { ...defaults(id), ...o, mount, count, plate, ...extra }, !extra.reach && (id === 'show' ? n === 'NES' && count === 1 && mount.startsWith('On the') : n === 'Mega Drive' && count === 2 && mount === 'Free-standing'));
  if (id === 'vr') { const o = k => d.fields.find(x => x.key === k).options; for (const [n, q] of Object.entries(d.presets)) for (const mount of o('mount')) for (const plate of o('plate').slice(0, 3)) check(`${id} ${n} ${mount} ${plate}`, id, { ...defaults(id), ...q, mount, plate }, mount.startsWith('Screwed from') && !/only/.test(n)); }
  if (id === 'cradle') { const o = k => d.fields.find(x => x.key === k).options, holster = o('kind')[2]; for (const [n, q] of Object.entries(d.presets)) for (const mount of o('mount')) for (const [pos, kind] of [['Horizontal', q.kind], ...(/NES|Sinden/.test(n) ? o('pos').map(x => [x, holster]) : [])]) for (const plate of o('plate').slice(0, 2)) check(`${id} ${n} ${mount} ${kind} ${pos} ${plate}`, id, { ...defaults(id), ...q, kind, mount, pos, plate }, n.startsWith('NES') && kind === q.kind && /honey/.test(mount));
    for (const mount of o('mount')) for (const plate of o('plate').slice(2)) check(`${id} ${mount} ${plate}`, id, { ...defaults(id), mount, plate }, /honey/.test(mount)); }
  if (['psu', 'rim', 'phone'].includes(id)) { const o = k => d.fields.find(x => x.key === k)?.options || [undefined]; for (const [i, [n, q]] of Object.entries(d.presets).entries()) for (const frame of i % 4 === 0 ? o('frame') : [o('frame')[0], 'Aluminium profile, 8 mm slot']) for (const plate of o('plate')) for (const bolt of /^Alu/.test(frame) ? o('bolt') : ['M6']) for (const extra of id === 'psu' ? [{}, { side: 'On its edge', bolts: o('bolts')[1], stop: true }, { bolts: o('bolts')[2] }] : id === 'phone' ? [{}, { bolts: o('bolts')[1] }] : [{}]) check(`${id} ${n} ${frame} ${plate} ${bolt}${JSON.stringify(extra)}`, id, { ...defaults(id), ...q, frame, plate, bolt, ...extra }); }
  if (d.cal) for (const [n, o] of Object.entries(d.presets)) for (const fit of [-1, 1]) check(`${id} ${n} fit=${fit}`, id, { ...defaults(id), ...o, fit }), check(`${id} ${n} fit test ${fit}`, id, { ...defaults(id), ...o, fit, test: true, mount: fit > 0 ? 'Under a shelf' : 'Free-standing' }, fit > 0 && n === Object.keys(d.presets)[0]);
  let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let k = 0; k < 40; k++) { const p = defaults(id); for (const x of [...d.fields, ...KEY_FIELDS]) if (x.type === 'select') p[x.key] = x.options[Math.floor(R() * x.options.length)]; else if (x.type === 'check') p[x.key] = R() > .5; else if (x.min !== undefined) p[x.key] = x.min + Math.round(R() * (x.max - x.min) / x.step) * x.step; check(`${id} random ${k} ${JSON.stringify(p)}`, id, p); }
}
console.log(`${count - bad}/${count} passed`); process.exit(bad ? 1 : 0);
