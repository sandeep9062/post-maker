"use client";

import { useState, useEffect, useCallback } from "react";
import { TicketStub, Stamp } from "@/components/TicketStub";

interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  businessName?: string | null;
  status: "ACTIVE" | "INACTIVE" | "PENDING";
  joinedAt: string;
  lastDelivery?: string | null;
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "ACTIVE" | "INACTIVE" | "PENDING">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newClient, setNewClient] = useState({ name: "", email: "", phone: "", businessName: "" });

  const loadClients = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/clients");
      const body = await res.json();
      if (body.error) throw new Error(body.error);
      setClients(body.clients ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load clients");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadClients();
  }, [loadClients]);

  const filteredClients = clients.filter((client) => {
    const matchesFilter = filter === "all" || client.status === filter;
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (client.businessName?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    return matchesFilter && matchesSearch;
  });

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "sage";
      case "INACTIVE":
        return "ink";
      case "PENDING":
        return "marigold";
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

  const handleAddClient = async () => {
    if (!newClient.name.trim() || !newClient.email.trim()) {
      setError("Name and email are required");
      return;
    }
    try {
      const res = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newClient.name.trim(),
          email: newClient.email.trim(),
          phone: newClient.phone.trim() || null,
          businessName: newClient.businessName.trim() || null,
        }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Failed to add client");
      setClients((prev) => [body.client, ...prev]);
      setNewClient({ name: "", email: "", phone: "", businessName: "" });
      setShowAddForm(false);
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to add client");
    }
  };

  const handleStatusChange = async (clientId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/clients/${clientId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Failed");
      setClients((prev) =>
        prev.map((c) => (c.id === clientId ? { ...c, status: newStatus as Client["status"] } : c)),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update");
    }
  };

  const stats = {
    total: clients.length,
    active: clients.filter((c) => c.status === "ACTIVE").length,
    inactive: clients.filter((c) => c.status === "INACTIVE").length,
    pending: clients.filter((c) => c.status === "PENDING").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold">Clients</h1>
          <p className="text-ink/60 mt-2">Manage your client accounts and delivery preferences</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-marigold text-ink rounded text-sm font-semibold hover:bg-marigold/90 transition-colors"
        >
          {showAddForm ? "Cancel" : "+ Add Client"}
        </button>
      </div>

      {error && (
        <div className="bg-ember/10 border border-ember/20 rounded p-4 text-sm text-ember">
          {error}
        </div>
      )}

      {/* Add client form */}
      {showAddForm && (
        <TicketStub>
          <div className="p-6 space-y-4">
            <h3 className="font-display font-bold text-xl">Add New Client</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Name *
                </label>
                <input
                  type="text"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Email *
                </label>
                <input
                  type="email"
                  value={newClient.email}
                  onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Phone
                </label>
                <input
                  type="text"
                  value={newClient.phone}
                  onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Business Name
                </label>
                <input
                  type="text"
                  value={newClient.businessName}
                  onChange={(e) => setNewClient({ ...newClient, businessName: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
              </div>
            </div>
            <button
              onClick={handleAddClient}
              className="px-4 py-2 bg-marigold text-ink rounded text-sm font-semibold hover:bg-marigold/90 transition-colors"
            >
              Add Client
            </button>
          </div>
        </TicketStub>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <TicketStub hover={false}>
          <div className="p-4 text-center">
            <div className="font-display font-bold text-2xl text-ink">{stats.total}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
              Total Clients
            </div>
          </div>
        </TicketStub>
        <TicketStub hover={false}>
          <div className="p-4 text-center">
            <div className="font-display font-bold text-2xl text-sage">{stats.active}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
              Active
            </div>
          </div>
        </TicketStub>
        <TicketStub hover={false}>
          <div className="p-4 text-center">
            <div className="font-display font-bold text-2xl text-ink/40">{stats.inactive}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
              Inactive
            </div>
          </div>
        </TicketStub>
        <TicketStub hover={false}>
          <div className="p-4 text-center">
            <div className="font-display font-bold text-2xl text-marigold">{stats.pending}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
              Pending
            </div>
          </div>
        </TicketStub>
      </div>

      {/* Filters and search */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 text-sm font-mono uppercase tracking-widest rounded transition-colors ${
              filter === "all" ? "bg-marigold text-ink" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("ACTIVE")}
            className={`px-4 py-2 text-sm font-mono uppercase tracking-widest rounded transition-colors ${
              filter === "ACTIVE" ? "bg-sage text-ink" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("INACTIVE")}
            className={`px-4 py-2 text-sm font-mono uppercase tracking-widest rounded transition-colors ${
              filter === "INACTIVE" ? "bg-ink text-paper" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
            }`}
          >
            Inactive
          </button>
          <button
            onClick={() => setFilter("PENDING")}
            className={`px-4 py-2 text-sm font-mono uppercase tracking-widest rounded transition-colors ${
              filter === "PENDING" ? "bg-marigold text-ink" : "bg-ink/5 text-ink/70 hover:bg-ink/10"
            }`}
          >
            Pending
          </button>
        </div>

        <input
          type="text"
          placeholder="Search clients..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="px-4 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold w-64"
        />
      </div>

      {loading && <div className="text-ink/50 py-12 text-center">Loading clients...</div>}

      {/* Clients list */}
      {!loading && (
        <div className="space-y-3">
          {filteredClients.length === 0 ? (
            <TicketStub>
              <div className="p-12 text-center">
                <div className="text-ink/50 mb-2">No clients found</div>
                <div className="text-sm text-ink/40">
                  {filter === "all"
                    ? "Add your first client to get started"
                    : `No ${filter.toLowerCase()} clients`}
                </div>
              </div>
            </TicketStub>
          ) : (
            filteredClients.map((client, i) => (
              <TicketStub key={client.id} rotate={i % 2 === 0 ? -0.2 : 0.2}>
                <div className="p-5">
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="h-12 w-12 rounded-full bg-marigold/20 flex items-center justify-center font-display font-bold text-marigold text-lg shrink-0">
                      {client.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()
                        .slice(0, 2)}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-display font-bold text-base">{client.name}</h3>
                          <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mt-1">
                            {client.email}
                          </div>
                          {client.phone && (
                            <div className="text-xs text-ink/60 mt-1">{client.phone}</div>
                          )}
                        </div>
                        <Stamp variant={getStatusVariant(client.status) as any} rotate={-8}>
                          {client.status}
                        </Stamp>
                      </div>

                      <div className="flex items-center gap-4 mt-3 text-xs text-ink/60">
                        {client.businessName && (
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                              Brand:
                            </span>{" "}
                            {client.businessName}
                          </div>
                        )}
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                            Joined:
                          </span>{" "}
                          {formatDate(client.joinedAt)}
                        </div>
                        {client.lastDelivery && (
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                              Last delivery:
                            </span>{" "}
                            {formatDate(client.lastDelivery)}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                      {client.status !== "ACTIVE" && (
                        <button
                          onClick={() => handleStatusChange(client.id, "ACTIVE")}
                          className="text-[11px] font-mono uppercase tracking-widest text-sage hover:text-ink"
                        >
                          Activate
                        </button>
                      )}
                      {client.status === "ACTIVE" && (
                        <button
                          onClick={() => handleStatusChange(client.id, "INACTIVE")}
                          className="text-[11px] font-mono uppercase tracking-widest text-ink/60 hover:text-ember"
                        >
                          Deactivate
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </TicketStub>
            ))
          )}
        </div>
      )}
    </div>
  );
}
