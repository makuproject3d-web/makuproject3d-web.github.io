// 3MF writer: one object, one component per toolhead. model_settings.config carries the toolhead number,
// in the layout read by Snapmaker Orca (src/libslic3r/Format/bbs_3mf.cpp).
import { zipSync, strToU8 } from './vendor/fflate.js';
import { SLOTS } from './geometry.js';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const n = v => +v.toFixed(5);
export function meshOf(solid) { const m = solid.getMesh(), k = m.numProp, v = []; for (let i = 0; i < m.numVert; i++) v.push([m.vertProperties[i * k], m.vertProperties[i * k + 1], m.vertProperties[i * k + 2]]); return { v, t: m.triVerts }; }
export function write3mf(name, parts) {
  const assembly = parts.length + 2; let objs = '', comps = '', cfg = '', faces = 0;
  parts.forEach((p, i) => {
    const id = i + 2, { v, t } = meshOf(p.solid), s = SLOTS[p.slot]; faces += t.length / 3; let a = '', b = '';
    for (const q of v) a += `<vertex x="${n(q[0])}" y="${n(q[1])}" z="${n(q[2])}"/>`;
    for (let j = 0; j < t.length; j += 3) b += `<triangle v1="${t[j]}" v2="${t[j + 1]}" v3="${t[j + 2]}"/>`;
    objs += `<object id="${id}" type="model" name="${esc(p.name)}" pid="1" pindex="${p.slot - 1}"><mesh><vertices>${a}</vertices><triangles>${b}</triangles></mesh></object>`;
    comps += `<component objectid="${id}"/>`;
    cfg += `<part id="${id}" subtype="normal_part"><metadata key="name" value="${esc(`${p.name} (${s.material})`)}"/><metadata key="extruder" value="${p.slot}"/></part>`;
  });
  const mats = Object.values(SLOTS).map(s => `<base name="${s.material}" displaycolor="${s.color.toUpperCase()}FF"/>`).join('');
  const model = `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Application">FlexKey-0.7.0-preview</metadata><metadata name="Title">${esc(name)}</metadata><resources><basematerials id="1">${mats}</basematerials>${objs}<object id="${assembly}" type="model" name="${esc(name)}"><components>${comps}</components></object></resources><build><item objectid="${assembly}" transform="1 0 0 0 1 0 0 0 1 135 135 0"/></build></model>`;
  return zipSync({
    '[Content_Types].xml': strToU8('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/><Default Extension="config" ContentType="text/xml"/></Types>'),
    '_rels/.rels': strToU8('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),
    '3D/3dmodel.model': strToU8(model),
    'Metadata/model_settings.config': strToU8(`<?xml version="1.0" encoding="UTF-8"?><config><object id="${assembly}"><metadata key="name" value="${esc(name)}"/><metadata key="extruder" value="1"/>${cfg}</object></config>`)
  }, { level: 6 });
}
export function writeStl(solid) {
  const { v, t } = meshOf(solid), c = t.length / 3, buf = new ArrayBuffer(84 + 50 * c), d = new DataView(buf); d.setUint32(80, c, true); let o = 84;
  for (let j = 0; j < t.length; j += 3) {
    const [a, b, e] = [v[t[j]], v[t[j + 1]], v[t[j + 2]]], u = b.map((x, i) => x - a[i]), w = e.map((x, i) => x - a[i]);
    const N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...N) || 1;
    for (const q of [N.map(x => x / l), a, b, e]) for (const x of q) { d.setFloat32(o, x, true); o += 4; } o += 2;
  }
  return new Uint8Array(buf);
}
