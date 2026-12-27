// Baby, feet, outdoor places, ghosts. Uses the helpers of kit.js.
import { T, rng, ss, lerp, cv, tex, mesh, nets, cap, smin, cloth, flat, gold, merge, face, person, woodMat, wallMat, door, room, lantern } from './kit.js';

export function baby({ wrap = '#a8451e', trim = '#e0b04a', f = {} } = {}) {
  const G = new T.Group(), m = cloth(wrap, { rep: [3, 3], motif: 'rgba(250,210,120,.4)', seam: false }), tm = flat(trim, { roughness: 0.7 });
  const fc = face({ child: true, open: 0, skin: '#d9a07c', jaw: 1.5, brow: 0.2, freckle: 0, ...f }); fc.scale.set(0.62, 0.56, 0.5); fc.position.set(0, 0, 0.42); G.add(fc);
  G.add(mesh(new T.TorusGeometry(0.72, 0.24, 20, 50), m, [0, 0.03, 0.2]), mesh(new T.SphereGeometry(0.85, 30, 24), m, [0, 0, -0.42]));
  G.add(mesh(new T.LatheGeometry([[0.01, -4.1], [0.5, -3.95], [0.85, -3], [1.0, -1.6], [0.85, -0.6], [0.6, -0.3]].map((q) => new T.Vector2(...q)), 50), m));
  for (let i = 0; i < 5; i++) { const t = mesh(new T.TorusGeometry(1.03 - Math.abs(i - 1.5) * 0.05, 0.06, 8, 50), tm, [0, -1.0 - i * 0.55, 0]); t.rotation.set(Math.PI / 2, i % 2 ? 0.35 : -0.35, 0); G.add(t); }
  return G;
}

/* one foot: heel at the origin, toes towards +z, sole at y=0 */
export function foot({ skin = '#c98d68', side = 1, claw = 0 } = {}) {
  const toes = [[0.17, 1.28, 0.105], [0.03, 1.33, 0.078], [-0.09, 1.27, 0.072], [-0.19, 1.18, 0.066], [-0.28, 1.06, 0.06]];
  const f = (x, y, z) => {
    let d = smin(cap(x, y, z, [0, 0.2, 0.02], [0.03, 0.17, 0.75], 0.21, 0.2), cap(x, y, z, [0, 0.95, 0], [0, 2.4, -0.05], 0.21, 0.3), 0.3);
    d = smin(d, cap(x, y, z, [0, 0.62, 0.1], [0.02, 0.26, 0.62], 0.21, 0.18), 0.25); d = smin(d, cap(x, y, z, [0.12, 0.13, 0.92], [-0.18, 0.11, 0.82], 0.14, 0.12), 0.18);
    d = smin(d, Math.hypot(Math.abs(x) - 0.18, y - 0.62, z) - 0.1, 0.16);
    let e = 9; for (const [a, b, c] of toes) e = Math.min(e, cap(x, y, z, [a * 0.85, 0.12, 0.86], [a, c * 0.95, b], c * 0.95, c));
    return Math.max(smin(d, e, 0.05), -y);
  };
  const geo = nets(f, [-0.6, -0.1, -0.5], [0.6, 2.4, 1.6], 0.034), P = geo.attributes.position, cl = [], uv = [], k0 = new T.Color(skin), k1 = k0.clone().multiply(new T.Color('#b9705c')), k = new T.Color();
  for (let i = 0; i < P.count; i++) { k.copy(k0).lerp(k1, Math.min(1, Math.exp(-P.getY(i) * 7) + 0.6 * ss(1.05, 1.3, P.getZ(i)))); cl.push(k.r, k.g, k.b); uv.push(P.getX(i), P.getZ(i) + P.getY(i)); }
  geo.setAttribute('color', new T.Float32BufferAttribute(cl, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  const G = new T.Group(); G.add(mesh(geo, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.6, side: T.DoubleSide })));
  for (const [a, b, c] of toes) { const n = mesh(claw ? new T.ConeGeometry(c * 0.6, 0.3, 8) : new T.SphereGeometry(c * 0.62, 12, 10), flat(claw ? '#1a1410' : '#e0b09a', { roughness: 0.3 }), [a, c * (claw ? 1 : 1.75), b + (claw ? 0.15 : 0.03)]); if (claw) n.rotation.x = Math.PI / 2; else n.scale.set(1, 0.35, 1); G.add(n); }
  G.scale.x = side; return G;
}

/* standing legs under a hem. reversed = ultay paon. Floor y=0, the person faces +z. */
export function legs({ reversed = false, dress = '#8a1846', trim = '#e0a13a', skin = '#c98d68', payal = true, hem = 1.5, claw = 0, pants = false } = {}) {
  const G = new T.Group(), dm = cloth(dress, { rep: [6, 3], motif: pants ? null : 'rgba(240,190,90,.5)' }), tm = cloth(trim, { rep: [14, 1], seam: false });
  for (const s of [-1, 1]) {
    const o = new T.Group(); o.add(foot({ skin, side: -s * (reversed ? -1 : 1), claw }));
    if (payal) { const t = mesh(new T.TorusGeometry(0.27, 0.035, 8, 36), gold(), [0, 0.92, 0]); t.rotation.x = Math.PI / 2 + 0.1; o.add(t); for (let i = 0; i < 9; i++) o.add(mesh(new T.SphereGeometry(0.045, 8, 8), gold(), [0.29 * Math.cos(i * 0.7), 0.85, 0.29 * Math.sin(i * 0.7)])); }
    o.position.set(0.52 * s, 0, 0); o.rotation.y = (reversed ? Math.PI : 0) + 0.16 * s * (reversed ? -1 : 1); o.userData.leg = s; G.add(o);
    if (pants) G.add(mesh(new T.CylinderGeometry(0.62, 0.42, 6, 30, 1, true), dm, [0.52 * s, hem + 2.7, 0]));
  }
  if (!pants) {
    const mk = (y0, y1, m, o) => { const geo = new T.CylinderGeometry(1, 1, 1, 180, 20, true), P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const y = lerp(y0, y1, P.getY(i) + 0.5), a = Math.atan2(P.getX(i), P.getZ(i)), R = lerp(1.75, 1.15, ss(hem, hem + 5.5, y)) * (1 + 0.075 * Math.sin(a * 15) * (1 - ss(hem, hem + 6, y))) + o; P.setXYZ(i, R * Math.sin(a), y, R * Math.cos(a) * 0.85); } geo.computeVertexNormals(); G.add(mesh(geo, m)); };
    mk(hem, hem + 7, dm, 0); mk(hem, hem + 0.42, tm, 0.03); mk(hem + 0.6, hem + 0.7, tm, 0.03);
  }
  return G;
}

/* ---------- outdoor pieces: ground y=0, camera looks towards -z ---------- */
export function sky(S, { top = '#060a18', low = '#1c3350', moon = [5, 17], moonR = 1.6 } = {}) {
  const [c, x] = cv(512, 512), gr = x.createLinearGradient(0, 0, 0, 512), r = rng(6); gr.addColorStop(0, top); gr.addColorStop(0.75, low); gr.addColorStop(1, low); x.fillStyle = gr; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(140,170,215,${r() * 0.05})`; x.beginPath(); x.ellipse(r() * 512, 120 + r() * 330, 40 + r() * 110, 7 + r() * 17, 0, 0, 7); x.fill(); }
  const q = new T.Mesh(new T.PlaneGeometry(90, 60), new T.MeshBasicMaterial({ map: tex(c), fog: false })); q.position.set(0, 22, -38); S.add(q);
  if (!moon) return;
  const m = new T.Mesh(new T.CircleGeometry(moonR, 50), new T.MeshBasicMaterial({ color: '#e8efff', fog: false })); m.position.set(moon[0], moon[1], -37); S.add(m);
  const [hc, hx] = cv(256, 256), hg = hx.createRadialGradient(128, 128, 20, 128, 128, 128); hg.addColorStop(0, 'rgba(170,200,255,.55)'); hg.addColorStop(0.35, 'rgba(140,175,240,.16)'); hg.addColorStop(1, 'rgba(120,160,240,0)'); hx.fillStyle = hg; hx.fillRect(0, 0, 256, 256);
  const h = new T.Mesh(new T.PlaneGeometry(moonR * 10, moonR * 10), new T.MeshBasicMaterial({ map: tex(hc), transparent: true, fog: false, depthWrite: false })); h.position.set(moon[0], moon[1], -36.9); S.add(h);
}
export function ground(tint = '#3a2c22') {
  const geo = new T.PlaneGeometry(80, 60, 160, 120), P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); P.setZ(i, 0.12 * Math.sin(x * 1.3 + 2 * Math.sin(y * 0.7)) + 0.08 * Math.sin(y * 2.1 + x)); } geo.computeVertexNormals();
  const r = rng(3), [c, x] = cv(1024, 1024), [b, y] = cv(1024, 1024); x.fillStyle = tint; x.fillRect(0, 0, 1024, 1024); y.fillStyle = '#888'; y.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 4000; i++) { const a = r() * 1024, d = r() * 1024, R = 1 + r() * 7, l = r(); x.fillStyle = `rgba(${l < 0.6 ? '0,0,0' : '190,170,140'},${r() * 0.25})`; y.fillStyle = `rgba(${l < 0.6 ? '0,0,0' : '255,255,255'},${r() * 0.5})`; for (const k of [x, y]) { k.beginPath(); k.ellipse(a, d, R, R * 0.7, 0, 0, 7); k.fill(); } }
  const m = mesh(geo, new T.MeshStandardMaterial({ map: tex(c, [7, 5]), bumpMap: tex(b, [7, 5], false), bumpScale: 6, roughness: 0.95 })); m.rotation.x = -Math.PI / 2; return m;
}
export function tree({ h = 13, seed = 1, spread = 1 } = {}) {
  const G = new T.Group(), r = rng(seed * 7919), m = woodMat('#2a201a', [2, 4], 7, seed);
  const br = (p, d, L, R, k) => {
    const pts = [p.clone()]; let q = p.clone(); const v = d.clone(); for (let i = 0; i < 5; i++) { v.add(new T.Vector3((r() - 0.5) * 0.5, (r() - 0.3) * 0.22, (r() - 0.5) * 0.4)).normalize(); q = q.clone().addScaledVector(v, L / 5); pts.push(q); }
    const c = new T.CatmullRomCurve3(pts), geo = new T.TubeGeometry(c, 16, 1, 9), P = geo.attributes.position;
    for (let i = 0; i < P.count; i++) { const s = Math.floor(i / 10), o = c.getPointAt(Math.min(1, s / 16)), w = R * (1 - 0.72 * (s / 16)) * (1 + 0.12 * Math.sin((i % 10) * 2.1)); P.setXYZ(i, o.x + (P.getX(i) - o.x) * w, o.y + (P.getY(i) - o.y) * w, o.z + (P.getZ(i) - o.z) * w); } geo.computeVertexNormals(); G.add(mesh(geo, m));
    if (k > 0) for (let i = 0; i < 4; i++) br(pts[2 + (i % 4)], new T.Vector3((r() - 0.5) * 2.4 * spread, 0.5 + r() * 0.6, (r() - 0.5) * 1.4), L * 0.55, R * 0.42, k - 1);
  };
  br(new T.Vector3(0, -0.4, 0), new T.Vector3(0.1, 1, 0), h * 0.75, 0.75, 2); return merge(G);
}
export function kuan() {
  const G = new T.Group(), r = rng(8), sm = new T.Group(), ms = ['#5d5a55', '#4a4743', '#6b665c'].map((c) => flat(c, { roughness: 0.95 }));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 16; i++) { const a = ((i + (j % 2) * 0.5) / 16) * 6.283, b = mesh(new T.BoxGeometry(1.0, 0.68, 0.7), ms[Math.floor(r() * 3)], [2.5 * Math.cos(a), 0.36 + j * 0.7, 2.5 * Math.sin(a)]); b.rotation.set((r() - 0.5) * 0.08, -a + Math.PI / 2, (r() - 0.5) * 0.08); sm.add(b); } G.add(merge(sm));
  const w = woodMat('#4a2f1c', [1, 1], 1); for (const s of [-1, 1]) G.add(mesh(new T.CylinderGeometry(0.17, 0.2, 7, 14), w, [2.7 * s, 3.5, 0])); const bar = mesh(new T.CylinderGeometry(0.2, 0.2, 6.2, 16), w, [0, 6.4, 0]); bar.rotation.z = Math.PI / 2; G.add(bar);
  G.add(mesh(new T.CylinderGeometry(0.05, 0.05, 2.6, 8), flat('#a58a58', { roughness: 1 }), [0, 5.1, 0]), mesh(new T.CylinderGeometry(0.45, 0.34, 0.75, 24, 1, true), flat('#5a4632', { side: T.DoubleSide }), [0, 3.5, 0]));
  const wt = new T.Mesh(new T.CircleGeometry(2.2, 40), new T.MeshBasicMaterial({ color: '#010205' })); wt.rotation.x = -Math.PI / 2; wt.position.y = 1.2; G.add(wt); return G;
}
export function house({ w = 8, h = 10, tint = '#5d4636', lamp = true, seed = 4 } = {}) {
  const G = new T.Group(); G.add(mesh(new T.BoxGeometry(w, h, 6), wallMat(tint, [1.2, 1.2], seed), [0, h / 2, -3]));
  const d = door({ w: 2.8, h: 5.4, tint: seed % 2 ? '#2b4a66' : '#5a2c1c' }); d.position.set(-w * 0.18, 0, 0.1); G.add(d);
  const win = new T.Mesh(new T.PlaneGeometry(1.4, 1.8), new T.MeshBasicMaterial({ color: lamp ? '#ffae52' : '#05060a' })); win.position.set(w * 0.3, h * 0.6, 0.04); G.add(win);
  for (let i = -1; i < 2; i++) G.add(mesh(new T.BoxGeometry(0.1, 1.9, 0.14), flat('#1c120c'), [w * 0.3 + i * 0.42, h * 0.6, 0.1])); G.add(mesh(new T.BoxGeometry(w + 0.8, 0.5, 7.4), woodMat('#33211a', [2, 1], 6), [0, h + 0.2, -2.6])); return G;
}
export function pillar(h = 13) { const G = new T.Group(), m = wallMat('#8a7355', [1, 2], 12); G.add(mesh(new T.CylinderGeometry(0.75, 0.85, h, 28), m, [0, h / 2, 0])); for (const [y, R] of [[0.35, 1.25], [1, 1.05], [h - 0.4, 1.25], [h - 1.1, 1.02]]) G.add(mesh(new T.CylinderGeometry(R, R, 0.5, 28), m, [0, y, 0])); return G; }
export function flame(s = 1, int = 40) {
  const G = new T.Group(); for (const [c, r, h, y] of [['#ff5a12', 0.42, 1.7, 0.7], ['#ff9a1f', 0.3, 1.25, 0.55], ['#ffe08a', 0.17, 0.8, 0.4]]) { const geo = new T.SphereGeometry(r, 20, 20), P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const y0 = P.getY(i) / r, t = (y0 + 1) / 2, k = 1 - 0.75 * t * t; P.setXYZ(i, P.getX(i) * k, y0 * h * 0.5, P.getZ(i) * k); } const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.8, blending: T.AdditiveBlending, depthWrite: false })); m.position.y = y; G.add(m); }
  const l = new T.PointLight('#ff7a28', int, 40, 1.7); l.position.y = 0.8; l.userData.flick = int; G.add(l); G.scale.setScalar(s); G.userData.flame = s; return G;
}
export function mashaal(int = 45) { const G = new T.Group(); G.add(mesh(new T.CylinderGeometry(0.13, 0.1, 3.6, 14), woodMat('#4a2c18', [1, 1], 1), [0, -1.8, 0]), mesh(new T.CylinderGeometry(0.28, 0.2, 0.6, 18), flat('#2a1a10', { roughness: 1 }), [0, 0.05, 0])); const f = flame(1, int); f.position.y = 0.3; G.add(f); return G; }
export function rain(n = 500) { const r = rng(5), P = []; for (let i = 0; i < n; i++) { const x = (r() - 0.5) * 26, y = r() * 24, z = 8 - r() * 26; P.push(x, y, z, x + 0.05, y - 0.8, z); } const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(P, 3)); const L = new T.LineSegments(e, new T.LineBasicMaterial({ color: '#9fc4ee', transparent: true, opacity: 0.4 })); L.userData.rain = true; L.frustumCulled = false; return L; }
export function mist(n = 9, y = 1, c = '#8fb0d8', o = 0.1) {
  const G = new T.Group(), [k, x] = cv(256, 128); x.setTransform(2, 0, 0, 1, 0, 0); const gr = x.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const t = tex(k), r = rng(2); for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.PlaneGeometry(16, 5), new T.MeshBasicMaterial({ map: t, color: c, transparent: true, opacity: o, depthWrite: false })); m.position.set((r() - 0.5) * 18, y + r() * 1.8, -9 + i * 1.5); m.userData.mist = 1 + r() * 6; m.userData.x0 = m.position.x; G.add(m); } return G;
}

/* one call per place: K.SETS.kuan(S). Ground y=0; place people with K.stand(person, x, z). */
const at = (S, o, x, z, ry = 0, y = 0) => { o.position.set(x, y, z); o.rotation.y = ry; S.add(o); return o; };
export const SETS = {
  kamra: (S, o = {}) => { S.add(room({ z: -6, ...o })); at(S, lantern(o.lamp ?? 60), o.lx ?? 4.3, -5, 0, o.ly ?? 7); },
  haveli: (S, o = {}) => { S.add(room({ z: -9, wall: '#5b4a3a', ajar: o.ajar || 0 })); for (const x of [-6.2, 6.2]) for (const z of [-6, 0]) at(S, pillar(14), x, z); at(S, mashaal(55), -4.3, -7.9, 0, 8.2).rotation.x = 0.25; },
  gali: (S, o = {}) => { sky(S, o); S.add(ground('#4a3c30')); [[-9, -4, 0.55, 5], [9.5, -4, -0.55, 6], [-7.5, -14, 0.35, 7], [8, -15, -0.35, 8], [0.5, -24, 0, 9]].forEach(([x, z, ry, sd], i) => at(S, house({ seed: sd, h: 9 + (sd % 3) * 1.6, lamp: i % 2 === 0 }), x, z, ry)); S.add(mist(8, 0.6)); },
  kuan: (S, o = {}) => { sky(S, o); S.add(ground()); at(S, kuan(), o.x ?? 0, o.z ?? -5); at(S, tree({ seed: 3, h: 15 }), -7.5, -10); at(S, tree({ seed: 5, h: 15 }), 8, -12); S.add(mist()); },
  jungle: (S, o = {}) => { sky(S, { low: '#1b3a48', ...o }); S.add(ground('#2c2a1e')); [[-5.5, -5, 1], [6, -6, 2], [-9, -11, 3], [3.2, -13, 4], [10, -15, 5], [-3, -18, 6], [7, -21, 7], [-11, -22, 8]].forEach(([x, z, sd]) => at(S, tree({ seed: sd, h: 14 + (sd % 3) * 2 }), x, z)); S.add(mist(12, 0.8, '#8fc0c8', 0.12)); },
  shamshan: (S, o = {}) => {
    sky(S, { low: '#3a2a36', ...o }); S.add(ground('#38302c')); const r = rng(5);
    for (let i = 0; i < 9; i++) { const st = mesh(new T.BoxGeometry(1.1, 1.6 + r() * 1.2, 0.35), flat('#5c5851', { roughness: 1 }), [(i % 2 ? 1 : -1) * (3 + r() * 6), 0.8, -4 - i * 1.7]); st.rotation.set((r() - 0.5) * 0.3, (r() - 0.5) * 0.6, (r() - 0.5) * 0.35); S.add(st); }
    const w = woodMat('#2c1b12', [1, 1], 1); for (let i = 0; i < 12; i++) { const j = Math.floor(i / 4), q = (i % 4 - 1.5) * 0.45, odd = j % 2, lg = mesh(new T.CylinderGeometry(0.16, 0.18, 3.6, 10), w, odd ? [0, 0.25 + j * 0.36, -11 + q] : [q, 0.25 + j * 0.36, -11]); lg.rotation.set(odd ? 0 : Math.PI / 2, 0, odd ? Math.PI / 2 : 0); S.add(lg); }
    at(S, flame(1.5, 60), 0, -11, 0, 1.3); at(S, tree({ seed: 9, h: 16 }), -7.5, -14); S.add(mist(9, 0.8, '#b09aa8'));
  },
  pul: (S, o = {}) => {
    sky(S, { moon: [3.5, 7.5], ...o }); const geo = new T.PlaneGeometry(70, 60, 140, 120), P = geo.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, 0.09 * Math.sin(P.getX(i) * 2.1 + P.getY(i)) + 0.07 * Math.sin(P.getY(i) * 3.3)); geo.computeVertexNormals();
    const w = mesh(geo, new T.MeshStandardMaterial({ color: '#16324a', roughness: 0.18, metalness: 0.35 })); w.rotation.x = -Math.PI / 2; S.add(w);
    const m = woodMat('#3a2417', [3, 1], 9); S.add(mesh(new T.BoxGeometry(40, 0.8, 5), m, [0, 11.4, -6])); for (const x of [-3.4, 3.4]) for (const z of [-4, -8]) S.add(mesh(new T.CylinderGeometry(0.45, 0.55, 12, 14), m, [x, 5.6, z])); S.add(mist(9, 0.8));
  },
  mandir: (S, o = {}) => {
    sky(S, { top: '#050814', low: '#162440', moon: [-5, 19], ...o }); S.add(ground('#352e2b'));
    const st = wallMat('#4f5460', [2, 2], 14), wm = wallMat('#5a4636', [1, 1], 7);
    S.add(mesh(new T.BoxGeometry(11, 0.6, 8), st, [0, 0.3, -9]), mesh(new T.BoxGeometry(9.6, 0.6, 6.8), st, [0, 0.9, -9]));
    S.add(mesh(new T.BoxGeometry(8.8, 7.6, 4.6), st, [0, 5.0, -10.2]));
    S.add(mesh(new T.BoxGeometry(3.8, 5.2, 0.6), new T.MeshBasicMaterial({ color: '#4b1f09' }), [0, 3.8, -7.85]));
    for (let i = 0; i < 9; i++) { const w = 8.4 - i * 0.72; S.add(mesh(new T.BoxGeometry(w, 1.15, w * 0.6), st, [0, 9.2 + i * 1.1, -10.2])); }
    for (const sx of [-2.3, 2.3]) S.add(mesh(new T.CylinderGeometry(0.32, 0.38, 5.5, 18), st, [sx, 3.9, -7.2]));
    for (let i = 0; i < 15; i++) { const a = (i - 7) / 7, c = i % 2 ? '#e08b1a' : '#c8341c'; S.add(mesh(new T.SphereGeometry(0.16, 10, 8), flat(c, { roughness: 0.75 }), [a * 2.4, 5.7 - Math.abs(a) * 0.25 + (1 - a * a) * -0.45, -7.0])); }
    const bell = new T.Group(); bell.add(mesh(new T.CylinderGeometry(0.04, 0.04, 1.1, 8), gold(), [0, 0.55, 0]), mesh(new T.CylinderGeometry(0.18, 0.48, 0.8, 22), gold(), [0, -0.35, 0])); at(S, bell, 0, -7.2, 0, 4.9);
    const tri = new T.Group(), gm = gold(); tri.add(mesh(new T.CylinderGeometry(0.05, 0.06, 4.2, 10), gm, [0, 2.1, 0]), mesh(new T.TorusGeometry(0.45, 0.05, 8, 20, Math.PI), gm, [0, 3.85, 0])); tri.children[1].rotation.z = Math.PI; at(S, tri, 0.85, -7.45, 0, 1.45);
    at(S, diya(26), -1.35, -7.1, 0, 1.25); at(S, diya(26), 1.35, -7.1, 0, 1.25); at(S, flame(0.85, 58), 0, -7.4, 0, 1.85);
    const gl = new T.PointLight('#ff9a35', 65, 16); gl.position.set(0, 3.6, -6.5); S.add(gl); S.add(mist(7, 0.5, '#7e9bc4', 0.08));
  },
  alaav: (S, o = {}) => {
    sky(S, { top: '#050814', low: '#1a2438', moon: [5, 18], ...o }); S.add(ground('#4a3425'));
    at(S, house({ w: 16, h: 10, tint: '#633d28', lamp: false, seed: 11 }), 0, -10.5, 0);
    at(S, lantern(42), 2.8, -8.8, 0, 6.2);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI, l = mesh(new T.CylinderGeometry(0.16, 0.2, 2.4, 10), woodMat('#2a1810', [1, 1], 2), [0, 0.22, -4.5]); l.rotation.set(0, a, Math.PI / 2 - 0.12); S.add(l); }
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; S.add(mesh(new T.SphereGeometry(0.32, 12, 10), flat('#4d4640', { roughness: 0.95 }), [1.55 * Math.cos(a), 0.2, -4.5 + 1.4 * Math.sin(a)])); }
    at(S, flame(1.35, 75), 0, -4.5, 0, 0.25); at(S, diya(12), -2.2, -3.2, 0, 0.08); at(S, diya(12), 2.4, -3.8, 0, 0.08); S.add(mist(6, 0.8, '#8d7265', 0.07));
  },
  sadak: (S, o = {}) => {
    sky(S, { top: '#040812', low: '#1b314c', moon: [4, 16], ...o }); S.add(ground('#1c2026'));
    const rd = mesh(new T.PlaneGeometry(8.5, 65), flat('#181c22', { roughness: 0.9 }), [0, 0.05, -20]); rd.rotation.x = -Math.PI / 2; S.add(rd);
    for (let i = 0; i < 12; i++) { const d = mesh(new T.PlaneGeometry(0.22, 1.8), flat('#cfd6e0', { roughness: 0.8 }), [0, 0.08, 4 - i * 4.5]); d.rotation.x = -Math.PI / 2; S.add(d); }
    [[-6.5, -6, 2], [7, -10, 4], [-7.5, -16, 6], [6.8, -22, 8], [-6, -28, 10]].forEach(([x, z, sd]) => at(S, tree({ seed: sd, h: 15 }), x, z));
    S.add(mist(12, 0.8, '#6e8cb4', 0.13));
  },
};
/* clay oil lamp (diya) with flickering flame */
export function diya(int = 18) {
  const G = new T.Group(), bowl = mesh(new T.CylinderGeometry(0.32, 0.18, 0.18, 20), flat('#7a4328', { roughness: 0.85 }), [0, 0.09, 0]);
  const f = flame(0.34, int); f.position.set(0, 0.14, 0.12); G.add(bowl, f); return G;
}
/* simple retro car rear/body for night highway stories (headlights/taillights glow) */
export function gaadi({ tint = '#354f6b', plate = 'UP 32' } = {}) {
  const G = new T.Group(), bm = flat(tint, { roughness: 0.38, metalness: 0.35 }), dark = flat('#0a0c10', { roughness: 0.85 }), trim = flat('#1e2833', { roughness: 0.6 });
  const body = mesh(new T.BoxGeometry(3.2, 1.15, 5.8), bm, [0, 1.18, 0]); G.add(body);
  const bump = mesh(new T.BoxGeometry(3.28, 0.28, 0.35), trim, [0, 0.72, 2.86]); G.add(bump);
  const cab = mesh(new T.BoxGeometry(2.65, 1.05, 3.3), bm, [0, 2.22, -0.15]); G.add(cab);
  const gl = new T.Mesh(new T.PlaneGeometry(2.15, 0.76), new T.MeshBasicMaterial({ color: '#09121e', side: T.DoubleSide })); gl.position.set(0, 2.25, 1.51); G.add(gl);
  for (const sx of [-1.18, 1.18]) {
    const tl = new T.Mesh(new T.PlaneGeometry(0.42, 0.24), new T.MeshBasicMaterial({ color: '#ff2b1c' })); tl.position.set(sx, 1.32, 2.91); G.add(tl);
    const tg = new T.PointLight('#ff2014', 3.5, 5); tg.position.set(sx, 1.1, 3.6); G.add(tg);
  }
  const hl = new T.PointLight('#ffe2a8', 38, 20); hl.position.set(0, 1.15, -3.7); G.add(hl);
  for (const sx of [-1.48, 1.48]) for (const sz of [-1.75, 1.75]) { const w = mesh(new T.CylinderGeometry(0.52, 0.52, 0.42, 20), dark, [sx, 0.52, sz]); w.rotation.z = Math.PI / 2; G.add(w); }
  const [pc, px] = cv(256, 64); px.fillStyle = '#c8cfd8'; px.fillRect(0, 0, 256, 64); px.fillStyle = '#111'; px.font = 'bold 34px sans-serif'; px.textAlign = 'center'; px.textBaseline = 'middle'; px.fillText(plate, 128, 34);
  const pl = new T.Mesh(new T.PlaneGeometry(1.05, 0.26), new T.MeshBasicMaterial({ map: tex(pc) })); pl.position.set(0, 1.0, 2.91); G.add(pl);
  return G;
}
/* a person's origin is the head centre; the floor is 9 units below. s = size (child about 0.6) */
export const stand = (p, x = 0, z = 0, ry = 0, s = 1) => { p.position.set(x, 9 * s, z); p.rotation.y = ry; p.scale.setScalar(s); return p; };

const ghost = (o, f) => person({ motif: null, ...o, f: { witch: true, mouth: 0.75, smile: 1, ...f } });
export const GHOSTS = {
  chudail: (o = {}) => ghost({ dress: '#101015', veil: '#15151c', veiled: false, wild: 0.45, strands: 60, seed: 14, ...o }, { skin: '#8b9088', seed: 31, ...o.f }),
  jinn: (o = {}) => ghost({ dress: '#2a0d08', veil: '#3a120a', head: 'bald', seed: 17, ...o }, { skin: '#7a3426', seed: 44, horns: true, glow: '#ff5a1e', jaw: 1.3, mouth: 0.5, ...o.f }),
  pishach: (o = {}) => ghost({ dress: '#3d3a34', veil: '#4a463e', head: 'bald', seed: 19, ...o }, { skin: '#c9c4b0', seed: 52, jaw: 0.8, glow: '#e8f4ff', mouth: 1, smile: 0.4, ...o.f }),
  bechehra: (o = {}) => person({ dress: '#d8d2c4', veil: '#cfc8b8', trim: '#8d8474', motif: null, seed: 23, ...o, f: { skin: '#cfc3b2', blank: true, freckle: 0, ...o.f } }),
  saaya: (o = {}) => person({ dress: '#020203', veil: '#020203', trim: '#020203', motif: null, hair: '#000000', seed: 25, ...o, f: { skin: '#050506', witch: true, mouth: 0, seed: 60, ...o.f } }),
};
