import { useEffect, useState } from 'react';
import { TIERS } from '../engine/scoring';
import type { Tier } from '../engine/scoring';
import { PX_PER_METRE } from '../constants';

type RevealProps = {
  answerName: string;
  tier: Tier;
  onContinue: () => void;
};

function Reveal({ answerName, tier, onContinue }: RevealProps) {
  const [phase, setPhase] = useState<'sinking' | 'result'>('sinking');
  const [sunk, setSunk] = useState(false);

  useEffect(() => {
    const drop = setTimeout(() => setSunk(true), 150);
    const done = setTimeout(() => setPhase('result'), 2600);
    return () => {
      clearTimeout(drop);
      clearTimeout(done);
    };
  }, []);

  const gain = tier.points * 10;

  if (phase === 'result') {
    return (
      <div className="stage">
        <p className="kicker">You reached</p>
        <h2 className="result-tier-name">{tier.name}</h2>
        <p className="result-answer-name">“{answerName}”</p>
        <p className="reveal-gain">
          +{tier.points} pts · sink {gain} m
        </p>
        <p className="tier-comment">{tier.line}</p>
        <button className="begin-button" onClick={onContinue}>
          Descend ▼
        </button>
      </div>
    );
  }

  return (
    <div className="sink-layer">
      {TIERS.map((t) => (
        <div
          key={t.name}
          className={t.name === tier.name ? 'tier-line tier-hit' : 'tier-line'}
          style={{
            top: `calc(var(--marker-y) + ${t.points * 10 * PX_PER_METRE}px)`,
          }}
        >
          <span>
            {t.name} · {t.points}
          </span>
        </div>
      ))}

      <div
        className="sinker"
        style={{
          top: 'var(--marker-y)',
          transform: `translate(-50%, ${sunk ? gain * PX_PER_METRE : 0}px)`,
        }}
      >
        “{answerName}”
      </div>
    </div>
  );
}

export default Reveal;