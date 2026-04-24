import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Eye } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const STATS = [
  { label: "Total Revenue", value: "$48,295", change: "+12.5%", up: true, icon: DollarSign, color: "text-green-500", bg: "bg-green-50 dark:bg-green-900/20" },
  { label: "Active Users", value: "3,842", change: "+4.1%", up: true, icon: Users, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/20" },
  { label: "Orders", value: "1,257", change: "-2.3%", up: false, icon: ShoppingCart, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-900/20" },
  { label: "Page Views", value: "94,120", change: "+8.7%", up: true, icon: Eye, color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-900/20" },
];

const ACTIVITIES = [
  { user: "Alice Chen", action: "submitted a new report", time: "2 min ago", avatar: "AC" },
  { user: "Bob Martinez", action: "updated project settings", time: "14 min ago", avatar: "BM" },
  { user: "Carol White", action: "added 3 new team members", time: "1 hr ago", avatar: "CW" },
  { user: "David Kim", action: "deployed version 2.4.1", time: "3 hr ago", avatar: "DK" },
  { user: "Eva Rossi", action: "resolved critical bug #847", time: "5 hr ago", avatar: "ER" },
];

const BAR_DATA = [
  { month: "Jan", value: 65 },
  { month: "Feb", value: 78 },
  { month: "Mar", value: 55 },
  { month: "Apr", value: 90 },
  { month: "May", value: 72 },
  { month: "Jun", value: 85 },
  { month: "Jul", value: 96 },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Good morning, {user?.name.split(" ")[0]} 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Here's what's happening today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">{s.label}</span>
              <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center`}>
                <s.icon size={17} className={s.color} />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</p>
              <p className={`text-xs flex items-center gap-1 mt-1 ${s.up ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"}`}>
                {s.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {s.change} vs last month
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Bar chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">Monthly Revenue</h2>
          <div className="flex items-end gap-2 h-40">
            {BAR_DATA.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-brand-500 dark:bg-brand-600 rounded-t-md hover:bg-brand-600 dark:hover:bg-brand-500 transition-colors cursor-pointer"
                  style={{ height: `${d.value}%` }}
                />
                <span className="text-xs text-gray-400 dark:text-gray-500">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
          <ul className="space-y-3">
            {ACTIVITIES.map((a) => (
              <li key={a.user + a.time} className="flex gap-3 items-start">
                <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
                  {a.avatar}
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-900 dark:text-gray-100">
                    <span className="font-medium">{a.user}</span> {a.action}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
