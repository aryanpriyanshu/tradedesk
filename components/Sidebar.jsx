"use client";

import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

const NAV_ITEMS = [
  { icon: "📊", label: "Dashboard",  href: "/" },
  { icon: "📈", label: "Markets",    href: "/markets" },
  { icon: "💼", label: "Portfolio",  href: "/portfolio" },
  { icon: "📋", label: "Orders",     href: "/orders" },
  { icon: "🔔", label: "Alerts",     href: "/alerts" },
  { icon: "⚙️", label: "Settings",  href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  // Get initials from name e.g. "Arjun Singh" → "AS"
  const initials = session?.user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() ?? "?";

  return (
    <aside className="w-52 bg-gray-50 border-r border-gray-100 flex flex-col shrink-0">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-gray-100">
        <p className="text-sm font-semibold text-gray-900">📉 TradeDesk</p>
        <p className="text-xs text-gray-400 mt-0.5">Paper Trading Mode</p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col py-2 flex-1">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`nav-item ${pathname === item.href ? "active" : ""}`}
          >
            <span>{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>

      {/* User info + logout */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-brand-500 text-white text-xs
                          flex items-center justify-center font-semibold shrink-0">
            {initials}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-medium text-gray-800 truncate">
              {session?.user?.name ?? "Guest"}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {session?.user?.email ?? ""}
            </p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full text-xs text-gray-500 border border-gray-200 rounded-lg
                     py-1.5 hover:bg-gray-100 hover:text-gray-700 transition-colors"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}

