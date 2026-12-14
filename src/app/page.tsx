"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { PostPreview } from "@/components/PostPreview";
import Link from "next/link";

// ------- sample tickets -------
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

export default function Landing() {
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
              Your marketing,
              <br />
              <span className="text-marigold">delivered</span> before
              <br />
              your morning coffee.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-paper/70">
              Upload your logo and colours once. Every festival, holiday, and local moment, Postmark
              designs the post and drops it in your WhatsApp — ready to share, on-brand, done.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                id="start"
                href="#start"
                className="inline-flex items-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.35)] hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.35)] transition-all"
              >
                Start free trial
              </a>
              <a
                href="#sample"
                className="inline-flex items-center gap-2 rounded-md border border-paper/25 px-5 py-3 text-sm font-semibold text-paper hover:border-marigold hover:text-marigold transition-colors"
              >
                See a sample delivery →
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

      {/* BEFORE / AFTER */}
      <section className="relative bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionEyebrow>The problem · The delivery</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Before Postmark, holiday marketing looked{" "}
            <span className="text-ember">a lot like this.</span>
          </h2>
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {/* Chaotic desk */}
            <div className="relative rounded-xl bg-muted p-8 h-[420px] overflow-hidden border border-border">
              <div className="absolute top-4 left-6 font-mono text-[11px] uppercase tracking-widest text-ink/50">
                Before · The cluttered desk
              </div>
              {[
                {
                  rot: -14,
                  top: "20%",
                  left: "8%",
                  label: "Diwali_final_FINAL_v3.png",
                  bg: "#FFD4B0",
                },
                { rot: 8, top: "18%", left: "38%", label: "canva-template-88.jpg", bg: "#B8D4E8" },
                { rot: -4, top: "44%", left: "22%", label: "Untitled-14.png", bg: "#E8D4FF" },
                { rot: 12, top: "48%", left: "54%", label: "logo_LARGE.jpg", bg: "#FFB0B0" },
                { rot: -18, top: "62%", left: "10%", label: "holiday-post.psd", bg: "#D4E8B0" },
                { rot: 6, top: "68%", left: "42%", label: "wish_v9.png", bg: "#FFEEB0" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="absolute w-40 h-32 rounded-md shadow-lg border border-ink/10 flex flex-col justify-between p-3"
                  style={{
                    top: s.top,
                    left: s.left,
                    transform: `rotate(${s.rot}deg)`,
                    background: s.bg,
                  }}
                >
                  <div className="h-3 w-16 rounded-sm bg-ink/20" />
                  <div className="h-2 w-full rounded-sm bg-ink/15" />
                  <div className="font-mono text-[8px] text-ink/60 truncate">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Calm stack */}
            <div className="relative rounded-xl bg-ink text-paper p-8 h-[420px] overflow-hidden">
              <div className="absolute top-4 left-6 font-mono text-[11px] uppercase tracking-widest text-marigold">
                After · The delivered stack
              </div>
              <div className="absolute inset-0 starfield opacity-40" aria-hidden />
              <div className="relative h-full flex flex-col items-center justify-center gap-3">
                {heroTickets.slice(0, 3).map((t, i) => (
                  <TicketStub key={t.brand} className="w-[280px]" rotate={i === 1 ? 0.5 : -0.5}>
                    <div className="flex items-center gap-3 p-3">
                      <div
                        className="h-12 w-12 rounded"
                        style={{
                          background: `linear-gradient(140deg, ${t.bgFrom}, ${t.bgTo})`,
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-display font-bold text-sm text-ink truncate">
                          {t.brand}
                        </div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-ink/60">
                          {t.festival}
                        </div>
                      </div>
                      <Stamp variant="sage" rotate={-8}>
                        ✓
                      </Stamp>
                    </div>
                  </TicketStub>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="relative bg-midnight text-paper py-24">
        <div className="absolute inset-0 starfield opacity-30" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionEyebrow color="marigold">How a delivery gets made</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Four stops between your logo <br /> and a post on your feed.
          </h2>
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                stamp: "STOP 01 · SETUP",
                title: "Drop in your logo & colours",
                copy: "Takes about 90 seconds. You'll never touch this again.",
                rot: -2,
              },
              {
                stamp: "STOP 02 · CALENDAR",
                title: "We watch the calendar",
                copy: "Every festival, every region, every quiet Tuesday that matters.",
                rot: 1.5,
              },
              {
                stamp: "STOP 03 · DESIGN",
                title: "Your post is designed",
                copy: "On-brand artwork and a caption that sounds like you, not a bot.",
                rot: -1,
              },
              {
                stamp: "STOP 04 · DELIVERY",
                title: "Lands in your WhatsApp",
                copy: "8:00 AM sharp. Tap, share, get on with your morning.",
                rot: 2,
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
                    <StopIcon n={i} />
                  </div>
                  <h3 className="mt-4 font-display font-bold text-xl text-ink leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/70">{s.copy}</p>
                  <div className="tear mt-6" />
                  <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-ink/40">
                    Postmarked · Stop {i + 1} / 4
                  </div>
                </div>
              </TicketStub>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionEyebrow>What's in the envelope</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Six things Postmark quietly handles <br /> so you don't have to.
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

      {/* TESTIMONIALS */}
      <section className="bg-midnight text-paper py-24 relative">
        <div className="absolute inset-0 starfield opacity-25" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionEyebrow color="marigold">Postmarks from the field</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            What owners say when the 8 AM ping lands.
          </h2>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TicketStub key={t.name} rotate={i === 1 ? 1 : -1}>
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="font-display text-4xl leading-none text-marigold">"</div>
                    <Stamp variant={t.stampVariant} rotate={i % 2 === 0 ? -10 : 8}>
                      {t.category}
                    </Stamp>
                  </div>
                  <p className="mt-3 text-ink text-[15px] leading-relaxed">{t.quote}</p>
                  <div className="tear my-5" />
                  <div className="flex items-center gap-3">
                    <div
                      className="h-9 w-9 rounded-full flex items-center justify-center font-display font-bold text-sm"
                      style={{ background: t.avatarBg, color: "#1B1B3A" }}
                    >
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-ink">{t.name}</div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              </TicketStub>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING teaser */}
      <PricingSection />

      {/* AGENCY */}
      <section id="agencies" className="bg-ink text-paper py-24 relative overflow-hidden">
        <div className="absolute inset-0 starfield opacity-40" aria-hidden />
        <div
          className="absolute -right-40 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(245,166,35,0.25), transparent 65%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <SectionEyebrow color="marigold">For agencies & freelancers</SectionEyebrow>
            <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-2xl">
              Run 20 clients' festival marketing <br /> from one inbox.
            </h2>
            <p className="mt-6 max-w-xl text-paper/70 text-lg">
              White-label the whole thing. Each client gets their own brand profile, their own 8 AM
              WhatsApp delivery, and your logo on the envelope. You manage from one dashboard.
            </p>
            <div className="mt-8">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.35)] hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.35)] transition-all"
              >
                See the Agency plan →
              </Link>
            </div>
          </div>
          <div className="relative h-[360px]">
            {[0, 1, 2, 3, 4].map((i) => (
              <TicketStub
                key={i}
                className="absolute w-[300px]"
                rotate={-4 + i * 2}
                style={{ top: `${i * 40}px`, left: `${i * 22}px`, zIndex: i }}
              >
                <div className="flex items-center gap-3 p-3">
                  <div
                    className="h-10 w-10 rounded"
                    style={{
                      background: ["#F5D4A6", "#B8D4E8", "#FFB99E", "#D4E8B0", "#E8D4FF"][i],
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-bold text-sm text-ink truncate">
                      {
                        [
                          "Client 01 · Sharma Sweets",
                          "Client 02 · Iron Peak",
                          "Client 03 · Meera Realty",
                          "Client 04 · Café Kiran",
                          "Client 05 · Nova Salon",
                        ][i]
                      }
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60">
                      Delivered 8:00 AM
                    </div>
                  </div>
                  <Stamp variant="sage" rotate={-8}>
                    ✓
                  </Stamp>
                </div>
              </TicketStub>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-24">
        <div className="mx-auto max-w-4xl px-6">
          <SectionEyebrow>Questions worth answering</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">FAQ</h2>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {faqs.map((f, i) => (
              <details key={f.q} className="group py-6">
                <summary className="flex items-start gap-6 cursor-pointer list-none">
                  <span className="font-mono text-xs text-marigold tracking-widest mt-1">
                    Q{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display font-bold text-xl text-ink">{f.q}</span>
                  <span className="text-marigold text-2xl leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-4 ml-12 text-ink/70 leading-relaxed">{f.a}</div>
              </details>
            ))}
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
            Drop your email like an address on an envelope. We'll take it from there.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-8 mx-auto max-w-lg relative">
            <div className="relative flex items-stretch bg-paper rounded-md overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <div className="hidden sm:flex items-center px-4 border-r border-dashed border-ink/20 font-mono text-[10px] uppercase tracking-widest text-ink/50">
                To:
              </div>
              <input
                type="email"
                required
                placeholder="you@your-business.com"
                className="flex-1 bg-transparent px-4 py-4 text-ink placeholder:text-ink/40 outline-none text-sm"
              />
              <button
                type="submit"
                className="bg-marigold text-ink font-semibold text-sm px-6 hover:bg-marigold/90 transition-colors"
              >
                Start delivering
              </button>
            </div>
            <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-paper/40">
              First delivery arrives tomorrow · 8:00 AM · No card required
            </div>
          </form>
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

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Owner, Sharma Realty",
    category: "REAL ESTATE",
    stampVariant: "marigold" as const,
    avatarBg: "#F5A623",
    quote:
      "I used to forget every festival until my aunt called. Now the post is in my WhatsApp before she is.",
  },
  {
    name: "Rahul Menon",
    role: "Founder, Iron Peak Gym",
    category: "GYM OWNER",
    stampVariant: "ember" as const,
    avatarBg: "#FF6B4A",
    quote:
      "It sounds like us. Punchy, no fluff. My members actually reply to the WhatsApp posts now.",
  },
  {
    name: "Sana Rao",
    role: "Founder, Studio Bloom",
    category: "AGENCY · 24 CLIENTS",
    stampVariant: "sage" as const,
    avatarBg: "#7FA88C",
    quote:
      "24 clients. Zero panic mornings before Holi. Postmark quietly replaced a whole designer.",
  },
];

const faqs = [
  {
    q: "Do I really not need to log in every day?",
    a: "Correct. Setup takes 90 seconds. After that, the only touch point is your WhatsApp at 8 AM. Log in only if you want to change your brand.",
  },
  {
    q: "Which festivals and events are covered?",
    a: "National, regional, and religious holidays for India, plus international festivals if you sell globally. Tell us your city; we'll tune the calendar to it.",
  },
  {
    q: "What if I don't like a post?",
    a: "Tap 'regenerate' in the WhatsApp thread. A new version comes back in seconds. You can also skip any day.",
  },
  {
    q: "Can I add my own custom events (e.g. anniversary sale)?",
    a: "Yes. Add any custom date and Postmark will design and deliver for it, on-brand.",
  },
  {
    q: "How is this different from Canva or a template library?",
    a: "Canva makes you do the work. Postmark does the work. No design tools, no template hunting — the finished post just arrives.",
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

function StopIcon({ n }: { n: number }) {
  const icons = [
    // upload logo
    <svg
      key="0"
      viewBox="0 0 48 48"
      className="h-12 w-12 text-marigold"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="6" y="6" width="36" height="36" rx="4" strokeDasharray="3 3" />
      <path d="M24 30V16M18 22l6-6 6 6" />
    </svg>,
    // calendar eye
    <svg
      key="1"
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
    // designed
    <svg
      key="2"
      viewBox="0 0 48 48"
      className="h-12 w-12 text-sage"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M8 40l24-24 6 6-24 24H8z" fill="currentColor" fillOpacity="0.15" />
      <path d="M32 8l8 8M8 40l24-24 6 6-24 24H8z" />
    </svg>,
    // whatsapp landing
    <svg
      key="3"
      viewBox="0 0 48 48"
      className="h-12 w-12 text-marigold"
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

export function PricingSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="pricing"
      className={`${standalone ? "bg-paper" : "bg-paper"} py-24 border-t border-border`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <SectionEyebrow>Postage rates</SectionEyebrow>
            <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-2xl">
              Pick a plan. <br /> First 14 days are on us.
            </h2>
          </div>
          <PostageToggle />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {pricingTiers.map((t, i) => (
            <TicketStub
              key={t.name}
              rotate={i === 1 ? 0 : i === 0 ? -1 : 1}
              className={i === 1 ? "shadow-2xl scale-[1.03]" : ""}
            >
              <div className="p-7 relative">
                {i === 1 && (
                  <div className="absolute -top-3 right-4">
                    <Stamp variant="ember" rotate={-6}>
                      ★ Most Delivered
                    </Stamp>
                  </div>
                )}
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                  Tier {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">{t.name}</h3>
                <p className="text-sm text-ink/60 mt-1">{t.tagline}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-black text-ink">${t.price}</span>
                  <span className="text-ink/50 text-sm">/mo</span>
                </div>
                <div className="tear my-6" />
                <ul className="space-y-3 text-sm text-ink/80">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-0.5 text-sage font-bold">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#start"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-md px-4 py-3 text-sm font-semibold transition-all ${
                    i === 1
                      ? "bg-marigold text-ink shadow-[0_4px_0_rgba(0,0,0,0.2)] hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.2)]"
                      : "bg-ink text-paper hover:bg-midnight"
                  }`}
                >
                  {t.cta}
                </a>
              </div>
            </TicketStub>
          ))}
        </div>
      </div>
    </section>
  );
}

function PostageToggle() {
  return (
    <div className="inline-flex items-center gap-1 bg-ink text-paper p-1 rounded-md font-mono text-[11px] uppercase tracking-widest self-start">
      <button className="px-3 py-2 rounded bg-marigold text-ink">Monthly</button>
      <button className="px-3 py-2 rounded hover:text-marigold">Annual · save 20%</button>
    </div>
  );
}

const pricingTiers = [
  {
    name: "Starter",
    tagline: "One business. All the festivals.",
    price: 19,
    cta: "Start free trial",
    features: [
      "1 brand profile",
      "All national + regional festivals",
      "Daily 8 AM WhatsApp delivery",
      "1:1 and 9:16 exports",
      "Email support",
    ],
  },
  {
    name: "Pro",
    tagline: "For serious local businesses.",
    price: 39,
    cta: "Start free trial",
    features: [
      "Everything in Starter",
      "Custom event dates (sales, anniversaries)",
      "Advanced caption styles",
      "Multiple delivery numbers",
      "Priority support",
    ],
  },
  {
    name: "Agency",
    tagline: "White-label. Multi-client.",
    price: 149,
    cta: "Book a demo",
    features: [
      "Everything in Pro",
      "Up to 25 client brand profiles",
      "White-label WhatsApp sender",
      "Team seats & permissions",
      "Dedicated onboarding",
    ],
  },
];
