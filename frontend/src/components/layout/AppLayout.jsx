import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { CommandPalette } from "../ui/CommandPalette";

export function AppLayout() {
  return (
    <div className="app-bg flex min-h-screen bg-ink text-white relative">
      <CommandPalette />
      <Sidebar />
      <main className="min-w-0 flex-1 flex flex-col h-screen overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        <Topbar />
        <div className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
