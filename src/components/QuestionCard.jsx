export function QuestionCard({ question, currentIndex, totalQuestions, answer, onAnswer }) {
  if (!question) {
    return null;
  }

  return (
    <div className="rounded-[28px] bg-white p-6 shadow-panel dark:bg-exam-panel">
      <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-white/10">
          Q {currentIndex + 1} / {totalQuestions}
        </span>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700 dark:bg-brand-500/10 dark:text-brand-200">
          {question.subject}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-white/10">{question.topic}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 capitalize dark:bg-white/10">{question.difficulty}</span>
      </div>

      <h2 className="text-xl font-semibold leading-relaxed">{question.question}</h2>

      <div className="mt-6 grid gap-3">
        {question.options.map((option) => {
          const selected = answer === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onAnswer(option)}
              className={`rounded-2xl border px-4 py-4 text-left transition ${
                selected
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-100"
                  : "border-slate-200 bg-white hover:border-brand-300 dark:border-white/10 dark:bg-white/5 dark:hover:border-brand-500/40"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
