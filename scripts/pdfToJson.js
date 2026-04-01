import fs from "fs";
import path from "path";
import pdf from "pdf-parse";

function parseRawQuestions(text, subject) {
  const blocks = text.split(/\n(?=\d+\.)/g).map((item) => item.trim()).filter(Boolean);

  return blocks.map((block, index) => {
    const segments = block.split(/\([A-D]\)/g).map((item) => item.trim()).filter(Boolean);
    const question = segments[0]?.replace(/^\d+\.\s*/, "") || block;
    const optionMatches = [...block.matchAll(/\(([A-D])\)\s*([^()]+?)(?=\s*\([A-D]\)|$)/g)];
    const options = optionMatches.map((match) => match[2].trim());
    const answerMatch = block.match(/Answer\s*[:\-]?\s*([A-D])/i);
    const answerIndex = answerMatch ? "ABCD".indexOf(answerMatch[1].toUpperCase()) : -1;

    return {
      id: `${subject.slice(0, 3).toUpperCase()}_${String(index + 1).padStart(3, "0")}`,
      subject,
      topic: "unknown",
      difficulty: "medium",
      question,
      options,
      correctAnswer: answerIndex >= 0 ? options[answerIndex] || "" : "",
      explanation: "",
      year: "previous",
      examType: subject === "aptitude" ? "aptitude" : "jee"
    };
  });
}

export async function extractPdfToJson(inputPath, outputPath, subject) {
  const buffer = fs.readFileSync(inputPath);
  const data = await pdf(buffer);
  const parsed = parseRawQuestions(data.text, subject);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(parsed, null, 2));
  return parsed.length;
}
