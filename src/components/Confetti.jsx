import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const COLORS = ["#7b8cff", "#3ddc97", "#ffc857", "#ff6b7a", "#e9ebf8"];

// Chuva curta de confete para resultados altos. Some sozinha.
export default function Confetti({ count = 44 }) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 6 + Math.random() * 7,
        color: COLORS[i % COLORS.length],
        delay: Math.random() * 0.5,
        duration: 2.2 + Math.random() * 1.4,
        sway: (Math.random() - 0.5) * 120,
        spin: (Math.random() - 0.5) * 720,
        round: i % 3 === 0,
      })),
    [count],
  );

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 4200);
    return () => clearTimeout(timer);
  }, []);

  if (reduce || !visible) return null;

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="confetti__piece"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 1.6,
            background: p.color,
            borderRadius: p.round ? "50%" : 2,
          }}
          initial={{ y: -30, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: "105vh", x: p.sway, rotate: p.spin, opacity: [1, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}
