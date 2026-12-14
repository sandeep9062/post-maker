"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { PostmarkMark } from "@/components/SiteHeader";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (searchParams.get("registered") === "true") {
      setSuccess("Account created successfully! Please log in.");
    }
    if (searchParams.get("passwordReset") === "true") {
      setSuccess("Password reset successful! Please log in.");
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      // Redirect to dashboard on successful login
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* Header */}
      <header className="relative z-10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <PostmarkMark className="text-ink" />
            <span className="font-display text-xl font-bold tracking-tight">Postmark</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="/#features" className="hover:text-marigold transition-colors">
              Features
            </a>
            <a href="/#how" className="hover:text-marigold transition-colors">
              How it works
            </a>
            <Link href="/pricing" className="hover:text-marigold transition-colors">
              Pricing
            </Link>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Login card */}
          <TicketStub rotate={-0.5} className="w-full">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h1 className="font-display text-3xl font-bold">Welcome back</h1>
                <Stamp variant="marigold" rotate={-8}>
                  LOGIN
                </Stamp>
              </div>

              {success && (
                <div className="mb-4 p-3 rounded-md bg-sage/10 border border-sage/20 text-sm text-sage">
                  {success}
                </div>
              )}

              {error && (
                <div className="mb-4 p-3 rounded-md bg-ember/10 border border-ember/20 text-sm text-ember">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-2">
                    Email address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@your-business.com"
                    className="w-full bg-muted border border-border rounded-md px-4 py-3 text-sm text-ink placeholder:text-ink/40 outline-none focus:border-marigold focus:ring-2 focus:ring-marigold/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-muted border border-border rounded-md px-4 py-3 text-sm text-ink placeholder:text-ink/40 outline-none focus:border-marigold focus:ring-2 focus:ring-marigold/20 transition-all pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-7-11-7a18.45 18.45 0 0 1 5.17-5.31M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a18.45 18.45 0 0 1-2.16 4.11M14.12 14.12a3 3 0 1 1-4.24-4.24M1 1l22 22" />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs text-ink/60 cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded border-border checked:bg-marigold checked:border-marigold"
                    />
                    Remember me
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-mono uppercase tracking-widest text-ember hover:text-ink transition-colors"
                  >
                    Forgot?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.15)] hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.15)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Logging in...
                    </>
                  ) : (
                    "Log in to dashboard"
                  )}
                </button>
              </form>

              <div className="tear my-6" />

              <div className="text-center">
                <span className="text-sm text-ink/60">
                  New here?{" "}
                  <Link
                    href="/register"
                    className="font-semibold text-ink hover:text-marigold transition-colors"
                  >
                    Register for free
                  </Link>
                </span>
              </div>
            </div>
          </TicketStub>

          {/* Security note */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink/40">
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              Secure login · No card required
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
            Postmarked · Delivered daily at 8 AM
          </div>
        </div>
      </footer>
    </div>
  );
}
