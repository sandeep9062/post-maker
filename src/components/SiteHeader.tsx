"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/how", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/agencies", label: "Agencies" },
  { href: "/dashboard", label: "Dashboard" },
];

type AuthState = "loading" | "in" | "out";

export function SiteHeader({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const isDark = theme === "dark";
  const pathname = usePathname();

  const [authState, setAuthState] = useState<AuthState>("loading");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/me")
      .then((r) => {
        if (!cancelled) setAuthState(r.ok ? "in" : "out");
      })
      .catch(() => {
        if (!cancelled) setAuthState("out");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change and on Escape
  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    setAuthState("out");
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {
      // ignore — we already optimistically signed the user out client-side
    }
    window.location.href = "/login";
  };

  const linkTone = isDark ? "text-paper/80 hover:text-paper" : "text-ink/70 hover:text-ink";

  return (
    <header
      className={`sticky top-0 z-20 transition-colors duration-300 ${
        isDark ? "text-paper" : "text-ink"
      } ${
        scrolled
          ? isDark
            ? "bg-ink/80 backdrop-blur-md border-b border-paper/10"
            : "bg-paper/80 backdrop-blur-md border-b border-ink/10"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <PostmarkMark
            className={`transition-transform duration-300 group-hover:-rotate-6 ${
              isDark ? "text-marigold" : "text-ink"
            }`}
          />
          <span className="font-display text-xl font-bold tracking-tight">Postmark</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1 text-sm">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href.replace(/^\/#.*/, pathname ?? "");
            const active = link.href.startsWith("/#") ? false : pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3 py-2 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold ${linkTone} after:content-[''] after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:border-b after:border-dashed after:border-marigold after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  active ? "after:scale-x-100 font-medium" : ""
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3 text-sm">
            {authState === "loading" && (
              <span
                aria-hidden
                className={`h-4 w-16 rounded-full animate-pulse ${
                  isDark ? "bg-paper/15" : "bg-ink/10"
                }`}
              />
            )}
            {authState === "in" && (
              <>
                <button
                  onClick={handleLogout}
                  className={`transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded-md px-1 ${linkTone}`}
                >
                  Log out
                </button>
              </>
            )}
            {authState === "out" && (
              <Link
                href="/login"
                className={`transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded-md px-1 ${linkTone}`}
              >
                Log in
              </Link>
            )}
          </div>

          <a
            href="#start"
            className="inline-flex items-center gap-2 rounded-md bg-marigold px-4 py-2 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.15)] transition-all hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-marigold"
          >
            Start free trial
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className={`md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold ${
              isDark ? "hover:bg-paper/10" : "hover:bg-ink/10"
            }`}
          >
            <BurgerIcon open={mobileOpen} />
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={`md:hidden grid transition-[grid-template-rows] duration-300 ease-out ${
          mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile"
            className={`px-6 pb-6 pt-2 flex flex-col gap-1 border-t ${
              isDark ? "border-paper/10" : "border-ink/10"
            }`}
          >
            {NAV_LINKS.map((link) => {
              const active = !link.href.startsWith("/#") && pathname === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-2 py-3 text-base transition-colors ${linkTone} ${
                    active ? "font-medium" : ""
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <div
              className={`mt-2 pt-4 border-t flex flex-col gap-1 ${
                isDark ? "border-paper/10" : "border-ink/10"
              }`}
            >
              {authState === "in" ? (
                <button
                  onClick={handleLogout}
                  className={`text-left rounded-md px-2 py-3 text-base transition-colors ${linkTone}`}
                >
                  Log out
                </button>
              ) : (
                <Link
                  href="/login"
                  className={`rounded-md px-2 py-3 text-base transition-colors ${linkTone}`}
                >
                  Log in
                </Link>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <line
        x1="4"
        y1="7"
        x2="20"
        y2="7"
        className={`origin-center transition-transform duration-200 ${open ? "translate-y-[5px] rotate-45" : ""}`}
      />
      <line
        x1="4"
        y1="12"
        x2="20"
        y2="12"
        className={`transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`}
      />
      <line
        x1="4"
        y1="17"
        x2="20"
        y2="17"
        className={`origin-center transition-transform duration-200 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
      />
    </svg>
  );
}

export function PostmarkMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`h-7 w-7 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <rect x="3" y="6" width="26" height="20" rx="2" strokeDasharray="2 2" />
      <path d="M8 12l8 6 8-6" />
      <circle cx="24" cy="8" r="2.5" fill="currentColor" />
    </svg>
  );
}
