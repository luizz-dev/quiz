import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import CodeBlock from "./CodeBlock";
import { ArrowIcon, CheckIcon, ClockIcon, CrossIcon } from "./Icons";

const LETTERS = ["A", "B", "C", "D"];

function optionStatus(index, question, selected, choice) {
  if (selected === null) return choice === index ? "chosen" : "idle";
  if (index === question.answer) return selected === index ? "correct" : "missed";
  if (index === selected) return "wrong";
  return "dim";
}

function feedbackFor(selected, question) {
  if (selected === -1) {
    return {
      tone: "time",
      title: "Tempo esgotado.",
      extra: `O tempo acabou e esta pergunta conta como erro. A resposta certa era “${question.options[question.answer]}”.`,
    };
  }
  if (selected === question.answer) {
    return { tone: "ok", title: "Resposta certa." };
  }
  return { tone: "bad", title: "Não foi dessa vez." };
}

export default function QuestionCard({
  question,
  choice,
  selected,
  isLast,
  onChoose,
  onConfirm,
  onNext,
}) {
  const answered = selected !== null;
  const confirmRef = useRef(null);
  const nextRef = useRef(null);

  // Atalhos: 1–4 ou A–D marcam a alternativa (ainda é preciso confirmar).
  useEffect(() => {
    const onKey = (event) => {
      if (answered || event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key.toLowerCase();
      let index = ["1", "2", "3", "4"].indexOf(key);
      if (index < 0) index = ["a", "b", "c", "d"].indexOf(key);
      if (index >= 0 && index < question.options.length) onChoose(index);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, question, onChoose]);

  // Ao marcar uma alternativa, o foco vai para "Confirmar": Enter confirma.
  useEffect(() => {
    if (choice !== null && !answered) confirmRef.current?.focus();
  }, [choice, answered]);

  // Depois de responder, o foco vai para "Próxima": Enter avança.
  useEffect(() => {
    if (answered) nextRef.current?.focus();
  }, [answered]);

  const feedback = answered ? feedbackFor(selected, question) : null;
  const checkedIndex = answered ? selected : choice;

  return (
    <motion.article
      className="question"
      initial={{ opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -48 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="question__text" id={`q-${question.id}`}>
        {question.question}
      </h2>

      {question.code && <CodeBlock code={question.code} />}

      <div
        className="options"
        role="radiogroup"
        aria-labelledby={`q-${question.id}`}
      >
        {question.options.map((text, i) => {
          const status = optionStatus(i, question, selected, choice);
          return (
            <motion.button
              key={`${question.id}-${i}`}
              type="button"
              role="radio"
              aria-checked={checkedIndex === i}
              className={`option option--${status}`}
              aria-disabled={answered}
              onClick={() => !answered && onChoose(i)}
              animate={
                status === "wrong"
                  ? { x: [0, -9, 9, -6, 6, 0] }
                  : status === "correct"
                    ? { scale: [1, 1.025, 1] }
                    : { x: 0, scale: 1 }
              }
              transition={{ duration: 0.4 }}
              whileTap={answered ? undefined : { scale: 0.985 }}
            >
              <span className="option__key">
                {status === "correct" || status === "missed" ? (
                  <CheckIcon width={16} height={16} />
                ) : status === "wrong" ? (
                  <CrossIcon width={16} height={16} />
                ) : (
                  LETTERS[i]
                )}
              </span>
              <span className="option__text">{text}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {feedback && (
          <motion.div
            key="feedback"
            className={`feedback feedback--${feedback.tone}`}
            role={feedback.tone === "time" ? "alert" : "status"}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="feedback__inner">
              <strong className="feedback__title">
                {feedback.tone === "time" && <ClockIcon width={18} height={18} />}
                {feedback.title}
              </strong>
              {feedback.extra && (
                <p className="feedback__extra">{feedback.extra}</p>
              )}
              <p>{question.explanation}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="question__actions">
        {answered ? (
          <button
            type="button"
            ref={nextRef}
            className="btn btn--primary"
            onClick={onNext}
          >
            {isLast ? "Ver resultado" : "Próxima pergunta"}
            <ArrowIcon />
          </button>
        ) : (
          <>
            <p className="hint">
              {choice === null
                ? "Escolha uma alternativa (ou use as teclas 1 a 4)."
                : "Confira sua escolha e confirme."}
            </p>
            <button
              type="button"
              ref={confirmRef}
              className="btn btn--primary"
              disabled={choice === null}
              onClick={onConfirm}
            >
              Confirmar resposta
              <CheckIcon />
            </button>
          </>
        )}
      </div>
    </motion.article>
  );
}
