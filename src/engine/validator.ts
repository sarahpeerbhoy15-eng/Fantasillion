import type { Answer, Question } from '../types';

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ');
}

export function findAnswer(
  question: Question,
  input: string
): Answer | null {
  const typed = normalize(input);
  if (typed === '') return null;

  for (const answer of question.answers) {
    const accepted = [answer.name, ...answer.aliases].map(normalize);
    if (accepted.includes(typed)) {
      return answer;
    }
  }
  return null;
}