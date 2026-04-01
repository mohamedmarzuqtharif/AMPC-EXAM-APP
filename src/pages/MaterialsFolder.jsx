import { Link, useParams } from "react-router-dom";
import { MaterialCard } from "../components/MaterialCard";
import { STUDY_MATERIALS } from "../data/config";

export function MaterialsFolder() {
  const { subject } = useParams();
  const folder = STUDY_MATERIALS.find((item) => item.key === subject);

  if (!folder) {
    return (
      <div className="rounded-[28px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <p>Material folder not found.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-[32px] bg-white p-6 shadow-panel dark:bg-exam-panel">
        <Link to="/materials" className="text-sm font-semibold text-brand-600">
          Back to folders
        </Link>
        <h1 className="mt-3 text-3xl font-semibold">{folder.label}</h1>
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        {folder.files.map((file) => (
          <MaterialCard key={file.id} file={{ ...file, subject: folder.label }} />
        ))}
      </section>
    </div>
  );
}
