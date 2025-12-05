// src/components/dashboard/QuickActionButton.jsx
export default function QuickActionButton({
  icon,
  label,
  variant = "primary",
  onClick,
}) {
  const base =
    "inline-flex items-center gap-2 px-4 md:px-5 py-2.5 md:py-3 rounded-full text-xs md:text-sm font-semibold transition-all";

  const styles =
    variant === "primary"
      ? "   from-indigo-500 via-purple-500 to-pink-500 text-white shadow-md hover:brightness-110"
      : "bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700";

  return (
    <button type="button" onClick={onClick} className={`${base} ${styles}`}>
      {icon && <span className="text-xs md:text-sm">{icon}</span>}
      <span>{label}</span>
    </button>
  );
}
