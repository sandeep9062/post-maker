import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { PostPreview } from "@/components/PostPreview";
import Link from "next/link";

export const metadata = {
  title: "Features — Postmark Delivered Before Your Morning Coffee",
  description:
    "Every festival, every holiday, on-brand social posts delivered to your WhatsApp at 8 AM. Zero logins. Zero templates. Just delivered.",
};

export default function FeaturesPage() {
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
        <div className="relative mx-auto max-w-7xl px-6 pt-10 pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-marigold border border-marigold/40 rounded-full px-3 py-1 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-marigold animate-pulse" />
              Postmarked · Delivered daily at 8 AM
            </div>
            <h1 className="font-display font-black leading-[0.98] text-5xl sm:text-6xl lg:text-7xl tracking-tight">
              Six things we <br />
              <span className="text-marigold">quietly handle</span> <br />
              so {"don't"} have to.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-paper/70">
              From your logo to your WhatsApp at 8 AM — every festival, every holiday, every local
              moment. On-brand. Done.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#start"
                className="inline-flex items-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.35)] hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.35)] transition-all"
              >
                Start free trial
              </a>
              <a
                href="#deep-dive"
                className="inline-flex items-center gap-2 rounded-md border border-paper/25 px-5 py-3 text-sm font-semibold text-paper hover:border-marigold hover:text-marigold transition-colors"
              >
                See how it works →
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-xs font-mono uppercase tracking-widest text-paper/50">
              <span>· No credit card</span>
              <span>· 14 days free</span>
              <span>· Cancel any morning</span>
            </div>
          </div>

          {/* Ticket rail */}
          <div className="relative h-[520px]" id="sample">
            <div className="absolute inset-0 flex items-center">
              <div className="flex gap-6 pr-6 -mr-20">
                {heroTickets.map((t, i) => (
                  <div
                    key={t.brand}
                    className="animate-mail-slide"
                    style={
                      {
                        animationDelay: `${i * 90}ms`,
                        "--rot": `${t.rot}deg`,
                      } as React.CSSProperties
                    }
                  >
                    <div
                      className="animate-drift"
                      style={
                        {
                          animationDelay: `${i * 300}ms`,
                          "--rot": `${t.rot}deg`,
                        } as React.CSSProperties
                      }
                    >
                      <TicketStub className="w-[220px]" hover>
                        <div className="p-3">
                          <PostPreview
                            brandName={t.brand}
                            brandInitial={t.initial}
                            festival={t.festival}
                            greeting={t.greeting}
                            bgFrom={t.bgFrom}
                            bgTo={t.bgTo}
                            accent={t.accent}
                            ink={t.ink}
                            icon={t.icon}
                          />
                          <div className="tear my-3" />
                          <div className="flex items-center justify-between">
                            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60">
                              {t.festival.split("·")[1]?.trim()}
                            </div>
                            <Stamp variant="marigold" rotate={-10}>
                              ✓ Delivered
                            </Stamp>
                          </div>
                        </div>
                      </TicketStub>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* fade edges */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink to-transparent" />
          </div>
        </div>
      </section>

      {/* QUICK GRID — condensed feature cards */}
      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionEyebrow>{"What's"} in the envelope</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Six things Postmark quietly handles <br /> so {"don't"} have to.
          </h2>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <TicketStub key={f.title} rotate={i % 2 === 0 ? -0.7 : 0.6}>
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <FeatureIcon n={i} />
                    <Stamp variant={f.stampVariant} rotate={i % 2 === 0 ? -9 : 7}>
                      {f.stamp}
                    </Stamp>
                  </div>
                  <h3 className="mt-6 font-display font-bold text-xl text-ink">{f.title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{f.copy}</p>
                </div>
              </TicketStub>
            ))}
          </div>
        </div>
      </section>

      {/* DEEP DIVE — each feature expanded */}
      <section id="deep-dive" className="bg-paper py-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <SectionEyebrow color="marigold">The full ledger</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            One feature at a time. <br /> Here is what each one actually does.
          </h2>

          <div className="mt-16 space-y-24">
            {deepDives.map((d, i) => (
              <FeatureDeepDive key={d.title} feature={d} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON — two desks */}
      <section className="bg-paper py-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <SectionEyebrow>Old way vs. Postmark</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Two desks. Same Diwali. <br /> Very different mornings.
          </h2>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <ComparisonCol
              theme="old"
              title="The old way"
              lines={[
                "Set a reminder for Diwali. Forget it.",
                "Remember at 10 PM the night before.",
                "Scroll a template library for 40 minutes.",
                "Slap your logo on someone else's design.",
                "Post at 11:47 PM. Sleep badly.",
              ]}
            />
            <ComparisonCol
              theme="new"
              title="With Postmark"
              lines={[
                "Set up once, three months ago.",
                "Sleep through the night.",
                "8:00 AM: WhatsApp buzzes.",
                "The post is already yours. Already on-brand.",
                "Share in one tap. Pour the coffee.",
              ]}
            />
          </div>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="bg-midnight text-paper py-24 relative overflow-hidden">
        <div className="absolute inset-0 starfield opacity-30" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-marigold mb-6">
            <span className="h-px w-8 bg-marigold" /> Postage rates{" "}
            <span className="h-px w-8 bg-marigold" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-black leading-tight">
            Pick a plan. <br />
            <span className="text-marigold">First 14 days are on us.</span>
          </h2>
          <p className="mt-6 text-paper/70 max-w-xl mx-auto">
            One flat monthly rate. Every festival, every 8 AM. Cancel any morning.
          </p>
          <div className="mt-8">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.35)] hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.35)] transition-all"
            >
              See all plans →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

// ---------- helpers ----------

function SectionEyebrow({
  children,
  color = "ink",
}: {
  children: React.ReactNode;
  color?: "ink" | "marigold";
}) {
  return (
    <div
      className={`inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest mb-4 ${
        color === "marigold" ? "text-marigold" : "text-ember"
      }`}
    >
      <span className={`h-px w-8 ${color === "marigold" ? "bg-marigold" : "bg-ember"}`} />
      {children}
    </div>
  );
}

const heroTickets = [
  {
    brand: "Sharma Sweets",
    initial: "S",
    festival: "DIWALI · OCT 20",
    greeting: "Wishing you a sweeter Diwali.",
    bgFrom: "#FBF7EF",
    bgTo: "#F5D4A6",
    accent: "#E86C3A",
    icon: "diya" as const,
    stamp: "DELIVERED 8:00 AM",
    rot: -3.5,
  },
  {
    brand: "Iron Peak Gym",
    initial: "I",
    festival: "NEW YEAR · JAN 1",
    greeting: "New year. Same iron. Let's go.",
    bgFrom: "#1B1B3A",
    bgTo: "#2A2A4E",
    accent: "#F5A623",
    ink: "#FBF7EF",
    icon: "star" as const,
    stamp: "DELIVERED 8:00 AM",
    rot: 1.5,
  },
  {
    brand: "Meera Realty",
    initial: "M",
    festival: "HOLI · MAR 14",
    greeting: "May your home be full of colour.",
    bgFrom: "#FFE9DE",
    bgTo: "#FFB99E",
    accent: "#1B1B3A",
    icon: "sun" as const,
    stamp: "DELIVERED 8:00 AM",
    rot: -1,
  },
  {
    brand: "Café Kiran",
    initial: "K",
    festival: "VALENTINE · FEB 14",
    greeting: "Two cups. One table. All love.",
    bgFrom: "#FFE1E1",
    bgTo: "#FF9BA5",
    accent: "#5C1A2E",
    icon: "heart" as const,
    stamp: "DELIVERED 8:00 AM",
    rot: 3,
  },
];

const features = [
  {
    title: "Brand Profile",
    copy: "Logo, palette, tone. Set once. Every future post inherits it automatically.",
    stamp: "BRAND · SET ONCE",
    stampVariant: "marigold" as const,
  },
  {
    title: "Regional Festival Calendar",
    copy: "From Diwali to Onam to Republic Day. We know your region. We know the date.",
    stamp: "CALENDAR · LIVE",
    stampVariant: "ember" as const,
  },
  {
    title: "Niche-Aware AI Captions",
    copy: "A gym post doesn't sound like a real estate post. Captions match your world.",
    stamp: "AI · TUNED",
    stampVariant: "sage" as const,
  },
  {
    title: "1:1 & 9:16 Export",
    copy: "Feed square and story vertical, delivered together. One tap posts to both.",
    stamp: "EXPORT · READY",
    stampVariant: "marigold" as const,
  },
  {
    title: "WhatsApp & Email Delivery",
    copy: "Where you already are, at 8 AM sharp. No new app to remember.",
    stamp: "DELIVERY · 8:00 AM",
    stampVariant: "ember" as const,
  },
  {
    title: "White-Label Agency Mode",
    copy: "Run 20 clients under your studio's brand. Each with their own delivery.",
    stamp: "AGENCY · MULTI",
    stampVariant: "sage" as const,
  },
];

const deepDives = [
  {
    title: "Brand Profile",
    stamp: "BRAND · SET ONCE",
    stampVariant: "marigold" as const,
    eyebrow: "Stop 01 · Setup",
    headline: "Your brand, locked in once.",
    body: "Upload your logo, pick your palette, and tell us your tone of voice. That's it. Every post Postmark designs — today, tomorrow, and for every festival this year — inherits those exact colours, fonts, and voice. No more hunting for the right brand file at 11 PM.",
    bullets: [
      "Logo + 3-colour palette stored securely",
      "Tone presets: playful, professional, warm, punchy",
      "Auto-applied to every future delivery",
      "Change anytime — new posts update instantly",
    ],
    rot: -1,
  },
  {
    title: "Regional Festival Calendar",
    stamp: "CALENDAR · LIVE",
    stampVariant: "ember" as const,
    eyebrow: "Stop 02 · Calendar",
    headline: "We watch the calendar so you don't have to.",
    body: "National holidays, regional festivals, religious observances, and local events — we track them all, tuned to your city. Diwali in Mumbai, Onam in Kochi, Bihu in Guwahati. If it matters to your customers, it's on the calendar.",
    bullets: [
      "100+ festivals across India",
      "Region-specific event tuning",
      "Custom dates for sales & anniversaries",
      "Auto-skip days you mark as quiet",
    ],
    rot: 1.5,
  },
  {
    title: "Niche-Aware AI Captions",
    stamp: "AI · TUNED",
    stampVariant: "sage" as const,
    eyebrow: "Stop 03 · Design",
    headline: "Captions that sound like you, not a bot.",
    body: "A gym post doesn't sound like a real estate post. Our AI is tuned to your industry — the language, the references, the energy. Every caption is on-brand and on-tone, generated fresh for each event.",
    bullets: [
      "Industry-specific tone models",
      "Festival-appropriate messaging",
      "Regenerate in seconds from WhatsApp",
      "No generic templates — ever",
    ],
    rot: -0.5,
  },
  {
    title: "1:1 & 9:16 Export",
    stamp: "EXPORT · READY",
    stampVariant: "marigold" as const,
    eyebrow: "Export · Ready",
    headline: "Feed and story, side by side.",
    body: "Every post is rendered in both 1:1 (feed) and 9:16 (story) formats. Download both, or let Postmark auto-post to your connected accounts. One design, two placements, zero extra work.",
    bullets: [
      "Square + vertical in one delivery",
      "PNG, JPG, or SVG export",
      "Auto-post to Instagram & WhatsApp",
      "Brand-safe dimensions guaranteed",
    ],
    rot: 0.8,
  },
  {
    title: "WhatsApp & Email Delivery",
    stamp: "DELIVERY · 8:00 AM",
    stampVariant: "ember" as const,
    eyebrow: "Stop 04 · Delivery",
    headline: "8:00 AM sharp. Where you already are.",
    body: "No new app to download, no dashboard to check. Your finished post lands in your WhatsApp at 8 AM — ready to share, on-brand, done. Email backup included for days you're not on your phone.",
    bullets: [
      "WhatsApp delivery at 8 AM local time",
      "Email backup with one-tap share",
      "Tap to regenerate or skip",
      "Works on any phone, no app install",
    ],
    rot: -1.2,
  },
  {
    title: "White-Label Agency Mode",
    stamp: "AGENCY · MULTI",
    stampVariant: "sage" as const,
    eyebrow: "Agency · Multi",
    headline: "20 clients. One inbox. Your brand on every envelope.",
    body: "Run your whole studio from one dashboard. Each client gets their own brand profile, their own 8 AM WhatsApp delivery, and your logo on the envelope. You manage everything from one place.",
    bullets: [
      "Up to 25 client brand profiles",
      "White-label WhatsApp sender",
      "Team seats & permissions",
      "Dedicated onboarding & priority support",
    ],
    rot: 0.6,
  },
];

function FeatureIcon({ n }: { n: number }) {
  const icons = [
    // logo
    <svg
      key="a"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-marigold"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="4" y="4" width="32" height="32" rx="4" />
      <circle cx="20" cy="20" r="6" fill="currentColor" />
    </svg>,
    // calendar
    <svg
      key="b"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-ember"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="4" y="8" width="32" height="28" rx="3" />
      <path d="M4 16h32M12 4v8M28 4v8" />
      <circle cx="30" cy="26" r="2" fill="currentColor" />
    </svg>,
    // sparkles / AI
    <svg
      key="c"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-sage"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M20 6l2.5 7.5L30 16l-7.5 2.5L20 26l-2.5-7.5L10 16l7.5-2.5z" fill="currentColor" />
      <path d="M32 26l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="currentColor" />
    </svg>,
    // aspect ratio
    <svg
      key="d"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-marigold"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="4" y="10" width="18" height="18" />
      <rect x="24" y="6" width="12" height="26" />
    </svg>,
    // whatsapp bubble
    <svg
      key="e"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-ember"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M8 22a12 12 0 1 1 6 10.4L6 34l2-6z" />
      <circle cx="16" cy="22" r="1.5" fill="currentColor" />
      <circle cx="22" cy="22" r="1.5" fill="currentColor" />
      <circle cx="28" cy="22" r="1.5" fill="currentColor" />
    </svg>,
    // agency / grid
    <svg
      key="f"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-sage"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="4" y="4" width="14" height="14" />
      <rect x="22" y="4" width="14" height="14" />
      <rect x="4" y="22" width="14" height="14" />
      <rect x="22" y="22" width="14" height="14" fill="currentColor" />
    </svg>,
  ];
  return icons[n];
}

function FeatureDeepDive({ feature, index }: { feature: (typeof deepDives)[0]; index: number }) {
  const isEven = index % 2 === 0;
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div className={isEven ? "lg:order-1" : "lg:order-2"}>
        <div className="font-mono text-[11px] uppercase tracking-widest text-ember mb-3">
          {feature.eyebrow}
        </div>
        <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">
          {feature.headline}
        </h3>
        <p className="text-ink/70 leading-relaxed mb-6">{feature.body}</p>
        <ul className="space-y-2">
          {feature.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full flex items-center justify-center text-xs font-bold text-marigold">
                ✓
              </span>
              <span className="text-sm text-ink/80">{b}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={isEven ? "lg:order-2" : "lg:order-1"}>
        <TicketStub rotate={feature.rot} className="w-full max-w-sm mx-auto lg:mx-0">
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <FeatureIcon n={index} />
              <Stamp variant={feature.stampVariant} rotate={-10}>
                {feature.stamp}
              </Stamp>
            </div>
            <h4 className="font-display font-bold text-xl text-ink mb-2">{feature.title}</h4>
            <p className="text-sm text-ink/70">{feature.body}</p>
            <div className="tear my-4" />
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
              Postmarked · Feature {String(index + 1).padStart(2, "0")} / 06
            </div>
          </div>
        </TicketStub>
      </div>
    </div>
  );
}

function ComparisonCol({
  theme,
  title,
  lines,
}: {
  theme: "old" | "new";
  title: string;
  lines: string[];
}) {
  const isNew = theme === "new";
  return (
    <div
      className={`rounded-xl p-8 ${
        isNew ? "bg-ink text-paper" : "bg-muted text-ink border border-border"
      } relative overflow-hidden`}
    >
      {isNew && <div className="absolute inset-0 starfield opacity-20" aria-hidden />}
      <div className="relative">
        <div
          className={`font-mono text-[11px] uppercase tracking-widest mb-6 ${
            isNew ? "text-marigold" : "text-ember"
          }`}
        >
          {title}
        </div>
        <ul className="space-y-4">
          {lines.map((l, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className={`mt-1 h-5 w-5 shrink-0 rounded-full flex items-center justify-center text-[11px] font-bold ${
                  isNew ? "bg-sage text-ink" : "bg-ember/20 text-ember"
                }`}
              >
                {isNew ? "✓" : "×"}
              </span>
              <span
                className={`text-[15px] leading-relaxed ${isNew ? "text-paper" : "text-ink/70"}`}
              >
                {l}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
