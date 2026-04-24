import { Link } from "react-router-dom";
import { Clock, Tag } from "lucide-react";

export const POSTS = [
  {
    id: "1",
    title: "Getting Started with React 18",
    excerpt: "A comprehensive guide to React 18's new concurrent features, automatic batching, and Suspense improvements.",
    author: "Alex Johnson",
    avatar: "AJ",
    date: "Apr 10, 2026",
    readTime: "8 min",
    tags: ["React", "Frontend"],
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=300&fit=crop",
  },
  {
    id: "2",
    title: "TypeScript Best Practices in 2026",
    excerpt: "From strict mode to utility types — the patterns that will make your TypeScript code more maintainable.",
    author: "Sam Rivera",
    avatar: "SR",
    date: "Apr 8, 2026",
    readTime: "6 min",
    tags: ["TypeScript", "Best Practices"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14431b9?w=600&h=300&fit=crop",
  },
  {
    id: "3",
    title: "Designing with Tailwind CSS",
    excerpt: "How to build beautiful, consistent UIs faster with utility-first CSS and Tailwind's component patterns.",
    author: "Jordan Lee",
    avatar: "JL",
    date: "Apr 5, 2026",
    readTime: "5 min",
    tags: ["CSS", "Design"],
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=300&fit=crop",
  },
  {
    id: "4",
    title: "Building Auth with React Context",
    excerpt: "A step-by-step walkthrough of building a robust auth system using React Context and protected routes.",
    author: "Morgan Chen",
    avatar: "MC",
    date: "Apr 2, 2026",
    readTime: "10 min",
    tags: ["Auth", "React"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=300&fit=crop",
  },
  {
    id: "5",
    title: "Vite vs Webpack in 2026",
    excerpt: "A side-by-side performance comparison of the two most popular bundlers for modern web development.",
    author: "Casey Park",
    avatar: "CP",
    date: "Mar 29, 2026",
    readTime: "7 min",
    tags: ["Tooling", "Performance"],
    image: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=600&h=300&fit=crop",
  },
  {
    id: "6",
    title: "State Management in 2026",
    excerpt: "Zustand, Jotai, or React Query? We compare the leading state solutions and when to use each.",
    author: "Riley Thompson",
    avatar: "RT",
    date: "Mar 25, 2026",
    readTime: "9 min",
    tags: ["State", "React"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop",
  },
];

export default function Posts() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Posts</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Latest articles from the team</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {POSTS.map((post) => (
          <Link
            key={post.id}
            to={`/posts/${post.id}`}
            className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-40 overflow-hidden bg-gray-100 dark:bg-gray-800">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://placehold.co/600x300/0ea5e9/white?text=${encodeURIComponent(post.title.slice(0, 20))}`;
                }}
              />
            </div>
            <div className="p-5 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">
                    <Tag size={10} /> {t}
                  </span>
                ))}
              </div>
              <h2 className="font-semibold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold">
                    {post.avatar}
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{post.author}</span>
                </div>
                <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                  <Clock size={11} /> {post.readTime}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
