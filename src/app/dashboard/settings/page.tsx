"use client";

import { useState, useEffect } from "react";
import { TicketStub, Stamp } from "@/components/TicketStub";

interface Settings {
  deliveryTime: string;
  timezone: string;
  whatsappNumber: string | null;
  backupEmail: string | null;
  formats: string[];
  autoRegenerate: boolean;
  emailNotifications: boolean;
  whatsappNotifications: boolean;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    deliveryTime: "08:00",
    timezone: "Asia/Kolkata",
    whatsappNumber: "",
    backupEmail: "",
    formats: ["1:1 square", "9:16 story"],
    autoRegenerate: true,
    emailNotifications: true,
    whatsappNotifications: true,
  });
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((body) => {
        if (body.error) throw new Error(body.error);
        if (body.settings) {
          setSettings({
            deliveryTime: body.settings.deliveryTime,
            timezone: body.settings.timezone,
            whatsappNumber: body.settings.whatsappNumber ?? "",
            backupEmail: body.settings.backupEmail ?? "",
            formats: body.settings.formats ?? ["1:1 square", "9:16 story"],
            autoRegenerate: body.settings.autoRegenerate,
            emailNotifications: body.settings.emailNotifications,
            whatsappNotifications: body.settings.whatsappNotifications,
          });
        }
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage("");
    setError("");

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          deliveryTime: settings.deliveryTime,
          timezone: settings.timezone,
          whatsappNumber: settings.whatsappNumber || null,
          backupEmail: settings.backupEmail || null,
          formats: settings.formats,
          autoRegenerate: settings.autoRegenerate,
          emailNotifications: settings.emailNotifications,
          whatsappNotifications: settings.whatsappNotifications,
        }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Failed to save");
      setSaveMessage("Settings saved successfully!");
      setTimeout(() => setSaveMessage(""), 3000);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setIsSaving(false);
    }
  };

  const toggleFormat = (format: string) => {
    setSettings((prev) => ({
      ...prev,
      formats: prev.formats.includes(format)
        ? prev.formats.filter((f) => f !== format)
        : [...prev.formats, format],
    }));
  };

  if (loading) {
    return <div className="text-ink/50 py-12 text-center">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-4xl font-bold">Settings</h1>
        <p className="text-ink/60 mt-2">Configure your delivery preferences and notifications</p>
      </div>

      {/* Save message */}
      {saveMessage && (
        <div className="bg-sage/10 border border-sage/30 rounded p-4 text-sm text-sage">
          {saveMessage}
        </div>
      )}
      {error && (
        <div className="bg-ember/10 border border-ember/20 rounded p-4 text-sm text-ember">
          {error}
        </div>
      )}

      {/* Delivery Settings */}
      <TicketStub>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-xl">Delivery Settings</h3>
            <Stamp variant="marigold" rotate={7}>
              {settings.deliveryTime} ·{" "}
              {settings.timezone.split("/")[1]?.replace("_", " ") || settings.timezone}
            </Stamp>
          </div>

          <div className="space-y-5">
            {/* Delivery Time */}
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                Delivery Time
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="time"
                  value={settings.deliveryTime}
                  onChange={(e) => setSettings({ ...settings, deliveryTime: e.target.value })}
                  className="px-3 py-2 rounded border border-ink/20 bg-paper text-sm font-mono focus:outline-none focus:ring-2 focus:ring-marigold"
                />
                <span className="text-sm text-ink/60">24-hour format</span>
              </div>
            </div>

            {/* Timezone */}
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                Timezone
              </label>
              <select
                value={settings.timezone}
                onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              >
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="America/New_York">America/New_York (EST)</option>
                <option value="America/Los_Angeles">America/Los_Angeles (PST)</option>
                <option value="Europe/London">Europe/London (GMT)</option>
                <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                <option value="Asia/Singapore">Asia/Singapore (SGT)</option>
              </select>
            </div>

            {/* WhatsApp Number */}
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                WhatsApp Number
              </label>
              <input
                type="tel"
                value={settings.whatsappNumber ?? ""}
                onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                placeholder="+91 98765 43210"
              />
              <p className="text-xs text-ink/50 mt-1">
                Posts will be delivered to this WhatsApp number
              </p>
            </div>

            {/* Backup Email */}
            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2 block">
                Backup Email
              </label>
              <input
                type="email"
                value={settings.backupEmail ?? ""}
                onChange={(e) => setSettings({ ...settings, backupEmail: e.target.value })}
                className="w-full px-3 py-2 rounded border border-ink/20 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                placeholder="backup@example.com"
              />
              <p className="text-xs text-ink/50 mt-1">
                Posts will also be sent to this email as a backup
              </p>
            </div>
          </div>
        </div>
      </TicketStub>

      {/* Post Formats */}
      <TicketStub>
        <div className="p-6">
          <h3 className="font-display font-bold text-xl mb-4">Post Formats</h3>
          <p className="text-sm text-ink/60 mb-4">
            Select the formats you want for your generated posts
          </p>

          <div className="space-y-3">
            {["1:1 square", "9:16 story", "4:5 portrait", "16:9 landscape"].map((format) => (
              <label
                key={format}
                className="flex items-center gap-3 p-3 rounded border border-ink/10 hover:bg-ink/5 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={settings.formats.includes(format)}
                  onChange={() => toggleFormat(format)}
                  className="w-4 h-4 rounded border-ink/20 text-marigold focus:ring-marigold"
                />
                <span className="text-sm">{format}</span>
              </label>
            ))}
          </div>
        </div>
      </TicketStub>

      {/* Notifications */}
      <TicketStub>
        <div className="p-6">
          <h3 className="font-display font-bold text-xl mb-4">Notifications</h3>

          <div className="space-y-4">
            {/* Auto-regenerate */}
            <div className="flex items-center justify-between p-4 rounded border border-ink/10">
              <div>
                <div className="font-semibold text-sm">Auto-regenerate failed posts</div>
                <div className="text-xs text-ink/60 mt-1">
                  Automatically regenerate posts that fail to deliver
                </div>
              </div>
              <button
                onClick={() =>
                  setSettings({ ...settings, autoRegenerate: !settings.autoRegenerate })
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.autoRegenerate ? "bg-marigold" : "bg-ink/20"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-paper transition-transform ${
                    settings.autoRegenerate ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Email notifications */}
            <div className="flex items-center justify-between p-4 rounded border border-ink/10">
              <div>
                <div className="font-semibold text-sm">Email notifications</div>
                <div className="text-xs text-ink/60 mt-1">
                  Receive email updates about your deliveries
                </div>
              </div>
              <button
                onClick={() =>
                  setSettings({ ...settings, emailNotifications: !settings.emailNotifications })
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.emailNotifications ? "bg-marigold" : "bg-ink/20"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-paper transition-transform ${
                    settings.emailNotifications ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* WhatsApp notifications */}
            <div className="flex items-center justify-between p-4 rounded border border-ink/10">
              <div>
                <div className="font-semibold text-sm">WhatsApp notifications</div>
                <div className="text-xs text-ink/60 mt-1">
                  Receive WhatsApp notifications for delivery confirmations
                </div>
              </div>
              <button
                onClick={() =>
                  setSettings({
                    ...settings,
                    whatsappNotifications: !settings.whatsappNotifications,
                  })
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.whatsappNotifications ? "bg-marigold" : "bg-ink/20"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-paper transition-transform ${
                    settings.whatsappNotifications ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </TicketStub>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-6 py-3 bg-marigold text-ink rounded font-semibold hover:bg-marigold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
