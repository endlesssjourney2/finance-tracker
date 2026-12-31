import { useEffect, useState } from "react";

const DELAY = 60;

const useResendTimer = (initialTimer = DELAY) => {
  const [timer, setTimer] = useState(initialTimer);

  useEffect(() => {
    if (timer <= 0) return;

    const timeout = setTimeout(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [timer]);

  const restartTimer = () => setTimer(DELAY);

  return { timer, restartTimer };
};

export default useResendTimer;
