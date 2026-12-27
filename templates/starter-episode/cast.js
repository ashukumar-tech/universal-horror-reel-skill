// Cast preview sheet for Dadi Ki Aawaz Wala Darwaza
import * as K from './engine/horror.js';
import { put, bahu, dadi, pati, bhootPati, lit, kamra } from './people.js';

export const shots = [
  {
    name: 'नई बहू (मीरा)',
    tag: 'नई बहू — मीरा',
    cam: [0, -0.1, 8.6],
    at: [0, -0.4, 0],
    fov: 32,
    build(S) {
      lit(S, 'warm', 1);
      kamra(S, { lamp: 55 });
      S.add(put(bahu({ open: 1.0, brow: -0.25 }), 0, 0, 0, 0.08));
    },
  },
  {
    name: 'दादी सास',
    tag: 'दादी सास',
    cam: [0, -0.1, 8.6],
    at: [0, -0.4, 0],
    fov: 32,
    build(S) {
      lit(S, 'warm', 0.9);
      kamra(S, { lamp: 50 });
      S.add(put(dadi({ open: 1.05, brow: -0.5 }), 0, 0, 0, -0.08));
    },
  },
  {
    name: 'पति (विक्रम)',
    tag: 'पति — विक्रम',
    cam: [0, -0.1, 8.6],
    at: [0, -0.4, 0],
    fov: 32,
    build(S) {
      lit(S, 'warm', 0.95);
      kamra(S, { lamp: 50 });
      S.add(put(pati({ open: 0.95 }), 0, 0, 0, 0.05));
    },
  },
  {
    name: 'अंदर वाला भूत',
    tag: 'अंदर वाला (असली नहीं)',
    cam: [0, -0.1, 8.2],
    at: [0, -0.4, 0],
    fov: 32,
    build(S) {
      lit(S, 'cold', 1.3);
      kamra(S, { lamp: 0 });
      S.add(put(bhootPati({ open: 1.25, smile: 0.95, mouth: 0.4 }), 0, 0, 0, 0));
    },
  },
];
