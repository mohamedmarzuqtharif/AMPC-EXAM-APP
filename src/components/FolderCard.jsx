import { Link } from "react-router-dom";

export function FolderCard({ folder }) {
  return (
    <Link
      to={`/materials/${folder.key}`}
      className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-panel transition hover:-translate-y-1 dark:border-white/10 dark:bg-exam-panel"
    >
      <p className="text-4xl">📁</p>
      <h3 className="mt-4 text-2xl font-semibold">{folder.label}</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{folder.files.length} PDF files</p>
    </Link>
  );
}
