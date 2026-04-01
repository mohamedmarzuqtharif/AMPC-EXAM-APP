# ExamPrep Pro

ExamPrep Pro is a full-stack exam preparation platform built with React, Vite, Tailwind CSS, Node.js, and Express. It includes smart question rotation, NPTEL-style test navigation, a floating scientific calculator, result analytics, review mode, dark theme support, and a PDF-to-JSON extraction pipeline for building larger question banks.

## Features

- Full-length test builder with easy, medium, hard, and custom mode
- Subject mix support for aptitude, mathematics, physics, and chemistry
- Smart rotation order: wrong questions, unseen questions, then seen questions
- NPTEL-style test screen with timer, palette, section tabs, mark-for-review, and jump navigation
- Result page with per-subject scores, percentage, and weak-topic analysis
- Review mode with user answer, correct answer, and explanation
- localStorage-based history and performance tracking
- Express APIs for question retrieval, exam generation, submission, and analysis
- PDF extraction starter script and generated sample JSON bank with 50 questions per subject

## Folder Structure

```text
src/
  components/
  context/
  data/
  hooks/
  pages/
  utils/
server/
  data/
scripts/
```

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Generate sample questions if needed:

```bash
npm run generate:questions
```

3. Start frontend and backend together:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173` and the API runs on `http://localhost:5000`.

## Key API Endpoints

- `GET /api/questions?subject=&difficulty=&topic=`
- `POST /api/tests/generate`
- `POST /api/submit-test`
- `GET /api/analysis`
- `POST /api/generate` for optional AI provider integration

## Notes

- The generated sample dataset lives in `server/data/questions.json` and includes 200 sample questions total.
- MongoDB can be added later by replacing the JSON store in `server/data/analysis-store.json` with Mongoose models.
- AI question generation is intentionally left as a safe hook until you add your preferred provider key and prompt.
