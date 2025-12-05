// src/components/ui/Toast.jsx
export default function Toast({ open, message, type = "success" }) {
  if (!open) return null;

  const colors = {
    success: "from-emerald-500 to-cyan-500",
    error: "from-red-500 to-pink-500",
    info: "from-sky-500 to-indigo-500",
  };

  const gradient = colors[type] ?? colors.success;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="rounded-2xl px-6 py-3 shadow-2xl bg-slate-950/90 border border-slate-700">
        <div className={`bg-linear-to-r ${gradient} bg-clip-text text-transparent`}>
          <p className="font-semibold text-center text-sm">{message}</p>
        </div>
      </div>
    </div>
  );
}
