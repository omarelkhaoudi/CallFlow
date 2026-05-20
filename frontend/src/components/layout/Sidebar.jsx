import { BarChart3, Bell, BookOpen, Columns3, Gauge, HandCoins, Settings, Users, Workflow } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  ["Dashboard", "/", Gauge],
  ["Leads", "/leads", Workflow],
  ["Pipeline", "/pipeline", Columns3],
  ["Agents", "/agents", Users],
  ["Analytics", "/analytics", BarChart3],
  ["Commissions", "/commissions", HandCoins],
  ["Scripts", "/scripts", BookOpen],
  ["Notifications", "/notifications", Bell],
  ["Settings", "/settings", Settings]
];

export function Sidebar() {
  return (
    <aside className="hidden h-screen w-72 shrink-0 border-r border-line bg-panel/40 p-6 backdrop-blur-2xl lg:flex lg:flex-col">
      <div className="mb-10 flex items-center gap-4">
        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 shadow-[0_0_20px_rgba(45,212,191,0.4)]">
          <span className="font-black tracking-tighter text-white">CF</span>
          <div className="absolute inset-0 rounded-xl ring-1 ring-white/20"></div>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">CallFlow</h1>
          <p className="text-xs font-medium uppercase tracking-widest text-teal-400/80">CRM Platform</p>
        </div>
      </div>
      
      <nav className="flex-1 space-y-1.5 overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        {items.map(([label, path, Icon]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `group flex items-center gap-3.5 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-300 ${
                isActive 
                  ? "bg-gradient-to-r from-teal-500/20 to-transparent text-teal-300 before:absolute before:left-0 before:h-8 before:w-1 before:rounded-r-md before:bg-teal-400" 
                  : "text-white/50 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon size={18} className="transition-transform group-hover:scale-110" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent p-4 border border-white/5">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-300 font-bold">JD</div>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-semibold text-white">John Doe</p>
            <p className="truncate text-xs text-white/40">Workspace Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
