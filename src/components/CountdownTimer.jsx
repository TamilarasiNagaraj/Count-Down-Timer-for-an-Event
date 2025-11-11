import React, { useEffect, useState } from "react";

function formatTime(seconds) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

export default function CountdownTimer({ initialSeconds = 600 }) {
  const [timeRemainingInSeconds, setTimeRemainingInSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setTimeRemainingInSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 40, fontWeight: 600 }}>{formatTime(timeRemainingInSeconds)}</div>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => setIsRunning((v) => !v)} style={{ padding: "6px 12px", marginRight: 8 }}>
          {isRunning ? "Pause" : "Resume"}
        </button>

        <button
          onClick={() => {
            setIsRunning(false);
            setTimeRemainingInSeconds(initialSeconds);
          }}
          style={{ padding: "6px 12px" }}
        >
          Reset
        </button>
      </div>

      <div style={{ marginTop: 8, color: "#666" }}>
        {timeRemainingInSeconds === 0 ? "Time's up!" : `Running: ${isRunning ? "Yes" : "No"}`}
      </div>
    </div>
  );
}
