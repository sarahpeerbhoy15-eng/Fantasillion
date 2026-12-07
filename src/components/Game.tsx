import { useState } from 'react';
import type { Question } from '../types';
import { findAnswer } from '../engine/validator';
import { scoreMatch } from '../engine/scoring';
import Timer from './Timer';
import Reveal from './Reveal';
import type { Tier } from '../engine/scoring';
import Scene from './Scene';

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
  const [reveal, setReveal] = useState<{ answerName: string; tier: Tier } | null>(null);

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
  setReveal({ answerName: match.answer.name, tier });
} else {
      setMessage('Not a recognised answer. Try again or skip.');
    }
  }

      if (finished) {
    return (
      <>
        <Scene depth={total * 10} />
        <section className="card">
          <p className="kicker">The dive is complete</p>
          <h2 className="prompt">{total} points</h2>
          <ul className="results">
            {results.map((r) => (
              <li key={r.questionId}>
                <span className="result-answer">{r.answerName ?? 'Passed'}</span>
                <span className="result-tier">{r.tierName ?? 'Miss'}</span>
                <span className="result-points">{r.points}</span>
              </li>
            ))}
          </ul>
        </section>
      </>
    );
  }

  if (reveal) {
    return (
      <>
        <Scene depth={total * 10} />
        <Reveal
          answerName={reveal.answerName}
          tier={reveal.tier}
          startDepth={total * 10}
          onContinue={() => {
            recordResult(reveal.answerName, reveal.tier.name, reveal.tier.points);
            setReveal(null);
          }}
        />
      </>
    );
  }

  return (
    <>
      <Scene depth={total * 10} />
      <section className="card">
        <header className="hud">
          <div className="pips">
            {questions.map((q, i) => (
              <span
                key={q.id}
                className={
                  i < index ? 'pip pip-done' : i === index ? 'pip pip-now' : 'pip'
                }
              />
            ))}
          </div>
          <p className="score">Score {total}</p>
        </header>

        <p className="kicker">
          Question {index + 1} of {questions.length}
        </p>
        <h2 className="prompt">{questions[index].prompt}</h2>

        <Timer
          key={index}
          seconds={25}
          onExpire={() => recordResult(null, null, 0)}
        />

        <div className="answer-row">
          <input
            className="answer-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Type your answer..."
            autoFocus
          />
          <button className="begin-button" onClick={handleSubmit}>
            Submit
          </button>
        </div>

        <p className="message">{message}</p>

        <button className="ghost" onClick={() => recordResult(null, null, 0)}>
          Pass
        </button>
      </section>
    </>
  );
}

export default Game;