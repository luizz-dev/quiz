// Fisher-Yates: embaralha sem alterar o array original
export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Monta uma rodada: sorteia as perguntas e embaralha as alternativas,
// atualizando o índice da resposta certa para a nova ordem.
export function prepareRound(questions, { category, count }) {
  const pool =
    category === "all"
      ? questions
      : questions.filter((q) => q.category === category);

  return shuffle(pool)
    .slice(0, count)
    .map((q) => {
      const options = shuffle(
        q.options.map((text, i) => ({ text, correct: i === q.answer })),
      );
      return {
        ...q,
        options: options.map((o) => o.text),
        answer: options.findIndex((o) => o.correct),
      };
    });
}
