const KEYS = {
  history: "examPrepPro.history",
  testHistory: "testHistory",
  performance: "examPrepPro.performance",
  theme: "theme",
  lastResult: "examPrepPro.lastResult"
};

export function readLocalStorage(key, fallback) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeLocalStorage(key, value) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getTestHistory() {
  return readLocalStorage(KEYS.testHistory, []);
}

export function saveTestHistory(result) {
  const history = getTestHistory();
  const nextHistory = [
    ...history,
    {
      id: result.id || Date.now(),
      date: result.date || new Date().toISOString(),
      totalQuestions: result.totalQuestions || 0,
      score: result.score ?? result.totalScore ?? 0,
      percentage: result.percentage || 0,
      subjectWise: result.subjectWise || {}
    }
  ].slice(-20);

  writeLocalStorage(KEYS.testHistory, nextHistory);
  return nextHistory;
}

export const STORAGE_KEYS = KEYS;
