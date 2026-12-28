// LICENSED LAYER. Cursed tools with names of their own. None are sold; all of them are out there somewhere.
const T = (id, name, cat, shape, dmg, lvl, o) => ({ id, name, type: 'weapon', cat, shape, dmg, price: 20000, lvl, rar: 3, ...o });
export const named = Object.fromEntries([
  T('invspear', 'Inverted Spear of Heaven', 'short', 'prongblade', 1.55, 32, { len: 13, reach: 1.05, c: '#dfe4ee', g: '#4a2a3a', nul: 1, desc: 'Special grade. Cancels any technique it touches, Infinity included.' }),
  T('playful', 'Playful Cloud', 'chain', 'threestaff', 1.6, 32, { len: 22, reach: .95, c: '#c0283a', g: '#2a1418', brute: 1, desc: 'Special grade, with no technique of its own. The stronger you are, the harder it hits.' }),
  T('splitsoul', 'Split Soul Katana', 'blade', 'furkatana', 1.6, 34, { len: 22, reach: 1.2, c: '#dfe8ec', g: '#2a2430', soul: 1, desc: 'Special grade. Cuts the soul, so how tough the body is barely matters.' }),
  T('dragonbone', 'Dragon-Bone', 'blade', 'bonesword', 1.45, 28, { len: 18, reach: 1.1, c: '#e8dcc0', g: '#6b4a35', bank: 1, desc: 'Stores the force of every blow it lands, then gives it all back in one heavy.' }),
  T('slaughter', 'Slaughter Demon', 'short', 'huntknife', 1.35, 14, { len: 10, reach: .95, c: '#c9d2e4', g: '#2a2a3a', hunt: .3, desc: 'A short blade for ending curses. 30% more damage to them.' }),
  T('thousandchain', 'Chain of a Thousand Miles', 'chain', 'longchain', 1.25, 26, { len: 24, c: '#a9aeba', reach: 2.3, desc: 'It has an end only if somebody can see it. Reaches much farther than it should.' }),
  T('ratioblade', 'Wrapped Blunt Blade', 'great', 'wrapblade', 1.45, 24, { len: 14, reach: .8, c: '#ece6d6', g: '#2c2430', ratio: 1, desc: 'Spotted wrapping over a dull edge. Heavy blows sometimes find the seven to three line.' }),
  T('blackrope', 'Black Rope', 'chain', 'rope', 1.3, 28, { len: 22, c: '#1c1a24', g: '#565066', nul: 1, reach: 1.5, desc: 'Woven over decades. Scatters techniques on contact.' }),
  T('strawhammer', 'Straw Doll Hammer', 'blunt', 'nailhammer', 1.32, 16, { len: 9, reach: .75, c: '#b8bcc8', g: '#8a5a30', st: ['bleed', 3], desc: 'Small, plain, and very good at driving things in.' }),
  T('polespirit', 'Maki\'s Naginata', 'polearm', 'glaive', 1.5, 26, { len: 25, c: '#d4dce8', g: '#5a2430', hunt: .2, reach: 1.35, desc: 'A long shaft and a curved blade. Keeps curses well out of arm\'s length.' }),
  T('cursedrevolver', 'Schoolgirl\'s Revolver', 'gun', 'revolver', 1.15, 18, { len: 11, c: '#8b93a4', g: '#6b3a2f', gun: 'revolver', ce: 1, desc: 'Rounds packed with energy by hand. They hurt curses, and energy only stops about half of it.' }),
].map(t => [t.id, t]));
/** How likely each is, against the others. */
export const armoury = { slaughter: 6, strawhammer: 6, ratioblade: 4, cursedrevolver: 4, polespirit: 4, dragonbone: 3, thousandchain: 3, blackrope: 2, splitsoul: 1.4, playful: 1, invspear: .7 };
export const titles = { strongest: ['The Strongest', 'Reach Special Grade while nobody holds it, or defeat whoever does.'], first: ['Strongest in History', 'The first person who was ever The Strongest. This one cannot be taken.'], flash: ['Black Flash Record Holder', 'Most Black Flashes landed.'], kill: ['The Exterminator', 'Most enemies put down.'], arena: ['King of the Underground', 'Deepest run in the ring.'], beatdowns: ['Public Menace', 'Most people beaten into the pavement.'], clash: ['Immovable', 'Most blows met head on.'] };
