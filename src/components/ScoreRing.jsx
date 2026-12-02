import { useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";

const SIZE = 176;
const STROKE = 12;
const RADIUS = (SIZE - STROKE) / 2;

// Anel que se preenche até a porcentagem de acertos, com o número contando junto.
export default function ScoreRing({ score, total }) {
  const reduce = useReducedMotion();
  const ratio = total ? score / total : 0;
  const [shown, setShown] = useState(reduce ? score : 0);

  useEffect(() => {
    if (reduce) return undefined;
    const controls = animate(0, score, {
      duration: 1.3,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [score, reduce]);

  const tone = ratio >= 0.7 ? "ok" : ratio >= 0.4 ? "accent" : "warn";

  return (
    <div
      className={`ring ring--${tone}`}
      role="img"
      aria-label={`${score} acertos em ${total} perguntas`}
    >
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <circle
          className="ring__bg"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          fill="none"
        />
        <motion.circle
          className="ring__fg"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          fill="none"
          strokeLinecap="round"
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          initial={{ pathLength: reduce ? ratio : 0 }}
          animate={{ pathLength: ratio }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="ring__label">
        <span className="ring__value">{shown}</span>
        <span className="ring__total">de {total}</span>
      </div>
    </div>
  );
}
