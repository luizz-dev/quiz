import { useCountdown } from "../hooks/useCountdown";
import { ClockIcon } from "./Icons";

// O contador fica isolado aqui para que só ele re-renderize a cada frame.
export default function Timer({ seconds, running, resetKey, onExpire }) {
  const left = useCountdown({ seconds, running, resetKey, onExpire });
  const urgent = left <= 5;

  return (
    <div
      className={`timer${urgent ? " timer--urgent" : ""}`}
      role="timer"
      aria-label={`Tempo restante: ${Math.ceil(left)} segundos`}
    >
      <ClockIcon width={16} height={16} />
      <span className="timer__value">{Math.ceil(left)}s</span>
      <span className="timer__track">
        <span
          className="timer__bar"
          style={{ transform: `scaleX(${left / seconds})` }}
        />
      </span>
    </div>
  );
}
