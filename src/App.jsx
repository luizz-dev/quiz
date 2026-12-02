import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import data from "./data/questions.json";
import { useQuiz } from "./hooks/useQuiz";
import { useBestScores } from "./hooks/useBestScores";
import Background from "./components/Background";
import StartScreen from "./components/StartScreen";
import QuizScreen from "./components/QuizScreen";
import ResultScreen from "./components/ResultScreen";

const { meta, categories, questions } = data;

function Screen({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.22 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const { state, current, score, start, choose, confirm, timeout, next, reset } =
    useQuiz({ questions, perRound: meta.questionsPerRound });
  const { best, record } = useBestScores();
  const [config, setConfig] = useState({
    category: "all",
    timed: true,
    seconds: meta.timeOptions[0],
  });
  const [newRecord, setNewRecord] = useState(false);

  const counts = useMemo(() => {
    const result = {};
    for (const q of questions) result[q.category] = (result[q.category] ?? 0) + 1;
    return result;
  }, []);

  const categoryLabels = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.label])),
    [],
  );

  // Ao terminar, salva o resultado uma única vez.
  useEffect(() => {
    if (state.phase !== "result") return;
    setNewRecord(record(state.config.category, score, state.round.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase]);

  const updateConfig = (patch) => setConfig((prev) => ({ ...prev, ...patch }));

  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <div className="app">
        <header className="brand">
          <span className="brand__mark" aria-hidden="true">
            {"</>"}
          </span>
          <span className="brand__name">{meta.title}</span>
        </header>

        <main className="app__main">
          <AnimatePresence mode="wait">
            {state.phase === "start" && (
              <Screen key="start">
                <StartScreen
                  categories={categories}
                  counts={counts}
                  total={questions.length}
                  config={config}
                  best={best}
                  perRound={meta.questionsPerRound}
                  timeOptions={meta.timeOptions}
                  onChange={updateConfig}
                  onStart={() => start(config)}
                />
              </Screen>
            )}

            {state.phase === "quiz" && current && (
              <Screen key="quiz">
                <QuizScreen
                  state={state}
                  current={current}
                  categoryLabels={categoryLabels}
                  onChoose={choose}
                  onConfirm={confirm}
                  onTimeout={timeout}
                  onNext={next}
                  onQuit={reset}
                />
              </Screen>
            )}

            {state.phase === "result" && (
              <Screen key="result">
                <ResultScreen
                  state={state}
                  score={score}
                  newRecord={newRecord}
                  onPlayAgain={() => start(state.config)}
                  onChangeCategory={reset}
                />
              </Screen>
            )}
          </AnimatePresence>
        </main>

        <footer className="footer">
          <a href="https://github.com/luizz-dev/quiz" target="_blank" rel="noreferrer">
            Código no GitHub
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
