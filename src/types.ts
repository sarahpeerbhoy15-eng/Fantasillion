export type Answer = {
  name: string;       // official answer, e.g. "Filius Flitwick"
  aliases: string[];  // other accepted spellings
};

export type Question = {
  id: string;
  prompt: string;
  answers: Answer[];  // ordered: most popular first, rarest last
};