// src/components/ui/SectionHeader.jsx
export default function SectionHeader({ icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      {icon && (
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-orange-500/15 text-orange-400">
          {icon}
        </span>
      )}
      <div>
        <h2 className="font-semibold text-slate-50 text-base md:text-lg">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs md:text-sm text-slate-400">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
