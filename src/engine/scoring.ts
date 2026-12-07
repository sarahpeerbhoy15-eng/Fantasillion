export type Tier = {
  name: string;
  points: number;
};

export function getTier(percentile: number): Tier {
  if (percentile < 35) return { name: 'Muggle', points: 10 };
  if (percentile < 55) return { name: 'Well Read Muggle', points: 15 };
  if (percentile < 75) return { name: "Squib", points: 30 };
  if (percentile < 90) return { name: 'Wizard', points: 60 };
  if (percentile <= 98) return { name: 'Auror', points: 85 };
  return { name: 'The Chosen One', points: 100 };
}

export function scoreMatch(rank: number, totalAnswers: number): Tier {
  const moreCommon = rank - 1; // answers more popular than this one
  const percentile = (moreCommon / totalAnswers) * 100;
  return getTier(percentile);
}