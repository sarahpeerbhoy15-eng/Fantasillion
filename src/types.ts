export type Answer = {
  name: string;       // the official answer, e.g. "Filius Flitwick"
  aliases: string[];  // other accepted spellings, e.g. "Flitwick"
  points: number;     // 10 = very common, 100 = very rare
};

export type Question = {
  id: string;
  prompt: string;
  answers: Answer[];
};