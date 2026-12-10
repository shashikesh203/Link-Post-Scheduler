
import { Bell, Plus, Menu } from "lucide-react";

import type { TabType } from "./Sidebar";

interface DashboardHeaderProps {
  activeTab: TabType;
  onCreatePost: () => void;
  onMenuClick: () => void;
}

const titles: Record<TabType, string> = {
  all: "All Posts",
  scheduled: "Scheduled Posts",
  processing: "Processing Posts",
  published: "Published Posts",
  failed: "Failed Posts",
};

export default function DashboardHeader({
  activeTab,
  onCreatePost,
  onMenuClick,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
            {titles[activeTab]}
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Manage and track your LinkedIn content.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50">
          <Bell size={19} />
        </button>

        <button
          onClick={onCreatePost}
          className="flex items-center gap-2 rounded-xl bg-[#0A66C2] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#004182] cursor-pointer"
        >
          <Plus size={18} />
          Create Post
        </button>
      </div>
    </header>
  );
}
