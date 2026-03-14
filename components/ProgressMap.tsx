"use client";

import { Progress, isDayCompleted, isDayAvailable } from "@/lib/progress";
import program, { weekNames, weekColors } from "@/lib/program";
import Link from "next/link";

interface ProgressMapProps {
  progress: Progress;
}

export default function ProgressMap({ progress }: ProgressMapProps) {
  const weeks = [1, 2, 3, 4];

  return (
    <div className="space-y-8">
      {weeks.map((week) => {
        const weekDays = program.filter((d) => d.week === week);
        const completedInWeek = weekDays.filter((d) =>
          isDayCompleted(d.day, progress)
        ).length;
        const weekProgress = Math.round(
          (completedInWeek / weekDays.length) * 100
        );

        return (
          <div key={week} className="space-y-3">
            <div className="flex items-center gap-3">
              <div
                className={`bg-gradient-to-r ${weekColors[week]} text-white px-4 py-1.5 rounded-full font-extrabold text-sm shadow-md`}
              >
                WEEK {week}
              </div>
              <span className="font-bold text-gray-600 text-lg">
                {weekNames[week]}
              </span>
              <span className="ml-auto text-sm font-bold text-gray-400">
                {weekProgress}%
              </span>
            </div>

            <div className="relative">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${weekColors[week]} rounded-full animate-progress-fill`}
                  style={{ width: `${weekProgress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {weekDays.map((day) => {
                const completed = isDayCompleted(day.day, progress);
                const available = isDayAvailable(day.day, progress);

                if (completed) {
                  return (
                    <Link
                      href={`/day/${day.day}`}
                      key={day.day}
                      className="flex flex-col items-center p-2 rounded-2xl bg-gradient-to-b from-green-100 to-emerald-100 border-2 border-green-300 hover:scale-105 transition-transform"
                    >
                      <span className="text-2xl">⭐</span>
                      <span className="text-xs font-bold text-green-700">
                        Day {day.day}
                      </span>
                    </Link>
                  );
                }

                if (available) {
                  return (
                    <Link
                      href={`/day/${day.day}`}
                      key={day.day}
                      className="flex flex-col items-center p-2 rounded-2xl bg-gradient-to-b from-yellow-50 to-orange-50 border-2 border-yellow-400 animate-pulse-glow hover:scale-110 transition-transform"
                    >
                      <span className="text-2xl">💪</span>
                      <span className="text-xs font-bold text-yellow-700">
                        Day {day.day}
                      </span>
                    </Link>
                  );
                }

                return (
                  <div
                    key={day.day}
                    className="flex flex-col items-center p-2 rounded-2xl bg-gray-100 border-2 border-gray-200 opacity-50"
                  >
                    <span className="text-2xl">🔒</span>
                    <span className="text-xs font-bold text-gray-400">
                      Day {day.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
