import { Link } from "react-router-dom";
import { useExam } from "../context/ExamContext";

function formatDate(value) {
  return new Date(value).toLocaleString();
}

export function TestHistory() {
  const { testHistory } = useExam();
  const history = [...testHistory].reverse();
  const bestScore = history.reduce((best, item) => Math.max(best, item.score || 0), 0);
  const lastFive = history.slice(0, 5);

  return (
    <div className="grid gap-6">
      <section className="rounded-3xl bg-[var(--card)] p-6 shadow-panel">
        <p className="text-sm uppercase tracking-[0.25em] text-brand-600">Test History</p>
        <h1 className="mt-2 text-3xl font-semibold text-[var(--text)]">Past Attempts</h1>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-3xl bg-[var(--card)] p-5 shadow-panel">
          <p className="text-sm text-slate-500">Best Score</p>
          <p className="mt-2 text-3xl font-semibold text-[var(--text)]">{bestScore}</p>
        </article>
        <article className="rounded-3xl bg-[var(--card)] p-5 shadow-panel">
          <p className="text-sm text-slate-500">Attempts Stored</p>
          <p className="mt-2 text-3xl font-semibold text-[var(--text)]">{history.length}</p>
        </article>
        <article className="rounded-3xl bg-[var(--card)] p-5 shadow-panel">
          <p className="text-sm text-slate-500">Recent Window</p>
          <p className="mt-2 text-3xl font-semibold text-[var(--text)]">{lastFive.length}</p>
        </article>
      </section>

      <section className="rounded-3xl bg-[var(--card)] p-6 shadow-panel">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[var(--text)]">Last 5 Attempts</h2>
          <Link to="/" className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)]">
            Back Home
          </Link>
        </div>
        <div className="grid gap-3">
          {lastFive.map((item) => (
            <div key={item.id} className="rounded-2xl border border-[var(--border)] bg-slate-50 p-4">
              <p className="font-semibold text-[var(--text)]">{formatDate(item.date)}</p>
              <p className="mt-1 text-sm text-slate-600">
                Score: {item.score}/{item.totalQuestions} | Percentage: {item.percentage}%
              </p>
            </div>
          ))}
          {!lastFive.length && <p className="text-sm text-slate-500">No attempts yet.</p>}
        </div>
      </section>

      <section className="rounded-3xl bg-[var(--card)] p-6 shadow-panel">
        <h2 className="mb-4 text-2xl font-semibold text-[var(--text)]">All Attempts</h2>
        <div className="grid gap-3">
          {history.map((item) => (
            <article key={item.id} className="rounded-2xl border border-[var(--border)] bg-slate-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-[var(--text)]">{formatDate(item.date)}</p>
                  <p className="text-sm text-slate-600">{item.totalQuestions} questions</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[var(--text)]">
                    {item.score}/{item.totalQuestions}
                  </p>
                  <p className="text-sm text-slate-600">{item.percentage}%</p>
                </div>
              </div>
            </article>
          ))}
          {!history.length && <p className="text-sm text-slate-500">Complete a test to start building history.</p>}
        </div>
      </section>
    </div>
  );
}
