// src/components/ui/SectionCard.jsx
export default function SectionCard({ children, className = "" }) {
  return (
    <div
      className={
        "bg-slate-900/95 rounded-2xl shadow-lg border border-slate-800 px-5 py-5 md:px-7 md:py-6 " +
        className
      }
    >
      {children}
    </div>
  );
}
