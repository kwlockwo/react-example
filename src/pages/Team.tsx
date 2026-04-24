import { useState } from "react";
import { Search, MoreHorizontal, Mail, Shield, User } from "lucide-react";

const MEMBERS = [
  { id: 1, name: "Alex Johnson", email: "alex@example.com", role: "Admin", dept: "Engineering", status: "active", avatar: "AJ", joined: "Jan 2023" },
  { id: 2, name: "Sam Rivera", email: "sam@example.com", role: "Member", dept: "Design", status: "active", avatar: "SR", joined: "Mar 2023" },
  { id: 3, name: "Jordan Lee", email: "jordan@example.com", role: "Member", dept: "Marketing", status: "active", avatar: "JL", joined: "Jun 2023" },
  { id: 4, name: "Morgan Chen", email: "morgan@example.com", role: "Member", dept: "Engineering", status: "active", avatar: "MC", joined: "Aug 2023" },
  { id: 5, name: "Casey Park", email: "casey@example.com", role: "Viewer", dept: "Sales", status: "inactive", avatar: "CP", joined: "Oct 2023" },
  { id: 6, name: "Riley Thompson", email: "riley@example.com", role: "Member", dept: "Engineering", status: "active", avatar: "RT", joined: "Nov 2023" },
  { id: 7, name: "Drew Wilson", email: "drew@example.com", role: "Viewer", dept: "Support", status: "active", avatar: "DW", joined: "Dec 2023" },
  { id: 8, name: "Quinn Adams", email: "quinn@example.com", role: "Member", dept: "Design", status: "active", avatar: "QA", joined: "Jan 2024" },
];

const ROLE_COLORS: Record<string, string> = {
  Admin: "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300",
  Member: "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300",
  Viewer: "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400",
};

export default function Team() {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");

  const depts = ["All", ...Array.from(new Set(MEMBERS.map((m) => m.dept)))];

  const filtered = MEMBERS.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === "All" || m.dept === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Team</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{MEMBERS.length} members across {depts.length - 1} departments</p>
        </div>
        <button className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors">
          + Invite member
        </button>
      </div>

      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search members…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="flex gap-1 flex-wrap">
          {depts.map((d) => (
            <button
              key={d}
              onClick={() => setDeptFilter(d)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                deptFilter === d
                  ? "bg-brand-600 text-white"
                  : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <th className="text-left px-5 py-3 text-gray-500 dark:text-gray-400 font-medium">Member</th>
              <th className="text-left px-5 py-3 text-gray-500 dark:text-gray-400 font-medium hidden sm:table-cell">Department</th>
              <th className="text-left px-5 py-3 text-gray-500 dark:text-gray-400 font-medium">Role</th>
              <th className="text-left px-5 py-3 text-gray-500 dark:text-gray-400 font-medium hidden md:table-cell">Joined</th>
              <th className="text-left px-5 py-3 text-gray-500 dark:text-gray-400 font-medium">Status</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
            {filtered.map((m) => (
              <tr key={m.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
                      {m.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{m.name}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-gray-600 dark:text-gray-400 hidden sm:table-cell">{m.dept}</td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${ROLE_COLORS[m.role]}`}>
                    {m.role === "Admin" ? <Shield size={10} /> : <User size={10} />}
                    {m.role}
                  </span>
                </td>
                <td className="px-5 py-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{m.joined}</td>
                <td className="px-5 py-3">
                  <span className={`inline-block w-2 h-2 rounded-full ${m.status === "active" ? "bg-green-500" : "bg-gray-300 dark:bg-gray-600"}`} />
                  <span className="ml-2 text-xs text-gray-500 dark:text-gray-400 capitalize">{m.status}</span>
                </td>
                <td className="px-5 py-3">
                  <button className="p-1 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <MoreHorizontal size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-gray-400 dark:text-gray-500">
            <Mail size={32} className="mx-auto mb-2 opacity-40" />
            <p>No members found</p>
          </div>
        )}
      </div>
    </div>
  );
}
