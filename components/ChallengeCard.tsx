"use client";

import { useState } from "react";
import { Challenge } from "@/lib/program";
import Timer from "./Timer";

interface ChallengeCardProps {
  challenge: Challenge;
  index: number;
  isCompleted: boolean;
  isActive: boolean;
  onComplete: () => void;
}

export default function ChallengeCard({
  challenge,
  index,
  isCompleted,
  isActive,
  onComplete,
}: ChallengeCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  if (isCompleted) {
    return (
      <div
        className="animate-slide-up bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-3xl p-6 shadow-md"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="flex items-center gap-4">
          <div className="text-5xl animate-star-spin">⭐</div>
          <div>
            <h3 className="text-xl font-extrabold text-green-700">
              {challenge.emoji} {challenge.title}
            </h3>
            <p className="text-green-600 font-bold text-lg">
              COMPLETED! Amazing job!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!isActive) {
    return (
      <div
        className="animate-slide-up bg-gray-50 border-2 border-gray-200 rounded-3xl p-6 shadow-sm opacity-60"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="flex items-center gap-4">
          <div className="text-4xl grayscale">🔒</div>
          <div>
            <h3 className="text-xl font-bold text-gray-400">
              {challenge.emoji} {challenge.title}
            </h3>
            <p className="text-gray-400">
              Complete the challenge above first!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="animate-slide-up bg-white border-2 border-yellow-300 rounded-3xl p-6 shadow-lg animate-pulse-glow"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-5xl">{challenge.emoji}</span>
        <div>
          <h3 className="text-2xl font-black text-gray-800">
            {challenge.title}
          </h3>
          <p className="text-lg font-semibold text-gray-600">
            {challenge.description}
          </p>
        </div>
      </div>

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="mb-4 text-blue-500 font-bold text-sm underline"
      >
        {showDetails ? "Hide instructions" : "Show instructions"}
      </button>

      {showDetails && (
        <div className="mb-4 bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <p className="text-blue-800 font-semibold text-lg leading-relaxed">
            {challenge.instruction}
          </p>
        </div>
      )}

      <div className="bg-yellow-50 rounded-2xl p-3 mb-6 border border-yellow-200">
        <p className="text-yellow-800 font-bold">💡 {challenge.tip}</p>
      </div>

      <Timer
        durationSeconds={challenge.durationSeconds}
        onComplete={onComplete}
        isActive={isActive}
      />
    </div>
  );
}
