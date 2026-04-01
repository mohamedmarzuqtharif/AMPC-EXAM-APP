import { BuilderPanel } from "../components/BuilderPanel";
import { StatsOverview } from "../components/StatsOverview";
import { Link } from "react-router-dom";
import { FolderCard } from "../components/FolderCard";
import { STUDY_MATERIALS } from "../data/config";

export function Home() {
  return (
    <div className="grid gap-6">
      <section className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-brand-600">AMPC Pro Workspace</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-[var(--text)]">
          Practice full-length aptitude and PCM tests with smart rotation, instant analysis, and review mode.
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          AMPC Pro combines NPTEL-style navigation, JSON question banks, local history tracking, and backend
          analytics into one focused exam workflow.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/history" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white">
            View History
          </Link>
          <Link to="/materials" className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--text)]">
            Open Materials
          </Link>
        </div>
      </section>
      <StatsOverview />
      <BuilderPanel />
      <section className="rounded-[32px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-brand-500">Study Materials</p>
            <h2 className="mt-2 text-3xl font-semibold">Browse subject folders</h2>
          </div>
          <Link to="/materials" className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
            Open Library
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {STUDY_MATERIALS.map((folder) => (
            <FolderCard key={folder.key} folder={folder} />
          ))}
        </div>
      </section>
    </div>
  );
}
