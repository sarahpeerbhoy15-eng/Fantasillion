import { MAX_DEPTH, PX_PER_METRE } from '../constants';

type SceneProps = {
  depth: number;
  score: number;
  step: number;  // 0-based index of the current prompt
  steps: number; // total prompts
};

const ZONES = [
  { name: 'The Great Hall', from: 0 },
  { name: 'Castle Corridors', from: 500 },
  { name: 'The Dungeons', from: 1500 },
  { name: 'Hidden Passages', from: 3000 },
  { name: 'Gringotts Vaults', from: 4500 },
  { name: 'Chamber of Secrets', from: 6000 },
];

const TICKS = Array.from({ length: MAX_DEPTH / 100 + 1 }, (_, i) => i * 100);

function Scene({ depth, score, step, steps }: SceneProps) {
  const zone = [...ZONES].reverse().find((z) => depth >= z.from) ?? ZONES[0];

  return (
    <div className="parchment">
      <header className="scene-hud">
        <div className="hud-box">
          <span className="hud-label">Depth</span>
          <span className="hud-value">{depth} m</span>
          <span className="hud-zone">{zone.name}</span>
        </div>

        <div className="pips-wrap">
          <div className="pips">
            {Array.from({ length: steps }, (_, i) => (
              <span
                key={i}
                className={
                  i < step ? 'pip pip-done' : i === step ? 'pip pip-now' : 'pip'
                }
              />
            ))}
          </div>
          <span className="hud-label">
            Prompt {Math.min(step + 1, steps)} of {steps}
          </span>
        </div>

        <div className="hud-box hud-box-right">
          <span className="hud-label">Score</span>
          <span className="hud-value">{score}</span>
        </div>
      </header>

      <div className="ruler-window" aria-hidden="true">
        <div
          className="ruler-track"
          style={{ transform: `translateY(${-depth * PX_PER_METRE}px)` }}
        >
          {TICKS.map((m) => (
            <div
              key={m}
              className={m % 500 === 0 ? 'tick tick-major' : 'tick'}
              style={{ top: m * PX_PER_METRE }}
            >
              {m % 500 === 0 && <span>{m} m</span>}
            </div>
          ))}
        </div>
        <div className="you-marker">
          <span>🧙 You</span>
        </div>
      </div>
    </div>
  );
}

export default Scene;