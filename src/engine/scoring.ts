export type Tier = {
  name: string;
  points: number;
};

export const TIERS: Tier[] = [
  { name: 'Muggle', points: 10 },
  { name: 'Squib', points: 15 },
  { name: "Prefect's Pick", points: 30 },
  { name: 'Wizard', points: 60 },
  { name: 'Auror', points: 85 },
  { name: 'The Chosen One', points: 100 },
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