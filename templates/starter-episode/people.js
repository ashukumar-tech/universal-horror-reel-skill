// Dadi Ki Aawaz Wala Darwaza v2 — Consistent 3D environments (Haveli Courtyard + Coherent Bridal Room), characters & props.
import * as K from './engine/horror.js';
const T = K.T, PI = Math.PI;

export const FL = -5;
export const put = (o, x = 0, y = 0, z = 0, ry = 0, s = 1) => {
  o.position.set(x, y, z);
  o.rotation.y = ry;
  o.scale.setScalar(s);
  return o;
};

const mk = (base, bf) => (f = {}, o = {}) => K.person({ ...base, ...o, f: { ...bf, ...f } });

export const BAHU = {
  name: 'bahu',
  dress: '#9e1418',
  veil: '#b8221e',
  trim: '#e6b84c',
  motif: 'rgba(235,190,90,.55)',
  seed: 31,
};
export const bahu = mk(BAHU, {
  skin: '#cf9670',
  bindi: true,
  pin: true,
  jaw: 0.85,
  lipc: '#9e2632',
  seed: 31,
});

export const DADI = {
  name: 'dadi',
  dress: '#a89f8d',
  veil: '#c4bba8',
  trim: '#7d7360',
  motif: null,
  hair: '#c8c6c2',
  seed: 52,
};
export const dadi = mk(DADI, {
  skin: '#b07b5c',
  age: 0.9,
  bindi: true,
  freckle: 0.55,
  jaw: 1.05,
  brow: -0.45,
  seed: 52,
});

export const PATI = {
  name: 'pati',
  head: 'short',
  dress: '#c2b08e',
  veil: '#a89674',
  trim: '#8a7652',
  motif: null,
  scarf: false,
  seed: 71,
};
export const pati = mk(PATI, {
  skin: '#b37a54',
  stache: 0.85,
  beard: 0.25,
  jaw: 1.15,
  seed: 71,
});

export const bhootPati = mk(
  {
    ...PATI,
    name: 'bhoot',
    dress: '#4b453e',
    veil: '#3d3832',
    wild: 0.35,
    strands: 36,
  },
  {
    skin: '#7e8782',
    witch: true,
    stache: 0.85,
    beard: 0.3,
    jaw: 1.18,
    mouth: 0.35,
    smile: 0.95,
    open: 1.25,
    seed: 71,
  }
);

export const RED = '#c3161c', SKIN = '#cf9670';

export function lit(S, m = 'warm', k = 1) {
  const P = {
    warm: ['#ffba7e', 2.05, '#3b74ff', 3.4, 0.46],
    cold: ['#96b8f2', 1.35, '#2b68ff', 3.8, 0.44],
    back: ['#ff9c5a', 1.55, '#3d76ff', 3.9, 0.34],
  }[m];
  const l = new T.DirectionalLight(P[0], P[1] * k);
  l.position.set(5, 4.2, 8);
  l.castShadow = true;
  l.shadow.mapSize.set(512, 512);
  Object.assign(l.shadow.camera, { left: -12, right: 12, top: 10, bottom: -10, far: 55 });
  l.shadow.bias = -0.0008;
  l.shadow.normalBias = 0.03;
  l.shadow.intensity = 0.82;
  S.add(l);
  S.add(new T.HemisphereLight('#6984c4', '#38160e', P[4]));
  const r = new T.DirectionalLight(P[2], P[3]);
  r.position.set(-6, 3, -3);
  S.add(r);
}

// Bridal bed / charpai with dark red bridal quilt & pillows
export function bistar(S, x = 0, y = FL + 1.0, z = 0) {
  const G = new T.Group();
  const wood = K.woodMat();
  // Carved wooden frame + 4 posts
  G.add(K.mesh(new T.BoxGeometry(6.4, 0.55, 7.6), wood, [0, -0.35, 0]));
  for (const [px, pz] of [[-3.0, -3.6], [3.0, -3.6], [-3.0, 3.6], [3.0, 3.6]]) {
    G.add(K.mesh(new T.CylinderGeometry(0.18, 0.22, 2.2, 12), wood, [px, -0.5, pz]));
  }
  // Headboard
  G.add(K.mesh(new T.BoxGeometry(6.4, 2.1, 0.28), wood, [0, 0.85, -3.7]));
  // Red-gold bridal mattress & quilt
  const quilt = K.cloth('#6e1318', { rep: [3, 4], motif: 'rgba(230,180,80,.42)', seam: false });
  G.add(K.mesh(new T.BoxGeometry(6.0, 0.72, 7.2), quilt, [0, 0.24, 0]));
  // Pillows
  const pilMat = K.cloth('#d6c6a8', { rep: [2, 2], seam: false });
  for (const px of [-1.4, 1.4]) {
    const p = K.mesh(new T.SphereGeometry(1.0, 20, 14), pilMat, [px, 0.72, -2.55]);
    p.scale.set(1.18, 0.42, 0.72);
    G.add(p);
  }
  G.position.set(x, y, z);
  S.add(G);
  return G;
}

// Wall clock showing 12:15 AM (properly oriented CircleGeometry!)
export function ghadi(S, x = 0, y = 0, z = 0, ry = 0) {
  const G = new T.Group();
  const rim = K.mesh(new T.CylinderGeometry(1.55, 1.55, 0.3, 40), K.woodMat());
  rim.rotation.x = PI / 2;
  G.add(rim);
  const [c, ctx] = K.cv(512, 512);
  ctx.fillStyle = '#e7ddc2';
  ctx.fillRect(0, 0, 512, 512);
  const gr = ctx.createRadialGradient(256, 256, 120, 256, 256, 256);
  gr.addColorStop(0, 'rgba(0,0,0,0)');
  gr.addColorStop(1, 'rgba(40,25,12,0.45)');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = '#1b1410';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(i), 256 + Math.cos(a) * 185, 256 + Math.sin(a) * 185);
  }
  const face = K.mesh(
    new T.CircleGeometry(1.36, 40),
    new T.MeshStandardMaterial({ map: K.tex(c), roughness: 0.65 }),
    [0, 0, 0.17]
  );
  G.add(face);
  const hr = K.mesh(new T.BoxGeometry(0.1, 0.82, 0.06), K.flat('#111'), [0.05, 0.36, 0.21]);
  hr.rotation.z = -0.14;
  G.add(hr);
  const mn = K.mesh(new T.BoxGeometry(0.075, 1.08, 0.06), K.flat('#111'), [0.5, 0, 0.24]);
  mn.rotation.z = -PI / 2;
  G.add(mn);
  const secG = new T.Group();
  secG.name = 'secHand';
  secG.position.set(0, 0, 0.27);
  secG.add(K.mesh(new T.BoxGeometry(0.032, 1.15, 0.03), K.flat('#a81919'), [0, 0.4, 0]));
  G.add(secG);
  G.add(K.mesh(new T.SphereGeometry(0.08, 12, 8), K.gold(), [0, 0, 0.29]));
  G.position.set(x, y, z);
  G.rotation.y = ry;
  S.add(G);
  return G;
}

// ONE COHERENT BRIDAL BEDROOM SET used across all interior shots for visual continuity!
// Floor at y = FL (-5). Back wall with wooden door at z ≈ -8.2. Bed on left (x=-2.4, z=-1.5). Clock on back-right wall.
export function bridalRoom(S, { ajar = 0.2, lamp = 52, mist = true, rainOut = true } = {}) {
  const r = K.room({ z: -7.2, doorX: 1.4, ajar, tint: '#16468e' });
  r.scale.setScalar(1.22);
  r.position.set(0, FL, 0);
  S.add(r);
  // Warm hanging lantern on right side near door
  if (lamp) {
    const l = K.lantern(lamp);
    l.position.set(4.5, 1.9, -6.2);
    S.add(l);
  }
  // Bridal bed consistently on left side of room
  bistar(S, -2.5, FL + 1.0, -1.2);
  // Vintage wall clock consistently on back-left wall above bed
  ghadi(S, -3.2, 2.3, -8.35, 0);
  // Floor rug
  const rug = K.mesh(
    new T.BoxGeometry(5.5, 0.06, 6.5),
    K.cloth('#4f1a24', { rep: [2, 3], motif: 'rgba(230,175,80,.35)', seam: false }),
    [1.8, FL + 0.04, -1.0]
  );
  S.add(rug);
  if (rainOut) raat(S, -12.5);
  if (mist) {
    const m = K.mist();
    m.position.set(0, FL + 0.8, -3);
    S.add(m);
  }
}

export const neeche = (S, c = '#ffb878', i = 12, x = 0, z = 3) => {
  const l = new T.PointLight(c, i, 10);
  l.position.set(x, -3.1, z);
  S.add(l);
  return l;
};
export const bijli = (S, x = 3, z = -12) => {
  const l = new T.DirectionalLight('#a9c8ff', 0);
  l.name = 'bijli';
  l.position.set(x, 6, z);
  S.add(l);
  const h = new T.HemisphereLight('#a9c8ff', '#20304a', 0);
  h.name = 'bijli2';
  S.add(h);
};
export const chamak = (S, t, at) => {
  let k = 0;
  for (const a of at) {
    const d = t - a;
    if (d >= 0 && d < 0.55) {
      k = Math.max(k, d < 0.06 ? 1 : d < 0.12 ? 0.15 : d < 0.2 ? 0.85 : 0.6 * (1 - (d - 0.2) / 0.35));
    }
  }
  S.getObjectByName('bijli').intensity = 4.4 * k;
  S.getObjectByName('bijli2').intensity = 1.4 * k;
  return k;
};
export const raat = (S, z = -15) => {
  const r = K.rain(380);
  r.position.z = z - 4;
  S.add(r);
  const l = new T.PointLight('#4f86ff', 62, 24);
  l.position.set(1.5, 2.5, z + 1);
  S.add(l);
};
const dhundla = (g, k) => {
  g.traverse((o) => {
    const m = o.material;
    if (m && !m.emissiveMap && m.color) m.color.multiplyScalar(k);
  });
  return g;
};
export const chhaya = (k = 0.35, f = {}, o = {}) => {
  const g = dhundla(bhootPati(f, o), k);
  g.name = 'chhaya';
  return g;
};
export const panja = (a, e, w, rot, o = {}) =>
  K.arm(a, e, w, rot, K.cloth('#3d3832', { seam: false, rep: [2, 3] }), {
    skin: '#7c8782',
    old: true,
    claw: 1,
    curl: 0.5,
    side: 1,
    ...o,
  });
