"use client";

import { useState, useEffect, useCallback, use } from "react";
import { useRouter } from "next/navigation";
import program, { weekNames, weekColors } from "@/lib/program";
import {
  loadProgress,
  completeChallenge,
  completeDay,
  isChallengeCompleted,
  isDayAvailable,
  isDayCompleted,
  Progress,
} from "@/lib/progress";
import ChallengeCard from "@/components/ChallengeCard";
import Celebration from "@/components/Celebration";
import Link from "next/link";

export default function DayPage({
  params,
}: {
  params: Promise<{ day: string }>;
}) {
  const { day: dayParam } = use(params);
  const dayNumber = parseInt(dayParam, 10);
  const router = useRouter();
  const [progress, setProgress] = useState<Progress | null>(null);
  const [activeChallenge, setActiveChallenge] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState("");
  const [celebrationSub, setCelebrationSub] = useState("");
  const [dayDone, setDayDone] = useState(false);

  const dayData = program.find((d) => d.day === dayNumber);

  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    if (dayData) {
      // Find first uncompleted challenge
      const firstUncompleted = dayData.challenges.findIndex(
        (c) => !isChallengeCompleted(c.id, p)
      );
      if (firstUncompleted === -1) {
        setDayDone(true);
      } else {
        setActiveChallenge(firstUncompleted);
      }
    }
  }, [dayData]);

  const handleChallengeComplete = useCallback(
    (challengeIndex: number) => {
      if (!dayData || !progress) return;
      const challenge = dayData.challenges[challengeIndex];
      const newProgress = completeChallenge(challenge.id);
      setProgress(newProgress);

      // Check if all challenges for this day are done
      const allDone = dayData.challenges.every((c) =>
        isChallengeCompleted(c.id, newProgress)
      );

      if (allDone) {
        const finalProgress = completeDay(dayNumber);
        setProgress(finalProgress);
        setDayDone(true);

        if (dayNumber === 28) {
          setCelebrationMessage("YOU ARE A LEGEND! 🏆");
          setCelebrationSub(
            "You completed ALL 28 days! Your legs are SUPER STRONG! You did it!!!"
          );
        } else if (dayNumber === 7) {
          setCelebrationMessage("WEEK 1 COMPLETE! 🎉");
          setCelebrationSub(
            "You're a Rookie Stander no more! On to Balance Builder!"
          );
        } else if (dayNumber === 14) {
          setCelebrationMessage("WEEK 2 COMPLETE! 🎊");
          setCelebrationSub("Balance Builder mastered! Strength Champion awaits!");
        } else if (dayNumber === 21) {
          setCelebrationMessage("WEEK 3 COMPLETE! 🏅");
          setCelebrationSub("Strength Champion achieved! One more week to LEGEND!");
        } else {
          setCelebrationMessage("DAY COMPLETE! ⭐");
          setCelebrationSub(
            `You crushed Day ${dayNumber}! ${28 - dayNumber} days to go!`
          );
        }
        setShowCelebration(true);
      } else {
        // Show mini celebration, advance to next challenge
        setCelebrationMessage("NICE ONE! 💪");
        setCelebrationSub("Ready for the next challenge?");
        setShowCelebration(true);
        setActiveChallenge(challengeIndex + 1);
      }
    },
    [dayData, dayNumber, progress]
  );

  if (!dayData) {
    return (
      <main className="max-w-lg mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-black text-gray-800">
          Day not found! 🤔
        </h1>
        <Link
          href="/"
          className="mt-4 inline-block text-blue-500 font-bold underline"
        >
          Go back home
        </Link>
      </main>
    );
  }

  if (!progress) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-4xl animate-bounce-slow">💪</div>
      </div>
    );
  }

  const available = isDayAvailable(dayNumber, progress);
  const completed = isDayCompleted(dayNumber, progress);

  if (!available) {
    return (
      <main className="max-w-lg mx-auto px-4 py-8 text-center">
        <div className="text-6xl mb-4">🔒</div>
        <h1 className="text-2xl font-black text-gray-800 mb-2">
          Day {dayNumber} is locked!
        </h1>
        <p className="text-gray-600 font-semibold mb-6">
          Complete Day {dayNumber - 1} first to unlock this day!
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-500 text-white font-bold rounded-2xl"
        >
          Go Back
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-lg mx-auto px-4 py-8 pb-24">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-400 font-bold mb-4 hover:text-gray-600 transition-colors"
      >
        ← Back to Home
      </Link>

      {/* Day Header */}
      <div className="mb-6">
        <div
          className={`inline-block bg-gradient-to-r ${weekColors[dayData.week]} text-white px-4 py-1 rounded-full font-bold text-sm mb-2`}
        >
          Week {dayData.week} — {weekNames[dayData.week]}
        </div>
        <h1 className="text-3xl font-black text-gray-800">
          Day {dayNumber}: {dayData.title}
        </h1>
        {!completed && (
          <p className="text-lg font-semibold text-gray-500 mt-1">
            {dayData.unlockMessage}
          </p>
        )}
        {completed && (
          <p className="text-lg font-bold text-green-600 mt-1">
            ⭐ Completed! Great job!
          </p>
        )}
      </div>

      {/* Challenge Counter */}
      <div className="flex items-center gap-2 mb-6">
        {dayData.challenges.map((c, i) => (
          <div
            key={c.id}
            className={`flex-1 h-2 rounded-full ${
              isChallengeCompleted(c.id, progress)
                ? "bg-green-400"
                : i === activeChallenge && !dayDone
                  ? "bg-yellow-400"
                  : "bg-gray-200"
            }`}
          />
        ))}
      </div>

      {/* Challenges */}
      <div className="space-y-6">
        {dayData.challenges.map((challenge, index) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            index={index}
            isCompleted={isChallengeCompleted(challenge.id, progress)}
            isActive={index === activeChallenge && !dayDone}
            onComplete={() => handleChallengeComplete(index)}
          />
        ))}
      </div>

      {/* Day Complete Footer */}
      {dayDone && (
        <div className="mt-8 text-center animate-slide-up">
          <div className="text-5xl mb-4">🌟</div>
          <h2 className="text-2xl font-black text-green-700 mb-4">
            Day {dayNumber} Complete!
          </h2>
          {dayNumber < 28 ? (
            <Link
              href={`/day/${dayNumber + 1}`}
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xl font-black rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              On to Day {dayNumber + 1}! →
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-block px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xl font-black rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              View Your Legend Status! 🏆
            </Link>
          )}
        </div>
      )}

      {/* Celebration Modal */}
      <Celebration
        show={showCelebration}
        message={celebrationMessage}
        subMessage={celebrationSub}
        onDone={() => setShowCelebration(false)}
      />
    </main>
  );
}
