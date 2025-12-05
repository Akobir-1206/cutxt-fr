// src/components/dashboard/StatCard.jsx
export default function StatCard({ value, label, icon, accent }) {
  return (
    <div className="flex-1 min-w-[190px]">
      <div className="bg-slate-900/90 rounded-2xl shadow-md border border-slate-800 px-5 py-4 flex items-center justify-between">
        <div>
          <div className="text-xl md:text-2xl font-semibold text-slate-50">
            {value}
          </div>
          <div className="mt-1 text-xs md:text-sm text-slate-400">
            {label}
          </div>
        </div>
        <div
          className={
            "w-10 h-10 rounded-xl flex items-center justify-center text-white " +
            (accent ||
              " from-indigo-500 via-purple-500 to-pink-500")
          }
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
