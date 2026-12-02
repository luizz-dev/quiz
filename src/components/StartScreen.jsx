import { ArrowIcon } from "./Icons";

export default function StartScreen({
  categories,
  counts,
  total,
  config,
  best,
  perRound,
  timeOptions,
  onChange,
  onStart,
}) {
  const selected = categories.find((c) => c.id === config.category);
  const available = config.category === "all" ? total : counts[config.category];
  const roundSize = Math.min(available, perRound);
  const record = best[config.category];

  return (
    <section className="panel start" aria-labelledby="start-title">
      <h1 id="start-title" className="start__title">
        Quanto você sabe de TI?
      </h1>
      <p className="start__lead">
        Perguntas de programação, banco de dados, redes e segurança. Depois de
        cada resposta, você vê a explicação.
      </p>

      <div className="field">
        <p className="field__label" id="cat-label">
          Escolha uma categoria
        </p>
        <div className="chips" role="radiogroup" aria-labelledby="cat-label">
          <button
            type="button"
            role="radio"
            aria-checked={config.category === "all"}
            className="chip"
            onClick={() => onChange({ category: "all" })}
          >
            Todas
            <span className="chip__count">{total}</span>
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={config.category === c.id}
              className="chip"
              onClick={() => onChange({ category: c.id })}
            >
              {c.label}
              <span className="chip__count">{counts[c.id]}</span>
            </button>
          ))}
        </div>
        <p className="field__help" aria-live="polite">
          {config.category === "all"
            ? `Sorteia ${roundSize} perguntas entre todas as categorias.`
            : `${selected.description}. Rodada com ${roundSize} perguntas.`}
          {record && ` Seu melhor resultado aqui: ${record.score} de ${record.total}.`}
        </p>
      </div>

      <div className="field">
        <label className="switch">
          <input
            type="checkbox"
            role="switch"
            checked={config.timed}
            onChange={(e) => onChange({ timed: e.target.checked })}
          />
          <span className="switch__track" aria-hidden="true">
            <span className="switch__thumb" />
          </span>
          <span className="switch__text">
            Contar o tempo
            <small>Se o tempo acabar, a pergunta conta como erro</small>
          </span>
        </label>

        <p className="field__label field__label--sub" id="time-label">
          Tempo por pergunta
        </p>
        <div className="chips" role="radiogroup" aria-labelledby="time-label">
          {timeOptions.map((seconds) => (
            <button
              key={seconds}
              type="button"
              role="radio"
              aria-checked={config.seconds === seconds}
              className="chip"
              disabled={!config.timed}
              onClick={() => onChange({ seconds })}
            >
              {seconds} segundos
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="btn btn--primary btn--lg" onClick={onStart}>
        Começar quiz
        <ArrowIcon />
      </button>
    </section>
  );
}
