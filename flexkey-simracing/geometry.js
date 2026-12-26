// FlexKey geometry engine. Every design returns {parts:[{slot,name,solid}], notes:[]}.
// Slots map 1:1 to toolheads: 1 rigid body, 2 flexible, 3 translucent, 4 accent colour.
// Rule kept everywhere: two parts never share volume. The rigid cavity is the flexible key grown by `gap`.
export const BED = 270, SAFE = 262;
export const SLOTS = {
  1: { name: 'Body', material: 'PETG', color: '#2f3338' },
  2: { name: 'Flex', material: 'TPU 95A', color: '#ff5a1f' },
  3: { name: 'Light', material: 'Clear PETG', color: '#d9f1ff' },
  4: { name: 'Accent', material: 'PETG', color: '#ffd400' }
};
const FONT = { // 5x7 pixel glyphs, one 5-bit row each
A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,14],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],
0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,30,1,1,17,14],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14],'-':[0,0,0,31,0,0,0],' ':[0,0,0,0,0,0,0]};
export const cleanLabel = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9 -]/g, '').slice(0, 14);

export function engine(M) {
  const { Manifold, CrossSection } = M;
  // WebAssembly objects are not garbage collected: remember every solid and section made, then free all but the result.
  let pool = [];
  if (!M.flexkeyTracked) {
    M.flexkeyTracked = o => pool.push(o);
    const wrap = (host, name) => { const fn = host[name]; host[name] = function (...a) { const o = fn.apply(this, a); if (o && typeof o.delete === 'function') M.flexkeyTracked(o); return o; }; };
    for (const C of [Manifold, CrossSection]) {
      for (const n of ['cube', 'cylinder', 'union', 'circle', 'square', 'extrude', 'difference', 'intersection']) if (typeof C[n] === 'function') wrap(C, n);
      for (const n of ['translate', 'rotate', 'scale', 'mirror', 'transform', 'add', 'subtract', 'intersect', 'offset', 'simplify', 'extrude', 'revolve', 'trimByPlane']) for (let q = Object.getPrototypeOf(C === Manifold ? C.cube([1, 1, 1]) : C.circle(1, 8)); q && q !== Object.prototype; q = Object.getPrototypeOf(q)) if (typeof q[n] === 'function' && Object.hasOwn(q, n)) { wrap(q, n); break; }
    }
  } else M.flexkeyTracked = o => pool.push(o);
  const tidy = design => p => {
    pool = []; let keep = new Set();
    try { const r = design(p); keep = new Set([...r.parts.map(x => x.solid), ...(r.ghosts || [])]); return r; }
    finally { for (const o of new Set(pool)) if (!keep.has(o)) try { o.delete(); } catch {} pool = []; }
  };
  const section = (pts, rule) => { const c = new CrossSection(pts, rule); pool.push(c); return c; };
  const poly = pts => section([pts], 'Positive');
  const rect = (x, y, w, d) => poly([[x, y], [x + w, y], [x + w, y + d], [x, y + d]]);
  const rrect = (w, d, r, seg = 40) => rect(-w / 2 + r, -d / 2 + r, w - 2 * r, d - 2 * r).offset(r, 'Round', 2, seg);
  const circle = (r, seg = 96) => CrossSection.circle(r, seg);
  const box = (x, y, z, w, d, h) => Manifold.cube([w, d, h]).translate([x, y, z]);
  const up = (cs, z0, z1) => cs.extrude(z1 - z0).translate([0, 0, z0]);
  const join = a => a.length ? Manifold.union(a) : null;
  const join2 = a => CrossSection.union(a);
  const rad = a => a * Math.PI / 180;

  // Vertical dovetail plug: neck radius rn at z0, growing to rn + h*tan(angle) at z0+h (dir=1) or below (dir=-1).
  function plug(x, y, z0, h, rn, angle, dir = 1, grow = 0) {
    const rw = rn + h * Math.tan(rad(angle));
    const c = Manifold.cylinder(h + grow, rn + grow, rw + grow, 40);
    return (dir > 0 ? c : c.mirror([0, 0, 1])).translate([x, y, z0]);
  }
  // Same key drawn in plan: tooth on the +Y side of the line y=0, centred on x.
  function tooth(x, neck, depth, angle, grow = 0) {
    const w = neck + 2 * depth * Math.tan(rad(angle));
    const p = poly([[x - neck / 2, -0.01], [x + neck / 2, -0.01], [x + w / 2, depth], [x - w / 2, depth]]);
    return grow ? p.offset(grow, 'Miter') : p;
  }
  // Pixel lettering as a 2D section, centred, `px` mm per pixel.
  function label(text, px) {
    const t = cleanLabel(text), sq = [];
    [...t].forEach((ch, i) => (FONT[ch] || FONT[' ']).forEach((row, r) => {
      for (let c = 0; c < 5; c++) if (row >> (4 - c) & 1) // slight overlap so diagonal pixels fuse
        sq.push(rect((i * 6 + c) * px - .04, (6 - r) * px - .04, px + .08, px + .08));
    }));
    if (!sq.length) return null;
    return join2(sq).translate([-(t.length * 6 - 1) * px / 2, -3.5 * px]);
  }
  // Shared nameplate, the same 76 x 16 mm on every design. Local axes: x across, y into the part, z up.
  const PL = 76, PHT = 16, LT = 2.4, LS = 8; // plate length, height, lens thickness, light chamber depth
  function mark(p, w = PL - 4, h = PHT - 4) { // custom artwork if any, else pixel text; centred
    const shapes = p.logo?.s;
    if (!shapes?.length) { const px = pxFit(p.label, w, h); return label(p.label, px); }
    let cs = null;
    for (const q of shapes) { const c = section(q.c, q.r || 'NonZero'); cs = q.k ? (cs && cs.subtract(c)) : (cs ? cs.add(c) : c); }
    if (!cs || cs.isEmpty()) return null;
    const b = cs.bounds(), k = Math.min(w / (b.max[0] - b.min[0]), h / (b.max[1] - b.min[1]));
    cs = cs.translate([-(b.min[0] + b.max[0]) / 2, -(b.min[1] + b.max[1]) / 2]).scale([k, k]);
    cs = cs.offset(-.2, 'Round').offset(.2, 'Round'); // drop strokes thinner than one 0.4 mm line
    return cs.isEmpty() ? null : cs;
  }
  function nameplate(p, notes, flip = false) {
    const lens0 = up(poly([[-PL / 2, 0], [PL / 2, 0], [PL / 2 + 1.6, LT], [-PL / 2 - 1.6, LT]]), 0, PHT), m = mark(p);
    if (!m && p.logo) notes.push('The logo is empty or its lines are too thin at this size.');
    let accent = m && m.rotate(flip ? 180 : 0).extrude(.8).rotate([90, 0, 0]).translate([0, .8, PHT / 2]);
    return { lens: accent ? lens0.subtract(accent) : lens0, accent, hole: lens0, chamber: box(-PL / 2 + 2, LT - .01, 0, PL - 4, LS, PHT) };
  }
  const pxFit = (text, maxW, maxH) => Math.min(maxH / 7, maxW / Math.max(1, cleanLabel(text).length * 6 - 1));
  const finish = (list, notes, use = null) => ({ use, parts: list.filter(p => p.solid && !p.solid.isEmpty()).map(p => ({ ...p, solid: p.solid.simplify(.0005), name: SLOTS[p.slot].name })), notes });

  // 1. Console dock: airflow frame, full TPU sole, TPU pads, backlit pixel nameplate.
  function dock(p) {
    const notes = [], sole = 1.6, pad = 1.2, band = 24;
    const di = Math.min(p.inset, Math.max(12, Math.ceil((p.depth - 258) / 2))); let W = p.width - 2 * p.inset, D = p.depth - 2 * di; // wide consoles overhang mostly on the sides
    if (W > SAFE || D > SAFE) { notes.push(`Footprint limited to ${SAFE} mm so it fits the ${BED} mm bed; the console overhangs a little more.`); W = Math.min(W, SAFE); D = Math.min(D, SAFE); }
    if (W < 110 || D < 90) { W = Math.max(W, 110); D = Math.max(D, 90); notes.push('Footprint raised to the 110 x 90 mm minimum.'); }
    let H = p.height; if (p.named !== false && H < 22) { H = 22; notes.push('Lift raised to 22 mm to fit the nameplate.'); }
    const kd = Math.min(p.keyDepth, 4), a = p.angle, g = p.gap, neck = 2.6;
    const ring = rrect(W, D, 9).subtract(rrect(W - 2 * band, D - 2 * band, 5));
    const rib = rect(-6, -D / 2 + 4, 12, D - 8);
    const plan = ring.add(rib);
    const top = sole + H, ta = rad(p.tilt || 0), rise = D * Math.tan(ta), onTop = m => ta ? m.translate([0, D / 2, -top]).rotate([p.tilt, 0, 0]).translate([0, -D / 2, top]) : m; // onTop: from the flat top to the tilted one
    if (p.tilt > 5) notes.push('Disc consoles: test yours at this angle with a book under the back before printing.');
    let body = up(plan, sole, top + rise), flex = [up(plan, 0, sole)], cavities = [];
    if (ta) body = body.trimByPlane([0, Math.sin(ta), -Math.cos(ta)], -(top + rise / 2) * Math.cos(ta));
    // keys: a sole key on both band centre lines, a pad key near each corner
    const cx = W / 2 - band / 2, cy = D / 2 - band / 2, sites = [];
    const row = (n, len) => Array.from({ length: n }, (_, i) => -len / 2 + len * i / (n - 1));
    row(5, W - band).forEach(x => (p.slot && Math.abs(x) < 1) || sites.push([x, cy]));
    row(5, W - band).forEach(x => sites.push([x, -cy + 3]));
    row(4, D - band).slice(1, -1).forEach(y => sites.push([cx, y], [-cx, y]));
    for (const [x, y] of sites) { flex.push(plug(x, y, sole, kd, neck, a)); cavities.push(plug(x, y, sole, kd, neck, a, 1, g)); }
    // airflow and cable openings with 45 degree roofs, so no support is needed
    const arch = (w, h) => { const r = Math.min(w / 2, h * .6); return poly([[-w / 2, 0], [w / 2, 0], [w / 2, h - r], [w / 2 - r, h], [-w / 2 + r, h], [-w / 2, h - r]]); };
    const oh = H - 6.4 - kd, oz = sole + kd + 1.6;
    if (oh >= 5) {
      const n = Math.max(1, Math.floor((D - 2 * band - 6) / 26)), step = (D - 2 * band) / n;
      for (let i = 0; i < n; i++) cavities.push(arch(16, oh).extrude(W + 2, 0, 0, [1, 1], true).rotate([90, 0, 90]).translate([0, -D / 2 + band + step * (i + .5), oz]));
      const cw = Math.min(p.cable, W / 2 - (p.slot ? 40 : 14));
      for (const s of [-1, 1]) cavities.push(arch(cw, oh).extrude(band + 4).rotate([90, 0, 0]).translate([s * (W / 4), D / 2 + 2, oz]));
    } else notes.push('Too low for side vents: raise the height to 16 mm or more.');
    // pads
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const x = sx * (W / 2 - band / 2), y = sy > 0 ? D / Math.cos(ta) - D / 2 - band / 2 : -D / 2 + band / 2 + 3;
      flex.push(onTop(join([up(rrect(15, 15, 4).translate([x, y]), top, top + pad), plug(x, y, top, Math.min(kd, 2.6), 3.2, a, -1)]))); // joined while flat: no hairline gaps after tilting
      cavities.push(onTop(join([plug(x, y, top, Math.min(kd, 2.6), 3.2, a, -1, g), Manifold.cylinder(.52, 3.2 + g, 3.2 + g, 40).translate([x, y, top - .02])]))); // the second one opens the pocket on top
    }
    // front nameplate with a light chamber open at the top for an LED strip, wire exit towards the back
    let light = null, accent = null;
    if (p.named !== false) {
      const z0 = top - PHT, n = nameplate(p, notes), put = m => m && m.translate([0, -D / 2, z0]);
      light = put(n.lens); accent = put(n.accent);
      cavities.push(put(n.hole));
      if (p.light) cavities.push(put(n.chamber), box(PL / 2 - 10, -D / 2 + LT, z0 + 1, 5, band, H + rise));
      if (ta && p.light) cavities.push(box(-PL / 2 - 2, -D / 2 - 1, top, PL + 4, LT + LS + 1, 20)); // keep the light chamber open under the slope
    }
    let feet = join(flex);
    if (p.slot) { const cut = up(tongue(.2).translate([0, D / 2]), -1, 18.4); cavities.push(cut); feet = feet.subtract(cut); }
    body = body.subtract(join(cavities));
    return { ...finish([{ slot: 1, solid: body }, { slot: 2, solid: feet }, { slot: 3, solid: light }, { slot: 4, solid: accent }], notes), dims: { W, D, top, rise, di } };
  }
  const tongue = grow => poly([[-9, .01], [9, .01], [13, -10], [-13, -10]].reverse()).offset(grow, 'Miter'); // dovetail seen from above, pointing to the front

  // 2. Rig clip: rigid snap ring, keyed TPU liner, side cable hook. Printed on its end, all keys in plan.
  function clip(p) {
    const notes = [], R = (p.tube + (p.fit || 0)) / 2, lin = 2.2, kd = Math.min(p.keyDepth, 2.4), wall = p.wall + kd, Ro = R + lin + wall, H = p.test ? 8 : p.length, g = p.gap;
    if (2 * Ro > SAFE) notes.push('Too wide for the bed.');
    const half = rad(p.opening / 2), far = Ro * 3;
    const wedge = poly([[0, 0], [Math.sin(half) * far, -Math.cos(half) * far], [0, -far * 1.5], [-Math.sin(half) * far, -Math.cos(half) * far]].reverse());
    const n = Math.max(3, Math.round((360 - p.opening) / 32)), teeth = [], cav = [];
    for (let i = 0; i < n; i++) { // evenly spread, clear of the mouth
      const ang = -90 + p.opening / 2 + (360 - p.opening) * (i + .5) / n;
      const put = c => c.translate([0, R + lin]).rotate(ang - 90);
      teeth.push(put(tooth(0, 3, kd, p.angle).add(rect(-1.5, -.6, 3, .7))));
      cav.push(put(tooth(0, 3, kd, p.angle, g).add(rect(-1.5 - g, -.6, 3 + 2 * g, .7))));
    }
    const liner0 = circle(R + lin).subtract(circle(R - p.preload)).subtract(wedge);
    const liner = liner0.add(join2(teeth));
    let ring = circle(Ro).subtract(circle(R + lin)).subtract(wedge);
    // rounded lead-in lips
    const lipR = (Ro - (R + lin)) / 2, lr = R + lin + lipR;
    for (const s of [-1, 1]) ring = ring.add(circle(lipR, 40).translate([s * Math.sin(half) * lr, -Math.cos(half) * lr]));
    // cable hook on the far side
    const c = p.cable / 2, hw = 2.6, hy = Ro + c + hw - 1.2;
    const hook = circle(c + hw, 64).translate([0, hy]).add(rect(-c - hw, Ro - 3, 2 * (c + hw), c + hw - 1)).subtract(circle(Ro - 1));
    const mouth = rect(0, hy - c * .55, c + hw + 2, c * 1.1).add(circle(c, 64).translate([0, hy]));
    let bodyCS = ring.add(hook).subtract(mouth).subtract(join2(cav)).subtract(liner);
    let body = up(bodyCS, 0, H);
    // colour code: raised-free inlay on the outer wall, one bar per channel number
    let accent = [];
    const k = p.test ? 0 : Math.round(p.code); if (p.test) notes.push('Fit test: only the part that touches your object.');
    for (let i = 0; i < k; i++) accent.push(up(circle(Ro + .01).subtract(circle(Ro - .8)).intersect(rect(0, -Ro * .5, Ro + 1, Ro)), H / 2 + (i - (k - 1) / 2) * 3.6 - .9, H / 2 + (i - (k - 1) / 2) * 3.6 + .9));
    accent = accent.length ? join(accent).intersect(body) : null;
    if (accent) body = body.subtract(accent);
    return finish([{ slot: 1, solid: body }, { slot: 2, solid: up(liner, 0, H) }, { slot: 4, solid: accent }], notes);
  }

  // 3. Light gun holder: the barrel drops into a padded open channel and the trigger guard rests on its rim. The lens touches nothing.
  function cradle(p) {
    const notes = [], vr = p.kind === KIND[3], rest = p.kind !== KIND[2], g = p.gap, kd = Math.min(p.keyDepth, 2.8), lin = 1.6, wall = 6, t = 6, fp = rest ? 0 : 1.2, lean = rest ? 0 : [90, 45, 0][Math.max(0, GUNPOS.indexOf(p.pos))], flat = lean === 90, a = rad(lean), ca = Math.cos(a), sa = Math.sin(a), fit = p.fit || 0;
    const bw = p.gh + fit + .6, bt = p.gw + fit + .6, E = Math.max(24, Math.min(flat ? 80 : 70, p.gl - 12)), xi = bw / 2, xo = xi + lin, xe = xo + wall, zTop = t + fp + bt; // rim at y = 0, barrel towards -y, grip towards +x
    const foot = p.mount === GUNMOUNT[1] || p.mount === GUNMOUNT[2], under = p.mount === GUNMOUNT[3], hive = p.mount === GUNMOUNT[4], turn = m => m.rotate([0, 0, -lean]), at = (x, y) => [x * ca + y * sa, -x * sa + y * ca];
    const F2 = [], K2 = [], soft = [], cut = [], solids = []; let S, bar = null; // S: outline and the levels the common part needs
    if (vr) { // headset, lenses down: a padded tray under the face cushion (strap headsets) or an arched hook through the head band (halo headsets)
      const kit = () => { // arms, gussets and soft pads collected in one place; everything rises from a plate lying on the bed
        const o = { B: [], F: [], K: [], soft: [], cut: [] };
        o.arm = (xc, w, h, z1, lp, y = 0) => o.B.push(poly([[-lin - h, 0], [-lin + .05, 0], [-lin + .05, z1], [0, z1], [lp, z1 + lp], [lp, z1 + lp + 2], [-lin - h + 3, z1 + lp + 2], [-lin - h, z1 + lp - 1]]).extrude(w).rotate([90, 0, 90]).translate([xc - w / 2, y, 0]));
        o.gusset = (xc, w, y, d) => o.B.push(poly([[y, 0], [y - d, 0], [y, t + d * 1.2]].reverse()).extrude(w - .2).rotate([90, 0, 90]).translate([xc - w / 2 + .1, 0, 0]));
        o.pad = (xc, w, z1, y = 0, dp = kd) => { const n = Math.max(1, Math.floor(w / 12)), F = [rect(xc - w / 2, y - lin, w, lin)], K = []; for (let q = 0; q < n; q++) { const x = xc - w / 2 + w * (q + .5) / n, k = gr => tooth(0, 3, dp, Math.min(p.angle, 25), gr).mirror([0, 1]).translate([x, y - lin]); F.push(k(0)); K.push(k(g)); } o.soft.push(up(join2(F), t, z1)); o.cut.push(up(rect(xc - w / 2 - .1, y - lin, w + .2, lin + .1), t, z1)); if (g) o.cut.push(up(join2(K), t, z1)); };
        return o; };
      const k = kit(), halo = p.support === SUPPORT[1], off = !halo && p.ctl !== CTL[0] ? 14 : 0, zt = t + off + p.hd, w = halo ? Math.min(p.hw, 90) : p.hw, ghosts = [];
      if (halo) { // arch: the band rests on a rounded top
        const R = Math.max(46, w * .62), H2 = 12, seg = (q, dw = 0) => circle(q, 96).translate([0, -R]).intersect(rect(-w / 2 - dw, -R + Math.sqrt(Math.max(0, R * R - w * w / 4)) - 14, w + 2 * dw, 200)), core = circle(R - lin - H2, 96).translate([0, -R]);
        const ribs = gr => [-1, 0, 1].map(i => tooth(0, 3, kd, Math.min(p.angle, 25), gr).mirror([0, 1]).translate([0, -lin]).translate([0, R]).rotate(i * (w / 2 / R) * 38).translate([0, -R]));
        const skin = seg(R).subtract(circle(R - lin, 96).translate([0, -R])), lipTop = zt + 9;
        k.B.push(join([up(seg(R - lin + .05), 0, zt + 1), Manifold.hull([up(seg(R - lin + .05), zt, zt + .02), up(seg(R + 8), lipTop, lipTop + 3)])]).subtract(up(core, -1, 400)));
        k.soft.push(up(join2([skin, ...ribs(0)]), t, zt)); k.cut.push(up(join2([seg(R + 20).subtract(circle(R - lin, 96).translate([0, -R]))]), t, zt).intersect(up(rect(-200, -60, 400, 120), t, zt - .01))); if (g) k.cut.push(up(join2(ribs(g)), t, zt));
        ghosts.push(box(-w / 2 - 4, .3, t + .1, w + 8, 34, p.hd - .4));
      } else { k.arm(0, w, 9, zt, 8); for (const x of [-w / 2 + 6, 0, w / 2 - 6]) k.gusset(x, 9, -lin - 8.95, 26); k.pad(0, w, zt); ghosts.push(box(-w / 2 - 25, .05, t + off + .05, w + 50, p.ht - 10, p.hd - .1)); }
      solids.push(...k.B); soft.push(...k.soft); cut.push(...k.cut);
      const ctl = CTL.indexOf(p.ctl), y0c = 64, base = halo ? 46 : p.ht, yB = Math.max(y0c + 44, base + (ctl === 3 ? 8 : p.drop + 8));
      if (ctl > 0) { // second plate for the controllers, screwed in front of the first one
        const c = kit(), xs = Math.min(p.cx, 112), z1 = t + p.cdp;
        const feet = ctl === 1 ? 26 : ctl === 2 ? p.cg + 28 : p.cg + 12, high = ctl === 3 ? yB + 60 : yB + 14, yS = ctl === 3 ? yB + 192 : yB + 96, low = ctl === 3 ? yB - 8 : yB - 26;
        for (const sg of [-1, 1]) { const x = sg * xs;
          if (ctl === 1) { c.arm(x, 16, 9, z1, 8, yB); c.pad(x, 16, z1, yB, 2.4); }
          if (ctl === 2) for (const q of [-1, 1]) { c.arm(x + q * (p.cg / 2 + 6), 12, 11, z1, 6, yB); c.pad(x + q * (p.cg / 2 + 6), 12, z1, yB, 2.4); }
          if (ctl === 3) { const hw = p.cg / 2 + .5, side = q => poly([[hw, 0], [hw + 4, 0], [hw + 4, t + p.cg + 6], [hw - 4, t + p.cg + 6], [hw - 4, t + p.cg + 5], [hw, t + p.cg + 1]].map(v => [v[0] * q, v[1]])[q < 0 ? 'reverse' : 'slice']()).extrude(60).rotate([90, 0, 0]).translate([x, yB + 58, 0]); c.B.push(side(-1), side(1), box(x - hw - 4, yB - 6, 0, 2 * hw + 8, 4.5, t + p.cg + 6)); c.pad(x, 2 * hw - 1, t + p.cg, yB, 0.01 + 1.6); }
        }
        const W2b = xs + feet / 2 + 6, xr = Math.min(130, W2b + 20), plan = join2([rrect(2 * W2b, high - low, 8).translate([0, (high + low) / 2]), rrect(44, high - y0c, 5).translate([0, (high + y0c) / 2]), ...(under ? [rrect(2 * xr, 40, 4).translate([0, yS - 20.05]), rrect(70, yS - low, 4).translate([0, (yS + low) / 2 - .05])] : [])]).offset(8, 'Round', 2, 32).offset(-8, 'Round', 2, 32), hole = [];
        for (const y of [y0c + 8, y0c + 24]) hole.push(Manifold.cylinder(t + 2, 2.3, 2.3, 32).translate([0, y, -1]), Manifold.cylinder(2.61, 2.3, 4.8, 32).translate([0, y, t - 2.6]));
        if (ctl === 3) for (const sg of [-1, 1]) hole.push(box(sg * xs - 8, yB - 20, t + 6, 16, 24, p.cg - 12)); // charging socket and wrist strap stay reachable
        if (under) { // this plate hangs from the shelf and carries the first one
          c.B.push(box(-xr + .05, yS - 7, 0, 2 * xr - .1, 7, 52)); for (const sg of [-1, 1]) { c.B.push(poly([[yS - 34, 0], [yS - 1, 0], [yS - 1, 50], [yS - 7, 50], [yS - 34, 6]]).extrude(6).rotate([90, 0, 90]).translate([sg > 0 ? xr - 6.1 : -xr + .1, 0, 0]));
            hole.push(Manifold.cylinder(12, 2.3, 2.3, 32).rotate([-90, 0, 0]).translate([sg * (xr - 14), yS - 9, 32]), Manifold.cylinder(2.61, 4.8, 2.3, 32).rotate([-90, 0, 0]).translate([sg * (xr - 14), yS - 7.01, 32])); } }
        bar = { 1: join([up(plan, 0, t), ...c.B]).subtract(join([...hole, ...c.soft, ...c.cut])), 2: join(c.soft) }; if (2 * W2b > SAFE) notes.push('Too wide for the bed: bring the controllers closer together.');
        solids.push(box(-22, y0c - 1, 0, 44, 33, 12)); // boss for the two screws
        ghosts.push(...[-1, 1].map(sg => ctl === 1 ? box(sg * xs - 24, yB + .1, 12 + t + .1, 48, 14, p.cdp - 1).add(box(sg * xs - 24, yB - p.drop + 14, 12 + t + .1, 10, p.drop, p.cdp - 1)).add(box(sg * xs + 14, yB - p.drop + 14, 12 + t + .1, 10, p.drop, p.cdp - 1)) : ctl === 2 ? box(sg * xs - p.cg / 2 - 10, yB + .1, 12 + t + .1, p.cg + 20, 40, p.cdp - 1).add(box(sg * xs - p.cg / 2 + 1, yB - p.drop + 5, 12 + t + .1, p.cg - 2, p.drop, p.cdp - 1)) : box(sg * xs - p.cg / 2, yB + .1, 12 + t + .1, p.cg, 180, p.cg - .3)));
      }
      S = { x0: -w / 2 - 6, x1: w / 2 + 6, y0: halo ? -34 : -lin - 9 - 28, y1: ctl > 0 ? y0c + 32 : 0, cx: 0, sy: 9.5, below: 150, above: base + 45, mark: 0, holes: ctl > 0 ? [y0c + 8, y0c + 24] : [], slice: [], gun: join(ghosts) };
    } else if (rest) { // the gun is laid on two arms: one through the trigger guard, one under the barrel, and a finger above the barrel so a heavy grip cannot tip it back
      const peg = p.kind === KIND[0], sp = peg ? Math.min(p.sp, Math.max(30, p.gl - 12)) : p.sp, zt = t + p.gw + fit + .6, gh = p.gh + fit, w1 = peg ? 20 : p.arm, w0 = peg ? p.peg : p.arm, h1 = 12, yT = gh + 5; // 5 mm of play above: lift the gun over the 4 mm lips
      const arm = (xc, w, h) => solids.push(poly([[-lin - h, 0], [-lin + .05, 0], [-lin + .05, zt], [0, zt], [4, zt + 4], [4, zt + 6], [-lin - h + 3, zt + 6], [-lin - h, zt + 3]]).extrude(w).rotate([90, 0, 90]).translate([xc - w / 2, 0, 0]));
      const gusset = (xc, w, y, sg) => solids.push(poly([[y, 0], [y + sg * 12, 0], [y, t + 16]][sg < 0 ? 'reverse' : 'slice']()).extrude(w - .2).rotate([90, 0, 90]).translate([xc - w / 2 + .1, 0, 0]));
      const pads = (xc, w, y, sg, an, dp) => { const n = Math.max(1, Math.floor(w / 9)), nk = n > 1 ? 3 : 2.6; F2.push(rect(xc - w / 2, sg < 0 ? y - lin : y, w, lin)); for (let q = 0; q < n; q++) { const x = xc - w / 2 + w * (q + .5) / n, k = gr => { const c = tooth(0, nk, dp, an, gr); return (sg < 0 ? c.mirror([0, 1]) : c).translate([x, y + sg * lin]); }; F2.push(k(0)); K2.push(k(g)); } cut.push(up(rect(xc - w / 2 - .1, sg < 0 ? y - lin : y - .1, w + .2, lin + .1), t, zt)); };
      arm(-sp, w1, h1); gusset(-sp, w1, -lin - h1 + .05, -1); pads(-sp, w1, 0, -1, p.angle, kd);
      arm(0, w0, peg ? 11 : h1); if (!peg) gusset(0, w0, -lin - h1 + .05, -1); pads(0, w0, 0, -1, peg ? Math.min(p.angle, 18) : p.angle, peg ? 2.2 : kd);
      if (peg) { solids.push(box(-sp - 10, yT + lin - .05, 0, 20, 9.05, zt + 2)); gusset(-sp, 20, yT + lin + 8.95, 1); pads(-sp, 20, yT, 1, p.angle, kd); }
      soft.push(up(join2(F2), t, zt)); if (g) cut.push(up(join2(K2), t, zt));
      const cx = peg ? -sp * .35 : -sp / 2, c = p.gw + Math.min(0, fit), z = t + .05, gh2 = p.gh + Math.min(0, fit);
      S = { x0: -sp - w1 / 2 - 6, x1: w0 / 2 + 6, y0: -lin - h1 - 13, y1: peg ? yT + lin + 22 : 0, cx, sy: peg ? gh / 2 - 20.5 : 0, below: peg ? 106 : 60, above: peg ? 0 : p.gh + 42, mark: cx, slice: [rect(-sp - w1 / 2, -lin - 9, w1, 9), ...(peg ? [rect(-sp - 10, yT + lin, 20, 9), rect(-sp - 17.9, -lin - 9, 8, yT + 2 * lin + 18)] : [])],
        gun: join(peg ? [box(-p.gl, .05, z, p.gl + p.rear, gh2, c), box(-19, -28, z + c * .25, 4, 28.1, c * .5), box(-19, -30, z + c * .25, 45, 4, c * .5), box(24, -92, z + c * .1, 38, 92.1, c * .8)] : [box(-sp - w1 / 2 - 40, .05, z, sp + w1 + 80, gh2, c)]) };
    } else {
    // channel walls with a 45 degree lip in front, soft liner keyed into them, soft cap where the trigger guard rests
    const lip = 4, prof = sg => poly([[xo - .05, 0], [xe, 0], [xe, zTop + lip + 1.6], [xo - lip, zTop + lip + 1.6], [xo - lip, zTop + lip], [xo - .05, zTop + .05]].map(q => [q[0] * sg, q[1]])[sg < 0 ? 'reverse' : 'slice']()).extrude(E).rotate([90, 0, 0]);
    const nT = Math.max(2, Math.floor(E / 16));
    for (const sg of [-1, 1]) {
      const inward = c => c.rotate(-90 * sg).translate([sg * xo, 0]); // teeth point outwards, into the wall
      F2.push(rect(sg > 0 ? xi : -xo, -E, lin, E + (sg > 0 ? lin : 0))); if (sg > 0) F2.push(rect(xi, 0, lin + wall, lin));
      for (let i = 0; i < nT; i++) { const y = -E * (i + .5) / nT, k = gr => inward(tooth(0, 3, kd, p.angle, gr)).translate([0, y]); F2.push(k(0)); K2.push(k(g)); }
    }
    const capK = gr => tooth(xo + wall / 2 + .4, 1.8, 2, Math.min(p.angle, 15), gr).mirror([0, 1]); F2.push(capK(0)); K2.push(capK(g));
    soft.push(turn(up(join2(F2), t, zTop))); cut.push(turn(up(join2([rect(xi, -E - .1, lin, E + .1), rect(-xo, -E - .1, lin, E + .2)]), t, zTop))); if (g) cut.push(turn(up(join2(K2), t, zTop)));
    for (const y of [-E * .25, -E * .75]) { soft.push(turn(join([up(rrect(Math.max(12, bw - 12), 12, 3).translate([0, y]), t, t + fp), plug(0, y, t, 2.4, 3, p.angle, -1)]))); if (g) cut.push(turn(plug(0, y, t, 2.4, 3, p.angle, -1, g))); }
    solids.push(turn(join([prof(-1), prof(1)])));
      const cs = [[-xe, 0], [xe, 0], [-xe, -E], [xe, -E]].map(q => at(...q)), low = n => Math.min(...cs.map(q => q[n])) - 4, high = n => Math.max(...cs.map(q => q[n])) + 4, zc = t + fp + .1 + p.gw / 2, gn = Math.min(0, fit);
      S = { x0: low(0), x1: high(0), y0: low(1), y1: high(1), cx: 0, sy: high(1) - 6.5, below: Math.max(p.gl * ca + (bw / 2) * sa + 30, (p.gh / 2 + 95) * sa - 48 * ca + 12), above: (p.rear + E) * ca + (bw / 2) * sa + 13, mark: flat ? -34 : 20, slice: [rect(xo, -E, wall, E), rect(-xe, -E, wall, E), rect(-xe, -E - 5, 2 * xe, 5.1)],
        gun: turn(join([box(-(p.gh + gn) / 2, -p.gl, t + fp + .05, p.gh + gn, p.gl + p.rear, p.gw + gn), box(p.gh / 2 - 1, lin + .1, zc - p.gw * .3, 26, 45, p.gw * .6), box(p.gh / 2 - 1, 48, zc - p.gw * .4, 92, 42, p.gw * .8)])) };
    }
    const { x0, x1, y0, y1, cx, sy } = S;
    // back plate: also the front flange of the cable spool, which is screwed on from the front, above the channel
    const slab = (xa, xb, ya, yb, rr = 6) => rrect(xb - xa, yb - ya, rr).translate([(xa + xb) / 2, (ya + yb) / 2]), cav = [];
    const xa = Math.min(cx - 50, under ? x0 - 18 : x0), xb = Math.max(cx + 50, under ? x1 + 18 : x1), y2 = Math.max(sy + 48.5, rest ? y1 : 0), yb = Math.min(y0 - (foot ? 0 : rest ? 14 : 24), sy - 48.5), plan = [slab(xa, xb, yb, y2)];
    let accent = null, bottom = yb;
    for (const sg of [-1, 1]) {
      cav.push(Manifold.cylinder(t + 2, 2.3, 2.3, 32).translate([cx + sg * 22, sy + 20.5, -1]), Manifold.cylinder(2.61, 2.3, 4.8, 32).translate([cx + sg * 22, sy + 20.5, t - 2.6]));
      const xe2 = sg > 0 ? xb : xa; cav.push(up(rect(sg > 0 ? xe2 - 9 : xe2 - 1, y2 - 24, 10, p.cord + .4).add(circle(p.cord / 2 + .5, 32).translate([xe2 - sg * 9, y2 - 24 + p.cord / 2 + .2])), -1, t + 1)); // cable notches
    }
    for (const y of S.holes || []) cav.push(Manifold.cylinder(14, 1.7, 1.7, 24).translate([0, y, -1]));
    if (!foot && p.named !== false) { const m = mark(p); if (m) { accent = m.extrude(1.01).translate([Math.min(xb - 38, Math.max(xa + 38, S.mark)), rest ? yb + 9 : y0 - 13, t - 1]); cav.push(accent); } }
    if (foot) { // stem down to the foot: low enough for the muzzle and the grip to clear it
      bottom = -Math.max(S.below, 34 - yb); plan.push(slab(cx - 17.95, cx + 17.95, bottom + .05, bottom + 40, 2), slab(cx - 30, cx + 30, bottom + 26, yb + 20, 4)); solids.push(box(cx - 18, bottom, 0, 36, 24, 12));
      cav.push(Manifold.cylinder(14, 1.7, 1.7, 24).translate([cx, bottom + 11, -1]));
    } else if (under && !bar) {
      const top = Math.max(S.above, y2 + 1, rest ? y1 + 8 : 0); if (top > y2 - 3) plan.push(slab(xa, xb, yb + 20, top - .05, 4)); solids.push(box(xa + .05, top - 7, 0, xb - xa - .1, 7, 52));
      for (const sg of [-1, 1]) solids.push(poly([[top - 34, 0], [top - 1, 0], [top - 1, 50], [top - 7, 50], [top - 34, 6]]).extrude(6).rotate([90, 0, 90]).translate([sg > 0 ? xb - 6.1 : xa + .1, 0, 0]));
      for (const x of [xa + 13, xb - 13]) cav.push(Manifold.cylinder(12, 2.3, 2.3, 32).rotate([-90, 0, 0]).translate([x, top - 9, 32]), Manifold.cylinder(2.61, 4.8, 2.3, 32).rotate([-90, 0, 0]).translate([x, top - 7.01, 32]));
    }
    if (foot && !rest) cav.push(turn(box(-bw / 2, -p.gl - 3, t, bw, p.gl + 3, bt + 40))); // the stem stays clear of the barrel
    solids.push(up(join2(plan), 0, t));
    if (accent) accent = accent.intersect(up(join2(plan), 0, t));
    const body = join(solids).subtract(join(cav)).subtract(join([...cut, ...soft])), flex = join(soft);
    if (p.test) { // an 8 mm slice of the channel
      const near = c => rest ? c.intersect(rect(-900, -900, 900 - (p.kind === KIND[0] ? p.peg : p.arm) / 2 - .5, 1800)) : c, F = up(near(join2(F2)), t, t + 8);
      notes.push('Fit test: only the part that touches your object.'); const B = up(join2(S.slice), t, t + 8).subtract(join([F, up(near(join2(K2)), t, t + 8)]));
      return { ...finish([{ slot: 1, solid: B.translate([0, E / 2, -t]) }, { slot: 2, solid: F.translate([0, E / 2, -t]) }], notes), bodies: 1 };
    }
    const all = join([body, flex]).boundingBox(), size = all.max.map((v, i) => v - all.min[i]); if (Math.max(size[0], size[1]) > SAFE) notes.push('Too large for the bed: choose another position or smaller sizes.');
    const mx = -(all.min[0] + all.max[0]) / 2, my = -(all.min[1] + all.max[1]) / 2, holder = [{ slot: 1, solid: body }, { slot: 2, solid: flex }, { slot: 4, solid: accent }].filter(q => q.solid);
    const deep = vr ? 198 : 118, base = foot ? show({ ...p, cw: 243, cd: deep - 38, exit: 'The top', ch: 30, lean: 0, width: 100, depth: 0, high: 0, space: 0, tilt: 0, base: false, count: 0, clear: 0, reach: 0, foot: true, test: false, plate: 'Foot', mount: p.mount === GUNMOUNT[1] ? 'Free-standing' : 'Screwed on top of a shelf' }) : null, body1 = vr ? 'Headset holder' : 'Gun holder', plates = [body1, ...(bar ? ['Controller bar'] : []), 'Cable spool', ...(base ? ['Foot'] : hive ? ['Honeycomb panel'] : [])], back = [], H = p.spool, one = list => ({ ...finish(list.filter(q => q.solid), notes), plates, bodies: 1 });
    if (p.plugt > H - 4) notes.push('The plug pocket is shallower than the plug: give the cable more room.');
    const sp = spool(p, H, hive ? 'hive' : foot || under ? 'flange' : 'wall');
    if (p.plate === 'Cable spool') return one([{ slot: 1, solid: sp[1] }, { slot: 2, solid: sp[2] }]);
    if (!hive) back.push({ slot: 1, solid: sp[1].translate([cx, sy, -sp.depth]) });
    if (hive) {
      const wall = p.bare ? null : hang(p, notes), flip = m => m.rotate([180, 0, 0]).translate([cx, sy, 0]); if (wall && p.plate === 'Honeycomb panel') return one([{ slot: 1, solid: wall.flat }]);
      const at = wall && wall.solid.translate([cx - PITCH - wall.cell[0], sy - ROW - wall.cell[1], -H - PANEL]);
      back.push({ slot: 1, solid: flip(sp[1]) }, { slot: 2, solid: at ? flip(sp[2]).subtract(at) : flip(sp[2]) }); if (at) back.push({ slot: 1, solid: at }); // the soft strips are squeezed by 0.1 mm once clipped
    }
    if (p.plate === 'Foot' && base) return { ...base, plates, notes };
    if (bar && p.plate === 'Controller bar') { const b = bar[1].boundingBox(), mv = m => m.translate([0, -(b.min[1] + b.max[1]) / 2, 0]); if (b.max[1] - b.min[1] > SAFE) notes.push('Too large for the bed: choose another position or smaller sizes.'); return one([{ slot: 1, solid: mv(bar[1]) }, { slot: 2, solid: mv(bar[2]) }]); }
    if (bar) for (const k of [1, 2]) back.push({ slot: k, solid: bar[k].translate([0, 0, 12]) });
    if (p.plate === body1) return { ...finish(holder.map(q => ({ ...q, solid: q.solid.translate([mx, my, 0]) })), notes), plates, bodies: 1 };
    // assembled view, standing up
    if (vr && p.mount === GUNMOUNT[1]) notes.push('Free-standing: check that it does not tip forward, or screw the foot down.');
    const free = p.mount === GUNMOUNT[1], stand = m => m.rotate([90, 0, 0]).translate(base ? [-cx, deep / 2 - 6, 9 + (free ? pad16 : 0) - bottom] : [0, 0, -all.min[1]]);
    const gun = S.gun;
    const list = [1, 2, 3, 4].map(slot => { const m = [...holder, ...back].filter(q => q.slot === slot).map(q => stand(q.solid)); base?.parts.filter(q => q.slot === slot).forEach(q => m.push(q.solid)); return { slot, solid: m.length ? join(m) : null }; });
    const lowest = Math.min(...list.filter(q => q.solid).map(q => q.solid.boundingBox().min[2])), drop = m => m && m.translate([0, 0, -lowest]);
    return { ...finish(list.map(q => ({ ...q, solid: drop(q.solid) })), notes), plates, assembled: true, ghosts: [drop(stand(gun))], bodies: 0, anchor: hive ? [cx, H, sy - all.min[1] - lowest] : null };
  }

  // Honeycomb wall: pointy-top cells, 20 mm opening, 23.6 mm pitch, 8 mm thick, with a snap groove half way down.
  const CELL = 20, PITCH = 23.6, ROW = PITCH * Math.sqrt(3) / 2, PANEL = 8;
  const hexagon = af => poly([0, 1, 2, 3, 4, 5].map(i => [af / Math.sqrt(3) * Math.cos(rad(60 * i + 30)), af / Math.sqrt(3) * Math.sin(rad(60 * i + 30))]));
  const cellAt = (c, q) => [c * PITCH + (q % 2 ? PITCH / 2 : 0), q * ROW];
  function comb(cols, rows, clips) {
    const cone = (a, za, b, zb) => Manifold.hull([up(hexagon(a), za, za + .01), up(hexagon(b), zb - .01, zb)]);
    const cell = join([up(hexagon(CELL), -1, PANEL + 1), cone(CELL, 2.8, 21.2, 4), cone(21.2, 3.98, CELL, 5.2), cone(CELL, PANEL - .6, CELL + 1.4, PANEL + .1)]);
    const hole = join([Manifold.cylinder(PANEL + 2, 2.3, 2.3, 32).translate([0, 0, -1]), Manifold.cylinder(2.61, 2.3, 4.8, 32).translate([0, 0, PANEL - 2.6])]), solid = [], cut = [];
    for (let q = 0; q < rows; q++) for (let c = 0; c < cols; c++) { const [x, y] = cellAt(c, q), corner = (q === 0 || q === rows - 1) && (c === 0 || c === cols - 1); solid.push(hexagon(PITCH + .02).translate([x, y])); cut.push((corner ? hole : cell).translate([x, y, 0])); }
    const tabs = [], sockets = [], face = (c, q, deg, m) => m.translate([PITCH / 2, 0, 0]).rotate([0, 0, deg]).translate([...cellAt(c, q), 0]);
    if (clips) { // flared tabs on the right and top edges, sockets on the left and bottom: every panel is identical and drops onto its neighbours from the front
      const shape = gr => tooth(0, 5, 4, 18, gr).add(rect(-2.5 - gr, -.6, 5 + 2 * gr, .7)).rotate(-90), ridge = (w, d) => Manifold.hull([box(3.9, -w, 2.6, .02, 2 * w, 2.8), box(3.9, -w, 3.7, .1 + d, 2 * w, .6)]);
      const tab = join([up(shape(0), .2, PANEL - .2), ridge(2.4, .25)]), socket = join([up(shape(.15), -1, PANEL + 1), ridge(2.8, .5)]);
      for (const q of [0, rows - 1]) { tabs.push(face(cols - 1, q, 0, tab)); sockets.push(face(0, q, 180, socket.mirror([1, 0, 0]))); }
      for (const c of [0, cols - 1]) { tabs.push(face(c, rows - 1, 120, tab)); sockets.push(face(c, 0, 300, socket.mirror([1, 0, 0]))); }
    }
    const base = up(clips ? join2(solid).offset(-.1, 'Miter') : join2(solid), 0, PANEL).subtract(join([...cut, ...sockets]));
    return clips ? join([base, ...tabs]) : base;
  }
  function hang(p, notes) { // a panel with the cell where the lower left plug of a spool goes
    const cols = Math.round(p.pcols), rows = Math.round(p.prows), solid = comb(cols, rows, p.clips);
    if ((cols + .5) * PITCH > SAFE || (rows - 1) * ROW + PITCH * 1.1548 > SAFE) notes.push('Too large for the bed: use several smaller panels side by side.');
    return { solid, cols, rows, flat: solid.translate([-(cols - .5) * PITCH / 2 + PITCH / 2, -(rows - 1) * ROW / 2, 0]), cell: cellAt(Math.floor((cols - 3) / 2), 2 * Math.floor((rows - 3) / 4)) };
  }
  // Honeycomb wall on its own, shown with two panels, a light gun and a controller as an example.
  function wall(p) {
    const notes = [], h = hang(p, notes), plates = ['Honeycomb panel'];
    if (p.plate === 'Honeycomb panel') return { ...finish([{ slot: 1, solid: h.flat }], notes), plates, bodies: 1 };
    const W = h.cols * PITCH, upright = m => m.rotate([90, 0, 0]).translate([0, PANEL, 0]), both = [h.solid, h.solid.translate([W, 0, 0])].map(upright), sets = { 1: [...both], 2: [], 4: [] }, ghosts = [], panels = join(both), keep = { pcols: p.pcols, prows: p.prows, clips: p.clips, slack: .25, angle: p.angle, keyDepth: p.keyDepth, gap: p.gap, mount: GUNMOUNT[4], bare: true };
    const hook = (part, c, q, dx) => { const [x, y] = cellAt(c, q), mv = m => m.translate([x + PITCH + dx - part.anchor[0], -part.anchor[1], y + ROW - part.anchor[2]]); part.parts.forEach(k => sets[k.slot].push(k.slot === 2 ? mv(k.solid).subtract(panels) : mv(k.solid))); ghosts.push(...part.ghosts.map(mv)); };
    if (p.demo !== false) {
      const c = Math.floor((h.cols - 3) / 4);
      if (h.cols > 5) hook(cradle({ ...defaults('cradle'), ...DESIGNS.cradle.presets['NES Zapper (estimate)'], ...keep }), c, 2 * Math.floor((h.rows - 3) / 4), 0);
      hook(stand({ ...defaults('stand'), ...DESIGNS.stand.presets['Mega Drive'], ...keep, count: 1 }), h.cols - 3, 0, W);
    }
    const parts = [1, 2, 4].filter(k => sets[k].length).map(k => ({ slot: k, solid: join(sets[k]) })), lowest = Math.min(...parts.map(q => q.solid.boundingBox().min[2])), mv = m => m.translate([-W + PITCH / 4, 0, -lowest]);
    return { ...finish(parts.map(q => ({ ...q, solid: mv(q.solid) })), notes), plates, assembled: true, ghosts: ghosts.map(mv), bodies: 0 };
  }
  // Cable spool: the core stands on the back of the holder, four soft-sided plugs snap into the panel.
  // The plug goes into a pocket of the core first, then the cable is wound over it.
  function spool(p, H, mode) {
    const pt = Math.min(p.plugt + .6, H - 3.5), pw = p.plugw + .8, core = rrect(70, 69, 12), pilots = [-22, 22], post = mode === 'post'; // post: for the controller arm, screws one above the other
    if (mode !== 'hive' && !post) { // printed with the wall side down, pocket open towards the holder
      const fl = mode === 'flange' ? 3 : 0, Z = H + fl, cut = [box(-22, -9 - pw / 2, Z - pt, 60, pw, pt + 1), ...pilots.map(x => Manifold.cylinder(15, 1.7, 1.7, 24).translate([x, 20.5, Z - 14]))];
      if (!fl) for (const [x, y] of [[0, 27], [-28.5, -20]]) cut.push(Manifold.cylinder(Z + 2, 2.3, 2.3, 32).translate([x, y, -1]), Manifold.cylinder(Z - 4, 4.8, 4.8, 32).translate([x, y, 6.6]), Manifold.cylinder(2.61, 2.3, 4.8, 32).translate([x, y, 4])); // wall screws, heads sunk in the core
      return { 1: join([up(core, 0, Z), ...(fl ? [up(rrect(93, 93, 16), 0, fl)] : [])]).subtract(join(cut)), 2: null, depth: Z };
    }
    if (post) H += 3; const pocket = post ? box(-22, -pw / 2, 3, 60, pw, pt) : box(-22, 9 - pw / 2, -1, 60, pw, pt + 1), af = CELL - 2 * p.slack, h = af / 2, k = p.keyDepth > 1.8 ? 1.8 : p.keyDepth, B = [up(rrect(70, 69, 12), 0, H)], F = [], K = []; if (post) B.push(up(rrect(93, 93, 16).subtract(join2([-1, 1].map(q => rect(24, q > 0 ? 36 : -48, p.cord + .6, 12)))), 0, 3));
    for (const x of [-PITCH, PITCH]) for (const y of [-ROW, ROW]) {
      B.push(up(hexagon(af), H - .5, H + PANEL - .6).translate([x, y, 0]));
      for (const sg of [-1, 1]) { // soft strip on each side flat, with a bump for the groove of the panel
        const put = m => m.translate([x, y, 0]), key = gr => tooth(0, 3, k, p.angle, gr).rotate(sg > 0 ? 90 : -90).translate([sg * (h - 1), 0]), strip = sg > 0 ? rect(h - 1, -3.5, 1 + p.slack + .1, 7) : rect(-h - p.slack - .1, -3.5, 1 + p.slack + .1, 7), z0 = H - 1.5, z1 = H + PANEL - .6;
        const X = (a, b, za, zb) => sg > 0 ? box(a, -3, za, b - a, 6, zb - za) : box(-b, -3, za, b - a, 6, zb - za);
        F.push(put(join([up(strip.add(key(0)), H + .01, z1), up((sg > 0 ? rect(h - 1, -3.5, 1, 7) : rect(-h, -3.5, 1, 7)).add(key(0)), z0, H + .02), Manifold.hull([X(h, h + p.slack + .05, H + 2.8, H + 5.2), X(h, h + p.slack + .55, H + 3.8, H + 4.2)])])));
        K.push(put(up(key(p.gap), z0, z1 + 1)));
      }
    }
    const flex = join(F), body = join(B).subtract(join([...(p.gap ? K : []), flex, pocket, ...(post ? [-26.5, 26.5].map(y => Manifold.cylinder(17, 1.7, 1.7, 24).translate([0, y, -1])) : pilots.map(x => Manifold.cylinder(15, 1.7, 1.7, 24).translate([x, -20.5, -1])))])); // mirrored: this part is turned over when mounted
    return { 1: body, 2: flex, depth: H };
  }

  // 4. Pull coupons: six joint shapes, same section, two hook holes each.
  const JOINTS = ['FLAT', 'POST', 'V15', 'V30', 'TEE', 'HOLES'];
  function coupons(p) {
    const w = 24, L = 42, T = p.thickness, kd = Math.min(p.keyDepth + 1.5, 5), g = p.gap, B = [], F = [], A = [];
    JOINTS.forEach((kind, i) => {
      const x = (i - 2.5) * (w + 8), hole = y => circle(3.2, 40).translate([0, y]);
      let key = null, keyG = null;
      const mk = f => join2([f(-6), f(6)]);
      if (kind === 'POST' || kind === 'V15' || kind === 'V30') { const an = kind === 'POST' ? 0 : kind === 'V15' ? 15 : 30; key = mk(c => tooth(c, 4, kd, an)); keyG = mk(c => tooth(c, 4, kd, an, g)); }
      if (kind === 'TEE') { const f = gr => mk(c => rect(c - 1.6 - gr, -.01, 3.2 + 2 * gr, kd + gr).add(rect(c - 3.6 - gr, kd * .55 - gr, 7.2 + 2 * gr, kd * .45 + 2 * gr))); key = f(0); keyG = f(g); }
      let R = rect(-w / 2, 0, w, L), S = rect(-w / 2, -L, w, L);
      let r3, s3;
      if (kind === 'HOLES') { // flexible tongue laced through the rigid part: three round rivets joined on both faces
        const lap = kd + 5, sk = Math.max(.8, T * .25), pins = join2([-7, 0, 7].map(c => circle(2.2, 40).translate([c, lap / 2]))), tongue = rect(-w / 2, -.01, w, lap);
        s3 = join([up(S, 0, T), up(tongue, 0, sk), up(tongue, T - sk, T), up(pins, 0, T)]);
        r3 = up(R, 0, T).subtract(join([up(tongue.offset(g, 'Miter'), -1, sk), up(tongue.offset(g, 'Miter'), T - sk, T + 1), up(pins.offset(g, 'Round'), 0, T), s3]));
      } else {
        if (key) { S = S.add(key); R = R.subtract(keyG).subtract(key); }
        s3 = up(S, 0, T); r3 = up(R, 0, T);
      }
      const drill = up(hole(L - 8).add(hole(-L + 8)), -1, T + 1);
      const txt = label(kind, .72).extrude(.61).translate([0, L - 18.5, T - .6]);
      A.push(txt.translate([x, 0, 0])); B.push(r3.subtract(drill).subtract(txt).translate([x, 0, 0])); F.push(s3.subtract(drill).translate([x, 0, 0]));
    });
    const acc = join(A);
    return finish([{ slot: 1, solid: join(B) }, { slot: 2, solid: join(F) }, { slot: 4, solid: acc.intersect(box(-200, -200, 0, 400, 400, T)) }], []);
  }

  // 5. Port block: holds the socket ends of controller extension cables. Printed roof down, so every pocket is open
  // upwards; in use that open side faces the furniture and traps the sockets.
  function ports(p) {
    p = { ...p, sw: p.sw + (p.fit || 0), sh: p.sh + (p.fit || 0) };
    const notes = [], n = p.test ? 1 : Math.round(p.count), kd = Math.min(p.keyDepth, 2.4), g = p.gap, lin = 2, air = 1.2, sq = .6, wall = 8, ear = 15, rear = Math.max(6, 36 - p.sd);
    const pw = p.sw + 2 * (air + lin), D = p.sd + rear, z0 = PHT + 4, H = z0 + p.sh;
    const W = Math.max(p.test ? 0 : PL + 8, n * pw + (n - 1) * wall + 2 * ear);
    if (W > SAFE) notes.push('Too wide for the bed: use fewer or narrower sockets.');
    const lid = p.lid && !p.test, saddle = lid ? Math.max(0, (p.sh - p.cable) / 2) : 0; // with the lid, the cable is pinched half way up
    const flex = [], cav = [], y0 = -D / 2, y1 = D / 2 - rear, L = y1 - y0;
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * (pw + wall);
      cav.push(box(x - pw / 2, y0 - 1, z0, pw, L + 1, p.sh + 1), box(x - p.cable / 2, y1 - 1, z0 + saddle, p.cable, rear + 2, p.sh + 1));
      for (const s of [-1, 1]) { // keyed soft wall with ribs that squeeze the socket
        const side = c => c.rotate(-90 * s).translate([x + s * pw / 2, 0]); // local +y points into the rigid wall
        const c = [rect(-L / 2 + 1, -lin, L - 2, lin)], v = [], k = Math.max(2, Math.floor(L / 13)), ribs = Math.max(2, Math.round(L / 9));
        const oy = (y0 + y1) / 2;
        for (let j = 0; j < k; j++) { const t = -L / 2 + L * (j + .5) / k; c.push(tooth(t, 3, kd, p.angle)); v.push(tooth(t, 3, kd, p.angle, g)); }
        for (let j = 0; j < ribs; j++) c.push(rect(-L / 2 + 1 + (L - 3.2) * j / (ribs - 1), -lin - air - sq, 1.2, air + sq + .1));
        flex.push(up(side(join2(c)).translate([0, oy]), z0, H)); cav.push(up(side(join2(v)).translate([0, oy]), z0, H + 1));
      }
    }
    const nb = Math.min(p.keyDepth, 3);
    if (!p.test) for (const s of [-1, 1]) {
      const x = s * (W / 2 - 7);
      if (lid) for (const y of [-D / 2 + 7, D / 2 - 7]) cav.push(Manifold.cylinder(9, 2.3, 2.3, 32).translate([x, y, H - 8]), Manifold.cylinder(3.7, 2.9, 2.9, 32).translate([x, y, H - 7.5])); // snap holes for the lid
      if (p.mount === 'Free-standing' && lid) continue;
      if (p.mount === 'Free-standing') { // soft foot instead of a screw
        flex.push(up(rrect(10, D - 8, 3).translate([x, 0]), H, H + 1.2)); 
        for (const y of [-D / 4, D / 4]) { flex.push(plug(x, y, H, nb, 2, Math.min(p.angle, 25), -1)); cav.push(plug(x, y, H, nb, 2, Math.min(p.angle, 25), -1, g)); }
      } else cav.push(Manifold.cylinder(H + 2, 2.3, 2.3, 40).translate([x, 0, -1]), Manifold.cylinder(H - 7, 4.9, 4.9, 40).translate([x, 0, -1]), Manifold.cylinder(2.61, 4.9, 2.3, 40).translate([x, 0, H - 8.01]));
    }
    if (p.test) { // one bare pocket on a thin floor
      notes.push('Fit test: only the part that touches your object.');
      const low = m => m.translate([0, 0, 2 - z0]);
      return finish([{ slot: 1, solid: low(up(rrect(W - 16, D, 3), z0 - 2, H).subtract(join(cav))) }, { slot: 2, solid: low(join(flex)) }], notes);
    }
    const np = nameplate(p, notes, p.mount !== 'Under a shelf'), put = m => m && m.translate([0, y0, 2]);
    cav.push(put(np.hole)); if (p.light) cav.push(put(np.chamber), box(PL / 2 - 4, y0 + LT - .01, 2, W, LS, PHT)); // strip slides in from the side
    const body = up(rrect(W, D, 3), 0, H).subtract(join(cav));
    const flipped = [-1, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1], turn = p.mount === 'Under a shelf' ? null : flipped, block = { 1: body, 2: join(flex), 3: put(np.lens), 4: put(np.accent) };
    const list = o => [1, 2, 3, 4].map(slot => ({ slot, solid: o[slot] }));
    if (!lid) return finish(list(block), notes, turn);
    // clip-on lid, printed inside up: soft pegs snap into the block, one soft tongue per socket presses on the cable
    const lt = 2.4, free = p.mount === 'Free-standing', plate = rrect(W, D, 3), soft = [], cut = [];
    for (const s of [-1, 1]) for (const y of [-D / 2 + 7, D / 2 - 7]) {
      const x = s * (W / 2 - 7), at = (h, a, b, z) => Manifold.cylinder(h, a, b, 32).translate([x, y, z]);
      soft.push(at(lt, 3.8, 2.2, 0), at(6.8, 2.2, 2.2, lt - .01), at(.8, 2.2, 2.7, lt + 4), at(1, 2.7, 2.7, lt + 4.8), at(.9, 2.7, 1.8, lt + 5.8)); cut.push(at(lt, 3.8, 2.2, 0));
    }
    const reach = saddle + .6, tl = rear - 1.4, tw = p.cable - .6;
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (pw + wall), y = y1 + .7, root = join([box(x - tw / 2 - 1.5, y, 0, tw + 3, tl, 1.2), box(x - tw / 2, y, 1.19, tw, tl, lt - 1.19)]); cut.push(root); soft.push(root, box(x - tw / 2, y, lt - .01, tw, tl, reach)); }
    if (free) soft.push(up(plate, -1.2, 0)); else for (const s of [-1, 1]) cut.push(Manifold.cylinder(5, 2.3, 2.3, 32).translate([s * (W / 2 - 7), 0, -1]));
    const cover = { 1: up(plate, 0, lt).subtract(join(cut)), 2: join(soft) }, names = ['Port block', 'Lid'];
    if (p.plate === 'Port block') return { ...finish(list(block), notes, turn), plates: names };
    if (p.plate === 'Lid') return { ...finish(list({ 1: cover[1].translate([0, 0, free ? 1.2 : 0]), 2: cover[2].translate([0, 0, free ? 1.2 : 0]) }), notes), plates: names };
    const place = m => m.rotate([0, 180, 0]).translate([0, 0, H + lt]), real = m => m && (turn ? m.rotate([0, 180, 0]).translate([0, 0, H + lt + (free ? 1.2 : 0)]) : m);
    return { ...finish(list({ 1: real(join([body, place(cover[1])])), 2: real(join([block[2], place(cover[2])])), 3: real(block[3]), 4: real(block[4]) }), notes), plates: names, assembled: true, bodies: 0 };
  }

  // 6. Controller stand: the floating arm of the display stand, on its own lit foot, or screwed to the furniture.
  const stand = p => show({ ...p, solo: true, width: 100, depth: 0, high: 0, space: 0, tilt: 0, base: false, count: p.ch > 100 ? 1 : p.count, tall: p.ch > 100 && Math.round(p.count) > 1, foot: p.mount === 'Free-standing' || p.mount === 'Screwed on top of a shelf' });

  // 7. Display stand: tilted console base (two legs, two bars) plus a floating controller arm with a cable cleat behind it.
  // Side profiles use u = front to back, v = up, and are printed lying flat, so nothing needs support.
  const SIDE = [0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1]; // (u, v, thickness) to (y, z, x)
  function show(p) {
    if (!p.base && !p.foot && Math.round(p.count) === 0) p = { ...p, base: true }; // never an empty plate
    const notes = [], a = rad(p.tilt), ca = Math.cos(a), sa = Math.sin(a), b = rad(p.lean), cb = Math.cos(b), sb = Math.sin(b);
    const onBase = p.mount === 'On the console stand' || p.foot, back = p.mount === 'Screwed to a back panel', under = p.mount === 'Under a shelf', hive = p.mount === GUNMOUNT[4], n = Math.round(p.count), low = p.exit === 'The bottom', cord = p.cord || 4, ex = low ? cord + 3 : 0;
    const g = p.gap, kd = Math.min(p.keyDepth, 2.8), T = 14, W2 = p.test ? 8 : 36, hf = 26, fl = .2, pad = 1.6, tail = 24;
    const frame = p.base && p.style !== 'Light legs' ? dock({ ...p, cable: 40, slot: onBase && n > 0 }) : null; // the console dock itself
    if (frame) notes.push(...frame.notes);
    const reach = p.reach || 0, D = p.depth + 2, Eu = frame ? frame.dims.D + frame.dims.di : 8 + D * ca, Ev = frame ? frame.dims.top + frame.dims.rise : hf + D * sa, cd = p.cd + (p.fit || 0),
      Lb = p.foot ? Math.max(118, Math.min(250, (cd + 4) * cb + 34 + reach)) : Eu + (onBase ? p.space + tail : 26), xl = Math.max(52, Math.min(124, p.width / 2 - 20));
    if (p.tall) notes.push('This controller is too tall to hold two on one arm: only one is shown.');
    let anchor = null; const ghosts = [], pieces = {}, softer = cs => cs.offset(5, 'Round', 2, 32).offset(-6.8, 'Round', 2, 32).offset(1.8, 'Round', 2, 32);
    // soft strip on top of a rigid edge: teeth point down (-y) in its own frame, then `put` moves it into place
    const strip = (x0, x1, put, tooth0 = x0, tooth1 = x1) => { const len = tooth1 - tooth0, k = Math.max(2, Math.floor(len / 16)), F = [rect(x0, 0, x1 - x0, pad)], K = []; for (let j = 0; j < k; j++) { const x = tooth0 + len * (j + .5) / k; F.push(tooth(x, 3, kd, p.angle).mirror([0, 1])); K.push(tooth(x, 3, kd, p.angle, g).mirror([0, 1])); } return { F: put(join2(F)), K: put(join2(K)) }; };

    if (frame) {
      const at = Object.fromEntries(frame.parts.map(q => [q.slot, q.solid])), move = m => m.translate([0, frame.dims.D / 2, 0]);
      ghosts.push(Manifold.cube([p.width, p.depth, p.high]).translate([-p.width / 2, -frame.dims.di, 1.25]).rotate([p.tilt, 0, 0]).translate([0, 0, frame.dims.top]));
      pieces['Console dock'] = { flat: at, bodies: 1, set: [move], raw: at };
      if (onBase && n) { // link: a dovetail under the back of the dock, a low beam and the pocket for the arm
        const y0 = frame.dims.D, body = join([up(tongue(0).translate([0, y0]), 0, 18), up(rect(-9, y0 - .5, 18, 1), 0, 18), box(-20, y0 + .4, 0, 40, Lb - y0 - 10, 7), up(rrect(60, 24, 4).translate([0, Lb - 12]), 0, 31)])
          .subtract(join([box(-W2 / 2 - fl, Lb - 18 - fl, 9, W2 + 2 * fl, 12 + 2 * fl, 40), Manifold.cylinder(12, 2.2, 2.2, 32).rotate([90, 0, 0]).translate([0, Lb + 1, 20])]));
        pieces['Arm link'] = { flat: { 1: body.translate([0, -(y0 + Lb) / 2, 0]) }, bodies: 1, set: [m => m], raw: { 1: body } };
      }
    } else if (p.base) {
      ghosts.push(Manifold.cube([p.width, p.depth, p.high]).translate([-p.width / 2, 1, pad]).rotate([p.tilt, 0, 0]).translate([0, 8, hf]));
      const slope = c => c.rotate(p.tilt).translate([8, hf]);
      const main = poly([[0, 0], [Lb, 0], [Lb, 22], [Eu + 5, 22], [Eu, Ev], [8, hf], [0, hf]]);
      let win = poly([[8, 0], [Eu, 0], [Eu, Ev], [8, hf]]).offset(-9, 'Miter').intersect(rect(26, 0, Math.max(1, Math.min(Eu, Lb - 32) - 26), 500)).offset(-4, 'Round', 2, 32).offset(4, 'Round', 2, 32);
      const legCS = softer(main.add(slope(rect(-7, -12, 7, 22)))).subtract(win);
      const top = strip(2, D - 3, slope), foot = strip(3, Lb - 3, c => c.mirror([0, 1]), 20, Lb - 32);
      const mort = rect(5 - fl, 3 - fl, 6 + 2 * fl, 12 + 2 * fl).add(rect(Lb - 15 - fl, 3 - fl, 6 + 2 * fl, 12 + 2 * fl));
      const F = top.F.add(foot.F), B = legCS.subtract(join2([top.K, foot.K, F, mort]));
      const leg = { 1: up(B, 0, T), 2: up(F, 0, T) };
      const bb = B.add(F).bounds(), L = bb.max[0] - bb.min[0], H = bb.max[1] - bb.min[1], mid = m => m.translate([-(bb.max[0] + bb.min[0]) / 2, -(bb.max[1] + bb.min[1]) / 2, 0]);
      const two = L <= SAFE && 2 * H + 6 <= SAFE, turn = !two && L > SAFE;
      if (!two) notes.push('Side legs: print this plate twice.');
      if (turn && (L + H) / Math.SQRT2 > BED - 4) notes.push('Too long for the bed: reduce the space behind the console.');
      const lay = m => two ? join([-1, 1].map(s => mid(m).translate([0, s * (H / 2 + 3), 0]))) : mid(m).rotate([0, 0, turn ? 45 : 0]);
      pieces['Side legs'] = { flat: { 1: lay(leg[1]), 2: lay(leg[2]) }, bodies: two ? 2 : 1, set: [-1, 1].map(s => m => m.transform(SIDE).translate([s * xl - T / 2, 0, 0])), raw: leg };
      // bars: tenons go through the legs, one M4 screw in each end
      const inner = xl - T / 2, bar = (d, h) => join([box(-inner, 0, 0, 2 * inner, d, h), box(-inner - T + .5, d === 16 ? 5 : 9, 0, 2 * (inner + T - .5), 6, 12)]);
      const pilot = y => [-1, 1].map(s => Manifold.cylinder(20, 1.7, 1.7, 24).rotate([0, 90, 0]).translate([s > 0 ? inner + T - 19.5 : -inner - T - .5, y, 6]));
      const np = nameplate(p, notes), z0 = 22 - PHT, put = m => m && m.translate([0, 0, z0]);
      const fcav = [put(np.hole), ...pilot(8)]; if (p.light) fcav.push(put(np.chamber), box(PL / 2 - 10, LT, z0 + 1, 5, 20, 30));
      const front = { 1: bar(16, 22).subtract(join(fcav)), 3: put(np.lens), 4: put(np.accent) };
      const rcav = pilot(12); let rh = 19;
      if (onBase && n) { rh = 28; rcav.push(box(-W2 / 2 - fl, 6 - fl, 6, W2 + 2 * fl, 12 + 2 * fl, 40), Manifold.cylinder(12, 2.2, 2.2, 32).rotate([90, 0, 0]).translate([0, 25, 17])); }
      const rear = { 1: bar(24, rh).subtract(join(rcav)) };
      const at = (m, y) => m && m.translate([0, y, 0]);
      pieces['Cross bars'] = { flat: { 1: join([at(front[1], -22), at(rear[1], 4)]), 3: at(front[3], -22), 4: at(front[4], -22) }, bodies: 2, set: [m => m], raw: { 1: join([front[1].translate([0, 0, 3]), rear[1].translate([0, Lb - tail, 3])]), 3: front[3].translate([0, 0, 3]), 4: front[4] && front[4].translate([0, 0, 3]) } };
      if (2 * (inner + T) > BED) notes.push('Too wide for the bed.');
    }

    if (p.foot && !p.test) { // low foot with the shared nameplate in front and a pocket for the arm at the back
      const FW = Math.max(104, Math.min(170, p.cw * .7)), plan = rrect(FW, Lb, 10).translate([0, Lb / 2]), free = p.mount === 'Free-standing', k = Math.min(p.keyDepth, 3), F = [], C = [];
      const np = nameplate(p, notes), put = m => m && m.translate([0, 0, 22 - PHT]);
      if (p.named !== false) C.push(put(np.hole)); C.push(box(-W2 / 2 - fl, Lb - 18 - fl, 9, W2 + 2 * fl, 12 + 2 * fl, 40), Manifold.cylinder(12, 2.2, 2.2, 32).rotate([90, 0, 0]).translate([0, Lb + 1, 20]));
      if (p.light && p.named !== false) C.push(put(np.chamber), box(PL / 2 - 10, LT, 7, 5, 20, 30));
      const xs = [-FW / 2 + 14, FW / 2 - 14];
      if (free) { F.push(up(plan, -pad, 0)); for (const x of [xs[0], 0, xs[1]]) for (const y of [13, Lb / 2, Lb - 13]) { F.push(plug(x, y, 0, k, 2.6, p.angle)); C.push(plug(x, y, 0, k, 2.6, p.angle, 1, g)); } }
      else for (const x of xs) for (const y of [30, Lb - 13]) C.push(Manifold.cylinder(10, 2.3, 2.3, 32).translate([x, y, -1]), Manifold.cylinder(2.61, 2.3, 4.8, 32).translate([x, y, 3.4]));
      const body = join([up(plan, 0, 6), p.named !== false && up(plan.intersect(rect(-200, 0, 400, 16)).offset(-.02, 'Miter'), 0, 22), up(rrect(60, 24, 4).translate([0, Lb - 12]), 0, 31)].filter(Boolean)).subtract(join(C));
      const raw = { 1: body, 2: F.length ? join(F) : null, 3: p.named !== false ? put(np.lens) : null, 4: p.named !== false ? put(np.accent) : null }, mv = m => m && m.translate([0, -Lb / 2, free ? pad : 0]);
      pieces.Foot = { flat: Object.fromEntries(Object.entries(raw).map(([q, m]) => [q, mv(m)])), bodies: 1, set: [m => m], raw };
    }

    if (n) {
      const Lc = back || under || hive || n > 1 ? cd + 4 : Math.max(42, Math.min(105, cd * .75)), // the pad must clear the post wherever the post goes on above it
        lip = Math.max(10, Math.min(low ? 13 : 30, p.ch * .55)), ft = 7, pitch = Math.max(48, (p.ch + 18 + ex) / cb), rise = Lc * sb;
      const vb = onBase ? 9.4 : 0, over = p.base ? Ev + p.high * ca + pad : 60;
      let vR = (p.foot || (p.solo && onBase) ? Math.max(58, 148 - rise) + p.clear : onBase ? over + p.clear : back || hive ? 165 - rise : under ? 110 - rise / 2 : p.base ? over + p.clear : 72) + rise + ft; if (!onBase) vR = Math.max(vR, 128);
      const vL = vR + (n - 1) * pitch, vt = under ? vL + p.ch / cb + 12 : back ? vL + 26 : vL - 2 - Math.max(0, p.lean - 40) * .3;
      const cradleAt = v => { // padded cradle; with a forward reach, a tapered beam carries it in front of the post
        const gs = reach && !p.solo ? 14 : v > vR ? Math.max(6, Math.min(42, pitch - (p.ch + 4) * cb - 16)) : 42, x = 2 - reach, place = c => c.rotate(p.lean).translate([x - Lc * cb, v - rise]), s = strip(2, Lc - 5, place), gp = reach && !p.solo ? 20 : Math.min(gs + 6 + reach * .35, v > vR ? pitch - 14 : 90);
        const B = [place(rect(-6, -ft, 6, ft + lip + pad)), place(rect(-1, -ft, Lc + 7, ft)), ...(low ? [place(rect(-6, -ft - ex, Math.max(30, Lc * .75), ex + 1))] : []), poly([[x, v - gs - 6], [x, v - 2], [x - Lc * .5 * cb, v - Lc * .5 * sb - 3], [x - Lc * .5 * cb, v - Lc * .5 * sb - 6]])];
        if (reach) B.push(poly([[2, v - gp], [2, v - 2], [x - .1, v - 2], [x - .1, v - gs - 6]]));
        // side groove for the cable: from the back edge of the controller, or from its front edge under the pad, to the back of the post
        const way = low ? [place(point(-9, -ft - ex / 2 + 1)), place(point(Lc * .6, -ft - ex / 2 + 1)), point(Math.min(6, x + 5), v - 9)] : [point(x - 3, v + 5), point(Math.min(6, x + 5), v - 9)];
        return { B, F: s.F, K: s.K, way: way.map(c => { const q = c.bounds(); return [(q.min[0] + q.max[0]) / 2, (q.min[1] + q.max[1]) / 2]; }), notch: low ? c => c.rotate([0, 0, p.lean]).translate([x - Lc * cb, v - rise, 0]) : null };
      };
      const point = (x, y) => rect(x - .05, y - .05, .1, .1), track = (pts, q) => join2(pts.flatMap((a, i) => { const e = pts[i + 1], o = [circle(q, 24).translate(a)]; if (e) { const L = Math.hypot(e[0] - a[0], e[1] - a[1]); o.push(rect(0, -q, L, 2 * q).rotate(Math.atan2(e[1] - a[1], e[0] - a[0]) * 180 / Math.PI).translate(a)); } return o; }));
      const w1 = back ? 100 : under ? vR - 26 : onBase ? Math.max(120, Math.min(vR - 24, 170)) : Math.max(90, Math.min(vR - 24, 130)), dir = c => back ? c.mirror([1, 0]).translate([12, 0]) : c;
      const cleat = hive ? rect(1, 1, 5, 5) : dir(join2([rect(11, w1, 25, 7), rect(29, w1, 7, 18), rect(11, w1 - 62, 25, 7), rect(29, w1 - 73, 7, 18)]));
      const vb2 = under ? w1 - 66 : vb, c1 = cradleAt(vR), c2 = n > 1 ? cradleAt(vL) : null;
      const split = c2 && vt - vb2 > SAFE, vs = vR + 20;
      const lowB = [rect(0, vb2, 12, (split ? vs : vt) - vb2), cleat, ...c1.B], high = c2 ? [rect(0, split ? vs : vt - 10, 12, split ? vt - vs : 10), ...c2.B] : [];
      if (under) (split ? high : lowB).push(rect(0, vt - ft, 64, ft));
      if (!onBase && !back && !under && !hive) lowB.push(frame ? rect(-10, 0, 80, ft) : rect(-78, 0, 142, ft));
      if (split) { lowB.push(rect(0, vs - 26, 22, 26)); high.push(rect(0, vs, 22, 14)); }
      let holes = [];
      const z2 = [9, W2 - 9], drill = (u, v, vertical, headLow) => z2.forEach(z => { // countersunk hole for a 4 mm screw through a 7 or 12 mm wall
        const t = vertical ? ft : 12, m = join([Manifold.cylinder(t + 4, 2.3, 2.3, 32).translate([0, 0, -2]), Manifold.cylinder(2.61, 4.8, 2.3, 32), Manifold.cylinder(1, 4.8, 4.8, 32).translate([0, 0, -.99])]);
        const q = vertical ? (headLow ? m.rotate([-90, 0, 0]) : m.rotate([90, 0, 0])) : m.rotate([0, 90, 0]); holes.push(q.translate([u, v, z])); });
      if (back) { drill(0, 12, false); drill(0, vt - 9, false); }
      if (under) drill(50, vt - ft, true, true);
      if (!onBase && !back && !under && !hive) drill(50, ft, true, false);
      if (onBase) holes.push(Manifold.cylinder(12, 1.7, 1.7, 24).rotate([0, 90, 0]).translate([2, 20, W2 / 2]));
      const vc = 50; // height of the spool centre on the honeycomb version
      if (hive) for (const v of [vc - 26.5, vc + 26.5]) holes.push(join([Manifold.cylinder(16, 2.2, 2.2, 32).translate([0, 0, -2]), Manifold.cylinder(2.61, 4.8, 2.3, 32), Manifold.cylinder(1, 4.8, 4.8, 32).translate([0, 0, -.99])]).rotate([0, 90, 0]).translate([0, v, W2 / 2]));
      const end = hive ? vc + 52 : w1 - 25; // the cable leaves the groove between the two hooks, or just above the spool
      [c1, c2].filter(Boolean).forEach((c, i) => { // one side of the arm for each controller; the mouth is a little narrower than the cable
        const path = [...c.way, [6, c.way.at(-1)[1] - 6], [6, end], [back ? -6 : 18, end]], q = cord / 2, m = join([up(track(path, q + .207), 1.21, 8), up(track(path, q - .3), -1, 1.29)]);
        holes.push(i ? m : m.mirror([0, 0, 1]).translate([0, 0, W2]));
        if (c.notch) { const L = lip + pad + 3, w = q + .6; holes.push(c.notch(poly([[W2 / 2 - w, 0], [W2 / 2 + w, 0], [W2 / 2 + w + .75 * L, L], [W2 / 2 - w - .75 * L, L]]).extrude(8).transform([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, -7.5, -1, 0, 1]))); }
      });
      if (p.test) { holes = []; notes.push('Fit test: only the part that touches your object.'); }
      const solid = (list, cr) => { const F = join2(cr.map(c => c.F)), B = softer(join2(list)).subtract(join2(cr.map(c => c.K))).subtract(F); return { B, F }; };
      const lowS = solid(lowB, split || !c2 ? [c1] : [c1, c2]), hiS = split ? solid(high, [c2]) : null;
      if (!split && c2) { const all = solid([...lowB, ...high], [c1, c2]); lowS.B = all.B; lowS.F = all.F; }
      if (split) { const key = rect(7, vs - 8, 8, 8.5).add(circle(6.5, 48).translate([11, vs - 11])); lowS.B = lowS.B.subtract(key.offset(.15, 'Round')); hiS.B = hiS.B.add(key); notes.push('The controller arm comes in two pieces that slide together.'); }
      const whole = m => { const d = m.decompose(); pool.push(...d); return d.length > 1 ? d.reduce((a, b) => a.volume() > b.volume() ? a : b) : m; }, cut = m => holes.length ? whole(m.subtract(join(holes))) : m, S = [lowS, hiS].filter(Boolean).map(s => ({ 1: cut(up(s.B, 0, W2)), 2: up(s.F, 0, W2) }));
      const lay = q => { const bx = Manifold.union([q[1], q[2]]).boundingBox(), c = m => m.translate([-(bx.min[0] + bx.max[0]) / 2, -(bx.min[1] + bx.max[1]) / 2, 0]); if (bx.max[1] - bx.min[1] > BED - 4) notes.push('Too tall for the bed: reduce the clearance above the console.'); if (bx.max[0] - bx.min[0] > BED - 4) notes.push('Too wide for the bed: reduce the forward reach.'); return { 1: c(q[1]), 2: c(q[2]) }; };
      const du = onBase ? Lb - 18 : (p.base ? Lb + 20 : 0), dv = onBase ? 0 : under || back ? Math.max(0, (p.base ? over + p.clear : 0) + rise + ft - vR) : 0;
      pieces['Controller arm'] = { flat: lay(S[0]), bodies: 1, set: [m => m.transform(SIDE).translate([-W2 / 2, du, dv])], raw: { 1: join(S.map(s => s[1])), 2: join(S.map(s => s[2])) } };
      for (let i = 0; i < n; i++) ghosts.push(Manifold.cube([p.cw, p.cd, p.ch]).translate([-p.cw / 2, 1, pad + .05]).rotate([p.lean, 0, 0]).translate([0, du + 2 - reach - Lc * cb, dv + vR + i * pitch - rise]));
      if (hive) {
        const sp = spool(p, p.spool, 'post'), y0 = du + 12, seat = m => m.rotate([-90, 0, 0]).translate([0, y0, vc + dv]), wall = p.bare ? null : hang(p, notes), H = sp.depth;
        const at = wall && wall.solid.translate([-PITCH - wall.cell[0], -ROW - wall.cell[1], 0]).rotate([90, 0, 0]).translate([0, y0 + H + PANEL, vc + dv]), f2 = seat(sp[2]);
        pieces['Cable spool'] = { flat: { 1: sp[1], 2: sp[2] }, bodies: 1, set: [m => m], raw: { 1: seat(sp[1]), 2: at ? f2.subtract(at) : f2 } }; anchor = [0, y0 + H, vc + dv];
        if (wall) pieces['Honeycomb panel'] = { flat: { 1: wall.flat }, bodies: 1, set: [m => m], raw: { 1: at } };
      }
      if (split) pieces['Controller arm, upper part'] = { flat: lay(S[1]), bodies: 1, set: [], raw: {} };
    }
    if (onBase && !p.base && !p.solo && n) notes.push('The arm needs the console base with this mounting.');
    if (n && reach > 60 && p.foot && p.mount === 'Free-standing') notes.push('Long reach: screw the foot down if the stand tips forward.');
    const names = Object.keys(pieces), one = p.test ? pieces['Controller arm'] : pieces[p.plate], out = { 1: [], 2: [], 3: [], 4: [] };
    if (!names.length) throw Error('nothing to build');
    if (one) for (const k in one.flat) one.flat[k] && out[k].push(one.flat[k]);
    else for (const q of Object.values(pieces)) for (const k in q.raw) if (q.raw[k]) for (const place of q.set) out[k].push(place(q.raw[k]));
    let parts = [1, 2, 3, 4].map(slot => ({ slot, solid: join(out[slot]) })).filter(q => q.solid);
    const floor = Math.min(...parts.map(q => q.solid.boundingBox().min[2])); parts = parts.map(q => ({ ...q, solid: q.solid.translate([0, one ? 0 : -Lb / 2, -floor]) }));
    return { ...finish(parts, [...new Set(notes)]), plates: names, assembled: !one, ghosts: one ? [] : ghosts.map(q => q.translate([0, -Lb / 2, -floor])), bodies: one ? one.bodies : 0, anchor: anchor && [anchor[0], anchor[1] - Lb / 2, anchor[2] - floor] };
  }
  // 9. Sim-racing rig parts. Each piece is one outline, printed lying on its side: strong layers, no support, keys in plan.
  // Plan axes: x along the back plate, y away from the rig (the plate is y = 0 to T, the rig is below). The rig tube or slot runs along z.
  const SQ = .3, RLIN = 2.2, WH = [0, 0, 1, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1]; // liner squeeze; liner thickness; plan to "x up, y towards you"
  const frameOf = p => { const q = FRAMES[p.frame] || {}; return q.wall ? { wall: true } : 'slot' in q ? { slot: q.slot || p.slotw, lip: q.lip || p.lipt } : { R: ((q.tube || p.tube) + (p.fit || 0)) / 2 }; };
  const yHole = (x, z, d, y0, y1) => Manifold.cylinder(y1 - y0, d / 2, d / 2, 40).rotate([-90, 0, 0]).translate([x, y0, z]);
  // row of flared teeth on a straight face: `at` maps "tooth points to +y, face on y = 0" to its place
  const strip1 = (len, th, kd, a, g, at) => { const n = Math.max(1, Math.round(len / 15)), xs = Array.from({ length: n }, (_, i) => (i + .5) * len / n - len / 2), t = gr => join2(xs.map(x => tooth(x, 3, kd, a, gr).add(rect(x - 1.5 - gr, -.4, 3 + 2 * gr, .5)))); return { F: at(rect(-len / 2, -th, len, th).add(t(0))), K: at(t(g)) }; };
  function fixing(p, H, room = null) { // room: half width inside the accessory where bolt heads must be sunk
    const fr = frameOf(p), kd = Math.min(p.keyDepth, 2.4), a = p.angle, g = p.gap, out = { B: [], F: [], K: [], cut: null, holes: [], cap: null, T: 8, fr, half: 0 };
    if (fr.R) {
      const Rl = fr.R + RLIN, Ro = Rl + kd + 3.4, yc = -Rl + 2, bx = Math.max(Rl + kd + 6.4, 17), half = bx + 7, soft = up => { // one half of the liner
        const F = [circle(Rl).subtract(circle(fr.R - SQ)).intersect(up ? rect(-Rl - 1, 1, 2 * Rl + 2, Rl + 1) : rect(-Rl - 1, -Rl - 2, 2 * Rl + 2, Rl + 1))], K = [], n = Math.max(3, Math.round(Rl / 7));
        for (let i = 0; i < n; i++) { const put = c => c.translate([0, Rl]).rotate((up ? 0 : 180) - 66 + 132 * i / (n - 1)); F.push(put(tooth(0, 3, kd, a).add(rect(-1.5, -.6, 3, .7)))); K.push(put(tooth(0, 3, kd, a, g).add(rect(-1.5 - g, -.6, 3 + 2 * g, .7)))); }
        return { F: join2(F).translate([0, yc]), K: join2(K).translate([0, yc]) }; };
      const hole = circle(Rl).translate([0, yc]), top = soft(true), low = soft(false);
      out.B.push(circle(Ro).translate([0, yc]).intersect(rect(-half, yc + 1, 2 * half, Ro + 9)), rect(-half, yc + 1, 2 * half, 12), rect(-Ro * .8, yc + 6, Ro * 1.6, -yc)); out.cut = hole; out.F.push(top.F); out.K.push(top.K); out.half = half; out.yc = yc; out.bx = bx;
      for (const s of [-1, 1]) out.holes.push(yHole(s * bx, H / 2, 5.5, yc - 30, yc + 11.4), box(s * bx - 4.2, yc + 5, H / 2 - 4.7, 8.4, 4.4, H)); // M5 bolt, nut dropped in from the end
      const capB = circle(Ro).translate([0, yc]).intersect(rect(-half, yc - Ro - 1, 2 * half, Ro)).add(rect(-half, yc - 9, 2 * half, 8)).subtract(hole).subtract(low.K);
      out.cap = { 1: up(capB, 0, H).subtract(join([-1, 1].map(s => yHole(s * bx, H / 2, 5.5, yc - 30, yc + 2)).concat([-1, 1].map(s => yHole(s * bx, H / 2, 10.4, yc - 60, yc - 8.99))))), 2: up(low.F, 0, H) };
      out.ghost = L => up(circle(fr.R - 1).translate([0, yc]), -L / 2, L / 2);
    } else {
      const w = fr.wall, d = w ? 4.6 : BOLTS[p.bolt].d, hd = w ? 9.4 : BOLTS[p.bolt].head, hh = w ? 3 : BOLTS[p.bolt].h; out.T = 5 + hh + (w ? 0 : .6); out.d = d; out.hd = hd; out.keys = [];
      out.drill = xs => { for (const x of xs) out.holes.push(yHole(x, H / 2, d, -2, 40), yHole(x, H / 2, hd, 5, room ?? 60)), out.keys.push(yHole(x, H / 2, 7.13, 5, 400)); out.half = Math.max(...xs.map(Math.abs)) + hd / 2 + 3; };
      if (!w) { const s = 40, o = fr.slot / 2, l = fr.lip; out.ghost = (L, n = 1, x0 = 0) => up(join2(Array.from({ length: n }, (_, i) => rrect(s - .1, s, 1.5).subtract(rect(-o, s / 2 - l - 1, 2 * o, l + 2)).subtract(rect(-o - 4, s / 2 - l - 6, 2 * o + 8, 6)).translate([x0 + (i - (n - 1) / 2) * s, -s / 2 - .05]))), -L / 2, L / 2); }
      else out.ghost = (L, n = 1, x0 = 0) => box(x0 - 80, -6.05, -L / 2, 160, 6, L);
    }
    return out;
  }
  // pieces: { name: { flat: { slot: solid }, raw: { slot: solid }, set: [placements] } }; the assembled view is a preview
  function kitOf(p, pieces, ghosts, notes, hide = 0) {
    const names = Object.keys(pieces), one = p.test ? pieces[names[0]] : pieces[p.plate], out = { 1: [], 2: [], 3: [], 4: [] };
    if (one) { const q = one.flat || one.raw, b = Manifold.union(Object.values(q)).boundingBox(); for (const k in q) out[k].push(q[k].translate([-(b.min[0] + b.max[0]) / 2, -(b.min[1] + b.max[1]) / 2, -b.min[2]])); if (Math.max(b.max[0] - b.min[0], b.max[1] - b.min[1]) > BED - 4) notes.push('Too wide for the bed.'); }
    else for (const q of Object.values(pieces)) for (const k in q.raw) for (const m of q.set) out[k].push(m(q.raw[k]));
    let parts = [1, 2, 3, 4].map(slot => ({ slot, solid: join(out[slot]) })).filter(q => q.solid); const z = Math.min(...parts.map(q => q.solid.boundingBox().min[2]));
    parts = parts.map(q => ({ ...q, solid: q.solid.translate([0, 0, -z]) })); if (p.test) notes.push('Fit test: only the part that touches your object.');
    return { ...finish(parts, [...new Set(notes)]), plates: names, assembled: !one, ghosts: one ? [] : ghosts.map(m => m.translate([0, 0, -z])), bodies: one ? 1 : 0 };
  }
  const make = (B, F, K, cuts, holes, H) => { let b = up(join2(B).subtract(join2(cuts)).subtract(join2(K)).subtract(join2(F)), 0, H); if (holes.length) b = b.subtract(join(holes)); return b; };

  // 9a. Cable clip for an aluminium profile: a rigid stem with a flared foot, wrapped in TPU that squeezes behind the lips of the slot.
  function slotClip(p) {
    const notes = [], { slot, lip } = frameOf(p), H = p.test ? 8 : p.length, f = p.fit || 0, o = slot / 2 - .15 - f / 2, s = Math.max(1.1, slot * .19), e = Math.max(s + .7, slot * .33), y1 = -lip - .3, b = slot > 7 ? 1.3 : .9, pw = Math.max(9, slot / 2 + 5), pad = 1.2;
    const stem = poly([[-s, pad + 1], [-s, y1 + .4], [-e, y1 - 1.6], [-e, y1 - 2.6], [e, y1 - 2.6], [e, y1 - 1.6], [s, y1 + .4], [s, pad + 1]]);
    const shell = join2([rect(-pw, 0, 2 * pw, pad), poly([[-o, .01], [-o, y1], [-o - b, y1 - .9], [-o - b, y1 - 1.7], [-e - .3, y1 - 3.8], [e + .3, y1 - 3.8], [o + b, y1 - 1.7], [o + b, y1 - .9], [o, y1], [o, .01]])]);
    const c = p.cable / 2, hw = 2.6, base = 6 + pad, hy = base + c + hw - 1.6, kd = Math.min(p.keyDepth, 2.4), keys = g => join2([-1, 1].map(q => tooth(q * (pw - 3.6), 2.6, kd, p.angle, g).add(rect(q * (pw - 3.6) - 1.3 - g, -.4, 2.6 + 2 * g, .5)).translate([0, pad])));
    const hook = join2([rect(-pw, pad, 2 * pw, 6), circle(c + hw, 64).translate([0, hy]), rect(-Math.min(pw, c + hw), pad, 2 * Math.min(pw, c + hw), hy - pad - 1)]);
    const mouth = rect(0, hy - c * .55, c + hw + 2, c * 1.1).add(circle(c, 64).translate([0, hy])), flexCS = shell.subtract(stem.offset(p.gap, 'Miter')).add(keys(0));
    let body = up(hook.subtract(mouth).subtract(keys(p.gap)).add(stem), 0, H), accent = null; const k = p.test ? 0 : Math.round(p.code); if (p.test) notes.push('Fit test: only the part that touches your object.');
    if (k) { accent = join(Array.from({ length: k }, (_, i) => box(pw - .8, pad + .6, H / 2 + (i - (k - 1) / 2) * 3.6 - .9, 2, 4.8, 1.8))).intersect(body); body = body.subtract(accent); }
    return finish([{ slot: 1, solid: body }, { slot: 2, solid: up(flexCS, 0, H) }, { slot: 4, solid: accent }], notes);
  }

  // 9b. Power supply bracket: a padded loop, printed twice, that holds the brick flat or on its edge.
  function psu(p) {
    const notes = [], H = p.test ? 8 : p.length, kd = Math.min(p.keyDepth, 2.2), a = p.angle, lin = 1.8, wall = kd + 3.4, edge = p.side === SIDES[1], fit = p.fit || 0;
    const iw = (edge ? p.st : p.sw) + fit + 2 * (lin - SQ), ih = (edge ? p.sw : p.st) + fit + 2 * (lin - SQ), beside = p.bolts === LAYOUT[2], x1 = iw / 2 + wall, fx = fixing(p, H, beside ? 60 : null), tube = !!fx.fr.R; let bolts = [0];
    if (fx.drill && !p.test) { bolts = p.bolts === LAYOUT[1] ? [-20, 20] : beside ? [-1, 1].map(s => s * (x1 + fx.hd / 2 + 2)) : [0]; if (bolts.length > 1 && !beside && iw / 2 < 20 + fx.hd / 2 + .5) { bolts = [0]; notes.push('This supply is too narrow for two bolts: one is used.'); } fx.drill(bolts); }
    let T = Math.max(fx.T, kd + 4); if (beside && !tube) T = 8;
    const y0 = T, ym = y0 + ih / 2, inner = rect(-iw / 2, y0, iw, ih), B = [rrect(iw + 2 * wall, ih + wall + T, 4).translate([0, (ih + wall + T) / 2]), ...(p.test ? [] : fx.B)], F = p.test ? [] : [...fx.F], K = p.test ? [] : [...fx.K];
    if (beside && !tube && !p.test) B.push(rrect(2 * fx.half, 8, 2).translate([0, 4]));
    const add = q => { F.push(q.F); K.push(q.K); }, side = Math.max(8, ih - 9), flat = Math.max(10, iw - 14);
    add(strip1(flat, lin, kd, a, p.gap, c => c.translate([0, y0 + ih])));
    for (const s of [-1, 1]) add(strip1(side, lin, kd, a, p.gap, c => c.rotate(-90 * s).translate([s * iw / 2, ym])));
    const clear = tube || beside || p.test ? 0 : fx.hd / 2 + 2, cells = clear ? [[-iw / 2 + 5, bolts[0] - clear], ...(bolts.length > 1 ? [[bolts[0] + clear, bolts[1] - clear]] : []), [bolts.at(-1) + clear, iw / 2 - 5]] : [[-flat / 2, flat / 2]];
    for (const [l, r] of cells) if (r - l > 6) add(strip1(r - l, lin, kd, a, p.gap, c => c.rotate(180).translate([(l + r) / 2, y0])));
    const far = p.test || beside ? [] : fx.keys || []; let body = make(B, F, K, [inner, ...(fx.cut && !p.test ? [fx.cut] : [])], p.test ? [] : [...fx.holes, ...far], H), soft = up(join2(F), 0, H); if (far.length) soft = soft.subtract(join(far));
    let end = null; if (p.stop && !p.test) { const m = up(inner.subtract(rrect(Math.max(12, iw - 14), Math.max(10, ih - 14), 3).translate([0, ym])), 0, 2.4); end = { 1: body.add(m), 2: soft.subtract(m) }; } // the end stop carries a brick mounted upright
    const low = Math.min(0, fit), L = 170, gap = Math.max(H, 90), lift = m => m.transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1]), two = [m => lift(m.translate([0, 0, -gap / 2 - H])), m => lift(m.mirror([0, 0, 1]).translate([0, 0, gap / 2 + H]))];
    const pieces = { Bracket: { raw: { 1: body, 2: soft }, set: end ? [two[1]] : two } }; if (end) pieces['Bracket with the end stop'] = { raw: end, set: [two[0]] };
    if (fx.cap && !p.test) pieces['Clamp half'] = { raw: fx.cap, set: two };
    const brick = Manifold.cube([edge ? p.st + low - 1 : p.sw + low - 1, edge ? p.sw + low - 1 : p.st + low - 1, L], true).translate([0, ym, p.stop ? -gap / 2 - H + L / 2 + 2.5 : 0]);
    return kitOf(p, pieces, [lift(brick), ...(fx.ghost ? [lift(fx.ghost(300, bolts.length > 1 && !tube ? beside ? Math.ceil((2 * Math.abs(bolts[0]) + 20) / 40) : 2 : 1))] : [])], notes);
  }

  // 9c. Wheel hook: a padded channel for the rim, far enough from the rig to leave room for the quick release.
  function rim(p) {
    const notes = [], stand = p.shape === HANG[1], H = p.test ? 8 : stand ? Math.min(p.length, 30) : p.length, kd = Math.min(p.keyDepth, 2.4), a = p.angle, lin = 2, wa = kd + 4.4, r = (p.rimd + (p.fit || 0)) / 2 + lin - SQ, fx = fixing(p, H), tube = !!fx.fr.R, T = tube ? 9 : 9, Lp = p.lipf, yc = Math.max(T + p.room, T + wa + 1) + r;
    const U = circle(r).add(rect(0, -r, Lp + 30, 2 * r)), O = U.offset(wa, 'Round', 2, 64), clip = rect(-r - wa - 1, -r - wa - 1, r + wa + 1 + Lp, 2 * (r + wa + 1)), bot = -r - wa, xu = tube ? 0 : bot + wa + 5 + fx.hd / 2, gus = tube ? Math.max(14, Math.min(75, yc * .6)) : bot - (xu - 40 + fx.hd / 2 + 3), xm = tube ? Math.min(-r - 6, bot - gus / 2 + 6) : xu - 20;
    const chan = m => m.translate([0, yc]), soft0 = U.subtract(U.offset(-lin, 'Round', 2, 64)).intersect(clip), F = [chan(soft0)], K = [], put = (at, g) => at(tooth(0, 3, kd, a, g).add(rect(-1.5 - g, -.5, 3 + 2 * g, .6)));
    const spots = [40, 90, 140].map(q => c => c.translate([0, r]).rotate(q)); for (let x = 9; x < Lp - 4; x += 15) spots.push(c => c.translate([x, r]), c => c.rotate(180).translate([x, -r])); if (Lp > 12 && Lp <= 13) spots.push(c => c.translate([6, r])); // tooth() points to +y
    for (const s of spots) { F.push(chan(put(s, 0))); K.push(chan(put(s, p.gap))); }
    if (p.test) return kitOf(p, { Hook: { raw: { 1: make([chan(O.intersect(clip))], F, K, [chan(U)], [], H), 2: up(join2(F), 0, H) }, set: [m => m] } }, [], notes);
    if (fx.drill) fx.drill([-20, 20]);
    const half = tube ? gus / 2 + 8 : fx.half + 2, arm = poly([[bot + wa + 1, 0], [bot + wa + 1, yc], [bot + 1, yc], [bot - gus, 0]]), plate = rect(xm - half, 0, 2 * half, T), sh = c => c.translate([xm, 0]);
    let core = join2([plate, arm, chan(O.intersect(clip))]); core = core.offset(4, 'Round', 2, 32).offset(-5.6, 'Round', 2, 32).offset(1.6, 'Round', 2, 32); // soft corners
    const body = make([core, ...fx.B.map(sh)], [...F, ...fx.F.map(sh)], [...K, ...fx.K.map(sh)], [chan(U), ...(fx.cut ? [sh(fx.cut)] : [])], [...fx.holes, ...(fx.keys || [])].map(m => m.translate([xm, 0, 0])), H); let flex = up(join2([...F, ...fx.F.map(sh)]), 0, H); if (fx.keys) flex = flex.subtract(join(fx.keys.map(m => m.translate([xm, 0, 0]))));
    const see = m => m.transform(WH), side = Math.max(60, p.dia / 2 - 45), sets = stand ? [-side, side].map(x => m => see(m.translate([0, 0, x - H / 2]))) : [m => see(m.translate([0, 0, -H / 2]))], pieces = { Hook: { raw: { 1: body, 2: flex }, set: sets } };
    if (fx.cap) pieces['Clamp half'] = { raw: Object.fromEntries(Object.entries(fx.cap).map(([k, m]) => [k, m.translate([xm, 0, 0])])), set: sets };
    const R0 = Math.max(120, p.dia / 2) - p.rimd / 2, rr = (p.rimd + Math.min(0, p.fit || 0)) / 2 - .5 - H * H / 8 / R0, ghosts = [];
    ghosts.push(stand ? see(join([up(circle(rr).translate([0, yc]), -side - 20, side + 20), ...[-1, 1].map(s => Manifold.cylinder(150, rr, rr, 48).rotate([0, 90, 0]).translate([0, yc, s * (side + 20)])), box(20, yc - 12, -70, 90, 24, 140)])) : see(circle(rr, 32).translate([R0, 0]).revolve(96).rotate([90, 0, 0]).translate([-R0, yc, 0])));
    if (fx.ghost) ghosts.push(see(fx.ghost(stand ? 2 * side + 110 : 220, tube ? 1 : 2, 0).translate([xm, 0, 0])));
    if (!tube && !fx.fr.wall) notes.push('The two bolts are 40 mm apart, one above the other: one slot of an upright profile, or two slots of an 80 mm one.');
    if (tube) notes.push('For a horizontal tube.'); if (stand) notes.push('Print two hooks.');
    return kitOf(p, pieces, ghosts, notes);
  }

  // 9e. Cable cover: a hood behind the wheel base. Printed on its back panel; x across, y up from the support plate, z towards the base.
  function cover(p) {
    const notes = [], w = 3, lin = 1.6, T = 6.4, fw = 27, D = p.cd, kd = Math.min(p.keyDepth, 2.2), a = p.angle, f = p.fit || 0, xi = p.cw / 2 + f / 2, xo = xi + w, top = p.ch + f, lb = LEDGEBOLT[p.bolt2] || LEDGEBOLT.M6;
    const room = Math.min(p.ledge, D - w - 2), z1 = D - room, drop = p.drop, bot = -drop; if (room < p.ledge) notes.push('The feet are as long as the cover is deep: raise the depth to go past the edge of the plate.');
    const outer = rect(-xo, bot, 2 * xo, 1 - bot).add(rrect(2 * xo, top + w, 7).translate([0, (top + w) / 2])).add(rect(-xo, 0, 2 * xo, (top + w) / 2)), inner = rrect(2 * xi, top, 4.5).translate([0, top / 2]).add(rect(-xi, bot - 1, 2 * xi, top / 2 + 1 - bot));
    const U = outer.subtract(inner);
    if (p.test) return kitOf(p, { 'Cable cover': { raw: { 1: up(U.intersect(rect(-xo, 0, 2 * xo, top + w)), 0, 8) }, set: [m => m] } }, [], notes);
    const prism = (s, y0, y1, g = 0) => { const zs = Math.max(0, z1 - fw), rise = z1 - zs, q = [[xi, zs - (xo - xi) * (zs > 0 ? 1 : 0)], ...(rise < fw ? [[xo + fw - rise, 0]] : []), [xo + fw, z1], [xo + fw, D], [xi, D]].map(([x, z]) => [s * x, Math.max(0, z)]); return poly(s > 0 ? q : q.reverse()).extrude(y1 - y0).rotate([90, 0, 0]).translate([0, y1, 0]); }; // foot outline, seen from above, growing at 45 degrees
    let body = [up(U, 0, D), up(outer, 0, w)], flex = [], cuts = [], keys = [];
    cuts.push(box(-xo - 1, bot - 1, z1 - 1.5, 2 * xo + 2, lin + 1 - bot, D)); // above the plate the walls stop on the pads
    const sl = Math.max(0, Math.min(room - lb.head - 4, 24)), zc = D - room / 2;
    for (const s of [-1, 1]) {
      const pr = prism(s, lin, lin + T), pd = prism(s, 0, lin), xc = s * (xo + fw / 2 + .5), tee = g => up(join2([xo + 3.6, xo + fw - 3.6].map(x => tooth(s * x, 3, kd, a, g).add(rect(s * x - 1.5 - g, -.4, 3 + 2 * g, .5)))).translate([0, lin]), 0, D).intersect(prism(s, 0, lin + T));
      body.push(pr); flex.push(pd, tee(0)); keys.push(tee(p.gap));
      const hole = Manifold.hull([-sl / 2, sl / 2].map(z => yHole(xc, zc + z, lb.d, -1, lin + T + 1))); cuts.push(hole);
    }
    // openings: honeycomb in the back panel, cable notch, name
    const m = p.label || p.logo ? mark(p, Math.min(110, 2 * xi - 30), 16) : null, ym = top - 20; let accent = m ? m.mirror([1, 0]).translate([0, ym]).extrude(.8) : null; if (!m && p.logo) notes.push('The logo is empty or its lines are too thin at this size.');
    const nw = Math.min(p.cw - 24, 70), nh = p.exit === EXITS[1] ? 26 : 0; if (nh) cuts.push(up(rrect(nw, 2 * nh, 8).translate([0, 0]).add(rect(-nw / 2, bot - 1, nw, 1 - bot)), -1, w + 1));
    if (p.vents) { const r = 5, px = 13, py = 11.26, cells = []; for (let j = 0; j < 40; j++) for (let i = -12; i <= 12; i++) { const x = (i + (j % 2) / 2) * px, y = bot + 11 + j * py; if (Math.abs(x) > xi - 9 || y > top - 9 || (m && y > ym - 17) || (nh && Math.abs(x) < nw / 2 + 9 && y < nh + 9)) continue; cells.push(circle(r / .866, 6).rotate(30).translate([x, y])); } if (cells.length) cuts.push(up(join2(cells), -1, w + 1)); }
    const cutAll = join(cuts), soft0 = join(flex.filter(Boolean)).subtract(cutAll.intersect(box(-400, -400, -5, 800, 1200, 1)).add(join(cuts.slice(1, 3))));
    let hood = join(body).subtract(cutAll).subtract(join(keys)).subtract(soft0); if (accent) hood = hood.subtract(accent);
    const lift = q => q.transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1]), W0 = Math.max(180, 2 * xo + 20), plate = box(-W0 / 2 - 50, -4.1, z1 + .5, W0 + 100, 4, 230), base = box(-W0 / 2, .5, D + 2, W0, 175, 150).subtract(box(-xo - fw - 3, 0, D - 1, 2 * (xo + fw + 3), 30, 12));
    if (2 * (xo + fw) > BED - 4) notes.push('Too wide for the bed.');
    return kitOf(p, { 'Cable cover': { raw: { 1: hood, 2: soft0, ...(accent ? { 4: accent } : {}) }, set: [lift] } }, [lift(plate), lift(base)], notes);
  }
  // 9d. Phone holder: arm on the rig, tilting cradle, sliding upper jaw.
  function phone(p) {
    const notes = [], H = 18, rk = 10, kd = Math.min(p.keyDepth, 2.4), a = p.angle, fx = fixing(p, H), tube = !!fx.fr.R, T = 9; let xs = [0];
    if (fx.drill) { xs = p.bolts === LAYOUT[1] ? [-20, 20] : [0]; if (fx.fr.wall) xs = [-20, 20]; fx.drill(xs); }
    const py = T + p.reach, px = p.reach * Math.tan(rad(p.rise)), L = Math.hypot(px, py), bar = rect(0, -7, L, 14).rotate(Math.atan2(py, px) * 180 / Math.PI), half = Math.max(tube ? 0 : fx.half, 14), off = fx.drill ? half + 6 : 0; // bolts sit beside the arm, so a key can reach them
    const base = c => c.translate([-off, 0]), kn = circle(rk, 64).translate([px, py]);
    let core = join2([rect(-half - off, 0, half + off + (off ? 10 : half), T), bar.intersect(rect(-400, 0, 800, 800)), kn]).offset(4, 'Round', 2, 32).offset(-5.6, 'Round', 2, 32).offset(1.6, 'Round', 2, 32);
    const ringF = [Manifold.cylinder(.8, rk - .6, rk - .6, 64).subtract(Manifold.cylinder(3, 3.4, 3.4, 40).translate([0, 0, -1])).translate([px, py, H])], pock = []; // raised soft washer: friction for the tilt
    for (let i = 0; i < 4; i++) { const q = rad(45 + 90 * i), x = px + 6.4 * Math.cos(q), y = py + 6.4 * Math.sin(q); ringF.push(plug(x, y, H + .01, 2, 1.2, Math.min(a, 20), -1)); pock.push(plug(x, y, H + .01, 2, 1.2, Math.min(a, 20), -1, p.gap)); }
    const holes = [...fx.holes.map(m => m.translate([-off, 0, 0])), Manifold.cylinder(H + 4, 2.75, 2.75, 40).translate([px, py, -2]), ...pock], armB = make([core, ...fx.B.map(base)], fx.F.map(base).concat(rect(500, 500, .1, .1)), fx.K.map(base).concat(rect(500, 500, .1, .1)), [fx.cut ? base(fx.cut) : rect(500, 500, .1, .1)], holes, H), soft = join(ringF).trimByPlane([0, 0, 1], 0);
    const armF = join([...(tube ? [up(join2(fx.F.map(base)), 0, H)] : []), soft]), arm = { 1: armB.subtract(soft), 2: armF };
    // cradle, printed on its back: x across, y up the phone, z towards you. The lower edge of the phone sits at y = 0.
    const lin = 1.6, W = 64, Yt = 60, zb = 8, zt = zb + p.pt + .4, wj = kd + 2.6, jaw = (w, z0) => { // jaw outline in (y, z), the phone on the +y side
      const o = poly([[-lin - wj, z0], [0, z0], [0, zb], [-lin, zb], [-lin, zt], [0, zt], [2.6, zt + 2.6], [2.6, zt + 4.4], [-lin - wj + 2, zt + 4.4], [-lin - wj, zt + 2.4]]), n = Math.max(1, Math.floor((zt - zb) / 8)), q = [];
      const ts = g => join2(Array.from({ length: n }, (_, i) => tooth(0, 2.6, kd, a, g).add(rect(-1.3 - g, -.4, 2.6 + 2 * g, .5)).rotate(90).translate([-lin, zb + (i + .5) * (zt - zb) / n]))), ex = c => c.extrude(w).rotate([90, 0, 90]).translate([-w / 2, 0, 0]);
      return { B: ex(o.subtract(ts(p.gap))), F: ex(rect(-lin, zb, lin - .05, zt - zb).add(ts(0))) }; };
    const lo = jaw(W - 8, 0), cw = 26, gapk = (H + .8 + .4) / 2, yk = -lin - wj - 12, zk = rk, lug = s => { // two lugs around the arm
      const o = circle(rk, 64).translate([yk, zk]).add(rect(yk, 0, -yk - lin - 1, zb)).add(rect(yk - rk + 1.5, 0, rk, 4)), m = o.extrude(7.5).rotate([90, 0, 90]); return m.translate([s > 0 ? gapk : -gapk - 7.5, 0, 0]); };
    const plate = up(rrect(W, Yt + lin + 2, 4).translate([0, (Yt - lin - 2) / 2]), 0, zb), xh = (x0, x1, d, seg = 40) => Manifold.cylinder(x1 - x0, d / 2, d / 2, seg).rotate([0, 90, 0]).translate([x0, yk, zk]);
    const pads = [[-22, 12], [22, 12], [-22, 48], [22, 48]], pf = join(pads.map(([x, y]) => up(rrect(10, 10, 3).translate([x, y]), zb, zb + .8).add(plug(x, y, zb + .01, Math.min(kd, 2.6), 2.2, a, -1)))), pk = join(pads.map(([x, y]) => plug(x, y, zb + .01, Math.min(kd, 2.6), 2.2, a, -1, p.gap)));
    const chan = box(-cw / 2 - .25, 3, zb - 4.2, cw + .5, 80, 10), slotM = up(rect(-2.3, 18, 4.6, 36).offset(.01), -1, 6);
    let crB = join([plate, lo.B, lug(1), lug(-1)]).subtract(join([chan, slotM, xh(-60, 60, 5.6), xh(gapk + 4, 60, 9.4, 6), pk])).subtract(pf); const crF = join([lo.F, pf]); crB = crB.subtract(lo.F);
    // slider: the same jaw turned round, on a tongue that runs in the channel; drawn for a phone of height 0, then moved up
    const up4 = m => m.translate([0, 0, -(zb - 4.2)]), j2 = jaw(W - 14, zb - 4.2), turn = m => m.mirror([0, 1, 0]), tongue = box(-cw / 2, -55, zb - 4.2, cw, 55 + lin + 1, 4), screw = join([Manifold.cylinder(8, 2.25, 2.25, 32).translate([0, -40, zb - 6]), Manifold.cylinder(2.3, 2.2, 4.5, 32).translate([0, -40, zb - .2 - 2.29])]);
    const slB = join([turn(j2.B), tongue]).subtract(screw).subtract(turn(j2.F)), slF = turn(j2.F), rawS = { 1: slB, 2: slF }, flatS = { 1: up4(slB), 2: up4(slF) };
    const see = m => m.transform(WH).translate([-H / 2, 0, 0]), hinge = m => m.translate([0, -yk, -zk]).rotate([90 - p.tilt, 0, 0]).translate([.4, -py, px]), pieces = { Arm: { raw: arm, set: [see] }, Cradle: { raw: { 1: crB, 2: crF }, set: [hinge] }, 'Sliding jaw': { raw: rawS, flat: flatS, set: [m => hinge(m.translate([.03, p.ph, .07]))] } };
    if (fx.cap) pieces['Clamp half'] = { raw: fx.cap, set: [see] };
    const ghosts = [hinge(box(-75, .6, zb + .9, 150, p.ph - 1.2, p.pt - .8))]; if (fx.ghost) ghosts.push(see(fx.ghost(240, fx.fr.wall ? 1 : xs.length, 0).translate([-off, 0, H / 2])));
    return kitOf(p, pieces, ghosts, notes);
  }
  return { ...Object.fromEntries(Object.entries({ dock, show, ports, stand, clip: p => 'slot' in (FRAMES[p.frame] || {}) ? slotClip(p) : clip({ ...p, tube: FRAMES[p.frame]?.tube || p.tube }), psu, cover, rim, phone, cradle, vr: p => cradle({ ...p, kind: KIND[3], pos: GUNPOS[0], gl: 0, gh: 0, gw: 20, rear: 0 }), wall, coupons }).map(([k, d]) => [k, tidy(d)])), Manifold, free() { for (const o of new Set(pool)) try { o.delete(); } catch {} pool = []; } };
}

export const COMMON = { angle: 20, keyDepth: 3, gap: 0 };
const f = (key, label, min, max, step, def, unit = 'mm') => ({ key, label, min, max, step, def, unit });
const GUNPOS = ['Horizontal', 'Diagonal', 'Muzzle down'];
const SUPPORT = ['Tray under the face cushion (strap headsets)', 'Hook through the head band (halo headsets)'], CTL = ['None', 'Ring hung on a peg', 'Handle through a fork', 'Wand in a cup'];
const KIND = ['Laid on two rests (pistols)', 'Laid on two wide arms (large guns)', 'Holster', 'VR headset'], GUNMOUNT = ['Screwed from the back', 'Free-standing', 'Screwed on top of a shelf', 'Under a shelf', 'Clipped on a honeycomb panel'], pad16 = 1.6;
const MOUNT = { key: 'mount', label: 'Mounting', type: 'select', options: ['Free-standing', 'Screwed on top of a shelf', 'Under a shelf'], def: 'Free-standing' };
const LED = { key: 'light', label: 'Space for a light behind the name (option: 5 V USB LED strip not included)', type: 'check', def: true };
const HIVE = [{ key: 'clips', label: 'Panels clip together', type: 'check', def: true }, f('pcols', 'Panel columns', 4, 10, 1, 8, ''), f('prows', 'Panel rows', 4, 12, 2, 10, ''), f('slack', 'Clip play', .1, .6, .05, .25)];
const EXIT = { key: 'exit', label: 'Cable leaves the controller from', type: 'select', options: ['The top', 'The bottom'], def: 'The top' }, CORD = f('cord', 'Cable diameter', 3, 8, .5, 4), NAMED = { key: 'named', label: 'Name on the front', type: 'check', def: true };
const sign = def => [txt(def), { key: 'logo', label: 'Your logo (SVG)', type: 'logo', def: null }];
const pad = (cw, cd, ch, label, lean = 40) => ({ cw, cd, ch, label, lean });
const disp = ([width, depth, high], [cw, cd, ch], label, tilt = 10, lean = 40) => ({ width, depth, high, cw, cd, ch, label, tilt, lean, inset: Math.max(8, Math.ceil((Math.max(width, depth) - 258) / 2)) }); // wide consoles overhang the dock so that it fits the bed
const port = (sw, sh, sd, label, count = 2) => ({ sw, sh, sd, count, label });
const txt = def => ({ key: 'label', label: 'Pixel label', type: 'text', def });
// Rig frames. Tube sizes come from the makers or a tester where noted in the README; slots are the usual European sizes.
export const FRAMES = {
  'Oplite GTR, 48 mm tube': { tube: 48 }, 'Trak Racer TR8 / RS6 / TRX, 50.8 mm tube': { tube: 50.8 }, 'GT Omega Titan, 50.8 mm tube': { tube: 50.8 }, 'Fanatec ClubSport GT Cockpit, 50 mm tube': { tube: 50 }, 'Next Level Racing F-GT Pro, 50 mm tube': { tube: 50 }, 'Next Level Racing Lite / Victory, 25 mm tube': { tube: 25 }, 'Playseat Challenge, 25 mm tube (estimate)': { tube: 25 }, 'Playseat Trophy, 40 mm tube (estimate)': { tube: 40 }, 'Other round tube': {},
  'Sim-Lab, 40 mm profile, 8 mm slot': { slot: 8, lip: 4.5 }, 'Trak Racer TR40 to TR160, 40 mm profile, 8 mm slot': { slot: 8, lip: 4.5 }, 'Aluminium profile, 8 mm slot': { slot: 8, lip: 4.5 }, 'Aluminium profile, 10 mm slot': { slot: 10, lip: 4.5 }, 'Aluminium profile, 6 mm slot': { slot: 6, lip: 1.8 }, 'Other aluminium profile': { slot: 0 }, 'Wall or panel, with screws': { wall: true }
};
const ROUND = 'Other round tube', ALU = 'Other aluminium profile';
const FR = Object.keys(FRAMES), isTube = p => !FRAMES[p.frame]?.wall && !('slot' in (FRAMES[p.frame] || {})), isSlot = p => 'slot' in (FRAMES[p.frame] || {});
export const BOLTS = { M5: { d: 5.5, head: 10.4, h: 5 }, M6: { d: 6.6, head: 11.4, h: 6 }, M8: { d: 8.6, head: 14.6, h: 8 } };
const LAYOUT = ['One bolt in the middle', 'Two bolts, 40 mm apart', 'Two bolts beside the supply'], SIDES = ['Flat against the rig', 'On its edge'], HANG = ['Hung by the top of its rim (round wheels)', 'Standing in two hooks (open-top and formula wheels)'];
const rigFields = (wall, def = FR[0]) => [{ key: 'frame', label: wall ? 'Rig or wall' : 'Rig', type: 'select', options: wall ? FR : FR.slice(0, -1), def }, { ...f('tube', 'Tube diameter', 20, 80, .1, 50), when: p => p.frame === ROUND }, ...[f('slotw', 'Slot width', 5, 12, .1, 8), f('lipt', 'Slot lip thickness', 1.2, 7, .1, 4.5)].map(q => ({ ...q, when: p => p.frame === ALU }))];
const boltField = { key: 'bolt', label: 'Bolt and T-nut', type: 'select', options: Object.keys(BOLTS), def: 'M6', when: isSlot };
const LEDGEBOLT = { M5: { d: 5.6, head: 10.4 }, M6: { d: 6.8, head: 12.4 }, M8: { d: 8.8, head: 16 } }, EXITS = ['Downwards only', 'Downwards and through the back'];
const brick = (sw, st) => ({ sw, st }), wheel = (dia, rimd, room, open = 0) => ({ shape: HANG[open], dia, rimd, room, lipf: open ? 34 : 16, length: open ? 24 : 36 });
export const DESIGNS = {
  clip: { title: 'Cable clip', blurb: 'Holds cables on a sim-racing rig without scratching it. Snaps on a round tube, or pushes into the slot of an aluminium profile.', warn: 'Measure the tube or the slot with a caliper. Cable management only, not a load-bearing part.',
    fields: [...rigFields(false), f('cable', 'Cable bundle', 6, 30, 1, 14), f('length', 'Clip length', 10, 60, 1, 20), ...[f('wall', 'Rigid wall', 1.6, 6, .2, 2.4), f('opening', 'Mouth angle', 60, 160, 5, 110, '°'), f('preload', 'Liner squeeze', 0, 1.2, .1, .4)].map(q => ({ ...q, when: isTube })), f('code', 'Colour code bars', 0, 4, 1, 2, '')],
    presets: { ...Object.fromEntries(FR.filter(n => ![ROUND, ALU, FR.at(-1)].includes(n)).map(n => [n, { frame: n }])), '40 mm tube': { frame: ROUND, tube: 40 }, '60 mm tube': { frame: ROUND, tube: 60 } } },
  cover: { title: 'Cable cover', blurb: 'Hides the plugs and cables behind a wheel base. The hood stands on the support plate, on two soft feet, and hangs past its edge so the cables drop straight down inside it.', warn: 'All preset sizes are estimates: measure your base and your plugs. Cover the plugs only, never the air vents, and check that the base stays cool. Unplug everything before fitting.',
    fields: [{ key: 'plate', label: 'Show and save', type: 'select', options: ['Everything, assembled', 'Cable cover'], def: 'Everything, assembled' }, f('cw', 'Inside width, plugs included', 60, 200, 1, 130), f('ch', 'Inside height above the plate', 40, 160, 1, 85), f('cd', 'Depth behind the base', 50, 180, 1, 115), f('ledge', 'Plate left behind the base', 25, 120, 1, 40), f('drop', 'Skirt below the plate', 0, 80, 1, 40), { key: 'exit', label: 'Cables leave', type: 'select', options: EXITS, def: EXITS[0] }, { key: 'vents', label: 'Honeycomb openings', type: 'check', def: true }, { key: 'bolt2', label: 'Foot bolts', type: 'select', options: Object.keys(LEDGEBOLT), def: 'M6' }, ...sign('PIT LANE')],
    presets: { 'Fanatec ClubSport DD / DD+ (estimate)': { cw: 130, ch: 85, cd: 115, ledge: 40, drop: 40 }, 'Compact base (estimate)': { cw: 100, ch: 65, cd: 95, ledge: 35, drop: 30 }, 'Full width (estimate)': { cw: 185, ch: 90, cd: 115, ledge: 40, drop: 40 } } },
  psu: { title: 'Power supply holder', blurb: 'Keeps the power brick of a wheel base off the floor. Two padded loops carry it, on a round tube or on an aluminium profile, flat or on its edge. The brick stays open to the air between them.', warn: 'Print two. Measure your brick first: makers change suppliers without notice. Leave its vents clear, check that it stays cool, and unplug it before fitting. Not load rated.',
    fields: [{ key: 'plate', label: 'Show and save', type: 'select', options: ['Everything, assembled', 'Bracket', 'Bracket with the end stop', 'Clamp half'], def: 'Everything, assembled' }, ...rigFields(true), boltField, { key: 'bolts', label: 'Bolts', type: 'select', options: LAYOUT, def: LAYOUT[0], when: p => !isTube(p) }, f('sw', 'Supply width', 40, 140, .5, 81), f('st', 'Supply thickness', 20, 80, .5, 45), { key: 'side', label: 'Position', type: 'select', options: SIDES, def: SIDES[0] }, f('length', 'Bracket width', 16, 40, 1, 22), { key: 'stop', label: 'End stop, for a brick mounted upright', type: 'check', def: false }],
    presets: { 'Moza R9 / R12, 81 mm brick': brick(81, 45), 'Moza R9 / R12, 69 mm brick': brick(69, 34), 'Moza R21, 122 mm brick': brick(122, 59), 'Moza R21, 128 mm brick': brick(128, 62), 'Simagic Alpha, 75 mm brick': brick(75, 32), 'Simagic Alpha Evo, 80 mm brick': brick(80, 35), 'Simagic Alpha Mini, 82 mm brick': brick(82, 32), 'Simagic Alpha Mini, 98 mm brick': brick(98, 49), 'Simagic Alpha Ultimate, 105 mm brick': brick(105, 42), 'Simucube 2 Pro, 92 mm brick': brick(92, 46), 'Simucube 2 Pro, 117 mm brick': brick(117, 47), 'Fanatec CSL DD, 90 W (estimate)': brick(64, 36), 'Fanatec CSL DD, Boost Kit 180 W (estimate)': brick(80, 40), 'Fanatec ClubSport DD (estimate)': brick(110, 62) } },
  rim: { title: 'Wheel holder', blurb: 'Hangs a steering wheel on the rig or on a wall. The rim rests in a soft channel, far enough out to leave room for the quick release. Round wheels hang from the top of the rim; open-top and formula wheels stand in two hooks. On a wall, each hook takes two screws.', warn: 'A wheel weighs 1 to 2 kg and costs far more than this part. Sizes come from the diameter; every rim thickness is an estimate, so measure yours. Not load rated: test with something soft underneath, and check the bolts now and then. On a wall, use plugs made for it; plasterboard needs its own kind.',
    fields: [{ key: 'plate', label: 'Show and save', type: 'select', options: ['Everything, assembled', 'Hook', 'Clamp half'], def: 'Everything, assembled' }, ...rigFields(true), boltField, { key: 'shape', label: 'Wheel', type: 'select', options: HANG, def: HANG[0] }, f('rimd', 'Rim thickness', 22, 50, .5, 34), f('room', 'Room behind the rim', 5, 130, 1, 70), f('lipf', 'Channel height', 8, 50, 1, 16), f('length', 'Hook width', 16, 44, 1, 36), f('dia', 'Wheel diameter (preview)', 250, 380, 5, 320)],
    presets: { 'On the wall, round wheel': { ...wheel(320, 34, 70), frame: FR.at(-1) }, 'On the wall, open-top or formula wheel': { ...wheel(300, 36, 70, 1), frame: FR.at(-1) }, 'Round wheel, quick release towards the rig': wheel(320, 34, 70), 'Round wheel, quick release towards you': wheel(320, 34, 25), 'Open-top or formula wheel': wheel(300, 36, 70, 1), 'Fanatec CSL R330 V2, 330 mm round': wheel(330, 34, 70), 'Fanatec CSL R300 V2, 300 mm round': wheel(300, 34, 70), 'Moza RS V2 / CS V2P, 330 mm round': wheel(330, 34, 70), 'Moza KS, 300 mm open-top': wheel(300, 36, 70, 1), 'Simagic GT Neo, 300 mm open-top': wheel(300, 36, 70, 1), 'BavarianSimTec OmegaPRO, 300 mm open-top': wheel(300, 36, 70, 1), 'BavarianSimTec Alpha / Delta, 295 mm open-top': wheel(295, 36, 70, 1) } },
  phone: { title: 'Phone holder', blurb: 'An adjustable holder for telemetry, chat or a dashboard app. The upper jaw slides to fit phones from 62 to 92 mm tall lying on their side, the cradle tilts, and the arm brings it closer to you.', warn: 'Four pieces. Hardware: one M5 x 40 and its nut for the tilt, one countersunk M4 x 12 and a wing nut for the jaw. Phones only, not tablets.',
    fields: [{ key: 'plate', label: 'Show and save', type: 'select', options: ['Everything, assembled', 'Arm', 'Cradle', 'Sliding jaw', 'Clamp half'], def: 'Everything, assembled' }, ...rigFields(true), boltField, { key: 'bolts', label: 'Bolts', type: 'select', options: LAYOUT.slice(0, 2), def: LAYOUT[0], when: isSlot }, f('pt', 'Phone thickness, case included', 7, 18, .5, 11), f('reach', 'Arm length', 40, 160, 5, 80), f('rise', 'Arm slope', 0, 50, 5, 30, '°'), f('ph', 'Phone height lying on its side (preview)', 62, 92, 1, 76), f('tilt', 'Tilt (preview)', -30, 60, 5, 20, '°')],
    presets: { 'Phone with a case': { pt: 11 }, 'Phone without a case': { pt: 8.5 }, 'Phone with a thick case': { pt: 15 } } },
  vr: { title: 'VR headset holder', blurb: 'Holds a VR headset with the lenses facing down, away from dust and sunlight, with its controllers above. Quest headsets rest on a padded tray, with the strap hanging in front. PS VR and PS VR2 hang by their rigid head band on a rounded hook. The cable winds behind. Same five mountings as the light gun holder.', warn: 'Not load rated: a headset weighs 500 to 600 g and costs far more than this part. Only the outside sizes are published; the tray, hook and controller sizes are estimates. Measure your headset, test with something soft underneath, and add a wall screw on the honeycomb version. PS VR ships without motion controllers: its preset holds two PS Move.',
    fields: [{ key: 'plate', label: 'Show and save', type: 'select', options: ['Everything, assembled', 'Headset holder', 'Controller bar', 'Foot', 'Cable spool', 'Honeycomb panel'], def: 'Everything, assembled' }, { key: 'mount', label: 'Mounting', type: 'select', options: GUNMOUNT, def: GUNMOUNT[0] }, { key: 'support', label: 'Headset rests on', type: 'select', options: SUPPORT, def: SUPPORT[0] },
      f('hw', 'Support width', 50, 170, 1, 130), f('hd', 'Support depth', 40, 125, 1, 100), { ...f('ht', 'Headset height, lenses down', 60, 140, 1, 95), at: ['support', SUPPORT[0]] }, { key: 'ctl', label: 'Controllers', type: 'select', options: CTL, def: CTL[2] }, ...[f('cx', 'Controller distance from the centre', 45, 112, 1, 62), f('drop', 'Controller length below its rest', 40, 150, 1, 90), f('cg', 'Handle or wand thickness', 24, 60, .5, 38), f('cdp', 'Controller rest depth', 25, 80, 1, 50)].map(q => ({ ...q, not: ['ctl', CTL[0]] })),
      f('spool', 'Room for the cable', 12, 40, 1, 22), f('cord', 'Cable diameter', 3, 9, .5, 5), f('plugw', 'Plug width', 10, 42, 1, 30), f('plugt', 'Plug thickness', 6, 30, 1, 16), ...HIVE.map(q => ({ ...q, on: [GUNMOUNT[4]] })), NAMED, { ...LED, need: 'named', on: [GUNMOUNT[1], GUNMOUNT[2]] }, ...sign('QUEST 3').map(q => ({ ...q, need: 'named' }))],
    presets: { 'Meta Quest 3': { support: SUPPORT[0], hw: 130, hd: 100, ht: 95, ctl: CTL[2], cx: 62, drop: 90, cg: 38, cdp: 50, label: 'QUEST 3' }, 'Meta Quest 2': { support: SUPPORT[0], hw: 130, hd: 102, ht: 105, ctl: CTL[1], cx: 62, drop: 110, cg: 38, cdp: 45, label: 'QUEST 2' }, 'PlayStation VR2': { support: SUPPORT[1], hw: 80, hd: 60, ht: 95, ctl: CTL[1], cx: 76, drop: 130, cg: 38, cdp: 45, label: 'PS VR2' }, 'PlayStation VR (2016 / 2017)': { support: SUPPORT[1], hw: 80, hd: 60, ht: 95, ctl: CTL[3], cx: 60, drop: 90, cg: 47, cdp: 45, label: 'PS VR' }, 'Headset only': { support: SUPPORT[0], hw: 130, hd: 100, ht: 95, ctl: CTL[0], label: 'VR' } } },
  coupons: { title: 'Pull coupons', blurb: 'A lab test, not an accessory. Six small samples join rigid and flexible plastic in six different ways. Print them, pull them apart with a luggage scale, and the shape that resists best becomes the default for every other design.', warn: 'You can skip this tab if you only want an accessory. This is the test that needs a real U1: no strength figures are claimed yet.',
    fields: [f('thickness', 'Thickness', 3, 8, .2, 4)], presets: { 'Standard 4 mm': { thickness: 4 }, 'Thick 6 mm': { thickness: 6 } } }
};
export const GROUPS = { 'Sim racing': ['clip', 'cover', 'psu', 'rim', 'phone', 'vr'], 'Joint tests': ['coupons'] };
export const KEY_FIELDS = [f('angle', 'Key flare', 0, 35, 1, 20, '°'), f('keyDepth', 'Key depth', 1, 5, .2, 3), f('gap', 'Joint gap', 0, .4, .05, 0)];
export const CAL_FIELDS = [{ key: 'test', label: 'Fit test only (small, quick print)', type: 'check', def: false }, f('fit', 'Fit correction', -1, 1, .05, 0)];
for (const k of ['clip', 'cover', 'psu', 'rim']) DESIGNS[k].cal = CAL_FIELDS;
export const defaults = id => ({ ...COMMON, fit: 0, test: false, ...Object.fromEntries(DESIGNS[id].fields.map(x => [x.key, x.def])) });
