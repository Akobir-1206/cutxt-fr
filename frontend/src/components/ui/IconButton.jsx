// src/components/ui/IconButton.jsx
export function IconButton({ className = "", children, ...props }) {
  return (
    <button
      type="button"
      className={
        "inline-flex items-center justify-center rounded-xl px-2.5 py-2 " +
        "bg-slate-800/80 hover:bg-slate-700 text-slate-100 " +
        "transition-all hover:scale-105 border border-slate-700 " +
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
