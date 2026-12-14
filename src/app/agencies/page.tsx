import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { PostPreview } from "@/components/PostPreview";
import Link from "next/link";

export const metadata = {
  title: "Agencies — White-Label Festival Marketing at Scale",
  description:
    "Run 20 clients' festival marketing from one inbox. White-label WhatsApp delivery, team seats, and dedicated onboarding.",
};

export default function AgenciesPage() {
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
              Postmarked · Agency mode live
            </div>
            <h1 className="font-display font-black leading-[0.98] text-5xl sm:text-6xl lg:text-7xl tracking-tight">
              Run 20 client brands <br />
              <span className="text-marigold">festival marketing</span> <br />
              from one inbox.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-paper/70">
              White-label the whole thing. Each client gets their own brand profile, their own 8 AM
              WhatsApp delivery, and your logo on the envelope. You manage from one dashboard.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#start"
                className="inline-flex items-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.35)] hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.35)] transition-all"
              >
                Book a demo
              </a>
              <a
                href="#how"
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

          {/* Client stack */}
          <div className="relative h-[520px]" id="sample">
            <div className="absolute inset-0 flex items-center">
              <div className="flex gap-6 pr-6 -mr-20">
                {agencyClients.map((c, i) => (
                  <div
                    key={c.brand}
                    className="animate-mail-slide"
                    style={
                      {
                        animationDelay: `${i * 90}ms`,
                        "--rot": `${c.rot}deg`,
                      } as React.CSSProperties
                    }
                  >
                    <div
                      className="animate-drift"
                      style={
                        {
                          animationDelay: `${i * 300}ms`,
                          "--rot": `${c.rot}deg`,
                        } as React.CSSProperties
                      }
                    >
                      <TicketStub className="w-[280px]" hover>
                        <div className="p-3">
                          <PostPreview
                            brandName={c.brand}
                            brandInitial={c.initial}
                            festival={c.festival}
                            greeting={c.greeting}
                            bgFrom={c.bgFrom}
                            bgTo={c.bgTo}
                            accent={c.accent}
                            ink={c.ink}
                            icon={c.icon}
                          />
                          <div className="tear my-3" />
                          <div className="flex items-center justify-between">
                            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60">
                              {c.festival.split("·")[1]?.trim()}
                            </div>
                            <Stamp variant="sage" rotate={-10}>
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

      {/* HOW IT WORKS */}
      <section id="how" className="relative bg-midnight text-paper py-24">
        <div className="absolute inset-0 starfield opacity-30" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionEyebrow color="marigold">Agency workflow</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Three steps from your studio inbox <br /> to 25 client WhatsApp threads.
          </h2>
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                stamp: "STEP 01 · CLIENTS",
                title: "Add client brand profiles",
                copy: "Each client gets their own logo, palette, and tone. Takes 90 seconds per client.",
                rot: -1,
              },
              {
                stamp: "STEP 02 · CALENDAR",
                title: "We watch every calendar",
                copy: "Festivals, holidays, custom events — designed and queued for each client automatically.",
                rot: 0.5,
              },
              {
                stamp: "STEP 03 · DELIVERY",
                title: "Posts land at 8 AM",
                copy: "Each client gets their own WhatsApp thread. Your logo on the envelope, theirs on the post.",
                rot: -0.5,
              },
            ].map((s, i) => (
              <TicketStub key={s.stamp} className="bg-paper" rotate={s.rot}>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <Stamp
                      variant={i % 2 === 0 ? "marigold" : "ember"}
                      rotate={i % 2 === 0 ? -10 : 8}
                    >
                      {s.stamp}
                    </Stamp>
                  </div>
                  <div className="h-14 flex items-end">
                    <AgencyIcon n={i} />
                  </div>
                  <h3 className="mt-4 font-display font-bold text-xl text-ink leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/70">{s.copy}</p>
                  <div className="tear mt-6" />
                  <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-ink/40">
                    Postmarked · Step {i + 1} / 3
                  </div>
                </div>
              </TicketStub>
            ))}
          </div>
        </div>
      </section>

      {/* AGENCY FEATURES */}
      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionEyebrow>Agency toolkit</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Everything you need to run <br /> client festival marketing at scale.
          </h2>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agencyFeatures.map((f, i) => (
              <TicketStub key={f.title} rotate={i % 2 === 0 ? -0.7 : 0.6}>
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <AgencyFeatureIcon n={i} />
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

      {/* COMPARISON — two desks */}
      <section className="bg-paper py-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <SectionEyebrow>Old way vs. Postmark Agency</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Two studios. Same Diwali. <br /> Very different mornings.
          </h2>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <ComparisonCol
              theme="old"
              title="The old way"
              lines={[
                "12 client calendars to track manually.",
                "Hire freelancers for each festival.",
                "12 different WhatsApp threads to monitor.",
                "Brand drift across clients.",
                "Missed posts. Angry clients. All-nighters.",
              ]}
            />
            <ComparisonCol
              theme="new"
              title="With Postmark"
              lines={[
                "One dashboard. 12 clients. All tracked.",
                "Posts designed automatically, on-brand.",
                "12 WhatsApp threads. All delivered at 8 AM.",
                "Your logo on every envelope.",
                "Sleep through the night. Coffee in hand.",
              ]}
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-midnight text-paper py-24 relative">
        <div className="absolute inset-0 starfield opacity-25" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="font-mono text-[11px] uppercase tracking-widest text-marigold mb-6">
            Agency · 24 clients
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold max-w-2xl mx-auto">
            &ldquo;24 clients. Zero panic mornings before Holi. Postmark quietly replaced a whole
            designer.&rdquo;
          </h2>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div
              className="h-10 w-10 rounded-full flex items-center justify-center font-display font-bold text-sm"
              style={{ background: "#7FA88C", color: "#1B1B3A" }}
            >
              S
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-paper">Sana Rao</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-paper/50">
                Founder, Studio Bloom
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="bg-paper py-24 border-t border-border">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-ember mb-6">
            <span className="h-px w-8 bg-ember" /> Postage rates{" "}
            <span className="h-px w-8 bg-ember" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-black leading-tight">
            One flat rate. <br />
            <span className="text-marigold">Up to 25 clients.</span>
          </h2>
          <p className="mt-6 text-ink/70 max-w-xl mx-auto">
            The Agency plan includes everything in Pro, plus white-label delivery, team seats, and
            dedicated onboarding. First 14 days free.
          </p>
          <div className="mt-8">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.2)] hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.2)] transition-all"
            >
              See the Agency plan →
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

const agencyClients = [
  {
    brand: "Sharma Sweets",
    initial: "S",
    festival: "DIWALI · OCT 20",
    greeting: "Wishing you a sweeter Diwali.",
    bgFrom: "#FBF7EF",
    bgTo: "#F5D4A6",
    accent: "#E86C3A",
    icon: "diya" as const,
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
    rot: 3,
  },
  {
    brand: "Nova Salon",
    initial: "N",
    festival: "INDEPENDENCE · AUG 15",
    greeting: "Proud to be Indian. Proud to be yours.",
    bgFrom: "#E8D4FF",
    bgTo: "#D4B8F0",
    accent: "#5C1A2E",
    icon: "gift" as const,
    rot: -2,
  },
];

const agencyFeatures = [
  {
    title: "Multi-Client Dashboard",
    copy: "One view for all your clients. See delivery status, brand health, and upcoming festivals at a glance.",
    stamp: "DASHBOARD · UNIFIED",
    stampVariant: "marigold" as const,
  },
  {
    title: "White-Label Sender",
    copy: "Your logo on the WhatsApp envelope. Your brand voice in every caption. Clients never see Postmark.",
    stamp: "BRAND · YOURS",
    stampVariant: "ember" as const,
  },
  {
    title: "Team Seats & Permissions",
    copy: "Invite your team. Assign roles. Control who can edit brands, approve posts, and manage billing.",
    stamp: "TEAM · CONTROL",
    stampVariant: "sage" as const,
  },
  {
    title: "Client Isolation",
    copy: "Each client's data, brand, and delivery thread is fully isolated. No cross-contamination.",
    stamp: "PRIVATE · SECURE",
    stampVariant: "marigold" as const,
  },
  {
    title: "Bulk Operations",
    copy: "Pause, regenerate, or reschedule across all clients at once. Or drill into a single client in seconds.",
    stamp: "BULK · FAST",
    stampVariant: "ember" as const,
  },
  {
    title: "Dedicated Onboarding",
    copy: "A Postmark specialist walks you through setup, team training, and your first 10 client profiles.",
    stamp: "ONBOARD · HANDS-ON",
    stampVariant: "sage" as const,
  },
];

function AgencyIcon({ n }: { n: number }) {
  const icons = [
    // client profiles
    <svg
      key="a"
      viewBox="0 0 48 48"
      className="h-12 w-12 text-marigold"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="6" y="6" width="36" height="36" rx="4" />
      <circle cx="16" cy="16" r="4" fill="currentColor" />
      <path d="M8 32c4-6 8-12 16-12s12 6 16 12" />
    </svg>,
    // calendar eye
    <svg
      key="b"
      viewBox="0 0 48 48"
      className="h-12 w-12 text-ember"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="6" y="10" width="36" height="32" rx="3" />
      <path d="M6 20h36M16 6v8M32 6v8" />
      <circle cx="24" cy="30" r="4" fill="currentColor" />
    </svg>,
    // whatsapp landing
    <svg
      key="c"
      viewBox="0 0 48 48"
      className="h-12 w-12 text-sage"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M10 26a14 14 0 1 1 7 12.1L8 42l2.5-7z" />
      <path d="M20 24l3 3 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
  ];
  return icons[n];
}

function AgencyFeatureIcon({ n }: { n: number }) {
  const icons = [
    // dashboard / grid
    <svg
      key="a"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-marigold"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="4" y="4" width="14" height="14" />
      <rect x="22" y="4" width="14" height="14" />
      <rect x="4" y="22" width="14" height="14" />
      <rect x="22" y="22" width="14" height="14" fill="currentColor" />
    </svg>,
    // white-label / stamp
    <svg
      key="b"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-ember"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="4" y="6" width="32" height="28" rx="3" />
      <path d="M8 14l8 6 8-6" />
      <circle cx="30" cy="10" r="3" fill="currentColor" />
    </svg>,
    // team / people
    <svg
      key="c"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-sage"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="14" cy="14" r="5" />
      <circle cx="26" cy="14" r="5" />
      <path d="M5 32c0-5 4-9 9-9h12c5 0 9 4 9 9" />
    </svg>,
    // lock / secure
    <svg
      key="d"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-marigold"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="8" y="16" width="24" height="20" rx="3" />
      <path d="M16 16V10a8 8 0 0 1 16 0v6" />
      <circle cx="26" cy="24" r="2" fill="currentColor" />
    </svg>,
    // bulk / lightning
    <svg
      key="e"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-ember"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 4h16v8H12zM8 20h24l-4 12H12z" fill="currentColor" fillOpacity="0.15" />
      <path d="M8 20l4 12h16l4-12H8z" />
      <path d="M20 8v12M16 16l4 4 4-4" />
    </svg>,
    // onboarding / handshake
    <svg
      key="f"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-sage"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        d="M10 26l8-8 6 6 10-10"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="14" r="4" />
      <circle cx="26" cy="26" r="4" />
    </svg>,
  ];
  return icons[n];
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
