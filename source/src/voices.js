// Fighter voices. Every line was generated with ElevenLabs (text to speech with eleven_v4 and eleven_v3,
// one library voice per fighter) and the signature stingers with its sound-effects model, then trimmed,
// levelled and packed into one sprite next to the other game sounds (see FILES.voices in audio.js).
// Only the four human fighters speak: Titan, Ember, Frost and Shade.
//
// Lines per fighter:
//   pick     tag phrase on the character select screen
//   intro    battle cry as the round's FIGHT! call lands
//   taunt1/2 when they taunt, or after taking a round
//   attack   short effort grunts on light swings (two takes, picked at random)
//   heavy    big shout on heavy swings (two takes)
//   special  their special move's name
//   hurt     pain grunt when hit hard (two takes)
//   ko       the cry as they go down
//   win      tag phrase when they win the match
//   sig      a signature sound effect under the pick line and the special

export const VOICE_CAST = {
  titan: { voice: 'Joe (deep villain, ElevenLabs library)', model: 'eleven_v4' },
  ember: { voice: 'Krish (angry, intense, ElevenLabs library)', model: 'eleven_v4' },
  frost: { voice: 'Bjorn the Viking (ElevenLabs library)', model: 'eleven_v3' },
  shade: { voice: 'Grav (deep, dark, sinister, ElevenLabs library)', model: 'eleven_v3' },
};

export const VOICE_LINES = {
  titan: {
    pick: 'The Mountain does not move. YOU do.',
    intro: 'Come then. Break yourselves upon me.',
    taunt1: "Hit me again. I didn't feel the first one.",
    taunt2: 'Little stones... crumble.',
    special: 'TREMOR!',
    ko: 'Even mountains... fall...',
    win: 'Still standing. As always.',
  },
  ember: {
    pick: 'The flame chooses its vessel. Ember burns.',
    intro: 'Breathe in... and BURN!',
    taunt1: "Smoke already? You're burning out.",
    taunt2: 'Kneel to the fire, or become its ash!',
    special: 'Feel the PYRE!',
    ko: 'The flame... fades...',
    win: 'From ash, I rise. Always.',
  },
  frost: {
    pick: 'Winter has come for you.',
    intro: 'The North remembers every fallen foe.',
    taunt1: 'You shiver already. Good.',
    taunt2: 'Stand still. The ice will do the rest.',
    special: 'GLACIER... RISE!',
    ko: 'The cold... takes me...',
    win: 'Frozen. Forever.',
  },
  shade: {
    pick: 'You never saw me. You never will.',
    intro: 'The shadows are hungry tonight.',
    taunt1: 'Behind you.',
    taunt2: 'Swinging at shadows? How fitting.',
    special: 'Fade... to black.',
    ko: 'Back... into the dark...',
    win: 'The shadows keep what they take.',
  },
};

export const VOICED = Object.keys(VOICE_LINES);

// [start, length] in seconds inside the voices sprite, keyed `${fighter}_${line}` (with _1/_2 for takes)
export const VOICE_SPRITE = {
  ember_attack_1: [0.1, 1.3], ember_attack_2: [1.52, 1.3], ember_heavy_1: [2.94, 0.8795], ember_heavy_2: [3.9395, 0.9724], ember_hurt_1: [5.0318, 1.4], ember_hurt_2: [6.5518, 1.4], ember_intro: [8.0718, 2.5049], ember_ko: [10.6967, 2.1682], ember_pick: [12.9849, 4.0374], ember_sig: [17.1422, 2.1798], ember_special: [19.442, 1.3439], ember_taunt1: [20.9059, 2.7139], ember_taunt2: [23.7398, 3.9561], ember_win: [27.8159, 3.0505],
  frost_attack_1: [30.9864, 1.3], frost_attack_2: [32.4064, 1.3], frost_heavy_1: [33.8264, 1.3903], frost_heavy_2: [35.3368, 1.6], frost_hurt_1: [37.0568, 1.0652], frost_hurt_2: [38.242, 1.4], frost_intro: [39.762, 4.132], frost_ko: [44.0139, 2.8648], frost_pick: [46.9987, 2.56], frost_sig: [49.6787, 2.6], frost_special: [52.3987, 3.1939], frost_taunt1: [55.7126, 3.6623], frost_taunt2: [59.4949, 3.4675], frost_win: [63.0824, 2.2223],
  shade_attack_1: [65.4246, 0.4717], shade_attack_2: [66.0164, 1.3], shade_heavy_1: [67.4364, 0.9143], shade_heavy_2: [68.4707, 0.984], shade_hurt: [69.5746, 0.8739], shade_intro: [70.5685, 2.16], shade_ko: [72.8485, 2.7952], shade_pick: [75.7637, 3.4571], shade_sig: [79.3408, 2.6], shade_special: [82.0608, 2.08], shade_taunt1: [84.2608, 1.0188], shade_taunt2: [85.3997, 2.8996], shade_win: [88.4193, 2.1539],
  titan_attack_1: [90.6932, 1.3], titan_attack_2: [92.1132, 1.3], titan_heavy_1: [93.5332, 1.2974], titan_heavy_2: [94.9506, 1.4019], titan_hurt: [96.4726, 1.4], titan_intro: [97.9925, 3.3756], titan_ko: [101.4882, 2.7139], titan_pick: [104.322, 4.0722], titan_sig: [108.5142, 2.6], titan_special: [111.2342, 1.0188], titan_taunt1: [112.373, 3.8632], titan_taunt2: [116.3563, 2.9809], titan_win: [119.4572, 4.258],
};
