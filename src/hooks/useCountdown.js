import { useEffect, useRef, useState } from "react";

// Contagem regressiva suave (por frame). Pausa quando `running` é false
// e reinicia quando `resetKey` muda.
export function useCountdown({ seconds, running, resetKey, onExpire }) {
  const [left, setLeft] = useState(seconds);
  const leftRef = useRef(seconds);
  const expireRef = useRef(onExpire);

  useEffect(() => {
    expireRef.current = onExpire;
  });

  useEffect(() => {
    leftRef.current = seconds;
    setLeft(seconds);
  }, [resetKey, seconds]);

  useEffect(() => {
    if (!running) return undefined;
    let frame;
    let last = performance.now();

    const tick = (now) => {
      leftRef.current = Math.max(0, leftRef.current - (now - last) / 1000);
      last = now;
      setLeft(leftRef.current);
      if (leftRef.current <= 0) {
        expireRef.current();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, resetKey]);

  return left;
}
