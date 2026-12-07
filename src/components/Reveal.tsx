import { useEffect, useState } from 'react';
import { TIERS } from '../engine/scoring';
import type { Tier } from '../engine/scoring';

type RevealProps = {
  answerName: string;
  tier: Tier;
  startDepth: number;
  onContinue: () => void;
};

const PX_PER_METRE = 0.4;

function Reveal({ answerName, tier, startDepth, onContinue }: RevealProps) {
  const [sunk, setSunk] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setSunk(true), 150);
    return () => clearTimeout(id);
  }, []);

  const gain = tier.points * 10;
  const targetY = gain * PX_PER_METRE;

  return (
    <section className="card reveal">
      <p className="kicker">{tier.name}</p>

      <div className="reveal-water">
        {TIERS.map((t) => (
          <div
            key={t.name}
            className={t.name === tier.name ? 'tier-line tier-hit' : 'tier-line'}
            style={{ top: t.points * 10 * PX_PER_METRE }}
          >
            <span>
              {t.name} · {t.points}
            </span>
          </div>
        ))}

        <div
          className="sinker"
          style={{ transform: `translate(-50%, ${sunk ? targetY : 0}px)` }}
        >
          “{answerName}”
        </div>
      </div>

      <p className="reveal-gain">
        +{tier.points} pts · sink {gain} m
      </p>
      <p className="reveal-depth">
        {startDepth} m → {startDepth + gain} m
      </p>

      <button className="begin-button" onClick={onContinue}>
        Descend ▼
      </button>
    </section>
  );
}

export default Reveal;