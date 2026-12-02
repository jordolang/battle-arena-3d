// Team goal rewards. The game used to read fundraising-team goals from an outside website; it now
// runs on its own, so no team is ever looked up and the rewards stay locked. The reward tiers and
// helpers are kept because fighters and online snapshots still carry a reward tier (always 0 here).

// Cosmetic rewards, by share of the goal raised. Nothing here changes how a fighter plays.
export const REWARDS = [
  null,
  { tier: 1, at: 0.5, label: 'Silver Laurel', hint: 'a silver laurel wreath and a silver ring under your fighter' },
  { tier: 2, at: 1, label: 'Golden Crown', hint: 'a golden crown, a gold ring and a gold glow on your fighter' },
];
export const cleanTier = (t) => (t === 1 || t === 2 ? t : 0);

// No outside fundraising site: there is never a team to show or a page to donate on.
export function donateUrl() { return ''; }
export async function lookupGroup() { return { team: null, tier: 0 }; }
