// src/components/ui/GlassCard.jsx
export function GlassCard({ children, className = "" }) {
  return (
    <div
      className={
        "glass card-hover p-8 rounded-3xl border border-white/10 shadow-xl " +
        className
      }
    >
      {children}
    </div>
  );
}
