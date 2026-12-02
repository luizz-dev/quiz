import { useCallback, useReducer } from "react";
import { prepareRound } from "../utils/shuffle";

// choice:   alternativa marcada, ainda não confirmada (null = nenhuma)
// selected: resposta registrada. null = ainda não respondeu,
//           -1 = tempo esgotado, 0..n = alternativa confirmada
const initialState = {
  phase: "start", // "start" | "quiz" | "result"
  config: { category: "all", timed: true, seconds: 25 },
  round: [],
  index: 0,
  choice: null,
  selected: null,
  answers: [],
  streak: 0,
  bestStreak: 0,
};

// Registra a resposta da pergunta atual (confirmada ou por tempo esgotado).
function register(state, selected) {
  const question = state.round[state.index];
  const correct = selected === question.answer;
  const streak = correct ? state.streak + 1 : 0;
  return {
    ...state,
    selected,
    answers: [
      ...state.answers,
      { id: question.id, selected, correct },
    ],
    streak,
    bestStreak: Math.max(state.bestStreak, streak),
  };
}

const canAnswer = (state) => state.phase === "quiz" && state.selected === null;

function reducer(state, action) {
  switch (action.type) {
    case "start":
      return {
        ...initialState,
        phase: "quiz",
        config: action.config,
        round: action.round,
      };

    // Marca (ou troca) a alternativa, sem registrar a resposta.
    case "choose":
      return canAnswer(state) ? { ...state, choice: action.index } : state;

    // Só aqui a resposta vale: usa a alternativa que estava marcada.
    case "confirm":
      return canAnswer(state) && state.choice !== null
        ? register(state, state.choice)
        : state;

    // O tempo acabou: conta como erro, mesmo que houvesse uma alternativa marcada.
    case "timeout":
      return canAnswer(state) ? register(state, -1) : state;

    case "next": {
      if (state.selected === null) return state;
      const isLast = state.index + 1 >= state.round.length;
      return isLast
        ? { ...state, phase: "result" }
        : { ...state, index: state.index + 1, selected: null, choice: null };
    }

    case "reset":
      return { ...initialState, config: state.config };

    default:
      return state;
  }
}

export function useQuiz({ questions, perRound }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const start = useCallback(
    (config) => {
      const round = prepareRound(questions, {
        category: config.category,
        count: perRound,
      });
      dispatch({ type: "start", config, round });
    },
    [questions, perRound],
  );

  const choose = useCallback((index) => dispatch({ type: "choose", index }), []);
  const confirm = useCallback(() => dispatch({ type: "confirm" }), []);
  const timeout = useCallback(() => dispatch({ type: "timeout" }), []);
  const next = useCallback(() => dispatch({ type: "next" }), []);
  const reset = useCallback(() => dispatch({ type: "reset" }), []);

  const current = state.round[state.index] ?? null;
  const score = state.answers.filter((a) => a.correct).length;

  return { state, current, score, start, choose, confirm, timeout, next, reset };
}
