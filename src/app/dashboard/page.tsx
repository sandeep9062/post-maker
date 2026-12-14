"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { TicketStub, Stamp } from "@/components/TicketStub";

interface DashboardData {
  stats: {
    totalPosts: number;
    delivered: number;
    rendered: number;
    pending: number;
    upcomingEvents: number;
  };
  brand: {
    businessName: string;
    industry: string | null;
    primaryColor: string;
  } | null;
  settings: {
    deliveryTime: string;
    timezone: string;
    whatsappNumber: string | null;
    formats: string[];
  } | null;
  upcomingDeliveries: {
    id: string;
    imageUrl: string | null;
    caption: string | null;
    status: string;
    createdAt: string;
    brand: { businessName: string; primaryColor: string; logoUrl: string | null };
    event: { name: string; date: string; category: string; region: string | null };
  }[];
}

const statusStyle: Record<string, { variant: "sage" | "marigold" | "ember"; label: string }> = {
  DELIVERED: { variant: "sage", label: "DELIVERED" },
  RENDERED: { variant: "marigold", label: "READY" },
  PENDING: { variant: "ember", label: "PENDING" },
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/dashboard/stats")
      .then((r) => r.json())
      .then((body) => {
        if (body.error) throw new Error(body.error);
        setData(body);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="font-display text-4xl font-bold">Dashboard</h1>
        <div className="text-ink/50 py-12 text-center">Loading your dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <h1 className="font-display text-4xl font-bold">Dashboard</h1>
        <div className="bg-ember/10 border border-ember/20 rounded p-4 text-sm text-ember">
          {error}
        </div>
      </div>
    );
  }

  const s = data?.stats;
  const settings = data?.settings;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="font-mono text-[11px] uppercase tracking-widest text-ember">
          {s && s.upcomingEvents > 0
            ? `${s.upcomingEvents} upcoming festival dates`
            : "Your deliveries"}
        </div>
        <h1 className="font-display text-4xl font-bold mt-1">Dashboard</h1>
        <p className="text-ink/60 mt-2">
          Welcome back! Here's what's happening with your deliveries.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <TicketStub hover={false}>
          <div className="p-4">
            <div className="font-display font-bold text-2xl text-ink">{s?.totalPosts ?? 0}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
              Total Posts
            </div>
          </div>
        </TicketStub>
        <TicketStub hover={false}>
          <div className="p-4">
            <div className="font-display font-bold text-2xl text-sage">{s?.delivered ?? 0}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
              Delivered
            </div>
          </div>
        </TicketStub>
        <TicketStub hover={false}>
          <div className="p-4">
            <div className="font-display font-bold text-2xl text-marigold">{s?.rendered ?? 0}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
              Ready
            </div>
          </div>
        </TicketStub>
        <TicketStub hover={false}>
          <div className="p-4">
            <div className="font-display font-bold text-2xl text-ember">{s?.pending ?? 0}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
              Pending
            </div>
          </div>
        </TicketStub>
      </div>

      {/* Upcoming deliveries */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold">Recent Posts</h2>
          <Link
            href="/dashboard/posts"
            className="text-xs font-mono uppercase tracking-widest text-ember hover:text-ink transition-colors"
          >
            View all →
          </Link>
        </div>
        {(data?.upcomingDeliveries?.length ?? 0) === 0 ? (
          <TicketStub>
            <div className="p-12 text-center">
              <div className="text-ink/50 mb-2">No posts yet</div>
              <div className="text-sm text-ink/40">
                Your generated festival posts will appear here once the daily generator runs.
              </div>
            </div>
          </TicketStub>
        ) : (
          <div className="grid md:grid-cols-3 gap-5">
            {data!.upcomingDeliveries.map((post, i) => {
              const st = statusStyle[post.status] ?? statusStyle.PENDING;
              return (
                <TicketStub key={post.id} rotate={i % 2 === 0 ? -0.5 : 0.5}>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                        {formatDate(post.createdAt)}
                      </div>
                      <Stamp variant={st.variant} rotate={-8}>
                        {st.label}
                      </Stamp>
                    </div>
                    <div
                      className="aspect-square rounded-md mb-3 flex items-center justify-center"
                      style={{
                        background: `linear-gradient(140deg, ${post.brand.primaryColor}20, ${post.brand.primaryColor}40)`,
                      }}
                    >
                      {post.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.imageUrl}
                          alt={post.event.name}
                          className="w-full h-full object-cover rounded-md"
                        />
                      ) : (
                        <div className="text-center">
                          <div
                            className="font-display font-bold text-2xl mb-1"
                            style={{ color: post.brand.primaryColor }}
                          >
                            {post.event.name}
                          </div>
                          <div className="text-xs text-ink/60">{post.brand.businessName}</div>
                        </div>
                      )}
                    </div>
                    <div className="tear my-3" />
                    <div className="text-sm text-ink/70 line-clamp-2">
                      {post.caption ?? "No caption yet — the AI will write one."}
                    </div>
                  </div>
                </TicketStub>
              );
            })}
          </div>
        )}
      </section>

      {/* Quick links */}
      <div className="grid md:grid-cols-3 gap-5">
        <Link href="/dashboard/brand">
          <TicketStub>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold text-lg">Brand Profile</h3>
                <Stamp variant="sage" rotate={-6}>
                  {data?.brand ? "ACTIVE" : "SETUP"}
                </Stamp>
              </div>
              <p className="text-sm text-ink/60 mb-4">
                Manage your brand identity and visual preferences
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="h-12 w-12 rounded-lg flex items-center justify-center font-display font-bold text-xl"
                  style={{ background: data?.brand?.primaryColor ?? "#F5A623", color: "#1B1B3A" }}
                >
                  {(data?.brand?.businessName ?? "?")[0]?.toUpperCase() ?? "?"}
                </div>
                <div>
                  <div className="font-display font-bold">
                    {data?.brand?.businessName ?? "Not set up yet"}
                  </div>
                  <div className="text-xs text-ink/60">
                    {data?.brand?.industry ?? "Add your business details"}
                  </div>
                </div>
              </div>
            </div>
          </TicketStub>
        </Link>

        <Link href="/dashboard/posts">
          <TicketStub>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold text-lg">Post Library</h3>
                <Stamp variant="marigold" rotate={7}>
                  {s?.totalPosts ?? 0} POSTS
                </Stamp>
              </div>
              <p className="text-sm text-ink/60 mb-4">Browse and manage all your generated posts</p>
              <div className="flex items-center justify-between text-xs text-ink/60">
                <span>{s?.delivered ?? 0} delivered</span>
                <span>{s?.pending ?? 0} pending</span>
                <span>{s?.rendered ?? 0} ready</span>
              </div>
            </div>
          </TicketStub>
        </Link>

        <Link href="/dashboard/settings">
          <TicketStub>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold text-lg">Delivery Settings</h3>
                <Stamp variant="marigold" rotate={7}>
                  {settings?.deliveryTime ?? "08:00"}
                </Stamp>
              </div>
              <p className="text-sm text-ink/60 mb-4">Configure your delivery preferences</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-ink/60">WhatsApp</span>
                  <span className="font-mono">{settings?.whatsappNumber ?? "Not set"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink/60">Timezone</span>
                  <span className="font-mono">
                    {settings?.timezone?.split("/")[1]?.replace("_", " ") ?? "IST"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink/60">Formats</span>
                  <span className="font-mono">{settings?.formats?.join(", ") ?? "1:1, 9:16"}</span>
                </div>
              </div>
            </div>
          </TicketStub>
        </Link>
      </div>
    </div>
  );
}
