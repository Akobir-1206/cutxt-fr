// src/components/cards/DocumentCard.jsx
import { Description, Download, Delete } from "@mui/icons-material";
import Spinner from "../ui/Spinner";
import { IconButton } from "../ui/IconButton";

export default function DocumentCard({
  documents,
  loading,
  onCreate,
  onDownload,
  onDelete,
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-50 flex items-center gap-2">
          <Description className="text-cyan-400" fontSize="small" />
          Документы
        </h1>
        <button
          type="button"
          onClick={onCreate}
          className="px-4 py-2 rounded-lg text-xs font-semibold    from-indigo-500 to-purple-500 text-white hover:brightness-110"
        >
          Добавить
        </button>
      </div>

      <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 max-h-[460px] overflow-y-auto">
        {loading ? (
          <Spinner />
        ) : documents.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-6">
            Нет документов
          </p>
        ) : (
          <div className="space-y-3">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between px-3 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-sm"
              >
                <span className="text-slate-50 truncate mr-4">{doc.name}</span>
                <div className="flex gap-2">
                  <IconButton
                    onClick={() => onDownload(doc.id, doc.name)}
                    className="text-emerald-300"
                  >
                    <Download fontSize="small" />
                  </IconButton>
                  <IconButton
                    onClick={() => onDelete(doc.id)}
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
