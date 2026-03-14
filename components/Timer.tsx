"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface TimerProps {
  durationSeconds: number;
  onComplete: () => void;
  isActive: boolean;
}

export default function Timer({
  durationSeconds,
  onComplete,
  isActive,
}: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [started, setStarted] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const circumference = 2 * Math.PI * 90;
  const progress = timeLeft / durationSeconds;
  const offset = circumference * (1 - progress);

  const startTimer = useCallback(() => {
    setStarted(true);
  }, []);

  useEffect(() => {
    if (!started || !isActive) return;
    if (timeLeft <= 0) {
      onCompleteRef.current();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [started, isActive, timeLeft]);

  // Trigger onComplete when timeLeft hits 0 after being started
  useEffect(() => {
    if (started && timeLeft === 0) {
      onCompleteRef.current();
    }
  }, [started, timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeDisplay = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  const getColor = () => {
    if (timeLeft <= 5 && started) return "#ef4444";
    if (timeLeft <= 10 && started) return "#f97316";
    return "#22c55e";
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-52 h-52">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="12"
          />
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke={getColor()}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="timer-ring"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-5xl font-black tabular-nums"
            style={{ color: getColor() }}
          >
            {timeDisplay}
          </span>
          {!started && (
            <span className="text-sm text-gray-400 mt-1">tap start!</span>
          )}
        </div>
      </div>

      {!started ? (
        <button
          onClick={startTimer}
          className="px-10 py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-2xl font-black rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all active:scale-95"
        >
          START! 🚀
        </button>
      ) : timeLeft > 0 ? (
        <div className="text-lg font-bold text-green-600 animate-pulse">
          You&apos;re doing it! Keep going!!! 💪
        </div>
      ) : null}
    </div>
  );
}
