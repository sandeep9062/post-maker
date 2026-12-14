"use client";

import { useState, useEffect, useCallback } from "react";
import { TicketStub, Stamp } from "@/components/TicketStub";

interface Post {
  id: string;
  imageUrl: string | null;
  caption: string | null;
  status: string;
  createdAt: string;
  brand: {
    businessName: string | null;
    primaryColor: string | null;
  };
  event: {
    name: string;
    date: string;
    category: string;
  };
}

export default function DeliveriesPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"upcoming" | "past">("upcoming");

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/posts/feed");
      const body = await res.json();
      if (body.error) throw new Error(body.error);
      setPosts(body.posts ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load deliveries");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const upcoming = posts.filter((p) => p.status !== "DELIVERED");
  const past = posts.filter((p) => p.status === "DELIVERED");

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleStatusChange = async (postId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/posts/${postId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Failed");
      setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, status: newStatus } : p)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update");
    }
  };

  const renderPost = (post: Post, i: number, isPast: boolean) => (
    <TicketStub key={post.id} rotate={i % 2 === 0 ? -0.3 : 0.3}>
      <div className="p-5">
        <div className="flex items-start gap-5">
          {/* Post preview */}
          <div
            className="w-32 shrink-0 aspect-square rounded-md flex items-center justify-center overflow-hidden"
            style={{
              background: `linear-gradient(140deg, ${post.brand.primaryColor || "#F5A623"}20, ${post.brand.primaryColor || "#F5A623"}40)`,
            }}
          >
            {post.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.imageUrl}
                alt={post.event.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-2">
                <div
                  className="font-display font-bold text-lg mb-1"
                  style={{ color: post.brand.primaryColor || "#F5A623" }}
                >
                  {post.event.name}
                </div>
                <div className="text-[10px] text-ink/60">{post.brand.businessName}</div>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-display font-bold text-lg">{post.event.name}</h3>
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
                  {formatDate(post.createdAt)}
                </div>
              </div>
              <Stamp variant={post.status === "DELIVERED" ? "sage" : "marigold"} rotate={-8}>
                {post.status}
              </Stamp>
            </div>

            <p className="text-sm text-ink/70 mb-4">
              {post.caption ?? "No caption yet — the AI will write one."}
            </p>

            <div className="flex items-center gap-2">
              {!isPast && (
                <>
                  <button
                    onClick={() => handleStatusChange(post.id, "DELIVERED")}
                    className="text-xs font-semibold text-sage hover:text-ink transition-colors"
                  >
                    Mark delivered ✓
                  </button>
                  <span className="text-ink/20">|</span>
                  <button
                    onClick={() => handleStatusChange(post.id, "PENDING")}
                    className="text-[11px] font-mono uppercase tracking-widest text-ink/60 hover:text-ember"
                  >
                    Skip
                  </button>
                </>
              )}
              {isPast && (
                <button
                  onClick={() => handleStatusChange(post.id, "RENDERED")}
                  className="text-[11px] font-mono uppercase tracking-widest text-ink/60 hover:text-marigold"
                >
                  Reuse
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </TicketStub>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-4xl font-bold">Deliveries</h1>
        <p className="text-ink/60 mt-2">Manage your scheduled and past post deliveries</p>
      </div>

      {error && (
        <div className="bg-ember/10 border border-ember/20 rounded p-4 text-sm text-ember">
          {error}
        </div>
      )}

      {/* Filter tabs */}
      <div className="flex gap-2 border-b border-ink/10">
        <button
          onClick={() => setFilter("upcoming")}
          className={`px-4 py-2 text-sm font-mono uppercase tracking-widest transition-colors ${
            filter === "upcoming"
              ? "text-ember border-b-2 border-ember"
              : "text-ink/50 hover:text-ink"
          }`}
        >
          Upcoming ({upcoming.length})
        </button>
        <button
          onClick={() => setFilter("past")}
          className={`px-4 py-2 text-sm font-mono uppercase tracking-widest transition-colors ${
            filter === "past" ? "text-ember border-b-2 border-ember" : "text-ink/50 hover:text-ink"
          }`}
        >
          Past ({past.length})
        </button>
      </div>

      {loading && <div className="text-ink/50 py-12 text-center">Loading deliveries...</div>}

      {!loading && filter === "upcoming" && (
        <div className="space-y-4">
          {upcoming.length === 0 ? (
            <TicketStub>
              <div className="p-12 text-center">
                <div className="text-ink/50 mb-2">No upcoming deliveries</div>
                <div className="text-sm text-ink/40">
                  Your scheduled posts will appear here once the daily generator runs.
                </div>
              </div>
            </TicketStub>
          ) : (
            upcoming.map((post, i) => renderPost(post, i, false))
          )}
        </div>
      )}

      {!loading && filter === "past" && (
        <div className="space-y-4">
          {past.length === 0 ? (
            <TicketStub>
              <div className="p-12 text-center">
                <div className="text-ink/50 mb-2">No past deliveries yet</div>
                <div className="text-sm text-ink/40">Delivered posts will appear here.</div>
              </div>
            </TicketStub>
          ) : (
            past.map((post, i) => renderPost(post, i, true))
          )}
        </div>
      )}
    </div>
  );
}
