"use client";

import { useState, useEffect } from "react";
import { loadProgress, resetProgress, Progress } from "@/lib/progress";
import program from "@/lib/program";
import ProgressMap from "@/components/ProgressMap";
import Link from "next/link";

export default function Home() {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [showReset, setShowReset] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  if (!progress) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-4xl animate-bounce-slow">💪</div>
      </div>
    );
  }

  const completedDays = Object.keys(progress.completedDays).length;
  const totalDays = program.length;
  const overallProgress = Math.round((completedDays / totalDays) * 100);
  const currentDayData = program.find((d) => d.day === progress.currentDay);
  const allDone = completedDays === totalDays;

  return (
    <main className="max-w-lg mx-auto px-4 py-8 pb-24">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black text-gray-800 mb-2">
          Strong Legs! 💪
        </h1>
        <p className="text-lg font-semibold text-gray-500">
          Get super strong, one day at a time!
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="bg-white rounded-2xl p-4 text-center shadow-md border border-gray-100">
          <div className="text-3xl mb-1">⭐</div>
          <div className="text-2xl font-black text-yellow-600">
            {progress.totalStars}
          </div>
          <div className="text-xs font-bold text-gray-400">Stars</div>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-md border border-gray-100">
          <div className="text-3xl mb-1">🔥</div>
          <div className="text-2xl font-black text-orange-600">
            {progress.streak}
          </div>
          <div className="text-xs font-bold text-gray-400">Day Streak</div>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-md border border-gray-100">
          <div className="text-3xl mb-1">📅</div>
          <div className="text-2xl font-black text-blue-600">
            {completedDays}/{totalDays}
          </div>
          <div className="text-xs font-bold text-gray-400">Days Done</div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-gray-600">Overall Progress</span>
          <span className="font-black text-lg text-green-600">
            {overallProgress}%
          </span>
        </div>
        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full transition-all duration-1000"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>

      {/* CTA - Today's Challenge */}
      {!allDone && currentDayData && (
        <Link
          href={`/day/${progress.currentDay}`}
          className="block mb-8 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 rounded-3xl p-6 shadow-xl text-white text-center hover:scale-[1.02] transition-transform active:scale-[0.98]"
        >
          <div className="text-lg font-bold opacity-90">
            Today&apos;s Challenge
          </div>
          <div className="text-3xl font-black mt-1">
            Day {progress.currentDay}: {currentDayData.title}
          </div>
          <div className="mt-3 inline-block bg-white/20 rounded-full px-6 py-2 font-extrabold text-lg">
            LET&apos;S GO! 🚀
          </div>
        </Link>
      )}

      {/* All Done Banner */}
      {allDone && (
        <div className="mb-8 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-3xl p-6 shadow-xl text-white text-center">
          <div className="text-6xl mb-3">🏆</div>
          <div className="text-3xl font-black">YOU ARE A LEGEND!</div>
          <div className="text-lg font-bold opacity-90 mt-2">
            You completed all 28 days! Your legs are SUPER STRONG!
          </div>
        </div>
      )}

      {/* Progress Map */}
      <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 mb-8">
        <h2 className="text-xl font-black text-gray-800 mb-4">
          Your Journey 🗺️
        </h2>
        <ProgressMap progress={progress} />
      </div>

      {/* Reset (hidden, requires double click) */}
      <div className="text-center">
        <button
          onClick={() => {
            if (showReset) {
              resetProgress();
              setProgress(loadProgress());
              setShowReset(false);
            } else {
              setShowReset(true);
            }
          }}
          className="text-xs text-gray-300 hover:text-gray-400 transition-colors"
        >
          {showReset ? "Tap again to start over" : "Reset progress"}
        </button>
      </div>
    </main>
  );
}
