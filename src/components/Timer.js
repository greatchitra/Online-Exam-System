
import React, { useEffect, useState } from "react";

const Timer = ({ duration, onTimeout }) => {
  const [time, setTime] = useState(duration);

  useEffect(() => {
    if (time === 0) {
      onTimeout && onTimeout();
      return;
    }
    const t = setInterval(() => setTime(t => t - 1), 1000);
    return () => clearInterval(t);
  }, [time, onTimeout]);

  const mm = String(Math.floor(time / 60)).padStart(2, "0");
  const ss = String(time % 60).padStart(2, "0");

  return <p className="font-mono">⏲️ {mm}:{ss}</p>;
};

export default Timer;