import { useEffect, useRef, useState } from 'react';
import { MAX_DEPTH, PX_PER_METRE, SINK_MS, STEP_MS } from '../constants';

export type SceneLine = { name: string; points: number; hit: boolean };

type SceneProps = {
  depth: number;    // depth already earned (metres)
  camGain: number;  // extra metres the camera has travelled while an answer sinks
  score: number;
  step: number;     // 0-based index of the current prompt
  steps: number;    // total prompts
  lines: SceneLine[] | null; // tier lines shown while an answer sinks
  sinking: boolean;
};

const EASE = 'cubic-bezier(0.45, 0, 0.2, 1)';

const ZONES = [
  { name: 'The Great Hall', from: 0 },
  { name: 'Castle Corridors', from: 500 },
  { name: 'The Dungeons', from: 1500 },
  { name: 'Hidden Passages', from: 3000 },
  { name: 'Gringotts Vaults', from: 4500 },
  { name: 'Chamber of Secrets', from: 6000 },
];

const TICKS = Array.from({ length: MAX_DEPTH / 100 + 1 }, (_, i) => i * 100);

// Counts a number up or down so the readout moves with the camera.
function useCountTo(target: number, ms: number) {
  const [shown, setShown] = useState(target);
  const shownRef = useRef(target);

  useEffect(() => {
    const from = shownRef.current;
    if (from === target) return;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const value = Math.round(from + (target - from) * eased);
      shownRef.current = value;
      setShown(value);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);

  return shown;
}

function Scene({ depth, camGain, score, step, steps, lines, sinking }: SceneProps) {
  const camDepth = depth + camGain;
  const camPx = camDepth * PX_PER_METRE;
  const ms = sinking ? SINK_MS : STEP_MS;

  const shown = useCountTo(camDepth, ms);
  const zone = [...ZONES].reverse().find((z) => shown >= z.from) ?? ZONES[0];

  const glide = { transition: `transform ${ms}ms ${EASE}` };

  return (
    <div className="parchment">
      <header className="scene-hud">
        <div className="hud-box">
          <span className="hud-label">Depth</span>
          <span className="hud-value">{shown} m</span>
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

      {lines && (
        <div
          className="tier-world"
          style={{ transform: `translateY(${-camPx}px)`, ...glide }}
        >
          {lines.map((t) => (
            <div
              key={t.name}
              className={t.hit ? 'tier-line tier-hit' : 'tier-line'}
              style={{ top: (depth + t.points * 10) * PX_PER_METRE }}
            >
              <span>
                {t.name} · {t.points}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="ruler-window" aria-hidden="true">
        <div
          className="ruler-track"
          style={{ transform: `translateY(${-camPx}px)`, ...glide }}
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