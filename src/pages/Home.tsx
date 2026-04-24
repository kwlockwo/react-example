import { Link } from "react-router-dom";
import { ArrowRight, Zap, Shield, BarChart3, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const FEATURES = [
  {
    icon: Zap,
    title: "Blazing Fast",
    description: "Built with Vite and React 18 for instant hot-module replacement and optimal performance.",
    color: "text-yellow-500",
    bg: "bg-yellow-50 dark:bg-yellow-900/20",
  },
  {
    icon: Shield,
    title: "Auth Ready",
    description: "Protected routes, persistent login state, and role-based access control out of the box.",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Track everything that matters with beautiful charts and real-time dashboards.",
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-900/20",
  },
  {
    icon: Users,
    title: "Team Management",
    description: "Invite teammates, assign roles, and collaborate in one shared workspace.",
    color: "text-purple-500",
    bg: "bg-purple-50 dark:bg-purple-900/20",
  },
];

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="text-center py-16 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 rounded-full text-sm font-medium">
          <Zap size={14} />
          Built with React + Vite + TypeScript
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
          A full-featured React app<br />
          <span className="text-brand-600 dark:text-brand-400">ready to ship</span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Multiple routes, auth, dark mode, protected pages, and a polished UI — all wired up.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors"
            >
              Go to Dashboard <ArrowRight size={16} />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors"
              >
                Get Started <ArrowRight size={16} />
              </Link>
              <Link
                to="/posts"
                className="px-5 py-2.5 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Browse Posts
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center">What's included</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 space-y-3 hover:shadow-md transition-shadow"
            >
              <div className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center`}>
                <f.icon size={20} className={f.color} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">{f.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Routes table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Routes</h2>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                <th className="text-left px-5 py-3 text-gray-500 dark:text-gray-400 font-medium">Path</th>
                <th className="text-left px-5 py-3 text-gray-500 dark:text-gray-400 font-medium">Page</th>
                <th className="text-left px-5 py-3 text-gray-500 dark:text-gray-400 font-medium">Protected</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {[
                ["/", "Home", "No"],
                ["/login", "Login", "No"],
                ["/dashboard", "Dashboard", "Yes"],
                ["/analytics", "Analytics", "Yes"],
                ["/team", "Team", "Yes"],
                ["/posts", "Posts", "No"],
                ["/posts/:id", "Post Detail", "No"],
                ["/profile", "Profile", "Yes"],
                ["/settings", "Settings", "Yes"],
                ["/admin", "Admin Panel", "Admin only"],
                ["/help", "Help", "No"],
                ["*", "404 Not Found", "No"],
              ].map(([path, page, auth]) => (
                <tr key={path} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-5 py-3 font-mono text-brand-600 dark:text-brand-400">{path}</td>
                  <td className="px-5 py-3 text-gray-900 dark:text-gray-100">{page}</td>
                  <td className="px-5 py-3">
                    <span
                      className={
                        auth === "Yes"
                          ? "px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300"
                          : auth === "Admin only"
                          ? "px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300"
                          : "px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                      }
                    >
                      {auth}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
