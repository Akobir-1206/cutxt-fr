// src/components/ui/Buttons.jsx
export function PrimaryButton({ className = "", children, ...props }) {
  return (
    <button
      type="button"
      className={
        "w-full py-3 rounded-xl font-semibold text-sm " +
        " from-indigo-500 via-purple-500 to-pink-500 " +
        "text-white shadow-md hover:brightness-110 transition-all " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ className = "", children, ...props }) {
  return (
    <button
      type="button"
      className={
        "w-full py-3 rounded-xl font-semibold text-sm " +
        "bg-slate-800 text-slate-100 border border-slate-700 " +
        "hover:bg-slate-700 transition-all " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
