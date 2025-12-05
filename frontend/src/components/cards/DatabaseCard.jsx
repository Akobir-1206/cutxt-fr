// src/components/cards/DatabaseCard.jsx
import { Storage, Download, Delete } from "@mui/icons-material";
import Spinner from "../ui/Spinner";
import { IconButton } from "../ui/IconButton";

export default function DatabaseCard({
  databases,
  loading,
  onCreate,
  onDownload,
  onDelete,
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-50 flex items-center gap-2">
          <Storage className="text-indigo-400" fontSize="small" />
          Базы данных
        </h1>
        <button
          type="button"
          onClick={onCreate}
          className="px-4 py-2 rounded-lg text-xs font-semibold    from-indigo-500 to-purple-500 text-white hover:brightness-110"
        >
          Создать
        </button>
      </div>

      <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 max-h-[460px] overflow-y-auto">
        {loading ? (
          <Spinner />
        ) : databases.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-6">
            Нет баз данных
          </p>
        ) : (
          <div className="space-y-3">
            {databases.map((db) => (
              <div
                key={db.id}
                className="flex items-center justify-between px-3 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-sm"
              >
                <span className="text-slate-50 truncate mr-4">{db.name}</span>
                <div className="flex gap-2">
                  <IconButton
                    onClick={() => onDownload(db.id, db.name)}
                    className="text-emerald-300"
                  >
                    <Download fontSize="small" />
                  </IconButton>
                  <IconButton
                    onClick={() => onDelete(db.id)}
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
