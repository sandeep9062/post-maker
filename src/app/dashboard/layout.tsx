"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PostmarkMark } from "@/components/SiteHeader";

const nav = [
  { label: "Dashboard", href: "/dashboard", icon: "▦" },
  { label: "Brand Profile", href: "/dashboard/brand", icon: "◉" },
  { label: "Event Calendar", href: "/dashboard/calendar", icon: "📅" },
  { label: "Deliveries", href: "/dashboard/deliveries", icon: "✉" },
  { label: "Post Library", href: "/dashboard/posts", icon: "▤" },
  { label: "Clients", href: "/dashboard/clients", icon: "◈" },
  { label: "Settings", href: "/dashboard/settings", icon: "⚙" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name?: string; email?: string } | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/me")
      .then((r) => {
        if (!r.ok) throw new Error("Not authenticated");
        return r.json();
      })
      .then((body) => {
        setUser(body.user);
      })
      .catch(() => {
        // Middleware should handle this, but as a fallback:
        router.push("/login");
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch("/api/logout", { method: "POST" });
      router.push("/login");
    } catch {
      router.push("/login");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-paper text-ink flex items-center justify-center">
        <div className="text-ink/50">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="min-h-screen grid grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="bg-ink text-paper p-6 sticky top-0 h-screen flex flex-col">
          <Link href="/dashboard" className="flex items-center gap-2">
            <PostmarkMark className="text-marigold" />
            <span className="font-display text-lg font-bold">Postmark</span>
          </Link>

          <nav className="mt-10 space-y-1 flex-1">
            {nav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${
                    isActive
                      ? "bg-marigold text-ink font-semibold"
                      : "text-paper/70 hover:bg-midnight hover:text-paper"
                  }`}
                >
                  <span className="w-4 text-center">{item.icon}</span>
                  <span className="flex-1 text-left">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="mt-auto pt-6 border-t border-paper/10 space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-marigold/20 flex items-center justify-center font-display font-bold text-marigold">
                {user?.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate">{user?.name || "User"}</div>
                <div className="text-xs text-paper/50 truncate">
                  {user?.email || "user@example.com"}
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full text-left text-xs font-mono uppercase tracking-widest text-paper/50 hover:text-ember transition-colors disabled:opacity-50"
            >
              {isLoggingOut ? "Logging out..." : "Log out"}
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="p-8 max-w-6xl">{children}</main>
      </div>
    </div>
  );
}
