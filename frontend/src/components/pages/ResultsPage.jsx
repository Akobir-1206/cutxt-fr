// src/components/pages/ResultsPage.jsx
// simple page that reuses ClassificationCard as “results list”
import ClassificationCard from "../cards/ClassificationCard";

export default function ResultsPage({
  classifications,
  loading,
  onView,
  onDelete,
}) {
  return (
    <div className="flex-1 bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-8">
        <ClassificationCard
          classifications={classifications}
          loading={loading}
          onCreate={null}
          onView={onView}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}
