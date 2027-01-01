// What is planned after the current cutoff, told plainly: the story, techniques, bosses and places of the next expansion. All wording is this game's own.
// Nothing in here is playable yet. Keep it in step with what is really being built.
import { mk } from '../../src/engine/appearance.js'; import { npcs, mobs } from './people.js';
const of = id => npcs.find(n => n.id === id).app, U = '#1f2136';
const yuji = mk({ h: 1, hd: 18, hairC: '#e58b94', jk: 3, jkC: U, jkC2: '#b03a34', pt: 0, ptC: U, sh: 1, eyeC: '#8a5a2a', mark: 4, brow: 2, expr: 5 }), yuta = mk({ h: 1, hd: 4, hairC: '#17161d', jk: 1, jkC: '#f1f1ee', jkC2: '#c7a040', pt: 0, ptC: U, sh: 4, eye: 3, expr: 7, eyeC: '#3a4a78' }), naoya = mk({ h: 1, hd: 28, hairC: '#e8cf7a', hg: 1, hairC2: '#2c2430', top: 5, topC: '#f1f1ee', jk: 8, jkC: '#2b2f45', pt: 2, ptC: '#17161d', sh: 5, er: 2, eye: 2, mouth: 7, expr: 6, eyeC: '#7a8a3a' }), uraume = mk({ h: -1, hd: 8, hairC: '#eef0f6', hg: 3, hairC2: '#c2453a', jk: 9, jkC: '#f1f1ee', jkC2: '#5c1f2c', pt: 2, ptC: '#2c2430', sh: 5, eye: 3, eyeC: '#8a56c4' });
/** A boss wears somebody's likeness with changes on top, and the sheet alone is only a bare body: both together are what stands there. */
const boss = id => { const a = mobs.find(m => m.id === id).app; return a.ref ? { ...of(a.ref), ...a.over } : a; };
const last = boss('b_mahito2'), old = { ...yuji, vm: 30, vmC: '#17161d', vfull: 1, eyeC: '#c43f3f', expr: 6, jk: 0, top: 0, pt: 0 }, yuki = mk({ h: 1, hd: 21, hairC: '#f0d890', top: 2, topC: '#17161d', jk: 6, jkC: '#6b4a35', pt: 0, ptC: '#3a4a78', sh: 2, eyeC: '#8a5a2a', expr: 6 }), nitta = mk({ hd: 18, hairC: '#d9a94e', jk: 1, jkC: U, pt: 0, ptC: U, sh: 1, expr: 3 }), beast = mobs.find(m => m.id === 'centipede').app;
export const teaser = {
  kicker: 'The next expansion', name: 'After Shibuya', button: 'After Shibuya', call: 'See what is coming',
  lead: 'Our biggest update yet. It finishes the night in Shibuya, with everything the first version left out, and carries the story on through the morning after to Yuji\'s execution and what follows it.',
  hero: [[[yuji, 'guard'], [of('todo'), 'cheer']], [[naoya, 'cross'], [yuta, 'guard', 'katana']]],
  end: 'This is the plan for the expansion. Details can still change while we build it, and we will say when it is ready.',
  sections: [
    { id: 'story', nav: 'Story', t: 'New story', s: 'Every path gets its own road through it.', wide: 1, cards: [
      { tag: 'new', c: '#4aa8ff', who: [[yuji, 'guard']], t: 'Jujutsu Sorcerers', s: 'Finish the fight, then live with what it cost.', list: ['Fight Mahito to the end with Todo and Yuji at your side', 'Stand with the Kyoto students against the man wearing Geto\'s face', 'Clear curses out of an evacuated Tokyo with Yuji and Choso', 'Read the orders from above, and choose whether you follow them'] },
      { tag: 'new', c: '#e8c04a', who: [[of('geto'), 'idle']], t: 'Curse Users', s: 'The monk you worked for has been lying about who he is.', list: ['Learn his real name, and what October was for', 'Cover his way out with Uraume, or walk away from him', 'Work an empty city: salvage, bounties and rivals', 'Take the Zenin contract on Megumi, or sell it to the other side'] },
      { tag: 'new', c: '#a06ae0', who: [[of('mahito'), 'idle']], t: 'Cursed Spirits', s: 'Ten million curses are loose, and nobody is in charge of them.', list: ['Play Mahito\'s last night from his side', 'Get away from somebody who swallows your kind', 'Claim a ward of the abandoned city and hold it', 'Meet the sorcerers who are sent in to clear it'] },
    ] },
    { id: 'parts', nav: 'Chapters', t: 'Chapter by chapter', s: 'Everything the story covers, in order. This part gives away what happens.', two: 1, cards: [
      { tag: 'new', c: '#e8203a', who: [[old, 'cross']], t: '1. The night, completed', s: 'The parts of October that were missing.', list: ['Sukuna wakes up in Yuji, and Jogo asks him for a fight', 'Megumi calls Mahoraga, and Sukuna answers it in the open street', 'Nanami\'s last walk, played instead of told', 'Nobara against two Mahitos, and Arata Nitta\'s race to keep her alive'] },
      { tag: 'new', c: '#7fa8c8', who: [[of('todo'), 'clap'], [last, 'guard']], t: '2. Mahito, Todo and Yuji', s: 'The whole fight, from the platform to the street.', list: ['Soul isomers, Body Repel through the station, and his own Black Flash', 'A domain that is open for a fifth of a second, and the hand Todo gives up for it', 'The final form, and the chase when he runs'] },
      { tag: 'new', c: '#e8c04a', who: [[of('geto'), 'cast']], t: '3. The man in Geto\'s body', s: 'Mahito is taken, and the real plan begins.', list: ['Yuji alone against a collection of curses', 'Kamo, Momo, Mai, Miwa, Panda and Kusakabe arrive, and Miwa swears away her sword', 'Choso remembers whose face that is, and changes sides', 'Uraume freezes the crossing. Yuki Tsukumo breaks it', 'People he marked begin to wake, and ten million curses are let go'] },
      { tag: 'new', c: '#ff9a6a', who: [[yuta, 'idle', 'katana']], t: '4. Orders from above', s: 'Headquarters decides who is to blame.', list: ['Gojo is called an accomplice, and freeing him is made a crime', 'Yaga is condemned, and Yuji\'s sentence is back in force', 'Yuta swears a vow to carry it out', 'Naobito\'s will leaves the Zenin clan to Megumi, and Naoya will not have it'] },
      { tag: 'new', c: '#5ad0c0', who: [[naoya, 'run'], [of('choso'), 'guard']], t: '5. Hunted', s: 'Two brothers in a ruined city, and two men looking for them.', list: ['Draw curses under the bridge with Yuji and let Choso finish them', 'Naoya finds you first', 'Choso against Naoya, to the last drop of it'] },
      { tag: 'new', c: '#e8e2ff', who: [[yuta, 'guard', 'katana'], [yuji, 'guard']], t: '6. The execution', s: 'Yuta and Rika against Yuji, and what comes after.', list: ['Fight it from either side', 'The sentence is carried out, and it is not the end', 'What Yuta really promised, and to whom', 'Megumi comes to ask for help'] },
    ] },
    { id: 'tech', nav: 'Techniques', t: 'Cursed Techniques', s: 'Three are new, one is rebuilt from nothing, and seven get the moves they were missing.', cards: [
      { tag: 'refreshed', full: 1, c: '#e8203a', icon: 'beam', who: [[old, 'cast']], t: 'Shrine', s: 'The rest of the kitchen opens: Fuga.', list: ['"Open": a flame drawn out between both hands into an arrow', 'It only answers once both Dismantle and Cleave have landed', 'Loose it inside Malevolent Shrine and everything the cuts turned to dust burns with it', 'A long draw that everybody can see, and a street on fire afterwards'] },
      { tag: 'reworked', full: 1, c: '#5ad0c0', icon: 'plan', who: [[naoya, 'run']], t: 'Projection Sorcery', s: 'Rebuilt completely.', list: ['Plan your next second in 24 frames, then move through it', 'Every clean second makes you faster', 'Break your own plan and you are the one who freezes', 'Touch somebody who cannot follow, and they turn into a single frame'] },
      { tag: 'new', c: '#e8e2ff', icon: 'summon', who: [[yuta, 'guard', 'katana']], t: 'Copy', s: 'Call Rika to hold them while you cut, keep your energy in her, and use techniques you have seen up close.' },
      { tag: 'new', c: '#9ae0ff', icon: 'zone', who: [[uraume, 'cast']], t: 'Ice Formation', s: 'Frost Calm freezes everybody in front of you where they stand. Icefall drops the rest on them.' },
      { tag: 'new', c: '#7ee0a0', icon: 'heal', who: [[nitta, 'cast']], t: 'Pain Killer', s: 'Wounds you treat stop bleeding, stop hurting and stop getting worse. It does not cover the next one.' },
      { tag: 'refreshed', c: '#7fa8c8', icon: 'touch', who: [[last, 'guard']], t: 'Idle Transfiguration', s: 'A body double, a domain for a fifth of a second, and a final form with moves of its own.' },
      { tag: 'refreshed', c: '#f0b83a', icon: 'swap', who: [[of('todo'), 'clap']], t: 'Boogie Woogie', s: 'Swap with anything you have charged, even a thrown stone. Lose a hand and only the bluff is left.' },
      { tag: 'refreshed', c: '#c8203a', icon: 'detonate', who: [[of('choso'), 'guard']], t: 'Blood Manipulation', s: 'Flowing Red Scale: Stack to follow what is too fast to see, and blood that poisons for those born half a curse.' },
      { tag: 'refreshed', c: '#8a6ab0', icon: 'absorb', who: [[of('geto'), 'cast']], t: 'Cursed Spirit Manipulation', s: 'Uzumaki pulls the technique out of a strong spirit. New catches: the catfish that drops the ground, and centipedes in swarms.' },
      { tag: 'refreshed', c: '#5ab0ff', icon: 'resonate', who: [[of('nobara'), 'guard']], t: 'Straw Doll Technique', s: 'Resonance travels: hit one body of somebody who has two, and both feel it.' },
      { tag: 'refreshed', c: '#3a4a7a', icon: 'release', who: [[of('megumi'), 'sign']], t: 'Ten Shadows', s: 'Begin Mahoraga\'s ritual with somebody else standing in it, and make it their problem too.' },
    ] },
    { id: 'fight', nav: 'Fighting', t: 'Ways of fighting', s: 'For everybody, whatever they were born with.', cards: [
      { tag: 'new', c: '#9ac8ff', who: [[of('miwa'), 'guard', 'katana']], t: 'One last draw', s: 'A vow never to swing a sword again, for the best cut of your life. It means never.' },
      { tag: 'new', c: '#f0b83a', who: [[yuji, 'guard'], [of('todo'), 'guard']], t: 'Fighting in pairs', s: 'Follow up on each other\'s blows. Todo, Yuji and Choso do it with you, and so can your party.' },
      { tag: 'new', c: '#d8d8e8', who: [[naoya, 'cross']], t: 'New cursed tools', s: 'Yuta\'s sword, the knife Naoya would rather you did not mention, and the rifle from the rooftops.' },
    ] },
    { id: 'boss', nav: 'Bosses', two: 1, t: 'Bosses', s: 'Each one has its own arena, its own phases and something worth taking home.', cards: [
      { tag: 'new', c: '#e8203a', who: [[old, 'cross']], t: 'Sukuna, for one night', s: 'You are not meant to win this. You are meant to still be standing when it is over.' },
      { tag: 'new', c: '#7fa8c8', who: [[of('mahito'), 'guard'], [of('mahito'), 'guard']], t: 'Mahito and his double', s: 'One of them can touch your soul. Work out which.' },
      { tag: 'reworked', c: '#7fa8c8', who: [[last, 'guard']], t: 'Mahito, the Last Stand', s: 'One long fight through all of his forms, with Todo and Yuji beside you.' },
      { tag: 'new', c: '#e8c04a', who: [[of('geto'), 'cast']], t: 'The man in Geto\'s body', s: 'A new curse for every answer you find, and Uzumaki at the end.' },
      { tag: 'new', c: '#8a6ab0', who: [[beast, 'idle']], t: 'What he keeps', s: 'His catfish and his centipedes, loose in the city without him.' },
      { tag: 'new', c: '#9ae0ff', who: [[uraume, 'cast']], t: 'Uraume', s: 'The crossing freezes over. Keep moving or stay there.' },
      { tag: 'new', c: '#5ad0c0', who: [[naoya, 'guard']], t: 'Naoya Zenin', s: 'He gets faster the longer you let him run. Make him miss a step.' },
      { tag: 'new', c: '#e8e2ff', who: [[yuta, 'guard', 'katana']], t: 'Yuta Okkotsu and Rika', s: 'Two against you at once, and he heals. The hardest fight in the expansion.' },
    ] },
    { id: 'world', nav: 'City', t: 'The city', s: 'The map changes with the story.', cards: [
      { tag: 'new', c: '#ff9a6a', pic: 'ruins', t: 'Shibuya after October', s: 'A perfect circle with nothing left in it, blocks you can climb through, and stations without power.' },
      { tag: 'new', c: '#9ae0ff', who: [[uraume, 'idle']], t: 'The frozen crossing', s: 'Where the night ended. It has not thawed.' },
      { tag: 'new', c: '#a06ae0', who: [[mobs.find(m => !m.human && !m.boss && m.lvl >= 20 && m.app).app, 'idle']], t: 'Abandoned wards', s: 'Most of Tokyo, overgrown with curses. No shops, no safe ground, and rewards to match.' },
      { tag: 'new', c: '#c7a040', who: [[naoya, 'cross']], t: 'The Zenin estate', s: 'Old wood, old money, and a family waiting for a will to be read.' },
      { tag: 'new', c: '#ff6a5a', who: [[of('gakuganji'), 'idle']], t: 'Sentences', s: 'Headquarters posts its orders. Help somebody who is on the list and you may end up on it.' },
      { tag: 'new', c: '#e58bb0', who: [[mk({ hd: 21, hairC: '#4a2f24', top: 3, topC: '#f1f1ee', pt: 1, eye: 8 }), 'idle']], t: 'The marked', s: 'People all over the country who will not wake up, and a few who just did.' },
    ] },
    { id: 'cast', nav: 'People', t: 'New faces and changed ones', s: 'Each with their own look, lines and way of fighting.', cards: [
      { tag: 'new', c: '#e58b94', who: [[yuji, 'idle']], t: 'Yuji Itadori', s: 'Finally here, and carrying all of it.' },
      { tag: 'new', c: '#e8e2ff', who: [[yuta, 'idle', 'katana']], t: 'Yuta Okkotsu and Rika', s: 'Back from abroad, with an order in his hand.' },
      { tag: 'new', c: '#5ad0c0', who: [[naoya, 'idle']], t: 'Naoya, Ogi and Jinichi', s: 'The Zenin clan, and everything that is wrong with it.' },
      { tag: 'new', c: '#f0d890', who: [[yuki, 'cross']], t: 'Yuki Tsukumo', s: 'A special grade who would rather end curses than fight them. She still asks about your type.' },
      { tag: 'new', c: '#9ae0ff', who: [[uraume, 'idle']], t: 'Uraume', s: 'Has waited a very long time for one particular person.' },
      { tag: 'new', c: '#7ee0a0', who: [[nitta, 'idle']], t: 'Arata Nitta', s: 'First-year from Kyoto. The reason some people made it home.' },
      { tag: 'changed', c: '#c8203a', who: [[of('choso'), 'idle']], t: 'Choso', s: 'On your side from now on, as far as his little brother is.' },
      { tag: 'changed', c: '#f0b83a', who: [[of('todo'), 'idle'], [of('inumaki'), 'idle'], [of('maki'), 'idle']], t: 'Todo, Inumaki and Maki', s: 'A hand, an arm, and burns that stay. They look it, and they fight differently.' },
      { tag: 'changed', c: '#4aa8ff', who: [[of('gojo'), 'idle'], [of('yaga'), 'idle']], t: 'Gojo and Yaga', s: 'One is in a box and the other is condemned. Their work falls to others, and that includes you.' },
    ] },
  ],
};
