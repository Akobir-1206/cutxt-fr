// src/components/cards/ClassificationCard.jsx
import { Schema, Visibility, Delete } from "@mui/icons-material";
import Spinner from "../ui/Spinner";
import { IconButton } from "../ui/IconButton";

export default function ClassificationCard({
  classifications,
  loading,
  onCreate,
  onView,
  onDelete,
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-50 flex items-center gap-2">
          <Schema className="text-pink-400" fontSize="small" />
          Классификация
        </h1>
        <button
          type="button"
          onClick={onCreate}
          className="px-4 py-2 rounded-lg text-xs font-semibold    from-indigo-500 to-purple-500 text-white hover:brightness-110"
        >
          Классифицировать
        </button>
      </div>

      <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 max-h-[460px] overflow-y-auto">
        {loading ? (
          <Spinner />
        ) : classifications.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-6">
            Нет результатов классификации
          </p>
        ) : (
          <div className="space-y-3">
            {classifications.map((c) => (
              <div
                key={c.classification_id}
                className="flex items-center justify-between px-3 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-sm"
              >
                <div className="mr-4">
                  <p className="font-semibold text-slate-50">
                    ID: {c.classification_id}
                  </p>
                  <p className="text-xs text-slate-400">
                    Doc {c.document_id} → DB {c.database_id}
                  </p>
                </div>
                <div className="flex gap-2">
                  <IconButton
                    onClick={() => onView(c.classification_id)}
                    className="text-cyan-300"
                  >
                    <Visibility fontSize="small" />
                  </IconButton>
                  <IconButton
                    onClick={() => onDelete(c.classification_id)}
                    className="text-red-300"
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
