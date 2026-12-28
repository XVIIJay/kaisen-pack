// LICENSED LAYER. Cursed tools with names of their own. None are sold; all of them are out there somewhere.
const T = (id, name, cat, shape, dmg, lvl, o) => ({ id, name, type: 'weapon', cat, shape, dmg, price: 20000, lvl, rar: 3, ...o });
export const named = Object.fromEntries([
  T('invspear', 'Inverted Spear of Heaven', 'short', 'jitte', 1.55, 32, { len: 13, c: '#d8dbe8', g: '#5a3a28', nul: 1, desc: 'Special grade. Cancels any technique it touches, Infinity included.' }),
  T('playful', 'Playful Cloud', 'chain', 'nunchaku', 1.6, 32, { len: 15, c: '#b8283a', brute: 1, desc: 'Special grade, with no technique of its own. The stronger you are, the harder it hits.' }),
  T('splitsoul', 'Split Soul Katana', 'blade', 'katana', 1.6, 34, { len: 17, c: '#bfe8d8', g: '#3a2c4a', soul: 1, desc: 'Special grade. Cuts the soul, so how tough the body is barely matters.' }),
  T('dragonbone', 'Dragon-Bone', 'blade', 'katana', 1.45, 28, { len: 16, c: '#e8dcc0', g: '#6b4a35', bank: 1, desc: 'Stores the force of every blow it lands, then gives it all back in one heavy.' }),
  T('slaughter', 'Slaughter Demon', 'short', 'dagger', 1.35, 14, { len: 10, c: '#c9d2e4', g: '#2a2a3a', hunt: .3, desc: 'A short blade for ending curses. 30% more damage to them.' }),
  T('thousandchain', 'Chain of a Thousand Miles', 'chain', 'chain', 1.4, 26, { len: 20, c: '#a9aeba', reach: 1.6, desc: 'It has an end only if somebody can see it. Reaches much farther than it should.' }),
  T('ratioblade', 'Wrapped Blunt Blade', 'great', 'cleaver', 1.45, 24, { len: 15, c: '#8a8f98', g: '#2c2430', ratio: 1, desc: 'Spotted wrapping over a dull edge. Heavy blows sometimes find the seven to three line.' }),
  T('blackrope', 'Black Rope', 'chain', 'chain', 1.3, 28, { len: 18, c: '#1c1a24', nul: 1, reach: 1.25, desc: 'Woven over decades. Scatters techniques on contact.' }),
  T('strawhammer', 'Straw Doll Hammer', 'blunt', 'hammer', 1.32, 16, { len: 10, c: '#b8bcc8', g: '#8a5a30', st: ['bleed', 3], desc: 'Small, plain, and very good at driving things in.' }),
  T('polespirit', 'Weighted Special-Grade Spear', 'polearm', 'spear', 1.5, 26, { len: 18, c: '#9ab0c8', g: '#4a2030', hunt: .2, reach: 1.15, desc: 'Longer than it looks, and it looks long.' }),
  T('cursedrevolver', 'Schoolgirl\'s Revolver', 'gun', 'revolver', 1.15, 18, { len: 11, c: '#8b93a4', g: '#6b3a2f', gun: 'revolver', ce: 1, desc: 'Rounds packed with energy by hand. They hurt curses, and energy only stops about half of it.' }),
].map(t => [t.id, t]));
/** How likely each is, against the others. */
export const armoury = { slaughter: 6, strawhammer: 6, ratioblade: 4, cursedrevolver: 4, polespirit: 4, dragonbone: 3, thousandchain: 3, blackrope: 2, splitsoul: 1.4, playful: 1, invspear: .7 };
export const titles = { strongest: ['The Strongest', 'Reach Special Grade while nobody holds it, or defeat whoever does.'], first: ['Strongest in History', 'The first person who was ever The Strongest. This one cannot be taken.'], flash: ['Black Flash Record Holder', 'Most Black Flashes landed.'], kill: ['The Exterminator', 'Most enemies put down.'], arena: ['King of the Underground', 'Deepest run in the ring.'], beatdowns: ['Public Menace', 'Most people beaten into the pavement.'], clash: ['Immovable', 'Most blows met head on.'] };
