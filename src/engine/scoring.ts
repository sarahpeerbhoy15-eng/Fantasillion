export type Tier = {
  name: string;
  points: number;
  line: string; // short comment shown on the result screen
};

export const TIERS: Tier[] = [
  { name: 'Muggle', points: 10, line: 'The answer everyone reaches for.' },
  { name: 'Squib', points: 15, line: 'Familiar, but not quite everyone’s first thought.' },
  { name: "Prefect's Pick", points: 30, line: 'A tidy, respectable find.' },
  { name: 'Wizard', points: 60, line: 'Few would have reached for that one.' },
  { name: 'Auror', points: 85, line: 'Seriously obscure. You’ve done your reading.' },
  { name: 'The Chosen One', points: 100, line: 'Almost nobody thinks of this. Legendary.' },
];

export function getTier(percentile: number): Tier {
  if (percentile < 35) return TIERS[0];
  if (percentile < 55) return TIERS[1];
  if (percentile < 75) return TIERS[2];
  if (percentile < 90) return TIERS[3];
  if (percentile <= 98) return TIERS[4];
  return TIERS[5];
}

export function scoreMatch(rank: number, totalAnswers: number): Tier {
  const moreCommon = rank - 1;
  const percentile = (moreCommon / totalAnswers) * 100;
  return getTier(percentile);
}