export type ProgressState = {
  completedModules: string[];
  prayerDone: boolean;
  quizScore: number;
};

const STORAGE_KEY = "gerhana_progress_v1";

export function getProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedModules: [], prayerDone: false, quizScore: 0 };
    const parsed = JSON.parse(raw);
    return {
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      prayerDone: Boolean(parsed.prayerDone),
      quizScore: Number(parsed.quizScore) || 0,
    };
  } catch {
    return { completedModules: [], prayerDone: false, quizScore: 0 };
  }
}

function setProgress(next: ProgressState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function toggleModule(moduleId: string) {
  const curr = getProgress();
  const exists = curr.completedModules.includes(moduleId);
  const completedModules = exists
    ? curr.completedModules.filter((m) => m !== moduleId)
    : [...curr.completedModules, moduleId];
  setProgress({ ...curr, completedModules });
  return { ...curr, completedModules } as ProgressState;
}

export function setPrayerDone(done: boolean) {
  const curr = getProgress();
  const next = { ...curr, prayerDone: done };
  setProgress(next);
  return next;
}

export function setQuizScore(score: number) {
  const curr = getProgress();
  const next = { ...curr, quizScore: Math.max(0, Math.min(100, Math.round(score))) };
  setProgress(next);
  return next;
}

export function resetProgress() {
  const empty: ProgressState = { completedModules: [], prayerDone: false, quizScore: 0 };
  setProgress(empty);
  return empty;
}

// Badge unlocking helpers
export type BadgeUnlocks = {
  pemulaSejati: boolean;
  siswaRajin: boolean;
  ahliTeori: boolean;
  praktisiHandal: boolean;
  juaraQuiz: boolean;
  masterPAI: boolean;
};

export function computeBadgeUnlocks(progress: ProgressState, totalModules: number): BadgeUnlocks {
  const count = progress.completedModules.length;
  const pemulaSejati = count >= 1;
  const siswaRajin = count >= 3;
  const ahliTeori = count >= totalModules && totalModules > 0;
  const praktisiHandal = progress.prayerDone;
  const juaraQuiz = progress.quizScore >= 80;
  const masterPAI = pemulaSejati && siswaRajin && ahliTeori && praktisiHandal && juaraQuiz;
  return { pemulaSejati, siswaRajin, ahliTeori, praktisiHandal, juaraQuiz, masterPAI };
}


