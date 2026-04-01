export function MaterialCard({ file }) {
  const filename = file.file.split("/").pop();

  return (
    <article className="rounded-[24px] bg-white p-5 shadow-panel dark:bg-exam-panel">
      <p className="text-xs uppercase tracking-[0.25em] text-brand-500">{file.subject}</p>
      <h3 className="mt-3 text-lg font-semibold">{file.title}</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{filename}</p>
      <div className="mt-5 flex gap-3">
        <a
          href={file.file}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
        >
          View
        </a>
        <a
          href={file.file}
          download
          className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold dark:border-white/10"
        >
          Download
        </a>
      </div>
    </article>
  );
}
