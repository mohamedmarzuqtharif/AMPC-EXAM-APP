export function SectionTabs({ subjects, activeSubject, onChange, sectionCounts = {} }) {
  return (
    <div className="flex flex-wrap gap-2">
      {subjects.map((subject) => (
        <button
          key={subject}
          type="button"
          onClick={() => onChange(subject)}
          className={`rounded-full px-4 py-2 text-sm font-medium capitalize ${
            activeSubject === subject
              ? "bg-brand-600 text-white"
              : "bg-white text-slate-700 shadow-panel dark:bg-white/5 dark:text-slate-300"
          }`}
        >
          {subject} ({sectionCounts[subject] || 0})
        </button>
      ))}
    </div>
  );
}
