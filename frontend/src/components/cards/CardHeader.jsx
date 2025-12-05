// src/components/cards/CardHeader.jsx
import { IconButton } from "../ui/IconButton";

export function CardHeader({
  icon,
  iconBg,
  iconColor,
  title,
  subtitle,
  onAdd,
  addBg,
}) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-5">
        <div className={`p-4 rounded-2xl ${iconBg}`}>
          {icon && <span className={iconColor}>{icon}</span>}
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold    from-white/90 to-white/70 bg-clip-text text-transparent">
            {title}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">{subtitle}</p>
        </div>
      </div>
      {onAdd && (
        <IconButton
          onClick={onAdd}
          className={`${addBg ?? "bg-white/5 hover:bg-white/10"} shadow-md`}
        >
          +
        </IconButton>
      )}
    </div>
  );
}
