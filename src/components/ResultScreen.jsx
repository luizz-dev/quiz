import ScoreRing from "./ScoreRing";
import Confetti from "./Confetti";
import { RefreshIcon } from "./Icons";

function tierFor(ratio) {
  if (ratio === 1) return "Gabarito completo.";
  if (ratio >= 0.8) return "Mandou muito bem.";
  if (ratio >= 0.6) return "Bom resultado.";
  if (ratio >= 0.4) return "Dá para evoluir.";
  return "Hora de revisar.";
}

export default function ResultScreen({
  state,
  score,
  newRecord,
  onPlayAgain,
  onChangeCategory,
}) {
  const { round, answers, bestStreak } = state;
  const total = round.length;
  const ratio = total ? score / total : 0;
  const misses = answers
    .filter((a) => !a.correct)
    .map((a) => ({ answer: a, question: round.find((q) => q.id === a.id) }));
  const timeouts = answers.filter((a) => a.selected === -1).length;

  return (
    <section className="panel result" aria-labelledby="result-title">
      {ratio >= 0.8 && <Confetti />}

      <div className="result__summary">
        <ScoreRing score={score} total={total} />
        <div className="result__text">
          <h1 id="result-title" className="result__title">
            {tierFor(ratio)}
          </h1>
          <p className="result__lead">
            Você acertou {score} de {total} perguntas.
            {misses.length > 0 && " Veja abaixo as explicações das que errou."}
          </p>
          {timeouts > 0 && (
            <p className="result__timeout">
              {timeouts === 1
                ? "1 pergunta ficou sem resposta porque o tempo acabou, e contou como erro."
                : `${timeouts} perguntas ficaram sem resposta porque o tempo acabou, e contaram como erro.`}
            </p>
          )}
          {newRecord && <p className="badge">Novo melhor resultado nesta categoria</p>}
          <dl className="stats">
            <div>
              <dt>Acertos</dt>
              <dd>{score}</dd>
            </div>
            <div>
              <dt>Erros</dt>
              <dd>{misses.length}</dd>
            </div>
            <div>
              <dt>Maior sequência</dt>
              <dd>{bestStreak}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="result__actions">
        <button type="button" className="btn btn--primary" onClick={onPlayAgain}>
          <RefreshIcon />
          Jogar de novo
        </button>
        <button type="button" className="btn btn--ghost" onClick={onChangeCategory}>
          Mudar categoria
        </button>
      </div>

      {misses.length > 0 && (
        <div className="review">
          <h2 className="review__title">Para revisar</h2>
          <ul className="review__list">
            {misses.map(({ answer, question }) => (
              <li key={question.id}>
                <details className="review__item">
                  <summary>{question.question}</summary>
                  <div className="review__body">
                    {question.code && (
                      <pre className="code" tabIndex={0}>
                        <code>{question.code}</code>
                      </pre>
                    )}
                    <p>
                      <span className="review__label">Sua resposta</span>
                      {answer.selected === -1
                        ? "Tempo esgotado (contou como erro)"
                        : question.options[answer.selected]}
                    </p>
                    <p>
                      <span className="review__label">Resposta certa</span>
                      {question.options[question.answer]}
                    </p>
                    <p className="review__why">{question.explanation}</p>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
