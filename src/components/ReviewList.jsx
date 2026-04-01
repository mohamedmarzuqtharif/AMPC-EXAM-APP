export function ReviewList({ result }) {
  if (!result?.questions?.length) {
    return (
      <div className="rounded-[28px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <p className="text-slate-500 dark:text-slate-400">No completed test found yet.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {result.questions.map((question, index) => {
        const userAnswer = result.answers?.[question.id] || "Not answered";
        const correct = userAnswer === question.correctAnswer;

        return (
          <article key={question.id} className="rounded-[24px] bg-white p-6 shadow-panel dark:bg-exam-panel">
            <div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-white/10">Q {index + 1}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 capitalize dark:bg-white/10">{question.subject}</span>
              <span className={`rounded-full px-3 py-1 ${correct ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>
                {correct ? "Correct" : "Incorrect"}
              </span>
            </div>
            <h3 className="text-lg font-semibold">{question.question}</h3>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Your answer: {userAnswer}</p>
            <p className="mt-1 text-sm font-medium text-green-600 dark:text-green-400">
              Correct answer: {question.correctAnswer}
            </p>
            <p className="mt-3 rounded-2xl bg-slate-100 p-4 text-sm dark:bg-slate-950/40">{question.explanation}</p>
          </article>
        );
      })}
    </div>
  );
}
