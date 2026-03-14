const STORAGE_KEY = "strong-legs-progress";

export interface Progress {
  completedChallenges: Record<string, boolean>;
  completedDays: Record<number, boolean>;
  currentDay: number;
  streak: number;
  lastCompletedDate: string | null;
  totalStars: number;
  startDate: string;
}

function getDefaultProgress(): Progress {
  return {
    completedChallenges: {},
    completedDays: {},
    currentDay: 1,
    streak: 0,
    lastCompletedDate: null,
    totalStars: 0,
    startDate: new Date().toISOString().split("T")[0],
  };
}

export function loadProgress(): Progress {
  if (typeof window === "undefined") return getDefaultProgress();
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return getDefaultProgress();
    return JSON.parse(data);
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: Progress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function completeChallenge(challengeId: string): Progress {
  const progress = loadProgress();
  if (!progress.completedChallenges[challengeId]) {
    progress.completedChallenges[challengeId] = true;
    progress.totalStars += 1;
  }
  saveProgress(progress);
  return progress;
}

export function completeDay(day: number): Progress {
  const progress = loadProgress();
  progress.completedDays[day] = true;

  const today = new Date().toISOString().split("T")[0];
  if (progress.lastCompletedDate === today) {
    // already completed something today
  } else {
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .split("T")[0];
    if (progress.lastCompletedDate === yesterday) {
      progress.streak += 1;
    } else if (!progress.lastCompletedDate) {
      progress.streak = 1;
    } else {
      progress.streak = 1;
    }
    progress.lastCompletedDate = today;
  }

  // Unlock next day
  if (day >= progress.currentDay && day < 28) {
    progress.currentDay = day + 1;
  }

  saveProgress(progress);
  return progress;
}

export function resetProgress() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function isDayAvailable(day: number, progress: Progress): boolean {
  return day <= progress.currentDay;
}

export function isDayCompleted(day: number, progress: Progress): boolean {
  return !!progress.completedDays[day];
}

export function isChallengeCompleted(
  challengeId: string,
  progress: Progress
): boolean {
  return !!progress.completedChallenges[challengeId];
}
