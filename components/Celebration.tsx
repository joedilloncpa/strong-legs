"use client";

import { useEffect, useCallback } from "react";
import confetti from "canvas-confetti";

interface CelebrationProps {
  show: boolean;
  message: string;
  subMessage?: string;
  onDone?: () => void;
}

export default function Celebration({
  show,
  message,
  subMessage,
  onDone,
}: CelebrationProps) {
  const fireConfetti = useCallback(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#22c55e", "#3b82f6", "#a855f7", "#f97316", "#eab308"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#22c55e", "#3b82f6", "#a855f7", "#f97316", "#eab308"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Big burst
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#22c55e", "#3b82f6", "#a855f7", "#f97316", "#eab308"],
      });
    }, 500);
  }, []);

  useEffect(() => {
    if (show) {
      fireConfetti();
    }
  }, [show, fireConfetti]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl animate-slide-up">
        <div className="text-7xl mb-4 animate-bounce-slow">⭐</div>
        <h2 className="text-3xl font-black text-gray-800 mb-3">{message}</h2>
        {subMessage && (
          <p className="text-xl font-bold text-gray-600 mb-6">{subMessage}</p>
        )}
        <button
          onClick={onDone}
          className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xl font-black rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all active:scale-95"
        >
          AWESOME! 🎉
        </button>
      </div>
    </div>
  );
}
