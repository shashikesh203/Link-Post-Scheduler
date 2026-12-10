
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  CircleX,
  LoaderCircle,
  MoreHorizontal,
} from "lucide-react";

import type { Post } from "../../data/dummyposts";

interface PostCardProps {
  post: Post;
}

const statusConfig = {
  scheduled: {
    label: "Scheduled",
    className: "bg-blue-50 text-blue-700",
    icon: CalendarDays,
  },
  processing: {
    label: "Processing",
    className: "bg-amber-50 text-amber-700",
    icon: LoaderCircle,
  },
  published: {
    label: "Published",
    className: "bg-green-50 text-green-700",
    icon: CheckCircle2,
  },
  failed: {
    label: "Failed",
    className: "bg-red-50 text-red-700",
    icon: CircleX,
  },
};

export default function PostCard({ post }: PostCardProps) {
  const config = statusConfig[post.status];
  const Icon = config.icon;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md">

      <div className="flex items-center justify-between">
        <div
          className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${config.className}`}
        >
          <Icon size={14} />
          {config.label}
        </div>

        <button className="text-slate-400 hover:text-slate-700">
          <MoreHorizontal size={21} />
        </button>
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-700">
        {post.content}
      </p>

      {post.error && (
        <div className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-600">
          <strong>Publishing error:</strong> {post.error}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <CalendarDays size={15} />
          {post.scheduledAt}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Clock3 size={14} />
          Created {post.createdAt}
        </div>
      </div>
    </div>
  );
}
