import { useExam } from "../context/ExamContext";

export function StatsOverview() {
  const { performance, analysis, history } = useExam();
  const weakTopicHighlights = analysis?.weakTopicHighlights || performance.weakTopicHighlights || [];

  const cards = [
    { label: "Tests Taken", value: performance.totalTestsTaken },
    { label: "Best Score", value: `${performance.bestScore}%` },
    { label: "Average Score", value: `${performance.averageScore || 0}%` },
    { label: "Seen Questions", value: history.seen.length },
    { label: "Wrong Queue", value: history.wrong.length }
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <article
            key={card.label}
            className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-panel dark:border-white/10 dark:bg-white/5"
          >
            <p className="text-sm text-slate-500 dark:text-slate-400">{card.label}</p>
            <p className="mt-2 text-3xl font-semibold">{card.value}</p>
          </article>
        ))}
      </section>
      <section className="rounded-[24px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Weak Topic Radar</h3>
          <span className="text-sm text-slate-500 dark:text-slate-400">Top recurring misses</span>
        </div>
        <div className="grid gap-3">
          {weakTopicHighlights.slice(0, 5).map((item) => (
            <div key={item.topic} className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-950/40">
              <p className="font-medium capitalize">{item.topic}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Wrong: {item.wrongCount} | Accuracy: {item.accuracy}%
              </p>
            </div>
          ))}
          {!weakTopicHighlights.length && (
            <p className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
              Finish a test to unlock topic-level analysis.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
