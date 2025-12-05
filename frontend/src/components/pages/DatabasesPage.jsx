// src/components/pages/DatabasesPage.jsx
import DatabaseCard from "../cards/DatabaseCard";

export default function DatabasesPage({
  databases,
  loading,
  onCreate,
  onDownload,
  onDelete,
}) {
  return (
    <div className="flex-1 from-slate-950 via-slate-900 to-indigo-950">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-8">
        <DatabaseCard
          databases={databases}
          loading={loading}
          onCreate={onCreate}
          onDownload={onDownload}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}
