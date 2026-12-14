"use client";

import { useState } from "react";

/**
 * A simple newsletter / early-access signup form.
 * Extracted as a Client Component so the parent page can remain a Server Component
 * (and keep its `metadata` export).
 */
export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mt-8 mx-auto max-w-lg relative">
        <div className="relative flex items-stretch bg-paper rounded-md overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
          <div className="p-6 text-center">
            <div className="font-display font-bold text-xl text-ink mb-2">
              Thanks for signing up!
            </div>
            <p className="text-sm text-ink/70">
              Your first delivery arrives tomorrow at 8:00 AM. No card required.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 mx-auto max-w-lg relative">
      <div className="relative flex items-stretch bg-paper rounded-md overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
        <div className="hidden sm:flex items-center px-4 border-r border-dashed border-ink/20 font-mono text-[10px] uppercase tracking-widest text-ink/50">
          To:
        </div>
        <input
          type="email"
          required
          placeholder="you@your-business.com"
          className="flex-1 bg-transparent px-4 py-4 text-ink placeholder:text-ink/40 outline-none text-sm"
        />
        <button
          type="submit"
          className="bg-marigold text-ink font-semibold text-sm px-6 hover:bg-marigold/90 transition-colors"
        >
          Start delivering
        </button>
      </div>
      <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-paper/40">
        First delivery arrives tomorrow · 8:00 AM · No card required
      </div>
    </form>
  );
}
