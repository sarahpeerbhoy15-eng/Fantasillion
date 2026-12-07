import { useState } from 'react';
import type { Question } from '../types';
import { findAnswer } from '../engine/validator';
import { scoreMatch } from '../engine/scoring';
import type { Tier } from '../engine/scoring';
import Timer from './Timer';
import Reveal from './Reveal';
import Miss from './Miss';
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
  const [miss, setMiss] = useState<'timeout' | 'pass' | null>(null);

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
      setMessage('Not a recognised answer. Try again or pass.');
    }
  }

  const scene = (
    <Scene
      depth={total * 10}
      score={total}
      step={index}
      steps={questions.length}
    />
  );

  if (finished) {
    return (
      <>
        {scene}
        <div className="stage">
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
        </div>
      </>
    );
  }

  if (reveal) {
    return (
      <>
        {scene}
        <Reveal
          answerName={reveal.answerName}
          tier={reveal.tier}
          onContinue={() => {
            recordResult(reveal.answerName, reveal.tier.name, reveal.tier.points);
            setReveal(null);
          }}
        />
      </>
    );
  }

  if (miss) {
    return (
      <>
        {scene}
        <Miss
          reason={miss}
          topAnswer={questions[index].answers[0].name}
          onContinue={() => {
            recordResult(null, null, 0);
            setMiss(null);
          }}
        />
      </>
    );
  }

  return (
    <>
      {scene}
      <div className="stage">
        <h2 className="prompt">{questions[index].prompt}</h2>
        <p className="hint">▼ the rarer the answer, the deeper it sinks ▼</p>

        <Timer
          key={index}
          seconds={25}
          onExpire={() => setMiss('timeout')}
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

        <button className="ghost" onClick={() => setMiss('pass')}>
          Pass
        </button>
      </div>
    </>
  );
}

export default Game;