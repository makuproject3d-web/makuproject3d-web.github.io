// Every text shown in the interface must exist in all languages, with the same number of figures.
import fs from 'fs'; import { has, rows } from '../i18n.js'; import { DESIGNS, KEY_FIELDS, CAL_FIELDS, SLOTS, GROUPS } from '../geometry.js';
const need = new Set(), html = fs.readFileSync('index.html', 'utf8'), app = fs.readFileSync('app.js', 'utf8'), geo = fs.readFileSync('geometry.js', 'utf8');
for (const d of Object.values(DESIGNS)) { [d.title, d.blurb, d.warn].forEach(x => need.add(x)); for (const f of [...d.fields, ...KEY_FIELDS, ...CAL_FIELDS]) { need.add(f.label); f.options?.forEach(o => need.add(o)); } for (const n of Object.keys(d.presets)) if (/[a-z]{3,} |\(|, |joystick|tube|gun/.test(n) && !/^(Meta Quest|Master|Super|Mega|Atari 2600$)/.test(n)) need.add(n); }
Object.keys(GROUPS).forEach(x => need.add(x)); if (Object.values(GROUPS).flat().sort().join() !== Object.keys(DESIGNS).sort().join()) { console.log('GROUPS and DESIGNS differ'); process.exit(1); }
Object.values(SLOTS).forEach(x => need.add(x.name));
for (const m of html.matchAll(/data-t(?: hidden)?>([^<]+)</g)) need.add(m[1].trim()); for (const m of html.matchAll(/data-ta="([^"]+)"/g)) need.add(m[1]);
for (const m of app.matchAll(/\bt\('([^']+)'\)/g)) need.add(m[1]); for (const m of app.matchAll(/Error\('([^']+)'\)/g)) need.add(m[1]);
for (const m of geo.matchAll(/notes\.push\(['`]([^'`]+)['`]\)/g)) if (!m[1].includes('?')) need.add(m[1].replace(/\$\{[^}]+\}/g, '1'));
const miss = [...need].filter(x => !has(x) && !/^(PlayStation|Xbox|GameCube|Nintendo)/.test(x)), nums = s => (s.match(/\d+(?:[.,]\d+)?/g) || []).map(x => x.replace(',', '.')).join();
const bad = rows.filter(r => r.length !== 4 || r.some(x => !x || nums(x) !== nums(r[0])));
miss.forEach(x => console.log('MISSING', x)); bad.forEach(r => console.log('BAD ROW', r[0])); console.log(`${need.size} texts, ${rows.length} rows, 4 languages`); process.exit(miss.length + bad.length ? 1 : 0);
