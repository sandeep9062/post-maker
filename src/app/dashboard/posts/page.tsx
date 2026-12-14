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

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "PENDING" | "RENDERED" | "DELIVERED">("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [delivering, setDelivering] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/posts/feed");
      const body = await res.json();
      if (body.error) throw new Error(body.error);
      setPosts(body.posts ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load posts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const filteredPosts = filter === "all" ? posts : posts.filter((post) => post.status === filter);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "DELIVERED":
        return "sage";
      case "RENDERED":
        return "marigold";
      case "PENDING":
        return "ember";
      default:
        return "marigold";
    }
  };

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

  const handleDeliver = async (postId: string) => {
    setDelivering(postId);
    setToast(null);
    try {
      const res = await fetch(`/api/posts/${postId}/deliver`, { method: "POST" });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Failed to deliver");

      // Update post status to DELIVERED in the UI
      setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, status: "DELIVERED" } : p)));
      setToast({ message: body.message || "Post delivered!", type: "success" });
    } catch (e) {
      setToast({
        message: e instanceof Error ? e.message : "Failed to deliver",
        type: "error",
      });
    } finally {
      setDelivering(null);
      setTimeout(() => setToast(null), 5000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold">Post Library</h1>
          <p className="text-ink/60 mt-2">Browse and manage all your generated posts</p>
        </div>
        <button
          onClick={loadPosts}
          className="text-xs font-mono uppercase tracking-widest text-ember hover:text-ink transition-colors"
        >
          Refresh →
        </button>
      </div>

      {error && (
        <div className="bg-ember/10 border border-ember/20 rounded p-4 text-sm text-ember">
          {error}
        </div>
      )}

      {toast && (
        <div
          className={`border rounded p-4 text-sm ${
            toast.type === "success"
              ? "bg-sage/10 border-sage/30 text-sage"
              : "bg-ember/10 border-ember/20 text-ember"
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Filters and view toggle */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 text-sm font-mono uppercase tracking-widest rounded transition-colors ${
              filter === "all" ? "bg-marigold text-ink" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
            }`}
          >
            All ({posts.length})
          </button>
          <button
            onClick={() => setFilter("PENDING")}
            className={`px-4 py-2 text-sm font-mono uppercase tracking-widest rounded transition-colors ${
              filter === "PENDING" ? "bg-ember text-paper" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter("RENDERED")}
            className={`px-4 py-2 text-sm font-mono uppercase tracking-widest rounded transition-colors ${
              filter === "RENDERED"
                ? "bg-marigold text-ink"
                : "bg-ink/5 text-ink/70 hover:bg-ink/10"
            }`}
          >
            Ready
          </button>
          <button
            onClick={() => setFilter("DELIVERED")}
            className={`px-4 py-2 text-sm font-mono uppercase tracking-widest rounded transition-colors ${
              filter === "DELIVERED" ? "bg-sage text-ink" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
            }`}
          >
            Delivered
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setView("grid")}
            className={`p-2 rounded transition-colors ${
              view === "grid" ? "bg-marigold/20 text-marigold" : "text-ink/50 hover:text-ink"
            }`}
            aria-label="Grid view"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
          </button>
          <button
            onClick={() => setView("list")}
            className={`p-2 rounded transition-colors ${
              view === "list" ? "bg-marigold/20 text-marigold" : "text-ink/50 hover:text-ink"
            }`}
            aria-label="List view"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="text-center py-12">
          <div className="text-ink/50">Loading posts...</div>
        </div>
      )}

      {/* Posts grid/list */}
      {!loading && (
        <>
          {filteredPosts.length === 0 ? (
            <TicketStub>
              <div className="p-12 text-center">
                <div className="text-ink/50 mb-2">No posts found</div>
                <div className="text-sm text-ink/40">
                  {filter === "all"
                    ? "Your generated posts will appear here once the daily generator runs."
                    : `No ${filter.toLowerCase()} posts`}
                </div>
              </div>
            </TicketStub>
          ) : view === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPosts.map((post, i) => (
                <TicketStub key={post.id} rotate={i % 2 === 0 ? -0.5 : 0.5}>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                        {formatDate(post.createdAt)}
                      </div>
                      <Stamp variant={getStatusVariant(post.status) as any} rotate={-8}>
                        {post.status}
                      </Stamp>
                    </div>

                    {/* Post preview */}
                    <div
                      className="aspect-square rounded-md mb-3 flex items-center justify-center overflow-hidden"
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
                        <div className="text-center p-4">
                          <div
                            className="font-display font-bold text-2xl mb-1"
                            style={{ color: post.brand.primaryColor || "#F5A623" }}
                          >
                            {post.event.name}
                          </div>
                          <div className="text-xs text-ink/60">{post.brand.businessName}</div>
                        </div>
                      )}
                    </div>

                    <div className="tear my-3" />

                    <div className="text-sm text-ink/70 line-clamp-2">
                      {post.caption ?? "No caption yet"}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="text-xs font-mono uppercase tracking-widest text-ink/50">
                        {post.event.name}
                      </div>
                      <div className="flex items-center gap-3">
                        {post.status !== "DELIVERED" && (
                          <>
                            <button
                              onClick={() => handleDeliver(post.id)}
                              disabled={delivering === post.id}
                              className="text-[11px] font-mono uppercase tracking-widest text-marigold hover:text-ink disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {delivering === post.id ? "Sending..." : "Send to WhatsApp"}
                            </button>
                            <button
                              onClick={() => handleStatusChange(post.id, "DELIVERED")}
                              className="text-[11px] font-mono uppercase tracking-widest text-sage hover:text-ink"
                            >
                              Mark delivered
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </TicketStub>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredPosts.map((post, i) => (
                <TicketStub key={post.id} rotate={i % 2 === 0 ? -0.2 : 0.2}>
                  <div className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Thumbnail */}
                      <div
                        className="h-16 w-16 rounded-md shrink-0 flex items-center justify-center overflow-hidden"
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
                          <div
                            className="font-display font-bold text-lg"
                            style={{ color: post.brand.primaryColor || "#F5A623" }}
                          >
                            {post.event.name[0]}
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-display font-bold text-base">{post.event.name}</h3>
                            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
                              {post.brand.businessName} · {formatDate(post.createdAt)}
                            </div>
                          </div>
                          <Stamp variant={getStatusVariant(post.status) as any} rotate={-8}>
                            {post.status}
                          </Stamp>
                        </div>
                        <p className="text-sm text-ink/70 mt-2 line-clamp-1">
                          {post.caption ?? "No caption yet"}
                        </p>
                      </div>

                      {/* Actions */}
                      {post.status !== "DELIVERED" && (
                        <div className="flex flex-col gap-1 shrink-0">
                          <button
                            onClick={() => handleDeliver(post.id)}
                            disabled={delivering === post.id}
                            className="text-[11px] font-mono uppercase tracking-widest text-marigold hover:text-ink disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {delivering === post.id ? "Sending..." : "Send to WhatsApp"}
                          </button>
                          <button
                            onClick={() => handleStatusChange(post.id, "DELIVERED")}
                            className="text-[11px] font-mono uppercase tracking-widest text-sage hover:text-ink"
                          >
                            Mark delivered
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </TicketStub>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
