import { useState } from "react";

const RANGES = ["7d", "30d", "90d", "1y"] as const;
type Range = (typeof RANGES)[number];

const DATA: Record<Range, { label: string; visits: number; conversions: number }[]> = {
  "7d": [
    { label: "Mon", visits: 1200, conversions: 48 },
    { label: "Tue", visits: 1850, conversions: 72 },
    { label: "Wed", visits: 1400, conversions: 55 },
    { label: "Thu", visits: 2100, conversions: 89 },
    { label: "Fri", visits: 1750, conversions: 66 },
    { label: "Sat", visits: 900, conversions: 30 },
    { label: "Sun", visits: 780, conversions: 25 },
  ],
  "30d": Array.from({ length: 30 }, (_, i) => ({
    label: `D${i + 1}`,
    visits: Math.floor(800 + Math.random() * 1500),
    conversions: Math.floor(20 + Math.random() * 100),
  })),
  "90d": Array.from({ length: 12 }, (_, i) => ({
    label: `W${i + 1}`,
    visits: Math.floor(5000 + Math.random() * 8000),
    conversions: Math.floor(200 + Math.random() * 600),
  })),
  "1y": [
    { label: "Jan", visits: 42000, conversions: 1800 },
    { label: "Feb", visits: 38000, conversions: 1500 },
    { label: "Mar", visits: 51000, conversions: 2200 },
    { label: "Apr", visits: 49000, conversions: 2100 },
    { label: "May", visits: 60000, conversions: 2600 },
    { label: "Jun", visits: 55000, conversions: 2400 },
    { label: "Jul", visits: 72000, conversions: 3100 },
    { label: "Aug", visits: 68000, conversions: 2900 },
    { label: "Sep", visits: 63000, conversions: 2700 },
    { label: "Oct", visits: 75000, conversions: 3200 },
    { label: "Nov", visits: 80000, conversions: 3500 },
    { label: "Dec", visits: 92000, conversions: 4100 },
  ],
};

const CHANNELS = [
  { name: "Organic Search", share: 42, color: "bg-blue-500" },
  { name: "Direct", share: 25, color: "bg-purple-500" },
  { name: "Social Media", share: 18, color: "bg-green-500" },
  { name: "Email", share: 10, color: "bg-orange-500" },
  { name: "Referral", share: 5, color: "bg-red-400" },
];

export default function Analytics() {
  const [range, setRange] = useState<Range>("7d");
  const data = DATA[range];
  const maxVisits = Math.max(...data.map((d) => d.visits));

  const totalVisits = data.reduce((s, d) => s + d.visits, 0);
  const totalConversions = data.reduce((s, d) => s + d.conversions, 0);
  const convRate = ((totalConversions / totalVisits) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Traffic and conversion overview</p>
        </div>
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                range === r
                  ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Visits", value: totalVisits.toLocaleString() },
          { label: "Conversions", value: totalConversions.toLocaleString() },
          { label: "Conv. Rate", value: `${convRate}%` },
        ].map((s) => (
          <div key={s.label} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
            <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Visits chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">Visits</h2>
          <div className="flex items-end gap-1 h-48">
            {data.map((d) => (
              <div key={d.label} className="flex-1 flex flex-col items-center gap-1 group">
                <div className="relative w-full flex flex-col items-center">
                  <div
                    className="w-full bg-brand-400 dark:bg-brand-500 rounded-t-sm group-hover:bg-brand-600 dark:group-hover:bg-brand-400 transition-colors"
                    style={{ height: `${(d.visits / maxVisits) * 180}px` }}
                  />
                </div>
                {data.length <= 12 && (
                  <span className="text-xs text-gray-400 dark:text-gray-500">{d.label}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Traffic sources */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">Traffic Sources</h2>
          <ul className="space-y-3">
            {CHANNELS.map((c) => (
              <li key={c.name} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-200">{c.name}</span>
                  <span className="font-medium text-gray-900 dark:text-white">{c.share}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-gray-100 dark:bg-gray-800">
                  <div
                    className={`h-full rounded-full ${c.color}`}
                    style={{ width: `${c.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
