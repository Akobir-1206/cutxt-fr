// src/components/ui/Modal.jsx
export default function Modal({
  open,
  onClose,
  title,
  gradientFrom = "from-purple-400",
  gradientTo = "to-pink-400",
  maxWidth = "max-w-md",
  children,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-40"
      onClick={onClose}
    >
      <div
        className={`bg-slate-950/95 border border-slate-800 rounded-3xl w-full ${maxWidth} px-6 py-7 md:px-8 md:py-8 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <h2
            className={`text-2xl md:text-3xl font-bold mb-6 text-center  ${gradientFrom} ${gradientTo} bg-clip-text text-transparent`}
          >
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>
  );
}
