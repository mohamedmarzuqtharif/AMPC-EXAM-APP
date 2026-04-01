function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function Timer({ seconds }) {
  return (
    <div className="rounded-2xl border border-brand-300 bg-brand-50 px-4 py-3 text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-200">
      <p className="text-xs uppercase tracking-[0.25em]">Time Left</p>
      <p className="mt-1 text-2xl font-semibold">{formatTime(seconds)}</p>
    </div>
  );
}
