// "दादी की आवाज़ वाला दरवाज़ा" v2 — True Cinematic Wide/Medium/Tracking 3D Horror (Zero Repetitive Mugshots!)
import * as K from './engine/horror.js';
import {
  FL, put, bahu, dadi, pati, bhootPati, RED, SKIN,
  lit, bridalRoom, neeche, bijli, chamak, raat, chhaya, panja
} from './people.js';

const T = K.T, PI = Math.PI, ez = K.ss;
const glow = (S, x, y, z, c = '#ff9a50', i = 36, d = 18) => {
  const l = new T.PointLight(c, i, d);
  l.position.set(x, y, z);
  S.add(l);
  return l;
};

export const shots = [
  // SHOT 1 (L0): WIDE ESTABLISHING — Moonlit village courtyard (alaav bonfire), Dadi & Bahu standing by fire, ghost lurking by dark doorway
  {
    name: 'courtyard_wide',
    line: 0,
    tag: 'ख़्वाब या ख़ौफ़ • भाग 1',
    cam: [0.5, 6.2, 23],
    cam2: [0.1, 5.4, 16.5],
    at: [0, 3.8, -2],
    at2: [0, 4.4, -1.5],
    fov: 40,
    fog: [24, 58],
    capY: 1640,
    dip: [[1.7, 0.14]],
    sfx: [
      [0, 'boom', 0.9],
      [0, 'fire', 0.85, 'shot'],
      [0, 'wind', 0.8, 'shot'],
      [1.8, 'thunder', 0.95],
      [1.85, 'growl', 0.55, 1.1],
    ],
    anim({ S, t }) {
      chamak(S, t, [1.8]);
      const g = S.getObjectByName('chhaya');
      if (g) g.visible = t > 1.75;
    },
    build(S) {
      lit(S, 'warm', 0.72);
      bijli(S, 2, 10);
      K.SETS.alaav(S, { moon: [4, 15] });
      // Dadi & Meera standing in full view beside the crackling bonfire
      S.add(K.stand(dadi({ brow: -0.6, open: 1.05, gaze: [0.5, 0] }, { talk: false }), -2.3, 1.4, 0.55, 0.72));
      S.add(K.stand(bahu({ brow: -0.45, open: 1.0, gaze: [-0.5, 0] }, { talk: true }), 2.3, 1.6, -0.55, 0.7));
      // Eerie silhouette lurking near the dark house doorway behind them
      const g = K.stand(chhaya(0.55, { mouth: 0.4, open: 1.2 }, { name: 'g' }), -0.3, -5.8, 0.08, 0.76);
      g.name = 'chhaya';
      S.add(g);
    },
  },

  // SHOT 2 (L1-L2): OVER-THE-SHOULDER TWO-SHOT — Looking past Meera's red bridal veil at Dadi warning by firelight!
  {
    name: 'courtyard_ots_dadi',
    line: 1,
    cam: [1.5, 6.3, 9.2],
    cam2: [0.8, 6.2, 7.4],
    at: [-1.2, 5.9, -0.5],
    at2: [-1.4, 5.95, -0.5],
    fov: 35,
    fog: [18, 48],
    capY: 1580,
    talkFrom: '',
    dip: [[3.8, 0.12]],
    sfx: [
      [0, 'fire', 0.75, 'shot'],
      [0, 'heart', 0.8, 'shot'],
      [3.85, 'creak', 0.85, 0.7],
      [6.2, 'whisper', 0.75, 1.2],
    ],
    build(S) {
      lit(S, 'warm', 0.78);
      K.SETS.alaav(S, { moon: [-5, 16] });
      glow(S, 0, 2.5, 2.5, '#ff8e42', 42, 16);
      // Foreground over-the-shoulder Bahu (seen from behind/side!)
      S.add(K.stand(bahu({ brow: -0.5 }, { back: true, veiled: true }), 2.8, 2.8, -2.4, 0.72));
      // Midground Dadi speaking urgently with lip sync!
      S.add(K.stand(dadi({ brow: -0.7, open: 1.18, gaze: [0.15, 0] }, { talk: true }), -1.6, -0.6, 0.42, 0.74));
    },
  },

  // SHOT 3 (L3): HIGH-ANGLE WIDE OF BRIDAL BEDROOM — Establishing the coherent room: bed on left, door at back, clock on wall, mist!
  {
    name: 'bedroom_wide_establish',
    line: 3,
    cam: [4.2, 2.8, 12.2],
    cam2: [2.6, 1.8, 9.4],
    at: [-0.8, -1.6, -3.5],
    at2: [-1.2, -1.8, -3.0],
    fov: 42,
    fog: [18, 42],
    capY: 1620,
    sfx: [
      [0, 'rain', 0.75, 'shot'],
      [0, 'riser', 0.75, 2.4],
      [1.8, 'sting', 0.65],
    ],
    build(S) {
      lit(S, 'warm', 0.78);
      bridalRoom(S, { ajar: 0.15, lamp: 58, mist: true, rainOut: true });
      // Meera sitting on edge of bridal bed looking toward the locked door
      S.add(put(bahu({ brow: -0.55, open: 1.05, gaze: [0.55, 0] }), -1.1, -1.5, -0.8, 0.65, 0.75));
      // Husband sleeping on the far side of the bed under moonlight
      const sp = put(pati({ open: 0.0, brow: 0 }, { tilt: [0.2, 0, 0.35] }), -3.4, -2.5, -2.5, 0.3, 0.72);
      S.add(sp);
    },
  },

  // SHOT 4 (L4): CONTINUOUS CAMERA PAN — From Meera on bed gliding smoothly up to the wall clock ticking 12:15 AM!
  {
    name: 'bedroom_pan_to_clock',
    line: 4,
    cam: [1.4, -0.6, 5.2],
    cam2: [-3.2, 2.3, -1.2],
    at: [-1.2, -1.4, -1.0],
    at2: [-3.2, 2.3, -8.35],
    ease: true,
    fov: 35,
    fog: [18, 42],
    capY: 1600,
    talkFrom: '',
    sfx: [
      [0.1, 'box', 0.8],
      [0, 'rain', 0.65, 'shot'],
      [2.6, 'boom', 0.8],
      [3.2, 'thunder', 0.85],
    ],
    anim({ S, t }) {
      chamak(S, t, [3.2]);
      const sec = S.getObjectByName('secHand');
      if (sec) sec.rotation.z = -Math.floor(t * 2) * 0.14 - 0.5;
    },
    build(S) {
      lit(S, 'warm', 0.85);
      bijli(S, -1, 5);
      bridalRoom(S, { ajar: 0.12, lamp: 46, mist: true, rainOut: true });
      S.add(put(bahu({ brow: 0.05, smile: 0.25, open: 0.95, gaze: [0.2, 0.1] }, { talk: true }), -1.1, -1.5, -0.8, 0.4, 0.75));
    },
  },

  // SHOT 5 (L5): TRACKING POV DOWN THE ROOM TO THE RATTLING WOODEN DOOR — 3 loud knocks + mist + glowing eye peeking through crack!
  {
    name: 'door_tracking_knocks',
    line: 5,
    cam: [1.2, -0.6, 4.5],
    cam2: [1.6, -0.2, -1.8],
    at: [1.7, -0.8, -8.5],
    at2: [1.7, -0.4, -8.5],
    fov: 38,
    shake: [[0.5, 0.06, 0.22], [1.3, 0.07, 0.22], [2.1, 0.09, 0.28]],
    capY: 1580,
    sfx: [
      [0.5, 'knock', 1.25],
      [1.3, 'knock', 1.3],
      [2.1, 'knock', 1.4],
      [0, 'rain', 0.85, 'shot'],
      [0, 'wind', 0.85, 'shot'],
      [2.15, 'thunder', 0.8],
    ],
    anim({ S, t }) {
      chamak(S, t, [2.15]);
      const g = S.getObjectByName('chhaya');
      if (g) g.visible = t > 2.05;
    },
    build(S) {
      lit(S, 'cold', 1.05);
      bijli(S, 2, -10);
      bridalRoom(S, { ajar: 0.45, lamp: 22, mist: true, rainOut: true });
      S.add(put(chhaya(0.55, { mouth: 0.45, open: 1.2 }, { name: 'g' }), 2.3, -0.4, -10.8, -0.15, 0.95));
    },
  },

  // SHOT 6 (L6): OUTSIDE IN THE POURING RAIN (HAVELI VERANDA) — Medium-wide shot of drenched husband calling through storm!
  {
    name: 'outside_rain_haveli',
    line: 6,
    cam: [0.8, 5.8, 12.2],
    cam2: [0.2, 5.9, 9.2],
    at: [0, 5.5, 0],
    at2: [0, 5.8, 0],
    fov: 38,
    fog: [16, 44],
    capY: 1580,
    talkFrom: '',
    sfx: [
      [0, 'rain', 1.0, 'shot'],
      [0, 'wind', 0.95, 'shot'],
      [0.15, 'creak', 0.9, 1.0],
      [1.6, 'thunder', 0.85],
    ],
    anim({ S, t }) {
      chamak(S, t, [1.6]);
    },
    build(S) {
      lit(S, 'cold', 1.15);
      bijli(S, -3, 6);
      K.SETS.haveli(S, { moon: [-3, 15] });
      const r = K.rain(500);
      r.position.set(0, 4, 2);
      S.add(r);
      const m = K.mist();
      m.position.set(0, 1.2, 2);
      S.add(m);
      // Full upper body / standing figure drenched outside the haveli door
      S.add(K.stand(pati({ brow: -0.65, open: 1.08, gaze: [0, 0] }, { talk: true }), 0, 1.8, 0, 0.72));
    },
  },

  // SHOT 7 (L7): DRAMATIC OVER-THE-BED SHOT — Meera sitting on bridal bed reaching her red-bangled hand across quilt toward sleeping husband!
  {
    name: 'bed_reaching_hand',
    line: 7,
    cam: [3.2, 0.6, 5.2],
    cam2: [1.6, 0.2, 3.2],
    at: [-2.2, -2.8, -1.2],
    at2: [-2.6, -3.0, -1.5],
    fov: 38,
    capY: 360,
    sfx: [
      [0, 'heart', 1.05, 'shot'],
      [0.4, 'payal', 0.85],
      [1.2, 'riser', 0.8, 2.4],
    ],
    anim({ S, t }) {
      const h = S.getObjectByName('bahuHaath');
      if (h) {
        const k = ez(0.8, 4.2, t);
        h.position.set(-1.3 * k, 0.04 * Math.sin(t * 24), -0.4 * k);
      }
    },
    build(S) {
      lit(S, 'cold', 1.05);
      glow(S, 1.2, 0.2, 1.2, '#ff8d4a', 20, 14);
      bridalRoom(S, { ajar: 0.25, lamp: 26, mist: true, rainOut: true });
      // Meera on right edge of bed looking down in dread
      S.add(put(bahu({ brow: -0.85, open: 1.2, gaze: [-0.65, -0.35] }, { talk: true }), -0.4, -1.4, -0.4, -0.75, 0.76));
      // Husband sleeping peacefully on left side of bed
      S.add(put(pati({ open: 0.0, brow: -0.05 }, { tilt: [0.18, 0.1, 0.3] }), -3.4, -2.5, -2.0, 0.35, 0.74));
      // Her red-bangled hand trembling over the red bridal quilt
      const a = K.arm(
        [-0.45, -2.6, -0.4],
        [-1.15, -2.85, -0.55],
        [-2.05, -2.95, -1.05],
        [PI / 2 + 0.12, 0, 0.22],
        K.cloth('#9e1418', { seam: false, rep: [2, 3] }),
        { skin: SKIN, curl: 0.35, spread: 0.08, side: -1 },
        5,
        null,
        RED
      );
      a.name = 'bahuHaath';
      S.add(a);
    },
  },

  // SHOT 8 (L8): LOW-ANGLE BEDSIDE TRACK — Gliding past the sleeping husband's face with the dark rainy bedroom door looming behind him!
  {
    name: 'bedside_sleeping_husband',
    line: 8,
    cam: [-0.2, -1.2, 2.8],
    cam2: [-1.4, -1.5, 1.8],
    at: [-3.2, -2.3, -2.0],
    at2: [-3.2, -2.4, -2.0],
    fov: 34,
    blink: false,
    capY: 1560,
    sfx: [
      [0, 'boom', 0.9],
      [0, 'breath', 0.95],
      [0.2, 'heart', 1.05, 'shot'],
    ],
    build(S) {
      lit(S, 'cold', 1.15);
      neeche(S, '#598dff', 9, -2.5, 0);
      bridalRoom(S, { ajar: 0.3, lamp: 14, mist: true, rainOut: true });
      S.add(put(pati({ open: 0.0, brow: -0.05, mouth: 0.02 }, { tilt: [0.16, -0.1, 0.25] }), -3.2, -2.3, -2.0, 0.35, 0.85));
    },
  },

  // SHOT 9 (L9-L10): TWO-SHOT HORROR TWIST — Meera frozen in foreground, husband behind her snaps eyes open & turns head with glowing grin!
  {
    name: 'twoshot_twist_reveal',
    line: 9,
    cam: [1.6, -0.8, 4.8],
    cam2: [-0.4, -1.2, 2.2],
    at: [-1.6, -1.6, -1.2],
    at2: [-2.6, -1.9, -1.8],
    fov: 34,
    blink: false,
    talkFrom: 'बाहर',
    dip: [[2.4, 0.14]],
    shake: [[2.55, 0.08, 0.5], [7.8, 0.06, 1.8]],
    capY: 1620,
    sfx: [
      [0, 'suck', 0.9, 0.8],
      [0, 'heart', 1.15, 'shot'],
      [2.1, 'crack', 1.15, 0.9],
      [2.55, 'sting', 1.05],
      [2.6, 'growl', 0.9, 1.4],
      [5.5, 'riser', 0.95, 4.2],
      [8.0, 'shock', 1.0],
    ],
    anim({ S, person, t }) {
      const awake = t > 2.52;
      person.pati.visible = !awake;
      person.bhoot.visible = awake;
      if (awake) {
        const k = ez(2.55, 4.2, t);
        person.bhoot.rotation.y = 0.2 + 0.45 * k;
        person.bhoot.userData.tilt = [0.06 * (1 - k), 0, 0.16 * k + 0.05 * Math.sin(t * 2.5)];
      }
    },
    build(S) {
      lit(S, 'cold', 1.35);
      neeche(S, '#ff5a22', 12, -2.4, 0.5);
      bridalRoom(S, { ajar: 0.7, lamp: 0, mist: true, rainOut: true });
      // Terrified Meera in right foreground
      S.add(put(bahu({ brow: -1.0, open: 1.4, mouth: 0.25, tears: true, gaze: [-0.6, 0] }), 0.2, -1.3, 0.6, -0.45, 0.78));
      // Sleeping husband swaps to possessed glowing-eyed Bhoot Pati on the bed behind her!
      S.add(put(pati({ open: 0.0 }, { tilt: [0.16, 0, 0.22] }), -2.6, -1.8, -1.8, 0.2, 0.85));
      const g = put(
        bhootPati({ open: 1.35, smile: 1.0, mouth: 0.35 }, { talk: true, tilt: [0.06, 0, 0.16] }),
        -2.6, -1.8, -1.8, 0.2, 0.85
      );
      g.visible = false;
      S.add(g);
    },
  },

  // SHOT 10 (end): FINAL BEDROOM JUMPSCARE ATTACK + PART 2 CLIFFHANGER CARD
  {
    name: 'end_jumpscare',
    line: 'end',
    cam: [0, -0.4, 7.2],
    at: [0, -0.8, 0],
    fov: 34,
    push: 0.08,
    blink: false,
    dip: [[0, 0.62]],
    shake: [[0.62, 0.18, 1.15]],
    capY: 1420,
    endY: 1660,
    sfx: [
      [0.05, 'breath', 0.85],
      [0.62, 'scream', 1.05],
      [0.62, 'sting', 1.05],
      [1.3, 'growl', 0.8, 1.6],
      [1.8, 'heart', 1.0, 1.5],
    ],
    anim({ S, person, t }) {
      const d = t - 0.6;
      const k = ez(0, 0.22, d);
      const g = person.bhoot;
      g.position.set(
        0.07 * Math.sin(t * 39) * (1 - ez(0.5, 1.6, d)),
        -1.2 * (1 - k) - 0.3,
        -3.6 * (1 - k) - 0.1 + 0.35 * ez(0.5, 2.6, d)
      );
      g.userData.mouth = [0.22 + 0.85 * k + 0.04 * Math.sin(t * 25), 0, 0];
      g.userData.tilt = [0.1 * k, 0, 0.16 + 0.08 * Math.sin(t * 1.8)];
      const h = S.getObjectByName('haathein');
      h.position.set(0, -2.5 * (1 - ez(0.05, 0.38, d)), 0.12 * Math.sin(t * 8));
    },
    build(S) {
      lit(S, 'cold', 1.6);
      neeche(S, '#ff5020', 16, 0, 2);
      bridalRoom(S, { ajar: 0.85, lamp: 0, mist: true, rainOut: true });
      S.add(bhootPati({ mouth: 1.0, open: 1.35, smile: 0.9 }, { tilt: [0, 0, 0.16] }));
      const h = new T.Group();
      h.name = 'haathein';
      h.add(
        panja([2.4, -4.4, 0.4], [1.7, -3.1, 0.9], [0.86, -1.75, 1.3], [-0.25, PI, 0.2], { side: 1, curl: 0.55 }),
        panja([-2.4, -4.4, 0.4], [-1.7, -3.0, 0.9], [-0.88, -1.6, 1.3], [-0.25, PI, -0.2], { side: -1, curl: 0.55 })
      );
      S.add(h);
    },
  },
];
