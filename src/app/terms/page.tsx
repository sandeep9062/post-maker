"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { NewsletterForm } from "@/components/NewsletterForm";

export default function TermsPage() {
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
            Terms of <span className="text-marigold">Service</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/70">
            The rules of the envelope. Clear, fair, and designed to protect both you and us.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-paper/50">
            Last updated: January 2026
          </p>
        </div>
      </section>

      {/* TERMS CONTENT */}
      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {termsSections.map((section, i) => (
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

          {/* Contact Section */}
          <div className="mt-12 max-w-3xl mx-auto">
            <TicketStub rotate={0}>
              <div className="p-8 text-center">
                <Stamp variant="marigold" rotate={-8}>
                  QUESTIONS?
                </Stamp>
                <h3 className="font-display font-bold text-2xl text-ink mt-6 mb-3">
                  Still have questions?
                </h3>
                <p className="text-ink/70 mb-6">
                  We read every email. If something is unclear, we will clarify it.
                </p>
                <a
                  href="mailto:hello@postmarkdeliveries.com"
                  className="inline-flex items-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.2)] hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.2)] transition-all"
                >
                  Email us at hello@postmarkdeliveries.com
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

const termsSections = [
  {
    title: "Acceptance of Terms",
    stamp: "AGREEMENT",
    content:
      "By creating an account and using Postmark Deliveries ('the Service'), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Service.",
  },
  {
    title: "Description of Service",
    stamp: "SERVICE",
    content:
      "Postmark Deliveries is a SaaS platform that automatically generates branded social media posts for festivals and holidays, and delivers them to your WhatsApp or email on a scheduled basis. The Service includes brand profile management, an AI-powered caption generator, and a post library.",
  },
  {
    title: "Subscription Plans",
    stamp: "BILLING",
    content:
      "The Service offers three subscription tiers: Starter, Pro, and Agency. Each plan includes a 14-day free trial. After the trial, billing is monthly. You may cancel at any time. Refunds are handled on a case-by-case basis.",
  },
  {
    title: "User Responsibilities",
    stamp: "YOUR ROLE",
    content:
      "You are responsible for the accuracy of your brand profile information, including logo ownership and contact details. You agree not to use the Service for unlawful activities or to generate content that infringes on third-party rights.",
  },
  {
    title: "AI-Generated Content",
    stamp: "AI · TUNED",
    content:
      "Captions and images are generated using AI (Google Gemini and Satori). While we strive for quality, AI-generated content may occasionally contain errors. You are responsible for reviewing posts before sharing them publicly.",
  },
  {
    title: "Data & Privacy",
    stamp: "PRIVATE",
    content:
      "We store your email, brand profile, and delivery preferences. See our Privacy Policy for full details on how we collect, use, and protect your data.",
  },
  {
    title: "Limitation of Liability",
    stamp: "LEGAL",
    content:
      "The Service is provided 'as is' without warranties. We are not liable for missed deliveries, AI-generated content errors, or business losses resulting from the use of the Service.",
  },
];
