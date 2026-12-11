
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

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

interface Post {
  id: number;
  content: string;
  status: "SCHEDULED" | "PUBLISHED" | "PROCESSING" | "FAILED";
  scheduled_at: string;
  linkedin_post_id: string | null;
  created_at: string;
  updated_at: string;
}

const Dashboard = () => {
  const navigate = useNavigate();

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPostForm, setShowPostForm] = useState(false);

  // Fetch posts directly from backend
  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/posts"
      );

      if (response.data.success) {
        setPosts(response.data.data);
      } else {
        setError(response.data.message || "Unable to fetch posts");
      }
    } catch (err) {
      console.error("Fetch posts error:", err);
      setError("Failed to fetch posts. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleLogout = () => {
    navigate("/");
  };

  const handleCreatePost = () => {
    setShowPostForm(true);
  };

  // Filter backend posts
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesTab =
        activeTab === "all" ||
        post.status.toLowerCase() === activeTab;

      const matchesSearch = post.content
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [posts, activeTab, search]);

  // Dynamic dashboard statistics
  const stats = [
    {
      label: "Total Posts",
      count: posts.length,
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Scheduled",
      count: posts.filter((p) => p.status === "SCHEDULED").length,
      icon: CalendarClock,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Processing",
      count: posts.filter((p) => p.status === "PROCESSING").length,
      icon: LoaderCircle,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Published",
      count: posts.filter((p) => p.status === "PUBLISHED").length,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Failed",
      count: posts.filter((p) => p.status === "FAILED").length,
      icon: CircleX,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FB]">

      {/* Sidebar */}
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

          {/* Statistics */}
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

          {/* Posts Header */}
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

          {/* Backend Posts */}
          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <LoaderCircle
                className="animate-spin text-blue-600"
                size={35}
              />
            </div>
          ) : error ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl bg-white">
              <p className="text-red-500">{error}</p>

              <button
                onClick={fetchPosts}
                className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white"
              >
                Retry
              </button>
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={{
                    ...post,
                    status: post.status.toLowerCase(),
                  }}
                />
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

            <button
              type="button"
              onClick={() => setShowPostForm(false)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-red-50 hover:text-red-600"
              aria-label="Close popup"
            >
              <X size={20} />
            </button>

            <PublishPostForm
              onSuccess={() => {
                setShowPostForm(false);
                fetchPosts();
              }}
              onCancel={() => setShowPostForm(false)}
            />

          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
