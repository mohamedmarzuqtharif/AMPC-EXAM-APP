const SUBJECT_KEYS = ["aptitude", "maths", "physics", "chemistry"];

export function shuffle(items = []) {
  return shuffleArray(items);
}

export function createEmptyAnalyticsStore() {
  return {
    totalTestsTaken: 0,
    bestScore: 0,
    averageScore: 0,
    lastFiveScores: [],
    weakTopics: {},
    subjectAccuracy: SUBJECT_KEYS.reduce((accumulator, subject) => {
      accumulator[subject] = {
        correct: 0,
        wrong: 0,
        attempted: 0,
        total: 0,
        accuracy: 0
      };
      return accumulator;
    }, {})
  };
}

export function normalizeHistory(history = {}) {
  return {
    seen: Array.from(new Set(history.seen || [])),
    wrong: Array.from(new Set(history.wrong || []))
  };
}

export function shuffleArray(items = []) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export function estimateDuration(totalQuestions) {
  return Math.max(15, Math.ceil(totalQuestions * 1.2));
}

export function getQuestionArray(questionBank = []) {
  if (Array.isArray(questionBank)) {
    return questionBank;
  }

  if (questionBank && Array.isArray(questionBank.questions)) {
    return questionBank.questions;
  }

  throw new Error("Invalid question bank format. Expected an array or an object with a questions array.");
}

function getConfiguredSubjects(config = {}) {
  if (config.subjects && typeof config.subjects === "object") {
    return config.subjects;
  }

  return SUBJECT_KEYS.reduce((accumulator, subject) => {
    accumulator[subject] = Number(config[subject] || 0);
    return accumulator;
  }, {});
}

function matchesDifficulty(question, difficulty) {
  return !difficulty || difficulty === "mixed" || question.difficulty === difficulty;
}

export function getQuestions(config = {}, questionBank = [], history = normalizeHistory()) {
  const questionsArray = getQuestionArray(questionBank);
  const result = [];
  const subjects = getConfiguredSubjects(config);
  const targetTotal =
    Number(config.totalQuestions || 0) || Object.values(subjects).reduce((sum, count) => sum + Number(count || 0), 0);
  const difficulty = config.difficulty || "mixed";

  SUBJECT_KEYS.forEach((subject) => {
    const requestedCount = Number(subjects[subject] || 0);
    if (!requestedCount) {
      return;
    }

    const subjectQuestions = questionsArray.filter((question) => {
      const matchesSubject = question.subject === subject;
      return matchesSubject && matchesDifficulty(question, difficulty);
    });

    const wrong = shuffleArray(subjectQuestions.filter((question) => history.wrong.includes(question.id)));
    const unseen = shuffleArray(
      subjectQuestions.filter((question) => !history.seen.includes(question.id) && !history.wrong.includes(question.id))
    );
    const seen = shuffleArray(
      subjectQuestions.filter((question) => history.seen.includes(question.id) && !history.wrong.includes(question.id))
    );

    const ordered = [];
    const used = new Set();

    [...wrong, ...unseen, ...seen].forEach((question) => {
      if (!used.has(question.id) && ordered.length < requestedCount) {
        used.add(question.id);
        ordered.push(question);
      }
    });

    result.push(...ordered);
  });

  return shuffleArray(result).slice(0, targetTotal);
}

export function getQuestionPool(config = {}, questionBank = [], history = normalizeHistory()) {
  return getQuestions(config, questionBank, history);
}

export function buildExam(config = {}, questionBank = [], history = normalizeHistory()) {
  const questions = getQuestions(config, questionBank, history);
  const sectionCounts = SUBJECT_KEYS.reduce((accumulator, subject) => {
    accumulator[subject] = questions.filter((question) => question.subject === subject).length;
    return accumulator;
  }, {});

  return {
    config,
    durationMinutes: config.durationMinutes || estimateDuration(Number(config.totalQuestions || questions.length)),
    totalQuestions: questions.length,
    sectionCounts,
    questions
  };
}

export function calculateScore(questions = [], answers = {}, durationMinutes = 0) {
  const subjectAccuracy = SUBJECT_KEYS.reduce((accumulator, subject) => {
    accumulator[subject] = {
      correct: 0,
      wrong: 0,
      attempted: 0,
      total: 0,
      skipped: 0,
      accuracy: 0
    };
    return accumulator;
  }, {});

  let totalCorrect = 0;
  let totalWrong = 0;
  let totalSkipped = 0;

  questions.forEach((question) => {
    const userAnswer = answers[question.id];
    const subjectEntry = subjectAccuracy[question.subject];
    subjectEntry.total += 1;

    if (!userAnswer) {
      subjectEntry.skipped += 1;
      totalSkipped += 1;
      return;
    }

    subjectEntry.attempted += 1;

    if (userAnswer === question.correctAnswer) {
      subjectEntry.correct += 1;
      totalCorrect += 1;
      return;
    }

    subjectEntry.wrong += 1;
    totalWrong += 1;
  });

  Object.values(subjectAccuracy).forEach((subjectEntry) => {
    subjectEntry.accuracy = subjectEntry.attempted
      ? Math.round((subjectEntry.correct / subjectEntry.attempted) * 100)
      : 0;
  });

  const percentage = questions.length ? Math.round((totalCorrect / questions.length) * 100) : 0;

  return {
    totalScore: totalCorrect,
    totalCorrect,
    totalWrong,
    totalSkipped,
    attemptedQuestions: totalCorrect + totalWrong,
    totalQuestions: questions.length,
    percentage,
    durationMinutes,
    subjectAccuracy,
    subjectBreakdown: subjectAccuracy
  };
}

export function calculateResultSummary(questions = [], answers = {}, durationMinutes = 0) {
  return calculateScore(questions, answers, durationMinutes);
}

export function analyzeWeakTopics(questions = [], answers = {}) {
  const map = new Map();

  questions.forEach((question) => {
    const topic = question.topic || "unknown";
    const current = map.get(topic) || {
      topic,
      correct: 0,
      wrong: 0,
      attempted: 0,
      accuracy: 0
    };
    const userAnswer = answers[question.id];

    if (!userAnswer) {
      map.set(topic, current);
      return;
    }

    current.attempted += 1;

    if (userAnswer === question.correctAnswer) {
      current.correct += 1;
    } else {
      current.wrong += 1;
    }

    current.accuracy = current.attempted ? Math.round((current.correct / current.attempted) * 100) : 0;
    map.set(topic, current);
  });

  return [...map.values()].reduce((accumulator, entry) => {
    accumulator[entry.topic] = {
      wrong: entry.wrong,
      attempted: entry.attempted,
      accuracy: entry.accuracy
    };
    return accumulator;
  }, {});
}

export function getWeakTopicHighlights(weakTopics = {}, limit = 8) {
  return Object.entries(weakTopics)
    .map(([topic, stats]) => ({
      topic,
      wrongCount: stats.wrong,
      attempted: stats.attempted,
      accuracy: stats.accuracy
    }))
    .sort((left, right) => {
      if (right.wrongCount !== left.wrongCount) {
        return right.wrongCount - left.wrongCount;
      }

      return left.accuracy - right.accuracy;
    })
    .slice(0, limit);
}

export function updateAnalytics(store = createEmptyAnalyticsStore(), score = {}, weakTopics = {}) {
  const previousTests = Number(store.totalTestsTaken || 0);
  const totalTestsTaken = previousTests + 1;
  const nextStore = {
    ...createEmptyAnalyticsStore(),
    ...store,
    totalTestsTaken,
    bestScore: Math.max(Number(store.bestScore || 0), Number(score.percentage || 0)),
    averageScore: Math.round(
      ((Number(store.averageScore || 0) * previousTests + Number(score.percentage || 0)) / totalTestsTaken) * 100
    ) / 100,
    lastFiveScores: [...(store.lastFiveScores || []), Number(score.percentage || 0)].slice(-5),
    weakTopics: { ...(store.weakTopics || {}) },
    subjectAccuracy: {
      ...createEmptyAnalyticsStore().subjectAccuracy,
      ...(store.subjectAccuracy || {})
    }
  };

  Object.entries(weakTopics).forEach(([topic, stats]) => {
    const current = nextStore.weakTopics[topic] || {
      wrong: 0,
      attempted: 0,
      accuracy: 0
    };

    const attempted = Number(current.attempted || 0) + Number(stats.attempted || 0);
    const wrong = Number(current.wrong || 0) + Number(stats.wrong || 0);
    const correct = Math.max(attempted - wrong, 0);

    nextStore.weakTopics[topic] = {
      wrong,
      attempted,
      accuracy: attempted ? Math.round((correct / attempted) * 100) : 0
    };
  });

  Object.entries(score.subjectAccuracy || {}).forEach(([subject, stats]) => {
    const current = nextStore.subjectAccuracy[subject] || {
      correct: 0,
      wrong: 0,
      attempted: 0,
      total: 0,
      accuracy: 0
    };

    const correct = Number(current.correct || 0) + Number(stats.correct || 0);
    const wrong = Number(current.wrong || 0) + Number(stats.wrong || 0);
    const attempted = Number(current.attempted || 0) + Number(stats.attempted || 0);
    const total = Number(current.total || 0) + Number(stats.total || 0);

    nextStore.subjectAccuracy[subject] = {
      correct,
      wrong,
      attempted,
      total,
      accuracy: attempted ? Math.round((correct / attempted) * 100) : 0
    };
  });

  return nextStore;
}

export function updateHistoryWithResult(history = normalizeHistory(), questions = [], answers = {}) {
  const nextSeen = new Set(history.seen);
  const nextWrong = new Set(history.wrong);

  questions.forEach((question) => {
    nextSeen.add(question.id);
    const userAnswer = answers[question.id];

    if (userAnswer && userAnswer !== question.correctAnswer) {
      nextWrong.add(question.id);
    } else {
      nextWrong.delete(question.id);
    }
  });

  return {
    seen: [...nextSeen],
    wrong: [...nextWrong]
  };
}

export function getPaletteStatus(questionId, answers = {}, visited = {}, markedForReview = {}) {
  if (answers[questionId] && markedForReview[questionId]) {
    return "answered-review";
  }

  if (answers[questionId]) {
    return "answered";
  }

  if (markedForReview[questionId]) {
    return "review";
  }

  if (visited[questionId]) {
    return "visited";
  }

  return "not-visited";
}
