// LICENSED LAYER. The R variants. Format: src/engine/variants.js. Nothing here goes past the point in the story the world stops at.
import { addVariants } from '../../src/engine/variants.js';
const sum = (mob, dur) => ({ k: 'summon', mob, n: 1, dur, cap: 1 });
export const VARIANTS = {
  limitless: {
    blue: ['Lapse: Blue, Maximum Output', 34, 15, 14, 'cast', 'A sphere of pull big enough to bend the street toward it.', { k: 'zone', at: 'aim', rng: 210, r: 104, dur: 62, every: 6, dmg: .62, pull: 330, c: '#4aa8ff', shape: 'orb' }],
    blueRush: ['Blue: Triple Step', 30, 14, 4, 'dodge', 'Behind them, beside them, behind them again.', { k: 'blink', rng: 230, behind: 1 }, { k: 'burst', d: 2, r: 42, dmg: 1.5, knock: 20, c: '#4aa8ff' }, { k: 'blink', d: 7, rng: 150, behind: 1 }, { k: 'burst', d: 9, r: 42, dmg: 1.5, knock: 20, c: '#4aa8ff' }, { k: 'blink', d: 14, rng: 150, behind: 1 }, { k: 'burst', d: 16, r: 54, dmg: 2.3, knock: 300, c: '#4aa8ff' }],
    red: ['Reversal: Red, Maximum Output', 62, 24, 20, 'cast', 'The same rejection, with nothing held back. Do not stand near walls.', { k: 'proj', spd: 500, r: 16, rng: 380, dmg: 6, ex: 112, exDmg: 4, knock: 760, c: '#ff4a5a', shape: 'ruby' }],
  },
  tenshadows: {
    dogs: ['Divine Dog: Totality', 38, 32, 14, 'sign', 'What the two of them become as one. It has to be beaten as well.', sum('s_totality', 30), { tame: { mob: 's_totality', hp: 2.6, up: 3 }, needs: ['dogs'] }],
    nue: ['Nue: Thunderhead', 34, 24, 13, 'sign', 'It climbs, and the sky comes down with it.', sum('s_nue', 18), { k: 'burst', at: 'aim', rng: 240, delay: 16, r: 70, dmg: 3, st: [['paralyze', 1.6]], knock: 40, c: '#a45aff', shape: 'spark' }],
    toad: ['The Well\'s Unknown Abyss', 32, 22, 13, 'sign', 'Nue and Toad, mixed: six tiny toads on white wings, and as many tongues.', { k: 'summon', mob: 's_abyss', n: 6, dur: 22, cap: 6 }, { k: 'proj', n: 6, spread: 1.2, spd: 500, r: 6, rng: 240, dmg: .45, pull: 260, st: [['slow', 2.4]], c: '#e0607a', shape: 'line' }, { needs: ['nue', 'toad'] }],
    serpent: ['Great Serpent: Swallow', 44, 30, 18, 'slam', 'It comes up under everybody at once and does not let go.', sum('s_serpent', 20), { k: 'burst', at: 'aim', rng: 230, delay: 18, r: 72, dmg: 4, st: [['stun', 1.2], ['expose', 4]], knock: 40, c: '#d8dbe8', shape: 'quake' }],
    rabbit: ['Rabbit Escape: Stampede', 32, 32, 10, 'sign', 'Instead of hiding you, all of them go the same way.', sum('s_rabbit', 17), { k: 'line', len: 260, r: 34, n: 9, gap: 2, dmg: .85, knock: 160, st: [['slow', 1.5]], c: '#f4f4fb', shape: 'swarm' }],
    elephant: ['Max Elephant: Dropped', 58, 42, 20, 'raise', 'Forget the water. Call it above them.', { k: 'burst', at: 'aim', rng: 240, delay: 26, r: 88, dmg: 5.8, knock: 240, st: [['stun', 1]], c: '#c98d8c', shape: 'elephant' }, { ...sum('s_elephant', 18), d: 27, at: 'aim', rng: 240 }],
  },
  speech: {
    stop: ['"Don\'t Move": Amplified', 36, 22, 7, 'speak', 'Through a megaphone. Everybody who can hear it.', { k: 'cmd', r: 230, arc: 6.4, st: [['stun', 2.3]], back: 2.6 }],
    blast: ['"Blast Away": Shouted', 40, 18, 8, 'speak', 'Loud enough to clear a street, and to taste blood.', { k: 'cmd', r: 210, arc: 2.6, dmg: 4.2, knock: 820, back: 3 }],
    crush: ['"Plummet"', 58, 26, 12, 'speak', 'The ground gives way because it was told to.', { k: 'burst', at: 'aim', rng: 200, r: 88, delay: 10, dmg: 6.6, st: [['slow', 4], ['expose', 4]], c: '#8a56c4', shape: 'crush' }, { k: 'throat', n: 3 }],
  },
  blood: {
    slice: ['Slicing Exorcism: Twin Discs', 20, 9, 7, 'cast', 'One for each hand, crossing on the way back.', { k: 'proj', n: 2, spread: .5, spd: 390, r: 13, rng: 240, dmg: 1.9, pierce: 9, ret: 1, st: [['bleed', 6]], c: '#c8203a', shape: 'disk' }, { k: 'cost', hp: .04 }],
    piercing: ['Piercing Blood: Full Convergence', 54, 22, 24, 'clap', 'Twice the pressure behind the same pinhole.', { k: 'beam', len: 440, w: 13, dmg: 1.7, ticks: 24, every: 4, sever: .08, st: [['bleed', 7]], c: '#e8203a', shape: 'blood' }, { k: 'cost', hp: .08 }],
    supernova: ['Supernova: Held Breath', 62, 30, 20, 'raise', 'Hold the droplets a moment longer. They leave faster.', { k: 'proj', n: 24, spread: 6.28, spd: 620, r: 6, rng: 240, dmg: 1.7, pierce: 1, st: [['bleed', 5], ['poison', 4]], c: '#c8203a', shape: 'clot' }, { k: 'cost', hp: .1 }],
  },
  boogie: {
    clap: ['Rapid Applause', 18, 9, 2, 'clap', 'Three claps. By the last one nobody knows where they are standing.', { k: 'swap', rng: 280 }, { k: 'swap', d: 6, rng: 280 }, { k: 'swap', d: 12, rng: 280, st: [['stun', .9], ['expose', 3]] }],
    swapkick: ['Swap Counter: Whole Body', 32, 15, 4, 'clap', 'Swap, and put all of yourself where they were not looking.', { k: 'swap', rng: 300 }, { k: 'burst', d: 3, r: 58, dmg: 5.6, knock: 520, melee: 1, c: '#f0b83a', shape: 'quake' }],
  },
  ratio: {
    ratio: ['7:3, After Hours', 24, 9, 0, 'heavy', 'The same line, struck by somebody who is no longer being paid for this.', { k: 'ratio', dmg: 3.5, crit: 3 }],
    collapse: ['Collapse: Whole Floor', 50, 24, 20, 'slam', 'Find the weak line in the building instead.', { k: 'burst', r: 150, dmg: 5.4, delay: 5, knock: 220, st: [['slow', 4]], c: '#b8a888', shape: 'quake' }],
  },
  strawdoll: {
    nails: ['Nail Volley: Nine', 18, 8, 8, 'slash1', 'Three swings\' worth in one.', { k: 'proj', n: 9, spread: .7, burst: 1, spd: 500, r: 5, rng: 270, dmg: .7, mark: 1, c: '#8ad0ff', shape: 'nail' }],
    hairpin: ['Hairpin: Chain', 30, 12, 6, 'clap', 'Every nail goes, and sets off the next.', { k: 'detonate', dmg: 2.1, r: 58, c: '#5ab0ff', shape: 'spines' }],
    resonance: ['Resonance: Driven Deep', 54, 28, 18, 'axe', 'You do not stop at one blow of the hammer.', { k: 'resonate', dmg: 6.4, per: 1, rng: 900, c: '#5ab0ff' }],
  },
  construct: {
    bullet: ['Constructed Round: Heavy', 34, 12, 9, 'cast', 'A round no factory would agree to make.', { k: 'proj', spd: 900, r: 7, rng: 460, dmg: 5.4, pierce: 3, knock: 260, c: '#ffe9a8', shape: 'bolt' }],
    spikes: ['Metal Growth: Thicket', 48, 20, 13, 'slam', 'In every direction, all at once.', { k: 'burst', r: 120, dmg: 4.2, st: [['bleed', 5], ['slow', 2]], c: '#aeb6c8', shape: 'growth' }],
  },
  csm: {
    swarm: ['Spirit Flood', 38, 20, 12, 'cast', 'Open the gate and do not count them.', { k: 'proj', n: 14, spread: 1.6, burst: 1, spd: 290, r: 9, rng: 320, home: 3.4, dmg: 1, c: '#8a6aa8', shape: 'imp' }],
    dragon: ['Rainbow Dragon: Double Pass', 66, 34, 17, 'raise', 'The hardest scales in the collection, twice.', { k: 'proj', spd: 460, r: 24, rng: 460, dmg: 4.6, pierce: 99, knock: 200, c: '#d8f0e8', shape: 'serpent' }, { k: 'proj', d: 20, spd: 520, r: 24, rng: 460, dmg: 4.6, pierce: 99, knock: 260, c: '#d8f0e8', shape: 'serpent' }],
  },
  idle: {
    touch: ['Idle Transfiguration: Both Hands', 34, 16, 32, 'reach', 'Longer to begin, and far less likely to leave anything behind.', { k: 'soul', rng: 42, dmg: 5, kill: .36, husk: 's_husk', st: [['weak', 5], ['slow', 3]], c: '#a8c8e8' }],
    spines: ['Hedgehog: Every Direction', 34, 16, 14, 'raise', 'Then all of the points leave.', { k: 'burst', r: 88, dmg: 3, sever: .1, st: [['bleed', 5]], knock: 90, c: '#9ab8d0', shape: 'spines' }, { k: 'proj', d: 3, n: 14, spread: 6.3, spd: 430, r: 7, rng: 230, dmg: 1.5, pierce: 2, sever: .05, st: [['bleed', 4]], c: '#9ab8d0', shape: 'line' }],
    morph: ['Thorned Sphere', 26, 11, 9, 'raise', 'Every limb a blade, in every direction.', { k: 'burst', r: 92, dmg: 3.6, sever: .1, st: [['bleed', 5]], knock: 120, c: '#9ab8d0', shape: 'spines' }],
    multiply: ['Body Repel', 54, 24, 16, 'cast2', 'Souls that reject each other, thrown before they come apart.', { k: 'proj', n: 3, spread: .5, spd: 380, r: 18, rng: 380, dmg: 3.2, ex: 64, exDmg: 2, knock: 200, c: '#c8a0d8', shape: 'mass' }],
  },
  projection: {
    frame: ['Trace: Unbroken Take', 22, 9, 2, 'dodge', 'A longer cut, and nobody in it gets out of the way.', { k: 'dash', dist: 300, spd: 1300, dmg: 2.6, r: 32, stack: 1, c: '#5ad0c0' }],
    freeze: ['Twenty-Four Frames: Held', 32, 16, 6, 'cast', 'Everyone near you drops a second.', { k: 'burst', r: 84, dmg: 1.4, st: [['frozen', 2]], c: '#bff0ff' }],
    storyboard: ['Storyboard: Long Sequence', 46, 24, 4, 'dodge', 'Eight beats, planned in advance.', { k: 'plan', n: 8, dist: 130, dmg: 1.7 }],
  },
  flames: {
    ember: ['Ember Insects: Hive', 26, 11, 10, 'cast', 'They scream first. That is the warning.', { k: 'proj', n: 11, spread: 2, burst: 1, spd: 240, r: 7, rng: 310, home: 3.6, dmg: .85, ex: 34, exDmg: .8, st: [['burn', 3]], c: '#ff9a3a', shape: 'bug' }],
    vent: ['Volcanic Row', 38, 16, 13, 'slam', 'The vents open one after another, away from you.', { k: 'line', len: 300, r: 40, n: 6, gap: 4, dmg: 3, st: [['burn', 5]], c: '#ff7a2a', shape: 'erupt' }],
    stream: ['Fire Stream: Wide Open', 48, 22, 12, 'cast2', 'Both hands, no restraint.', { k: 'beam', len: 230, w: 62, dmg: .95, ticks: 33, every: 4, st: [['burn', 5]], knock: 60, c: '#ff8a2a', shape: 'fire' }],
  },
  plants: {
    roots: ['Root Thicket', 30, 13, 12, 'slam', 'Three rows, spreading.', ...[-.45, 0, .45].map((t, i) => ({ k: 'proj', d: i * 2, spd: 330, r: 20, rng: 270, dmg: 2.2, pierce: 9, st: [['slow', 2]], c: '#8a6a40', shape: 'root', n: 1, turn: t }))],
    buds: ['Cursed Buds: Full Bloom', 32, 16, 10, 'cast', 'They root in whatever has the most energy.', { k: 'proj', n: 8, spread: 1.2, spd: 360, r: 7, rng: 270, home: 2, dmg: 1, drain: .5, st: [['poison', 7], ['weak', 3]], c: '#e79ab4', shape: 'bud' }],
  },
  tides: {
    jet: ['Water Lance: Pressure', 26, 11, 10, 'cast', 'Narrow enough to cut.', { k: 'beam', len: 330, w: 14, dmg: 1.2, ticks: 18, every: 3, knock: 110, sever: .04, c: '#5ab0f0', st: [['soaked', 8]], shape: 'water' }],
    fish: ['Death Swarm: Shoal', 34, 16, 11, 'cast', 'More teeth than water.', { k: 'proj', n: 15, spread: 2.2, burst: 1, spd: 280, r: 8, rng: 340, home: 3.4, dmg: .8, st: [['bleed', 3], ['soaked', 6]], c: '#8ac4f0', shape: 'fish' }],
    wave: ['Breaking Wave: Undertow', 46, 20, 14, 'slam', 'It takes them with it on the way out.', { k: 'proj', spd: 290, r: 64, rng: 340, dmg: 6.2, pierce: 99, knock: 600, c: '#3a8ad8', shape: 'wave', st: [['soaked', 8], ['slow', 2]] }],
  },
  pox: {
    pustule: ['Weeping Sores: Outbreak', 24, 11, 11, 'cast', 'It has had time to spread.', { k: 'proj', n: 12, spread: 6.3, spd: 280, r: 8, rng: 240, dmg: 1, ex: 34, exDmg: .9, st: [['poison', 7]], c: '#b89a4a', shape: 'orb' }],
    stone: ['Headstone: Family Plot', 32, 16, 14, 'raise', 'Four generations.', ...[0, 1, 2, 3].map(i => ({ k: 'burst', d: i * 7, at: 'aim', rng: 240, delay: 14, r: 42 + i * 11, dmg: 2.4, knock: 60, st: [['stun', .5]], c: '#8a8698', shape: 'crush' }))],
  },
  slit: {
    shears: ['Shears: Open Wide', 22, 9, 10, 'slash2', 'From one end of the street to the other.', { k: 'proj', n: 5, spread: 1.1, spd: 480, r: 12, rng: 300, dmg: 1.6, pierce: 5, sever: .08, st: [['bleed', 5]], c: '#e8dcd8', shape: 'blade' }],
    snip: ['Snip, Snip, Snip', 28, 13, 9, 'rend', 'She is being thorough.', { k: 'carve', rng: 90, n: 8, gap: 2, r: 30, dmg: .8, sever: .07, st: [['bleed', 6]], c: '#e8dcd8' }],
  },
  bearer: {
    fb_palm: ['Swat: Both Arms', 22, 9, 11, 'rend', 'From both sides at once.', { k: 'cone', r: 84, arc: 3.4, dmg: 5, knock: 860, c: '#c43f3f', shape: 'slash' }, { k: 'burst', d: 1, r: 70, dmg: 1.8, knock: 200, c: '#c43f3f', shape: 'quake' }],
    fb_bolt: ['Raw Output: Wide Open', 30, 14, 12, 'cast2', 'It has stopped aiming.', { k: 'proj', n: 9, spread: 1.7, burst: 1, spd: 400, r: 11, rng: 320, dmg: 1.6, ex: 44, exDmg: 1.3, knock: 90, c: '#c43f3f', shape: 'orb' }],
    fb_beam: ['Overflow: Every Way', 56, 26, 24, 'cast2', 'There was too much of it for one direction.', ...[-.84, -.42, 0, .42, .84].map(turn => ({ k: 'beam', turn, len: 330, w: 42, dmg: 1.15, ticks: 26, every: 4, knock: 90, c: '#e8455a' }))],
  },
  shrine: {
    dismantle: ['Dismantle: Drawn Wide', 24, 9, 9, 'slash2', 'One line, from one side of the street to the other.', { k: 'proj', spd: 900, r: 30, scale: 1, scar: .5, rng: 420, dmg: 3.4, pierce: 9, sever: .16, st: [['bleed', 5]], c: '#ffd0d8', shape: 'slash' }],
    cleave: ['Cleave: Adjusted', 34, 16, 9, 'slash2', 'It has taken your measure now.', { k: 'carve', rng: 230, n: 9, gap: 2, r: 34, scale: 1, dmg: .6, pct: .022, scar: .4, sever: .06, st: [['bleed', 6]], c: '#ffd0d8' }],
    web: ['Cleave: Spiderweb, Deep', 56, 25, 17, 'slam', 'Palm to the ground, and the ground comes apart.', { k: 'burst', r: 140, scale: 1, scar: .8, dmg: 4.6, knock: 200, sever: .16, st: [['bleed', 7], ['slow', 3]], c: '#e8203a', shape: 'quake' }],
  },
  puppet: {
    cannon: ['Ultra Cannon: Overcharge', 40, 17, 20, 'cast2', 'The barrel will need replacing.', { k: 'beam', len: 340, w: 32, dmg: 1.2, ticks: 20, every: 3, knock: 150, c: '#ffb03a' }],
    sword: ['Sword Option: Boosted', 28, 13, 8, 'slash1', 'Jets open. The blade arrives first.', { k: 'dash', dist: 230, spd: 980, dmg: 4.4, r: 32, sever: .1, c: '#ffb03a' }],
  },
  crow: {
    flock: ['Murder: The Whole Roost', 28, 13, 9, 'cast', 'You called more than you meant to.', { k: 'proj', n: 13, spread: 1.8, burst: 1, spd: 320, r: 6, rng: 330, home: 3.4, dmg: .9, c: '#3a3450', shape: 'bird' }],
    strike: ['Bird Strike: Pair', 62, 26, 20, 'cast', 'Two of them agreed to it.', { k: 'proj', n: 2, spread: .16, spd: 820, r: 10, rng: 460, dmg: 6.6, sever: .3, knock: 260, c: '#8a7ac0', shape: 'bird' }],
  },
  windscythe: {
    gust: ['Wind Scythe: Crosscut', 22, 9, 8, 'slash1', 'Two blades of air, meeting on somebody.', { k: 'proj', n: 2, spread: .34, spd: 470, r: 19, rng: 290, dmg: 2.2, pierce: 5, st: [['bleed', 3]], c: '#c8f0dc', shape: 'slash' }],
    updraft: ['Updraft: Squall', 34, 16, 11, 'raise', 'The weather takes your side.', { k: 'burst', r: 128, dmg: 3, knock: 620, c: '#a8e0c8', shape: 'swirl' }],
  },
  rot: {
    spit: ['Caustic Flood', 24, 11, 9, 'cast', 'You stop aiming. You do not need to.', { k: 'proj', n: 13, spread: 1.6, spd: 360, r: 7, rng: 230, dmg: .8, st: [['poison', 7], ['rot', 6]], c: '#8ab84a', shape: 'orb' }],
    decay: ['Decomposition: Final Stage', 52, 26, 14, 'sign', 'For anybody already carrying it, this is quick.', { k: 'burst', r: 260, dmg: 1.8, need: ['poison', 'bleed'], bonus: 3.6, st: [['weak', 6], ['rot', 8]], c: '#8a2a5a' }],
  },
  seance: { grasp: ['Grave Grasp: Mass Burial', 34, 17, 11, 'cast', 'All of them reach up together.', { k: 'burst', at: 'aim', rng: 210, delay: 10, r: 84, dmg: 2.8, st: [['paralyze', 3]], c: '#a8a0c8', shape: 'hands' }] },
  beasts: { kaichi: ['Kaichi: The Herd', 24, 11, 9, 'cast', 'It has relatives.', { k: 'proj', n: 6, spread: 1, spd: 380, r: 9, rng: 360, home: 4.4, dmg: 1.2, knock: 80, c: '#e8c04a', shape: 'horn' }], reiki: ['Reiki: Flash Flood', 26, 15, 6, 'dodge', 'Ride it straight through them.', { k: 'dash', dist: 300, spd: 860, dmg: 2.6, r: 34, st: [['soaked', 6]], c: '#5ab0f0' }] },
  miracles: { blade: ['Hand-Hilted Sword: Lucky Seven', 26, 11, 7, 'slash1', 'Seven throws. They cannot all miss.', { k: 'proj', n: 7, spread: 1.1, spd: 360, r: 9, rng: 240, dmg: 1.2, ret: 1, pierce: 9, st: [['bleed', 4]], c: '#d8dbe8', shape: 'blade' }] },
  moondregs: { sting: ['Tentacle Sting: Every Arm', 24, 10, 8, 'cast', 'It has eight. It was being polite.', { k: 'proj', n: 8, spread: 1.2, spd: 420, r: 7, rng: 250, dmg: 1, pull: 120, st: [['poison', 7]], c: '#a8c0ff', shape: 'line' }], mist: ['Toxin Cloud: Red Tide', 50, 26, 13, 'raise', 'Nobody breathes in here but you.', { k: 'zone', at: 'aim', rng: 200, r: 118, dur: 220, every: 15, dmg: .42, st: [['poison', 4], ['slow', 1.5]], c: '#b8a8f0', shape: 'mist' }] },
  inverse: { tap: ['Gentlest Tap', 22, 10, 9, 'p1', 'You barely touch them. That is the problem.', { k: 'touch', rng: 40, dmg: 5.2, knock: 700, c: '#c8c8d8' }], flip: ['Flip the Whole Street', 44, 26, 13, 'clap', 'Down is wherever you are.', { k: 'burst', r: 190, dmg: 2.8, pull: 420, st: [['weak', 6]], c: '#c8c8d8', shape: 'swirl' }] },
  solo: { riff: ['Power Chord: Feedback Loop', 24, 10, 8, 'slash1', 'Turn it up until the windows object.', { k: 'cone', r: 180, arc: 1.7, dmg: 2.9, knock: 320, st: [['silence', 2]], c: '#e85a9a', shape: 'wave' }], feedback: ['Feedback: Wall of Sound', 44, 22, 12, 'raise', 'There is no quiet part.', { k: 'burst', r: 160, dmg: 3.2, st: [['stun', 1.6], ['silence', 4]], c: '#5ad0ff', shape: 'swirl' }] },
};
export const vary = T => { for (const id in VARIANTS) addVariants(T[id], VARIANTS[id]); };
