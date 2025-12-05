// src/components/pages/ClassificationsPage.jsx
import ClassificationCard from "../cards/ClassificationCard";

export default function ClassificationsPage({
  classifications,
  loading,
  onCreate,
  onView,
  onDelete,
}) {
  return (
    <div className="flex-1 bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-8">
        <ClassificationCard
          classifications={classifications}
          loading={loading}
          onCreate={onCreate}
          onView={onView}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}
