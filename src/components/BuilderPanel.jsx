import { useNavigate } from "react-router-dom";
import { useExam } from "../context/ExamContext";

function SliderField({ label, value, max, onChange }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-medium">{label}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm dark:bg-white/10">{value}</span>
      </div>
      <input
        type="range"
        min="0"
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-brand-500"
      />
    </div>
  );
}

export function BuilderPanel() {
  const navigate = useNavigate();
  const { SUBJECTS, builder, setBuilder, applyMode, totalQuestions, startExam, loading, distributeQuestions } = useExam();
  const allocatedTotal = SUBJECTS.reduce((sum, subject) => sum + Number(builder.subjects?.[subject.key] || 0), 0);
  const remaining = Number(builder.totalQuestions || 0) - allocatedTotal;

  async function handleLaunch() {
    const exam = await startExam(builder);
    if (exam?.questions?.length) {
      navigate("/test");
    }
  }

  function updateSubjectCount(subjectKey, value) {
    setBuilder((current) => ({
      ...current,
      mode: "custom",
      subjects: {
        ...current.subjects,
        [subjectKey]: value
      }
    }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-[28px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Custom Test Builder</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Set your own section mix, control difficulty, and build up to 200 smartly rotated questions.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["easy", "medium", "hard", "mixed", "custom"].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => applyMode(mode)}
                className={`rounded-full px-4 py-2 text-sm font-medium capitalize ${
                  builder.mode === mode
                    ? "bg-brand-600 text-white"
                    : "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/30">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-medium">Total Questions</span>
            <span className="rounded-full bg-white px-3 py-1 text-sm dark:bg-white/10">{builder.totalQuestions}</span>
          </div>
          <input
            type="range"
            min="20"
            max="200"
            step="10"
            value={builder.totalQuestions}
            onChange={(event) => {
              const nextTotal = Number(event.target.value);
              setBuilder((current) => ({
                ...current,
                mode: "custom",
                totalQuestions: nextTotal,
                subjects: distributeQuestions(nextTotal)
              }));
            }}
            className="w-full accent-brand-500"
          />
          <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>20</span>
            <span>100</span>
            <span>200</span>
          </div>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          {SUBJECTS.map((subject) => (
            <SliderField
              key={subject.key}
              label={subject.label}
              value={builder.subjects?.[subject.key] || 0}
              max={subject.max}
              onChange={(value) => updateSubjectCount(subject.key, value)}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-100 p-4 dark:bg-slate-950/40">
          <div className="grid gap-1">
            <span className="text-sm text-slate-500 dark:text-slate-400">Difficulty</span>
            <select
              value={builder.difficulty}
              onChange={(event) =>
                setBuilder((current) => ({
                  ...current,
                  difficulty: event.target.value,
                  mode: "custom"
                }))
              }
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 dark:border-white/10 dark:bg-white/5"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500 dark:text-slate-400">Total Questions</p>
            <p className="text-3xl font-semibold">{totalQuestions}</p>
            <p className={`text-sm ${remaining === 0 ? "text-emerald-500" : "text-amber-500"}`}>
              {remaining === 0 ? "Distribution locked in" : `${remaining} question(s) left to allocate`}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Suggested Time: {Math.max(15, Math.ceil(builder.totalQuestions * 1.2))} mins
            </p>
          </div>
          <button
            type="button"
            disabled={!totalQuestions || loading || remaining !== 0 || builder.totalQuestions !== totalQuestions}
            onClick={handleLaunch}
            className="rounded-2xl bg-brand-600 px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Building Test..." : "Start Test"}
          </button>
        </div>
      </section>
      <section className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-panel">
        <p className="mb-3 text-sm uppercase tracking-[0.25em] text-brand-600">Smart Rotation</p>
        <h3 className="mb-6 text-2xl font-semibold text-[var(--text)]">Exam engine prioritizes what matters most.</h3>
        <div className="grid gap-4">
          {[
            ["Priority 1", "Previously wrong questions come first so revision stays targeted."],
            ["Priority 2", "Unseen questions are filled next to keep practice fresh."],
            ["Priority 3", "Seen questions are randomized to round out the paper."]
          ].map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-[var(--border)] bg-slate-50 p-4">
              <p className="font-semibold text-[var(--text)]">{title}</p>
              <p className="mt-1 text-sm text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
