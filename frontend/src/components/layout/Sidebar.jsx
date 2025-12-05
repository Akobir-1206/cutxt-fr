// src/components/layout/Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
  Dashboard,
  Storage,
  Description,
  Schema,
  Assessment,
} from "@mui/icons-material";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: Dashboard, to: "/" },
  { id: "databases", label: "Базы данных", icon: Storage, to: "/databases" },
  { id: "documents", label: "Документы", icon: Description, to: "/documents" },
  {
    id: "classifications",
    label: "Классификация",
    icon: Schema,
    to: "/classifications",
  },
  { id: "results", label: "Результаты", icon: Assessment, to: "/results" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 border-r border-slate-800 flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl  from-purple-500 to-cyan-400 flex items-center justify-center text-white font-bold text-xl">
            N
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-slate-50 text-sm">
              NLP Classifier
            </span>
            <span className="text-xs text-slate-400">App</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                "w-full flex items-center gap-3 px-6 py-2.5 text-sm transition-colors " +
                (isActive
                  ? "bg-slate-900 text-indigo-300 border-l-4 border-indigo-500"
                  : "text-slate-400 hover:bg-slate-900/60")
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    fontSize="small"
                    className={
                      isActive ? "text-indigo-400" : "text-slate-500"
                    }
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
