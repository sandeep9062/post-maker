"use client";

import { useState, useEffect } from "react";
import { TicketStub, Stamp } from "@/components/TicketStub";

interface BrandData {
  id: string;
  businessName: string;
  industry: string | null;
  website: string | null;
  phone: string | null;
  primaryColor: string;
  logoUrl: string | null;
}

export default function BrandProfilePage() {
  const [brand, setBrand] = useState<BrandData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    website: "",
    phone: "",
    primaryColor: "#F5A623",
    logoUrl: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/brand")
      .then((r) => r.json())
      .then((body) => {
        if (body.error) throw new Error(body.error);
        if (body.brand) {
          setBrand(body.brand);
          setFormData({
            businessName: body.brand.businessName ?? "",
            industry: body.brand.industry ?? "",
            website: body.brand.website ?? "",
            phone: body.brand.phone ?? "",
            primaryColor: body.brand.primaryColor ?? "#F5A623",
            logoUrl: body.brand.logoUrl ?? "",
          });
        }
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!formData.businessName.trim()) {
      setError("Business name is required");
      return;
    }
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/brand", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: formData.businessName.trim(),
          industry: formData.industry.trim() || null,
          website: formData.website.trim() || null,
          phone: formData.phone.trim() || null,
          primaryColor: formData.primaryColor,
          logoUrl: formData.logoUrl.trim() || null,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to save");
      setBrand(data.brand);
      setIsEditing(false);
      setMessage("Brand profile saved successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-ink/50 py-12 text-center">Loading brand profile...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-4xl font-bold">Brand Profile</h1>
        <p className="text-ink/60 mt-2">Manage your brand identity and visual preferences</p>
      </div>

      {message && (
        <div className="bg-sage/10 border border-sage/30 rounded p-4 text-sm text-sage">
          {message}
        </div>
      )}
      {error && (
        <div className="bg-ember/10 border border-ember/20 rounded p-4 text-sm text-ember">
          {error}
        </div>
      )}

      {/* Brand Card */}
      <TicketStub>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-xl">Brand Information</h3>
            <Stamp variant={brand ? "sage" : "marigold"} rotate={-6}>
              {brand ? "ACTIVE" : "SETUP REQUIRED"}
            </Stamp>
          </div>

          {!isEditing ? (
            <div className="space-y-6">
              {/* Logo and basic info */}
              <div className="flex items-start gap-6">
                <div
                  className="h-24 w-24 rounded-lg flex items-center justify-center font-display font-bold text-4xl shrink-0 overflow-hidden"
                  style={{
                    background: brand?.primaryColor ?? "#F5A623",
                    color: "#1B1B3A",
                  }}
                >
                  {brand?.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={brand.logoUrl} alt="logo" className="w-full h-full object-contain" />
                  ) : (
                    (brand?.businessName?.[0]?.toUpperCase() ?? "?")
                  )}
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-1">
                      Business Name
                    </div>
                    <div className="font-display font-bold text-lg">
                      {brand?.businessName ?? "Not set up yet"}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-1">
                      Industry
                    </div>
                    <div className="text-sm">{brand?.industry ?? "Not set"}</div>
                  </div>
                </div>
              </div>

              {/* Details grid */}
              <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-ink/10">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-1">
                    Website
                  </div>
                  <div className="text-sm">{brand?.website || "Not set"}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-1">
                    Phone
                  </div>
                  <div className="text-sm">{brand?.phone || "Not set"}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-1">
                    Logo URL
                  </div>
                  <div className="text-sm truncate">{brand?.logoUrl || "Not set"}</div>
                </div>
              </div>

              {/* Color palette */}
              <div className="pt-4 border-t border-ink/10">
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-3">
                  Primary Color
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="h-12 w-12 rounded-lg border border-ink/10"
                    style={{ background: brand?.primaryColor ?? "#F5A623" }}
                  />
                  <div className="font-mono text-sm">{brand?.primaryColor ?? "#F5A623"}</div>
                </div>
              </div>

              <button
                onClick={() => setIsEditing(true)}
                className="mt-4 text-xs font-mono uppercase tracking-widest text-ember hover:text-ink transition-colors"
              >
                {brand ? "Edit brand →" : "Set up your brand →"}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Business Name *
                </label>
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Industry
                </label>
                <input
                  type="text"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  placeholder="e.g. Food & Beverage, Gym, Real Estate"
                  className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Website
                </label>
                <input
                  type="text"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://example.com"
                  className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Phone
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Logo URL
                </label>
                <input
                  type="text"
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                  placeholder="https://example.com/logo.png (direct image URL)"
                  className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm font-mono focus:outline-none focus:ring-2 focus:ring-marigold"
                />
                <p className="text-xs text-ink/50 mt-1">
                  Paste a direct URL to your logo image (PNG/JPG with transparency preferred).
                </p>
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                  Primary Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="h-10 w-20 rounded border border-ink/20 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="flex-1 px-3 py-2 rounded border border-ink/20 bg-paper text-sm font-mono focus:outline-none focus:ring-2 focus:ring-marigold"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-4 py-2 bg-marigold text-ink rounded text-sm font-semibold hover:bg-marigold/90 transition-colors disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  onClick={() => {
                    if (brand) {
                      setFormData({
                        businessName: brand.businessName,
                        industry: brand.industry ?? "",
                        website: brand.website ?? "",
                        phone: brand.phone ?? "",
                        primaryColor: brand.primaryColor ?? "#F5A623",
                        logoUrl: brand.logoUrl ?? "",
                      });
                    }
                    setIsEditing(false);
                  }}
                  className="px-4 py-2 border border-ink/20 rounded text-sm hover:bg-ink/5 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </TicketStub>

      {/* Brand Guidelines */}
      <TicketStub>
        <div className="p-6">
          <h3 className="font-display font-bold text-xl mb-4">Brand Guidelines</h3>
          <div className="space-y-4 text-sm text-ink/70">
            <p>
              Your brand profile helps Postmark create consistent, on-brand content for all your
              festival and holiday posts. The primary color will be used as the accent color in
              generated posts.
            </p>
            <div className="bg-midnight/5 rounded p-4 border border-ink/10">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2">
                Tip
              </div>
              <p className="text-sm">
                Choose a primary color that represents your brand. This color will appear in the
                corners and accents of your generated posts.
              </p>
            </div>
          </div>
        </div>
      </TicketStub>
    </div>
  );
}
