import { Link } from "react-router-dom";
import { useExam } from "../context/ExamContext";

export function Result() {
  const { lastResult } = useExam();
  const weakTopicHighlights = lastResult?.weakTopicHighlights || [];

  if (!lastResult) {
    return (
      <div className="rounded-[28px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <p>No result is available yet.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-[32px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-500">Latest Result</p>
        <h1 className="mt-3 text-4xl font-semibold">{lastResult.percentage}% Overall</h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400">
          {lastResult.totalCorrect} correct out of {lastResult.totalQuestions} questions.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(lastResult.subjectBreakdown).map(([subject, details]) => (
          <article key={subject} className="rounded-[24px] bg-white p-5 shadow-panel dark:bg-exam-panel">
            <p className="text-sm capitalize text-slate-500 dark:text-slate-400">{subject}</p>
            <p className="mt-2 text-3xl font-semibold">
              {details.correct}/{details.total}
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Wrong: {details.wrong} | Skipped: {details.skipped}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-[28px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Weak Topic Analysis</h2>
          <Link to="/review" className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
            Open Review Mode
          </Link>
        </div>
        <div className="grid gap-3">
          {weakTopicHighlights.map((item) => (
            <div key={item.topic} className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-950/40">
              Revise {item.topic} - {item.wrongCount} wrong, {item.accuracy}% accuracy
            </div>
          ))}
          {!weakTopicHighlights.length && (
            <p className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
              No concentrated weak-topic cluster found in the latest attempt.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
