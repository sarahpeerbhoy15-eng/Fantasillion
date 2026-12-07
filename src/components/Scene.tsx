type SceneProps = {
  depth: number; // metres, 0 to 7000
};

const MAX_DEPTH = 7000;
const SCROLL_VH = 700;

const ZONES = [
  { name: 'The Great Hall', from: 0 },
  { name: 'Castle Corridors', from: 500 },
  { name: 'The Dungeons', from: 1500 },
  { name: 'Hidden Passages', from: 3000 },
  { name: 'Gringotts Vaults', from: 4500 },
  { name: 'Chamber of Secrets', from: 6000 },
];

function Scene({ depth }: SceneProps) {
  const travel = (Math.min(depth, MAX_DEPTH) / MAX_DEPTH) * SCROLL_VH;
  const zone = [...ZONES].reverse().find((z) => depth >= z.from) ?? ZONES[0];

  return (
    <div className="scene" aria-hidden="true">
      <div
        className="scene-world"
        style={{ transform: `translateY(-${travel}vh)` }}
      >
        {ZONES.map((z) => (
          <div
            key={z.name}
            className="zone-marker"
            style={{ top: `${z.from / 10}vh` }}
          >
            <span>
              {z.name} · {z.from} m
            </span>
          </div>
        ))}
      </div>
      <div className="avatar">🧙</div>
      <p className="depth-readout">
        {zone.name} · {depth} m
      </p>
    </div>
  );
}

export default Scene;