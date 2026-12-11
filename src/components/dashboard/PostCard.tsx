
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  CircleX,
  LoaderCircle,
  MoreHorizontal,
} from "lucide-react";

import {
  format,
  isToday,
  isTomorrow,
  isValid,
  parseISO,
} from "date-fns";

import type { Post } from "../../data/types";

interface PostCardProps {
  post: Post;
}

const statusConfig = {
  SCHEDULED: {
    label: "Scheduled",
    className: "bg-blue-50 text-blue-700",
    icon: CalendarDays,
  },
  PROCESSING: {
    label: "Processing",
    className: "bg-amber-50 text-amber-700",
    icon: LoaderCircle,
  },
  PUBLISHED: {
    label: "Published",
    className: "bg-green-50 text-green-700",
    icon: CheckCircle2,
  },
  FAILED: {
    label: "Failed",
    className: "bg-red-50 text-red-700",
    icon: CircleX,
  },
};

const getStatusConfig = (status?: string) => {
  const normalizedStatus = status?.trim().toUpperCase();

  return (
    statusConfig[normalizedStatus as keyof typeof statusConfig] ?? {
      label: normalizedStatus || "Unknown",
      className: "bg-slate-100 text-slate-600",
      icon: Clock3,
    }
  );
};

const formatPostDate = (dateString?: string) => {
  if (!dateString) return "Not available";

  const date = parseISO(dateString);

  if (!isValid(date)) return "Invalid date";

  const istParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .split("-")
    .map(Number);

  const [year, month, day] = istParts;

  const istDate = new Date(year, month - 1, day);

  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  if (isToday(istDate)) {
    return `Today, ${time}`;
  }

  if (isTomorrow(istDate)) {
    return `Tomorrow, ${time}`;
  }

  return `${format(istDate, "dd MMM yyyy")}, ${time}`;
};

export default function PostCard({ post }: PostCardProps) {
  if (!post) return null;

  const config = getStatusConfig(post.status);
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
          {formatPostDate(post.scheduled_at)}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Clock3 size={14} />
          Created {formatPostDate(post.created_at)}
        </div>
      </div>
    </div>
  );
}
