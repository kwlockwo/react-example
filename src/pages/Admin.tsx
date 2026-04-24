import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ShieldCheck, Users, Server, Activity, AlertTriangle } from "lucide-react";

const LOGS = [
  { level: "info", msg: "User admin@example.com logged in", ts: "10:42:01" },
  { level: "warn", msg: "Rate limit approaching for IP 192.168.1.1", ts: "10:38:55" },
  { level: "info", msg: "Deployment v2.4.1 completed successfully", ts: "09:12:33" },
  { level: "error", msg: "Failed database connection retry #3", ts: "08:55:17" },
  { level: "info", msg: "Scheduled backup completed", ts: "03:00:01" },
];

const LEVEL_STYLES = {
  info: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20",
  warn: "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20",
  error: "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20",
};

export default function Admin() {
  const { user } = useAuth();

  if (user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
          <ShieldCheck size={20} className="text-red-500" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Panel</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Restricted to administrators</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Total Users", value: "8", icon: Users, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/20" },
          { label: "Active Services", value: "12 / 14", icon: Server, color: "text-green-500", bg: "bg-green-50 dark:bg-green-900/20" },
          { label: "Error Rate", value: "0.3%", icon: Activity, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-900/20" },
        ].map((s) => (
          <div key={s.label} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
              <s.icon size={20} className={s.color} />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
          <AlertTriangle size={15} className="text-gray-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">System Logs</h3>
        </div>
        <div className="p-4 space-y-1 font-mono text-xs">
          {LOGS.map((log, i) => (
            <div key={i} className="flex items-start gap-3 py-1.5">
              <span className="text-gray-400 dark:text-gray-500 shrink-0">{log.ts}</span>
              <span className={`px-1.5 py-0.5 rounded text-xs font-medium shrink-0 ${LEVEL_STYLES[log.level as keyof typeof LEVEL_STYLES]}`}>
                {log.level.toUpperCase()}
              </span>
              <span className="text-gray-700 dark:text-gray-300">{log.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
