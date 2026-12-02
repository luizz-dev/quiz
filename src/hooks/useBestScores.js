import { useCallback, useState } from "react";

const KEY = "quiz-ti:best";

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

// Guarda o melhor resultado por categoria no navegador.
export function useBestScores() {
  const [best, setBest] = useState(read);

  // Retorna true quando o resultado supera um recorde anterior.
  const record = useCallback(
    (category, score, total) => {
      const old = best[category];
      const beaten = Boolean(old) && score / total > old.score / old.total;
      if (!old || beaten) {
        const next = { ...best, [category]: { score, total } };
        setBest(next);
        try {
          localStorage.setItem(KEY, JSON.stringify(next));
        } catch {
          /* armazenamento indisponível: segue sem salvar */
        }
      }
      return beaten;
    },
    [best],
  );

  return { best, record };
}
