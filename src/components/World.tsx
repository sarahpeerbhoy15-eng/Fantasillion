import { useCallback, useEffect, useRef, useState } from 'react';
import { WORLD_DEPTH } from '../constants';

type WorldProps = {
  camDepth: number;
  ms: number;
  ease: string;
};

function World({ camDepth, ms, ease }: WorldProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [travelMax, setTravelMax] = useState(0);

  // How far the picture can slide: its drawn height minus the screen height.
  const measure = useCallback(() => {
    const img = imgRef.current;
    if (!img) return;
    setTravelMax(Math.max(0, img.clientHeight - window.innerHeight));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const progress = Math.min(1, Math.max(0, camDepth / WORLD_DEPTH));

  return (
    <img
      ref={imgRef}
      src="/world.png"
      alt=""
      className="world"
      onLoad={measure}
      style={{
        transform: `translateY(${-progress * travelMax}px)`,
        transition: `transform ${ms}ms ${ease}`,
      }}
    />
  );
}

export default World;