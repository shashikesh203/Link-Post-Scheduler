
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  CalendarClock,
  CheckCircle2,
  LoaderCircle,
  CircleX,
  Search,
  X,
} from "lucide-react";

import Sidebar, { type TabType } from "../components/dashboard/Sidebar";
import PublishPostForm from "../components/post/PostForm";
import PostCard from "../components/dashboard/PostCard";
import DashboardHeader from "../components/dashboard/DashboardHeader";

import { dummyPosts } from "../data/dummyposts";

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPostForm, setShowPostForm] = useState(false);

  const handleLogout = () => {
    navigate("/");
  };

  const handleCreatePost = () => {
    setShowPostForm(true);
  };

  const filteredPosts = useMemo(() => {
    return dummyPosts.filter((post) => {
      const matchesTab =
        activeTab === "all" || post.status === activeTab;

      const matchesSearch = post.content
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  const stats = [
    {
      label: "Total Posts",
      count: dummyPosts.length,
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Scheduled",
      count: dummyPosts.filter(p => p.status === "scheduled").length,
      icon: CalendarClock,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Processing",
      count: dummyPosts.filter(p => p.status === "processing").length,
      icon: LoaderCircle,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Published",
      count: dummyPosts.filter(p => p.status === "published").length,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Failed",
      count: dummyPosts.filter(p => p.status === "failed").length,
      icon: CircleX,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FB]">

      {/* Fixed Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content */}
      <main className="min-h-screen lg:ml-[260px]">

        <DashboardHeader
          activeTab={activeTab}
          onCreatePost={handleCreatePost}
          onMenuClick={() => setMobileOpen(true)}
        />

        <div className="p-5 sm:p-8">

          {/* Stats */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">
                      {stat.label}
                    </p>

                    <div className={`rounded-xl p-2.5 ${stat.bg} ${stat.color}`}>
                      <Icon size={19} />
                    </div>
                  </div>

                  <h2 className="mt-3 text-3xl font-bold text-slate-800">
                    {stat.count}
                  </h2>
                </div>
              );
            })}
          </div>

          {/* Post List Header */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {activeTab === "all"
                  ? "All Your Posts"
                  : `${activeTab.charAt(0).toUpperCase()}${activeTab.slice(1)} Posts`}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {filteredPosts.length} posts found
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your posts..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center">
              <div className="rounded-2xl bg-slate-100 p-4">
                <FileText size={30} className="text-slate-400" />
              </div>

              <h3 className="mt-4 text-lg font-semibold text-slate-800">
                No posts found
              </h3>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                There are no posts in this section matching your search.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveTab("all");
                }}
                className="mt-5 text-sm font-semibold text-[#0A66C2] hover:underline"
              >
                View all posts
              </button>
            </div>
          )}

        </div>
      </main>

      {/* Create Post Popup */}
      {showPostForm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowPostForm(false);
            }
          }}
        >
          <div className="relative max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowPostForm(false)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-red-50 hover:text-red-600 cursor-pointer"
              aria-label="Close popup"
            >
              <X size={20} />
            </button>

            {/* Post Form */}
            <PublishPostForm
              onSuccess={() => setShowPostForm(false)}
              onCancel={() => setShowPostForm(false)}
            />

          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
