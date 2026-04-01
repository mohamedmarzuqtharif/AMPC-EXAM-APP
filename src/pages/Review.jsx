import { ReviewList } from "../components/ReviewList";
import { useExam } from "../context/ExamContext";

export function Review() {
  const { lastResult } = useExam();

  return (
    <div className="grid gap-4">
      <section className="rounded-[28px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <h1 className="text-3xl font-semibold">Review Mode</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Inspect every question, compare your response, and revise explanations topic by topic.
        </p>
      </section>
      <ReviewList result={lastResult} />
    </div>
  );
}
