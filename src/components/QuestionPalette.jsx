const styles = {
  answered: "bg-green-500 text-white",
  "answered-review": "bg-emerald-700 text-white",
  review: "bg-amber-500 text-white",
  visited: "bg-orange-400 text-white",
  "not-visited": "bg-slate-300 text-slate-700 dark:bg-white/10 dark:text-slate-300"
};

export function QuestionPalette({ questions, currentIndex, getStatus, onJump }) {
  return (
    <aside className="rounded-[28px] bg-white p-5 shadow-panel dark:bg-exam-panel">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">Question Palette</h3>
        <span className="text-sm text-slate-500 dark:text-slate-400">{questions.length} total</span>
      </div>
      <div className="grid grid-cols-5 gap-3">
        {questions.map((question, index) => (
          <button
            key={question.id}
            type="button"
            onClick={() => onJump(index)}
            className={`h-11 rounded-xl text-sm font-semibold transition ${
              styles[getStatus(question.id)]
            } ${currentIndex === index ? "ring-2 ring-brand-500 ring-offset-2 dark:ring-offset-exam-panel" : ""}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-2 text-xs text-slate-500 dark:text-slate-400">
        <p>Green: answered</p>
        <p>Orange: skipped or review</p>
        <p>Grey: not visited</p>
      </div>
    </aside>
  );
}
