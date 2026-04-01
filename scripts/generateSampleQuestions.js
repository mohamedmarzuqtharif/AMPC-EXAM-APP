import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputPath = path.join(__dirname, "..", "server", "data", "questions.json");

const subjectTopics = {
  aptitude: [
    "number series",
    "percentages",
    "time and work",
    "coding-decoding",
    "logical reasoning",
    "data interpretation",
    "profit and loss",
    "seating arrangement",
    "averages",
    "verbal analogy"
  ],
  maths: [
    "algebra",
    "trigonometry",
    "calculus",
    "coordinate geometry",
    "probability",
    "matrices",
    "vectors",
    "complex numbers",
    "limits",
    "binomial theorem"
  ],
  physics: [
    "electrostatics",
    "current electricity",
    "mechanics",
    "thermodynamics",
    "waves",
    "optics",
    "modern physics",
    "magnetism",
    "kinematics",
    "semiconductors"
  ],
  chemistry: [
    "organic chemistry",
    "chemical bonding",
    "thermochemistry",
    "electrochemistry",
    "coordination compounds",
    "equilibrium",
    "atomic structure",
    "kinetics",
    "surface chemistry",
    "biomolecules"
  ]
};

const difficulties = ["easy", "medium", "hard"];

function buildQuestion(subject, index) {
  const topics = subjectTopics[subject];
  const topic = topics[index % topics.length];
  const difficulty = difficulties[index % difficulties.length];
  const id = `${subject.slice(0, 3).toUpperCase()}_${String(index + 1).padStart(3, "0")}`;
  const baseValue = index + 2;
  const options = [`${baseValue * 2}`, `${baseValue * 3}`, `${baseValue * 4}`, `${baseValue * 5}`];

  return {
    id,
    subject,
    topic,
    difficulty,
    question: `Sample ${subject} question ${index + 1}: Which option best matches the concept from ${topic}?`,
    options,
    correctAnswer: options[(index + subject.length) % options.length],
    explanation: `This generated sample focuses on ${topic}. Replace it later with extracted PDF content while keeping the same schema.`,
    year: subject === "aptitude" ? "campus" : `JEE ${2020 + (index % 5)}`,
    examType: subject === "aptitude" ? "aptitude" : "jee"
  };
}

const questions = Object.keys(subjectTopics).flatMap((subject) =>
  Array.from({ length: 50 }, (_, index) => buildQuestion(subject, index))
);

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(questions, null, 2));

console.log(`Generated ${questions.length} questions at ${outputPath}`);
