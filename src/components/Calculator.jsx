import { useState } from "react";

const keys = [
  "7",
  "8",
  "9",
  "/",
  "sin(",
  "4",
  "5",
  "6",
  "*",
  "cos(",
  "1",
  "2",
  "3",
  "-",
  "tan(",
  "0",
  ".",
  "(",
  ")",
  "+",
  "log(",
  "sqrt(",
  "^",
  "pi",
  "e"
];

export function Calculator() {
  const [open, setOpen] = useState(false);
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  async function handleCalculate() {
    try {
      const { evaluate } = await import("mathjs");
      setResult(String(evaluate(expression)));
    } catch {
      setResult("Error");
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-30">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="rounded-full bg-brand-600 px-5 py-3 font-semibold text-white shadow-panel"
      >
        Calculator
      </button>
      {open && (
        <div className="mt-3 w-[320px] rounded-[28px] bg-white p-4 shadow-panel dark:bg-exam-panel">
          <input
            value={expression}
            onChange={(event) => setExpression(event.target.value)}
            placeholder="Type expression"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-slate-950/50"
          />
          <div className="mt-3 rounded-2xl bg-slate-100 px-4 py-3 text-right text-lg font-semibold dark:bg-slate-950/40">
            {result || "0"}
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {keys.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setExpression((current) => current + key)}
                className="rounded-xl bg-slate-100 px-3 py-2 text-sm dark:bg-white/10"
              >
                {key}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={handleCalculate}
              className="flex-1 rounded-xl bg-brand-600 px-4 py-3 text-white"
            >
              =
            </button>
            <button
              type="button"
              onClick={() => {
                setExpression("");
                setResult("");
              }}
              className="rounded-xl bg-slate-200 px-4 py-3 dark:bg-white/10"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
