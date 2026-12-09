import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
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

const TINT_DELAY = 150;  // when the block turns its tier colour
const SINK_DELAY = 800;  // when the camera starts following it

function Reveal({
  answerName,
  tier,
  isLast,
  onSink,
  onLanded,
  onContinue,
}: RevealProps) {
  const [phase, setPhase] = useState<'sinking' | 'result'>('sinking');
  const [tinted, setTinted] = useState(false);

  // Keep the latest callbacks without restarting the timers.
  const callbacks = useRef({ onSink, onLanded });
  useEffect(() => {
    callbacks.current = { onSink, onLanded };
  });

  useEffect(() => {
    const tint = setTimeout(() => setTinted(true), TINT_DELAY);
    const start = setTimeout(() => callbacks.current.onSink(), SINK_DELAY);
    const land = setTimeout(() => {
      setPhase('result');
      callbacks.current.onLanded();
    }, SINK_DELAY + SINK_MS + 700);
    return () => {
      clearTimeout(tint);
      clearTimeout(start);
      clearTimeout(land);
    };
  }, []);

  const gain = tier.points * 10;
  const tierVars = { '--tier-color': tier.color } as CSSProperties;

  if (phase === 'result') {
    return (
      <div className="stage stage-float">
        <div className="float-text" style={tierVars}>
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

  return (
    <div
      className={tinted ? 'sinker sinker-tinted' : 'sinker'}
      style={tierVars}
    >
      “{answerName}”
    </div>
  );
}

export default Reveal;