import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { MODE_PRESETS, SUBJECTS, SUBJECT_DISTRIBUTION } from "../data/config";
import { fetchAnalysis, generateExam, submitTest } from "../utils/api";
import { calculateScore, createEmptyAnalyticsStore, normalizeHistory, updateHistoryWithResult } from "../utils/examEngine";
import { getTestHistory, readLocalStorage, saveTestHistory, STORAGE_KEYS, writeLocalStorage } from "../utils/storage";

const ExamContext = createContext(null);

function distributeQuestions(totalQuestions) {
  const total = Number(totalQuestions || 0);
  const counts = {};
  let assigned = 0;

  SUBJECTS.forEach((subject, index) => {
    if (index === SUBJECTS.length - 1) {
      counts[subject.key] = Math.max(0, total - assigned);
      return;
    }

    const raw = Math.floor(total * (SUBJECT_DISTRIBUTION[subject.key] || 0));
    const value = Math.min(raw, subject.max);
    counts[subject.key] = value;
    assigned += value;
  });

  let remaining = Math.max(0, total - Object.values(counts).reduce((sum, value) => sum + value, 0));
  const expandable = SUBJECTS.map((subject) => subject.key);

  while (remaining > 0) {
    let changed = false;

    expandable.forEach((subjectKey) => {
      const subject = SUBJECTS.find((item) => item.key === subjectKey);
      if (!subject || counts[subjectKey] >= subject.max || remaining <= 0) {
        return;
      }

      counts[subjectKey] += 1;
      remaining -= 1;
      changed = true;
    });

    if (!changed) {
      break;
    }
  }

  return counts;
}

const defaultBuilder = {
  mode: "medium",
  difficulty: "medium",
  totalQuestions: 100,
  subjects: distributeQuestions(100)
};

export function ExamProvider({ children }) {
  const [builder, setBuilder] = useState(defaultBuilder);
  const [history, setHistory] = useState(() => normalizeHistory(readLocalStorage(STORAGE_KEYS.history, {})));
  const [performance, setPerformance] = useState(() => readLocalStorage(STORAGE_KEYS.performance, createEmptyAnalyticsStore()));
  const [analysis, setAnalysis] = useState(null);
  const [activeExam, setActiveExam] = useState(null);
  const [lastResult, setLastResult] = useState(() => readLocalStorage(STORAGE_KEYS.lastResult, null));
  const [testHistory, setTestHistory] = useState(() => getTestHistory());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    writeLocalStorage(STORAGE_KEYS.history, history);
  }, [history]);

  useEffect(() => {
    writeLocalStorage(STORAGE_KEYS.performance, performance);
  }, [performance]);

  useEffect(() => {
    writeLocalStorage(STORAGE_KEYS.lastResult, lastResult);
  }, [lastResult]);

  useEffect(() => {
    fetchAnalysis().then(setAnalysis).catch(() => undefined);
  }, []);

  const totalQuestions = useMemo(
    () => SUBJECTS.reduce((total, subject) => total + Number(builder.subjects?.[subject.key] || 0), 0),
    [builder]
  );

  async function startExam(nextBuilder = builder) {
    setLoading(true);
    try {
      const computedTotal = SUBJECTS.reduce(
        (total, subject) => total + Number(nextBuilder.subjects?.[subject.key] || 0),
        0
      );
      const payload = {
        config: {
          ...nextBuilder,
          totalQuestions: nextBuilder.totalQuestions || computedTotal,
          subjects: nextBuilder.subjects,
          durationMinutes: Math.max(15, Math.ceil((nextBuilder.totalQuestions || computedTotal) * 1.2))
        },
        history
      };

      const exam = await generateExam(payload);
      setActiveExam(exam);
      return exam;
    } finally {
      setLoading(false);
    }
  }

  async function finishExam(payload) {
    const localSummary = calculateScore(payload.questions, payload.answers, payload.durationMinutes);
    const serverResult = await submitTest(payload).catch(() => null);
    const result = serverResult || {
      ...localSummary,
      weakTopics: {},
      weakTopicHighlights: []
    };

    const nextHistory = updateHistoryWithResult(history, payload.questions, payload.answers);
    setHistory(nextHistory);

    if (serverResult?.analytics) {
      setPerformance(serverResult.analytics);
    }
    const finalResult = {
      ...result,
      id: Date.now(),
      date: new Date().toISOString(),
      score: result.totalScore,
      subjectWise: Object.fromEntries(
        Object.entries(result.subjectBreakdown || {}).map(([subject, details]) => [
          subject,
          {
            correct: details.correct || 0,
            wrong: details.wrong || 0
          }
        ])
      ),
      questions: payload.questions,
      answers: payload.answers
    };
    setLastResult(finalResult);
    setTestHistory(saveTestHistory(finalResult));
    setActiveExam(null);

    const nextAnalysis = await fetchAnalysis().catch(() => null);
    if (nextAnalysis) {
      setAnalysis(nextAnalysis);
    }

    return result;
  }

  function applyMode(mode) {
    const preset = MODE_PRESETS[mode];
    if (!preset) {
      setBuilder((current) => ({ ...current, mode }));
      return;
    }

    setBuilder({
      ...preset,
      subjects: distributeQuestions(preset.totalQuestions),
      mode,
      difficulty: preset.difficulty
    });
  }

  const value = {
    SUBJECTS,
    builder,
    setBuilder,
    applyMode,
    totalQuestions,
    activeExam,
    startExam,
    finishExam,
    performance,
    analysis,
    history,
    testHistory,
    loading,
    lastResult,
    distributeQuestions
  };

  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>;
}

export function useExam() {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error("useExam must be used within ExamProvider");
  }

  return context;
}
