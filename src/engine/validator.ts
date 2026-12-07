import type { Answer, Question } from '../types';

export type Match = {
  answer: Answer;
  rank: number; // 1 = most popular
};

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ');
}

export function findAnswer(question: Question, input: string): Match | null {
  const typed = normalize(input);
  if (typed === '') return null;

  for (let i = 0; i < question.answers.length; i++) {
    const answer = question.answers[i];
    const accepted = [answer.name, ...answer.aliases].map(normalize);
    if (accepted.includes(typed)) {
      return { answer, rank: i + 1 };
    }
  }
  return null;
}