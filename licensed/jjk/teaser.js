// The first look at what comes after the current cutoff. Shapes and hints only; every line here was written for this game.
import { mk } from '../../src/engine/appearance.js'; import { npcs } from './people.js';
const of = id => npcs.find(n => n.id === id).app, U = '#1f2136';
const fist = mk({ h: 1, hf: 1, hb: 16, hs: 1, hairC: '#e8a09a', jk: 1, jkC: U, pt: 0, ptC: U, sh: 1 }), blade = mk({ h: 1, hf: 6, hb: 14, hs: 1, hairC: '#17161d', jk: 1, jkC: '#f1f1ee', pt: 0, ptC: U, sh: 6 }), heir = mk({ h: 1, hf: 4, hb: 1, hs: 1, hairC: '#d9a94e', top: 5, pt: 1, ptC: '#17161d', sh: 5 });
export const teaser = {
  kicker: 'The next expansion', name: 'After Shibuya', button: 'Something is coming', end: 'The night ends. What comes after it does not. It arrives when it is ready.',
  beats: [
    { who: [[of('todo'), 'cheer'], [of('mahito'), 'idle']], c: '#8fb7ff', t: 'The station is not finished with you', s: 'One of them claps. The other one is still changing.' },
    { who: [[fist, 'guard']], c: '#ff6a5a', t: 'Somebody gets back up', s: 'You have noticed who was missing. So has everybody else.' },
    { who: [], city: 1, c: '#7a86b8', t: 'Morning, without the city', s: 'No trains. No lights. No orders from above that anybody should follow.' },
    { who: [[heir, 'cross'], [of('choso'), 'guard']], c: '#5ad0c0', t: 'Twenty-four frames a second', s: 'The fastest man of an old house meets somebody who only wanted to be a brother.' },
    { who: [[blade, 'guard', 'katana'], [fist, 'guard']], c: '#e8e2ff', t: 'The executioner comes home', s: 'He was told to kill one person. He said yes.' },
    { who: [[heir, 'run']], ghost: 6, c: '#5ad0c0', t: 'Projection Sorcery, from the first frame', s: 'Taken apart and built again. Plan the second. Live it. Freeze whoever cannot keep up.' },
  ],
};
