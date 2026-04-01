import { STUDY_MATERIALS } from "../data/config";
import { FolderCard } from "../components/FolderCard";

export function MaterialsHome() {
  return (
    <div className="grid gap-6">
      <section className="rounded-[32px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <p className="text-sm uppercase tracking-[0.25em] text-brand-500">Study Materials</p>
        <h1 className="mt-2 text-3xl font-semibold">Choose a subject folder</h1>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {STUDY_MATERIALS.map((folder) => (
          <FolderCard key={folder.key} folder={folder} />
        ))}
      </section>
    </div>
  );
}
