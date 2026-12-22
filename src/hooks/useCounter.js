import { useState, useEffect } from 'react';

export function useCounter(target, inView, duration = 1600) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = Number(target) || 0;
    if (end === 0) return;

    const startTime = performance.now();
    let frameId;

    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * end);
      if (current !== start) {
        start = current;
        setCount(current);
      }
      if (progress < 1) {
        frameId = requestAnimationFrame(update);
      } else {
        setCount(end);
      }
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [target, inView, duration]);

  return count;
}
