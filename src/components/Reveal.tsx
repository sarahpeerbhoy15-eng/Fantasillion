import { useEffect, useRef, useState } from 'react';
import type { Tier } from '../engine/scoring';
import { SINK_MS } from '../constants';

type RevealProps = {
  answerName: string;
  tier: Tier;
  isLast: boolean;
  onSink: () => void;
  onLanded: () => void;
  onContinue: () => void;
};

function Reveal({
  answerName,
  tier,
  isLast,
  onSink,
  onLanded,
  onContinue,
}: RevealProps) {
  const [phase, setPhase] = useState<'sinking' | 'result'>('sinking');

  // Keep the latest callbacks without restarting the timers.
  const callbacks = useRef({ onSink, onLanded });
  useEffect(() => {
    callbacks.current = { onSink, onLanded };
  });

  useEffect(() => {
    const start = setTimeout(() => callbacks.current.onSink(), 200);
    const land = setTimeout(() => {
      setPhase('result');
      callbacks.current.onLanded();
    }, 200 + SINK_MS + 700);
    return () => {
      clearTimeout(start);
      clearTimeout(land);
    };
  }, []);

  const gain = tier.points * 10;

  if (phase === 'result') {
    return (
      <div className="stage stage-float">
        <div className="float-text">
          <p className="kicker">You reached</p>
          <h2 className="result-tier-name">{tier.name}</h2>
          <p className="result-answer-name">“{answerName}”</p>
          <p className="reveal-gain">
            +{tier.points} pts · sink {gain} m
          </p>
          <p className="tier-comment">{tier.line}</p>
        </div>
        <button className="begin-button" onClick={onContinue}>
          {isLast ? 'Surface ▲' : 'Descend ▼'}
        </button>
      </div>
    );
  }

  return <div className="sinker">“{answerName}”</div>;
}

export default Reveal;