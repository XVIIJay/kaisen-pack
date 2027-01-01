// What is planned after the current cutoff, told plainly: the story, techniques, bosses and places of the next expansion. All wording is this game's own.
// Nothing in here is playable yet. Keep it in step with what is really being built.
import { mk } from '../../src/engine/appearance.js'; import { npcs, mobs } from './people.js';
const of = id => npcs.find(n => n.id === id).app, U = '#1f2136';
const yuji = mk({ h: 1, hd: 18, hairC: '#e58b94', jk: 3, jkC: U, jkC2: '#b03a34', pt: 0, ptC: U, sh: 1, eyeC: '#8a5a2a', mark: 4, brow: 2, expr: 5 }), yuta = mk({ h: 1, hd: 4, hairC: '#17161d', jk: 1, jkC: '#f1f1ee', jkC2: '#c7a040', pt: 0, ptC: U, sh: 4, eye: 3, expr: 7, eyeC: '#3a4a78' }), naoya = mk({ h: 1, hd: 28, hairC: '#e8cf7a', hg: 1, hairC2: '#2c2430', top: 5, topC: '#f1f1ee', jk: 8, jkC: '#2b2f45', pt: 2, ptC: '#17161d', sh: 5, er: 2, eye: 2, mouth: 7, expr: 6, eyeC: '#7a8a3a' }), uraume = mk({ h: -1, hd: 8, hairC: '#eef0f6', hg: 3, hairC2: '#c2453a', jk: 9, jkC: '#f1f1ee', jkC2: '#5c1f2c', pt: 2, ptC: '#2c2430', sh: 5, eye: 3, eyeC: '#8a56c4' });
const last = mobs.find(m => m.id === 'b_mahito2').app;
export const teaser = {
  kicker: 'The next expansion', name: 'After Shibuya', button: 'After Shibuya', call: 'See what is coming',
  lead: 'Our biggest update yet. It picks up at Mahito against Todo and Yuji, and carries the story through Naoya against Choso to the aftermath of Yuta against Yuji.',
  hero: [[[yuji, 'guard'], [of('todo'), 'cheer']], [[naoya, 'cross'], [yuta, 'guard', 'katana']]],
  end: 'This is the plan for the expansion. Details can still change while we build it, and we will say when it is ready.',
  sections: [
    { id: 'story', nav: 'Story', t: 'New story', s: 'Every path gets its own road through the morning after.', wide: 1, cards: [
      { tag: 'new', c: '#4aa8ff', who: [[yuji, 'guard']], t: 'Jujutsu Sorcerers', s: 'Finish the fight, then live with what it cost.', list: ['Fight Mahito to the end with Todo and Yuji at your side', 'Clear cursed spirits out of a Tokyo that has been evacuated', 'Yuji has been sentenced, and Yuta is on his way. Find them first', 'Join Choso against Naoya, then decide where you stand once the dust settles'] },
      { tag: 'new', c: '#e8c04a', who: [[of('geto'), 'idle']], t: 'Curse Users', s: 'The monk you worked for has been lying about who he is.', list: ['See what he wanted from October all along', 'Work an empty city: salvage, bounties and rivals', 'Take the Zenin contract, or sell it to the other side'] },
      { tag: 'new', c: '#a06ae0', who: [[of('mahito'), 'idle']], t: 'Cursed Spirits', s: 'Millions of curses are loose, and nobody is in charge of them.', list: ['Play Mahito\'s last night from his side', 'Stay out of the hands of somebody who collects your kind', 'Claim a district of the abandoned city and hold it'] },
    ] },
    { id: 'tech', nav: 'Techniques', t: 'Cursed Techniques', s: 'One is rebuilt from nothing, two are new, and four get new moves and better effects.', cards: [
      { tag: 'reworked', full: 1, c: '#5ad0c0', icon: 'plan', who: [[naoya, 'run']], t: 'Projection Sorcery', s: 'Rebuilt completely.', list: ['Plan your next second in 24 frames, then move through it', 'Every clean second makes you faster', 'Break your own plan and you are the one who freezes', 'Touch somebody who cannot follow, and they turn into a single frame'] },
      { tag: 'new', c: '#e8e2ff', icon: 'summon', who: [[yuta, 'guard', 'katana']], t: 'Copy', s: 'Call Rika to fight beside you, and use techniques you have seen up close.' },
      { tag: 'new', c: '#9ae0ff', icon: 'zone', who: [[uraume, 'cast']], t: 'Ice Formation', s: 'Freeze the ground, raise walls of ice, and lock a whole street in place.' },
      { tag: 'refreshed', c: '#7fa8c8', icon: 'touch', who: [[last, 'guard']], t: 'Idle Transfiguration', s: 'The final form fights with its own moves instead of borrowed ones.' },
      { tag: 'refreshed', c: '#f0b83a', icon: 'swap', who: [[of('todo'), 'clap']], t: 'Boogie Woogie', s: 'New swaps for fighting in pairs, and a clap that does nothing until they believe it.' },
      { tag: 'refreshed', c: '#c8203a', icon: 'beam', who: [[of('choso'), 'guard']], t: 'Blood Manipulation', s: 'Poisoned blood, a Piercing Blood you can bend, and a fuller Supernova.' },
      { tag: 'refreshed', c: '#8a6ab0', icon: 'absorb', who: [[of('geto'), 'cast']], t: 'Cursed Spirit Manipulation', s: 'Uzumaki can pull the technique out of a strong spirit before it is spent.' },
    ] },
    { id: 'boss', two: 1, t: 'Bosses', s: 'Each one has its own arena, its own phases and something worth taking home.', cards: [
      { tag: 'reworked', c: '#7fa8c8', who: [[last, 'guard']], t: 'Mahito, the Last Stand', s: 'One long fight through all of his forms, with Todo and Yuji beside you.' },
      { tag: 'new', c: '#5ad0c0', who: [[naoya, 'guard']], t: 'Naoya Zenin', s: 'He gets faster the longer you let him run. Make him miss a step.' },
      { tag: 'new', c: '#e8e2ff', who: [[yuta, 'guard', 'katana']], t: 'Yuta Okkotsu and Rika', s: 'Two against you at once, and he heals. The hardest fight in the expansion.' },
      { tag: 'new', c: '#9ae0ff', who: [[uraume, 'cast']], t: 'Uraume', s: 'The crossing freezes over. Keep moving or stay there.' },
    ] },
    { id: 'world', nav: 'City and cast', t: 'The city and its people', s: 'The map changes with the story.', cards: [
      { tag: 'new', c: '#ff9a6a', pic: 'ruins', t: 'Shibuya after October', s: 'A crater where the crossing was, blocks you can climb through, and stations without power.' },
      { tag: 'new', c: '#a06ae0', who: [[mobs.find(m => !m.human && !m.boss && m.lvl >= 20 && m.app).app, 'idle']], t: 'Abandoned districts', s: 'Overgrown with curses, no shops and no safe ground. Strong curses, and rewards to match.' },
      { tag: 'new', c: '#e58b94', who: [[yuji, 'idle'], [yuta, 'idle', 'katana'], [naoya, 'idle']], t: 'New faces', s: 'Yuji, Yuta, Naoya and Uraume join the cast, each with their own look, lines and way of fighting.' },
    ] },
  ],
};
