import { AnimatePresence, motion } from "motion/react";
import QuestionCard from "./QuestionCard";
import Timer from "./Timer";
import { FlameIcon } from "./Icons";

export default function QuizScreen({
  state,
  current,
  categoryLabels,
  onChoose,
  onConfirm,
  onTimeout,
  onNext,
  onQuit,
}) {
  const { index, round, choice, selected, config, streak } = state;
  const answered = selected !== null;
  const progress = (index + (answered ? 1 : 0)) / round.length;

  return (
    <section className="panel quiz" aria-label="Quiz em andamento">
      <header className="quiz__top">
        <p className="quiz__count">
          Pergunta {index + 1} de {round.length}
        </p>
        <div className="quiz__meta">
          {streak >= 2 && (
            <span className="chip-static chip-static--warm">
              <FlameIcon width={15} height={15} />
              {streak} seguidas
            </span>
          )}
          {config.timed && (
            <Timer
              seconds={config.seconds}
              running={!answered}
              resetKey={index}
              onExpire={onTimeout}
            />
          )}
          <button type="button" className="link-btn" onClick={onQuit}>
            Sair
          </button>
        </div>
      </header>

      <div
        className="progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={round.length}
        aria-valuenow={index + (answered ? 1 : 0)}
        aria-label="Progresso do quiz"
      >
        <motion.div
          className="progress__fill"
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ type: "spring", stiffness: 160, damping: 24 }}
        />
      </div>

      <p className="quiz__tag">
        <span className="chip-static">{categoryLabels[current.category]}</span>
        <span className={`level level--${current.difficulty}`}>
          {current.difficulty === "facil"
            ? "Fácil"
            : current.difficulty === "medio"
              ? "Médio"
              : "Difícil"}
        </span>
      </p>

      <AnimatePresence mode="wait" initial={false}>
        <QuestionCard
          key={current.id}
          question={current}
          choice={choice}
          selected={selected}
          isLast={index + 1 >= round.length}
          onChoose={onChoose}
          onConfirm={onConfirm}
          onNext={onNext}
        />
      </AnimatePresence>
    </section>
  );
}
