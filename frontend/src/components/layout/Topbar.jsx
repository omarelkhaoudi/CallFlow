import { Bell, LogOut, Menu, Search } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useUiStore } from "../../store/uiStore";

export function Topbar() {
  const { user, logout } = useAuthStore();
  const { setCommandOpen } = useUiStore();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ink/70 px-4 py-4 backdrop-blur-2xl md:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button className="rounded-xl border border-white/5 bg-white/5 p-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors lg:hidden" aria-label="Open menu">
            <Menu size={18} />
          </button>
          <div 
            onClick={() => setCommandOpen(true)}
            className="hidden cursor-pointer items-center gap-2.5 rounded-2xl border border-white/5 bg-white/5 px-4 py-2.5 transition-colors hover:border-teal-500/50 hover:bg-white/10 md:flex"
          >
            <Search size={18} className="text-white/40" />
            <div className="w-80 text-sm font-medium text-white/30">Search leads, agents, or calls...</div>
            <kbd className="hidden rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/40 xl:block">⌘K</kbd>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/5 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white" aria-label="Notifications">
            <Bell size={18} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.8)]" />
          </button>
          <div className="hidden text-right sm:block">
            <p className="text-sm font-bold text-white">{user?.name || "Demo Admin"}</p>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/40">{user?.role || "ADMIN"}</p>
          </div>
          <button onClick={logout} className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/5 bg-white/5 text-white/70 transition-colors hover:bg-red-500/20 hover:text-red-400" aria-label="Logout">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
