import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { MAX_DEPTH, PX_PER_METRE, SINK_MS, STEP_MS } from '../constants';
import { TIERS } from '../engine/scoring';
import World from './World';

export type SceneLine = { name: string; points: number; hit: boolean };

type SceneProps = {
  depth: number;
  camGain: number;
  score: number;
  step: number;
  steps: number;
  lines: SceneLine[] | null;
  sinking: boolean;
};

const EASE = 'cubic-bezier(0.45, 0, 0.2, 1)';

// The same curve as EASE, in code, so the depth counter and the lines that
// light up stay in step with the camera movement.
function makeBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;

  return (p: number) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let t = p;
    for (let i = 0; i < 8; i++) {
      const err = sx(t) - p;
      if (Math.abs(err) < 1e-5) break;
      const d = dx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    return sy(Math.min(1, Math.max(0, t)));
  };
}
const easeFn = makeBezier(0.45, 0, 0.2, 1);

const ZONES = [
  { name: 'The Clouds', from: 0 },
  { name: 'Creature Skies', from: 1000 },
  { name: 'Tower Tops', from: 2000 },
  { name: 'Hogwarts', from: 3000 },
  { name: 'The Grounds', from: 4000 },
  { name: 'The Black Lake', from: 5000 },
  { name: 'The Deep', from: 6000 },
];

// A tick every 25 m: long every 500, labelled every 100.
const TICKS = Array.from({ length: MAX_DEPTH / 25 + 1 }, (_, i) => i * 25);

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
      const value = Math.round(from + (target - from) * easeFn(t));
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
    <div className="scene">
      <World camDepth={camDepth} ms={ms} ease={EASE} />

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
        <div className="tier-zone">
          <div
            className="tier-world"
            style={{ transform: `translateY(${-camPx}px)`, ...glide }}
          >
            {lines.map((t, i) => {
              const lineDepth = depth + t.points * 10;
              const crossed = shown >= lineDepth;
              const color = TIERS.find((x) => x.name === t.name)?.color ?? '#fff';
              const cls =
                'tier-line' + (t.hit ? ' tier-hit' : '') + (crossed ? ' lit' : '');
              return (
                <div
                  key={t.name}
                  className={cls}
                  style={
                    {
                      top: lineDepth * PX_PER_METRE,
                      '--tier-color': color,
                    } as CSSProperties
                  }
                >
                  <span style={{ animationDelay: `${i * -0.9}s` }}>
                    {t.name} · {t.points}
                  </span>
                </div>
              );
            })}
          </div>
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
              className={
                m % 500 === 0
                  ? 'tick tick-major'
                  : m % 100 === 0
                  ? 'tick tick-mid'
                  : 'tick'
              }
              style={{ top: m * PX_PER_METRE }}
            >
              {m % 100 === 0 && <span>{m} m</span>}
            </div>
          ))}
        </div>
        <div className="you-marker">
          <span>YOU</span>
        </div>
      </div>
    </div>
  );
}

export default Scene;