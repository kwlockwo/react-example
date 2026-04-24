import { useState } from "react";
import { type LucideIcon, Bell, Lock, Palette, Globe, Trash2 } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
        checked ? "bg-brand-600" : "bg-gray-200 dark:bg-gray-700"
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-4.5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

function Section({ title, icon: Icon, children }: {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
        <Icon size={16} className="text-gray-500 dark:text-gray-400" />
        <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}

function Row({ label, description, control }: {
  label: string;
  description?: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{label}</p>
        {description && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{description}</p>}
      </div>
      {control}
    </div>
  );
}

export default function Settings() {
  const { theme, toggle } = useTheme();
  const [notifs, setNotifs] = useState({
    email: true,
    push: false,
    weekly: true,
    mentions: true,
  });
  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    showEmail: false,
    activityStatus: true,
  });
  const [saved, setSaved] = useState(false);
  const [lang, setLang] = useState("en");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your preferences</p>
      </div>

      <Section title="Notifications" icon={Bell}>
        <Row
          label="Email notifications"
          description="Receive updates and alerts via email"
          control={<Toggle checked={notifs.email} onChange={() => setNotifs((n) => ({ ...n, email: !n.email }))} />}
        />
        <Row
          label="Push notifications"
          description="Browser push notifications"
          control={<Toggle checked={notifs.push} onChange={() => setNotifs((n) => ({ ...n, push: !n.push }))} />}
        />
        <Row
          label="Weekly digest"
          description="Summary of activity every Monday"
          control={<Toggle checked={notifs.weekly} onChange={() => setNotifs((n) => ({ ...n, weekly: !n.weekly }))} />}
        />
        <Row
          label="Mentions"
          description="Notify when someone mentions you"
          control={<Toggle checked={notifs.mentions} onChange={() => setNotifs((n) => ({ ...n, mentions: !n.mentions }))} />}
        />
      </Section>

      <Section title="Privacy" icon={Lock}>
        <Row
          label="Public profile"
          description="Anyone can see your profile"
          control={<Toggle checked={privacy.profilePublic} onChange={() => setPrivacy((p) => ({ ...p, profilePublic: !p.profilePublic }))} />}
        />
        <Row
          label="Show email address"
          description="Display email on your public profile"
          control={<Toggle checked={privacy.showEmail} onChange={() => setPrivacy((p) => ({ ...p, showEmail: !p.showEmail }))} />}
        />
        <Row
          label="Activity status"
          description="Show when you're online"
          control={<Toggle checked={privacy.activityStatus} onChange={() => setPrivacy((p) => ({ ...p, activityStatus: !p.activityStatus }))} />}
        />
      </Section>

      <Section title="Appearance" icon={Palette}>
        <Row
          label="Dark mode"
          description="Switch between light and dark themes"
          control={<Toggle checked={theme === "dark"} onChange={toggle} />}
        />
      </Section>

      <Section title="Language & Region" icon={Globe}>
        <Row
          label="Language"
          control={
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="text-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
              <option value="ja">日本語</option>
            </select>
          }
        />
      </Section>

      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 hover:underline">
          <Trash2 size={14} /> Delete account
        </button>
        <button
          onClick={handleSave}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            saved ? "bg-green-500 text-white" : "bg-brand-600 text-white hover:bg-brand-700"
          }`}
        >
          {saved ? "Saved!" : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
