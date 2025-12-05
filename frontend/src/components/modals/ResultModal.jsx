// src/components/modals/ResultModal.jsx
import Modal from "../ui/Modal";

export default function ResultModal({ open, onClose, result }) {
  if (!open || !result) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Результат классификации"
      gradientFrom="from-cyan-400"
      gradientTo="to-purple-400"
      maxWidth="max-w-2xl"
    >
      <div className="text-center mb-8">
        <p className="text-sm md:text-base text-slate-300">
          Предсказанная категория
        </p>
        <p className="text-3xl md:text-4xl font-black mt-3    from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          {result.predicted_category}
        </p>
        <p className="text-sm md:text-base text-slate-300 mt-3">
          Доверие:{" "}
          <strong>{(result.confidence * 100).toFixed(2)}%</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(result.all_scores).map(([cat, score]) => (
          <div
            key={cat}
            className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center"
          >
            <p className="text-sm font-semibold text-slate-200">{cat}</p>
            <p className="text-2xl font-bold text-slate-50 mt-1">
              {(score * 100).toFixed(1)}%
            </p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="mt-8 w-full py-3 rounded-xl   from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold text-sm hover:brightness-110"
      >
        Закрыть
      </button>
    </Modal>
  );
}
