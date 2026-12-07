import { useState } from 'react';
import type { Question } from '../types';
import { findAnswer } from '../engine/validator';
import { scoreMatch } from '../engine/scoring';
import Timer from './Timer';

type GameProps = {
  questions: Question[];
};

type Result = {
  questionId: string;
  answerName: string | null;
  tierName: string | null;
  points: number;
};

function Game({ questions }: GameProps) {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');
  const [results, setResults] = useState<Result[]>([]);

  const finished = index >= questions.length;
  const total = results.reduce((sum, r) => sum + r.points, 0);

  function recordResult(
    answerName: string | null,
    tierName: string | null,
    points: number
  ) {
    const question = questions[index];
    setResults([
      ...results,
      { questionId: question.id, answerName, tierName, points },
    ]);
    setIndex(index + 1);
    setInput('');
    setMessage('');
  }

  function handleSubmit() {
    const question = questions[index];
    const match = findAnswer(question, input);
    if (match) {
      const tier = scoreMatch(match.rank, question.answers.length);
      recordResult(match.answer.name, tier.name, tier.points);
    } else {
      setMessage('Not a recognised answer. Try again or skip.');
    }
  }

  if (finished) {
    return (
      <section className="game">
        <h2>Your Dive Is Complete</h2>
        <p className="total">{total} points</p>
        <ul>
          {results.map((r) => (
            <li key={r.questionId}>
              {r.answerName ?? 'Skipped'} · {r.tierName ?? 'Miss'} · {r.points}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className="game">
      <p>
        Question {index + 1} of {questions.length}
      </p>
      <h2>{questions[index].prompt}</h2>
      <Timer
  key={index}
  seconds={25}
  onExpire={() => recordResult(null, null, 0)}
/>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        placeholder="Type your answer..."
      />
      <button onClick={handleSubmit}>Submit</button>
      <button onClick={() => recordResult(null, null, 0)}>Skip</button>
      <p>{message}</p>
      <p>Score so far: {total}</p>
    </section>
  );
}

export default Game;