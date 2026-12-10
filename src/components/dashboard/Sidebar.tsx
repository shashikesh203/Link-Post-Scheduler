
import {
  LayoutList,
  CalendarClock,
  LoaderCircle,
  CheckCircle2,
  CircleX,
  LogOut,
  X,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";

export type TabType =
  | "all"
  | "scheduled"
  | "processing"
  | "published"
  | "failed";

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onLogout: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

const menuItems = [
  { id: "all", label: "All Posts", icon: LayoutList },
  { id: "scheduled", label: "Scheduled", icon: CalendarClock },
  { id: "processing", label: "Processing", icon: LoaderCircle },
  { id: "published", label: "Published", icon: CheckCircle2 },
  { id: "failed", label: "Failed", icon: CircleX },
] as const;

export default function Sidebar({
  activeTab,
  setActiveTab,
  onLogout,
  mobileOpen,
  setMobileOpen,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[260px]
        flex-col border-r border-slate-800 bg-[#101D32] text-white
        transition-transform duration-300
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A66C2]">
              <FaLinkedin size={23} />
            </div>

            <div>
              <h1 className="text-md font-bold tracking-wide">
                LinkedIn Scheduler
              </h1>
              <p className="text-xs text-slate-400">
                LinkedIn Scheduler
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-slate-400"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-4 pt-8">
          <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[2px] text-slate-500">
            Workspace
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                    active
                      ? "bg-[#0A66C2] text-white shadow-lg shadow-blue-950/30"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Logout */}
        <div className="mt-auto border-t border-white/10 p-4">
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
