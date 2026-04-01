import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  analyzeWeakTopics,
  buildExam,
  calculateScore,
  createEmptyAnalyticsStore,
  getWeakTopicHighlights,
  normalizeHistory,
  updateAnalytics
} from "../src/utils/examEngine.js";
import questions from "./data/questions.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 5000;
const storePath = path.join(__dirname, "data", "analysis-store.json");

app.use(cors());
app.use(express.json({ limit: "2mb" }));

function readStore() {
  if (!fs.existsSync(storePath)) {
    return createEmptyAnalyticsStore();
  }

  return {
    ...createEmptyAnalyticsStore(),
    ...JSON.parse(fs.readFileSync(storePath, "utf8"))
  };
}

function writeStore(data) {
  fs.writeFileSync(storePath, JSON.stringify(data, null, 2));
}

app.get("/api/questions", (req, res) => {
  const { subject, difficulty, topic } = req.query;

  const filtered = questions.filter((question) => {
    const matchesSubject = !subject || question.subject === subject;
    const matchesDifficulty = !difficulty || question.difficulty === difficulty;
    const matchesTopic = !topic || question.topic === topic;
    return matchesSubject && matchesDifficulty && matchesTopic;
  });

  res.json({
    total: filtered.length,
    questions: filtered
  });
});

app.post("/api/tests/generate", (req, res) => {
  const { config = {}, history = {} } = req.body;

  const exam = buildExam(config, questions, normalizeHistory(history));
  res.json(exam);
});

app.post("/api/submit-test", (req, res) => {
  const { questions: submittedQuestions = [], answers = {}, durationMinutes = 0 } = req.body;

  const score = calculateScore(submittedQuestions, answers, durationMinutes);
  const weakTopics = analyzeWeakTopics(submittedQuestions, answers);
  const updatedAnalytics = updateAnalytics(readStore(), score, weakTopics);

  writeStore(updatedAnalytics);

  const weakTopicHighlights = getWeakTopicHighlights(weakTopics);
  res.json({
    ...score,
    weakTopics,
    weakTopicHighlights,
    analytics: {
      ...updatedAnalytics,
      weakTopicHighlights: getWeakTopicHighlights(updatedAnalytics.weakTopics)
    }
  });
});

app.get("/api/analysis", (_req, res) => {
  const store = readStore();

  res.json({
    ...store,
    weakTopicHighlights: getWeakTopicHighlights(store.weakTopics)
  });
});

app.post("/api/generate", async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(501).json({
      message: "AI generation is disabled. Add OPENAI_API_KEY to enable this endpoint."
    });
  }

  const { subject = "general" } = req.body;

  return res.json({
    message: `AI generation hook is enabled for ${subject}, but provider wiring should be added with your preferred prompt.`
  });
});

const server = app.listen(PORT, () => {
  console.log(`ExamPrep Pro API running on http://localhost:${PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop the existing process or start with a different PORT.`);
    return;
  }

  console.error(error);
});
