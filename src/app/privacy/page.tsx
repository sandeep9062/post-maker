"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { NewsletterForm } from "@/components/NewsletterForm";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="absolute inset-0 starfield opacity-70" aria-hidden />
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(1200px 500px at 80% -10%, rgba(245,166,35,0.18), transparent 60%)",
          }}
        />
        <SiteHeader theme="dark" />
        <div className="relative mx-auto max-w-7xl px-6 pt-10 pb-24">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-marigold border border-marigold/40 rounded-full px-3 py-1 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-marigold animate-pulse" />
            Postmarked · Delivered daily at 8 AM
          </div>
          <h1 className="font-display font-black leading-[0.98] text-5xl sm:text-6xl lg:text-7xl tracking-tight max-w-3xl">
            Privacy <span className="text-marigold">Policy</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/70">
            Your data stays in the envelope. We never sell, share, or misuse what you entrust to us.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-paper/50">
            Last updated: January 2026
          </p>
        </div>
      </section>

      {/* PRIVACY CONTENT */}
      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {privacySections.map((section, i) => (
              <TicketStub key={section.title} rotate={i % 2 === 0 ? -0.7 : 0.6}>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <Stamp
                      variant={i % 3 === 0 ? "marigold" : i % 3 === 1 ? "ember" : "sage"}
                      rotate={i % 2 === 0 ? -10 : 8}
                    >
                      {section.stamp}
                    </Stamp>
                  </div>
                  <h3 className="font-display font-bold text-xl text-ink mb-3">{section.title}</h3>
                  <p className="text-sm text-ink/70 leading-relaxed">{section.content}</p>
                </div>
              </TicketStub>
            ))}
          </div>

          {/* Your Rights Section */}
          <div className="mt-12 max-w-3xl mx-auto">
            <TicketStub rotate={0}>
              <div className="p-8 text-center">
                <Stamp variant="sage" rotate={-8}>
                  YOUR RIGHTS
                </Stamp>
                <h3 className="font-display font-bold text-2xl text-ink mt-6 mb-3">
                  You are in control
                </h3>
                <p className="text-ink/70 mb-6">
                  Access, correct, or delete your data anytime. Update your brand profile and
                  delivery settings from the dashboard. To delete your account, use the Danger Zone
                  in Settings or contact us.
                </p>
                <a
                  href="mailto:hello@postmarkdeliveries.com"
                  className="inline-flex items-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.2)] hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.2)] transition-all"
                >
                  Contact us about your data
                </a>
              </div>
            </TicketStub>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-ink text-paper py-24 relative overflow-hidden">
        <div className="absolute inset-0 starfield opacity-50" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-marigold mb-6">
            <span className="h-px w-8 bg-marigold" /> Postmarked · Ready to send{" "}
            <span className="h-px w-8 bg-marigold" />
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black leading-tight">
            Set it up once. <br />
            Get <span className="text-marigold">delivered</span> all year.
          </h2>
          <p className="mt-6 text-paper/70 max-w-xl mx-auto">
            Drop your email like an address on an envelope. We will take it from there.
          </p>
          <NewsletterForm />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

const privacySections = [
  {
    title: "Information We Collect",
    stamp: "COLLECT",
    content:
      "When you create an account, we collect your name, email address, and a hashed password. When you set up your brand profile, we store your business name, industry, logo URL, primary color, website, and phone number. We also store your delivery preferences (WhatsApp number, backup email, timezone, and notification settings).",
  },
  {
    title: "How We Use Your Data",
    stamp: "USAGE",
    content:
      "Your data is used to generate branded social media posts, deliver them to your WhatsApp or email, and display them in your dashboard. We do not sell your data to third parties.",
  },
  {
    title: "AI Processing",
    stamp: "AI · TUNED",
    content:
      "Captions are generated using Google Gemini, and images are rendered using Satori. Your brand name, industry, and event name are sent to these services to generate content. No sensitive personal data (like passwords) is ever sent to AI services.",
  },
  {
    title: "Data Storage",
    stamp: "STORAGE",
    content:
      "Your data is stored in a PostgreSQL database hosted on Neon. Generated post images are stored in your configured storage backend (local filesystem, S3, or Cloudinary). Session tokens are stored as HTTP-only cookies.",
  },
  {
    title: "Data Retention",
    stamp: "RETAIN",
    content:
      "We retain your data for as long as your account is active. You may request deletion of your account and all associated data at any time by contacting us.",
  },
  {
    title: "Cookies",
    stamp: "COOKIES",
    content:
      "We use essential cookies for authentication. The session_token cookie keeps you logged in. We do not use tracking or advertising cookies.",
  },
];
