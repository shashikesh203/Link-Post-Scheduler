
export type PostStatus =
  | "scheduled"
  | "processing"
  | "published"
  | "failed";

export interface Post {
  id: number;
  content: string;
  status: PostStatus;
  scheduledAt: string;
  createdAt: string;
  error?: string;
}

export const dummyPosts: Post[] = [
  {
    id: 1,
    content:
      "Excited to share my latest project built using React, Node.js and MongoDB. Building scalable applications is always a great learning experience!",
    status: "published",
    scheduledAt: "Dec 09, 2026 · 10:00 AM",
    createdAt: "Dec 08, 2026",
  },
  {
    id: 2,
    content:
      "Exploring the world of Artificial Intelligence and building practical AI-powered applications using LangChain and RAG.",
    status: "scheduled",
    scheduledAt: "Dec 11, 2026 · 09:30 AM",
    createdAt: "Dec 09, 2026",
  },
  {
    id: 3,
    content:
      "Consistency is the key to learning software development. Keep building, keep learning and keep improving!",
    status: "processing",
    scheduledAt: "Dec 10, 2026 · 11:00 AM",
    createdAt: "Dec 09, 2026",
  },
  {
    id: 4,
    content:
      "Sharing my thoughts about modern web development and the future of full-stack engineering.",
    status: "failed",
    scheduledAt: "Dec 08, 2026 · 02:00 PM",
    createdAt: "Dec 07, 2026",
    error: "LinkedIn access token expired.",
  },
  {
    id: 5,
    content:
      "Started working on a new full-stack application with React, TypeScript and Express!",
    status: "scheduled",
    scheduledAt: "Dec 12, 2026 · 05:00 PM",
    createdAt: "Dec 10, 2026",
  },
  {
    id: 6,
    content:
      "A great developer never stops learning. Today I explored background jobs with BullMQ and Redis.",
    status: "published",
    scheduledAt: "Dec 07, 2026 · 09:00 AM",
    createdAt: "Dec 06, 2026",
  },
];
