import { useState, useEffect, useRef } from "react";

/**
 * A custom hook to animate a numeric value from its current state to a target state using requestAnimationFrame.
 * @param {number} target - The target value to animate towards.
 * @param {number} duration - The duration of the animation in milliseconds.
 * @returns {number} The current animated value.
 */
export function useCountUp(target, duration = 600) {
  const [value, setValue] = useState(target);
  const raf = useRef(null);
  const start = useRef(target);

  useEffect(() => {
    start.current = value;
    const from = start.current;
    const to = target;
    const t0 = performance.now();
    cancelAnimationFrame(raf.current);

    function tick(now) {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // Ease out cubic
      setValue(from + (to - from) * eased);
      if (p < 1) {
        raf.current = requestAnimationFrame(tick);
      }
    }

    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return value;
}
