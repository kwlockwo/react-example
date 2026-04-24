import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Home,
  Users,
  BarChart3,
  FileText,
  Settings,
  User,
  HelpCircle,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { clsx } from "../utils/clsx";

const NAV = [
  { label: "Home", to: "/", icon: Home, end: true },
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Analytics", to: "/analytics", icon: BarChart3 },
  { label: "Team", to: "/team", icon: Users },
  { label: "Posts", to: "/posts", icon: FileText },
];

const BOTTOM_NAV = [
  { label: "Profile", to: "/profile", icon: User },
  { label: "Settings", to: "/settings", icon: Settings },
  { label: "Help", to: "/help", icon: HelpCircle },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { user } = useAuth();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={clsx(
          "fixed top-16 left-0 bottom-0 z-30 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col transition-transform duration-200",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden"
        >
          <X size={16} />
        </button>

        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          <p className="px-3 py-1.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            Main
          </p>
          {NAV.map((item) => (
            <SidebarLink key={item.to} {...item} onClick={onClose} />
          ))}

          {user?.role === "admin" && (
            <>
              <p className="px-3 py-1.5 mt-3 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Admin
              </p>
              <SidebarLink
                to="/admin"
                label="Admin Panel"
                icon={Users}
                onClick={onClose}
              />
            </>
          )}
        </nav>

        <div className="p-3 border-t border-gray-200 dark:border-gray-800 space-y-0.5">
          {BOTTOM_NAV.map((item) => (
            <SidebarLink key={item.to} {...item} onClick={onClose} />
          ))}
        </div>
      </aside>
    </>
  );
}

function SidebarLink({
  to,
  label,
  icon: Icon,
  end,
  onClick,
}: {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
  onClick: () => void;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        clsx(
          "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
          isActive
            ? "bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300"
            : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
        )
      }
    >
      <Icon size={17} />
      {label}
    </NavLink>
  );
}
