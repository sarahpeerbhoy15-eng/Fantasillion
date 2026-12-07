import { useEffect, useRef, useState } from 'react';

type TimerProps = {
  seconds: number;
  onExpire: () => void;
};

function Timer({ seconds, onExpire }: TimerProps) {
  const [remaining, setRemaining] = useState(seconds);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  });

  useEffect(() => {
    const deadline = Date.now() + seconds * 1000;
    const id = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) {
        clearInterval(id);
        onExpireRef.current();
      }
    }, 250);
    return () => clearInterval(id);
  }, [seconds]);

  return (
    <p className={remaining <= 5 ? 'timer timer-low' : 'timer'}>
      {remaining}s
    </p>
  );
}

export default Timer;