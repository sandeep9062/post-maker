import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { PostPreview } from "@/components/PostPreview";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata = {
  title: "How It Works — 4 Stops From Logo to WhatsApp",
  description:
    "Setup in 90 seconds. We watch the calendar. Your post is designed. Lands in your WhatsApp at 8 AM. Here is how it works.",
};

export default function HowPage() {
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
              Four stops between <br />
              <span className="text-marigold">your logo</span> <br />
              and a post on your feed.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-paper/70">
              Setup takes 90 seconds. After that, the only touch point is your WhatsApp at 8 AM.
              Here is exactly how it works.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#start"
                className="inline-flex items-center gap-2 rounded-md bg-marigold px-5 py-3 text-sm font-semibold text-ink shadow-[0_4px_0_rgba(0,0,0,0.35)] hover:bg-marigold/90 hover:translate-y-[1px] hover:shadow-[0_3px_0_rgba(0,0,0,0.35)] transition-all"
              >
                Start free trial
              </a>
              <a
                href="#timeline"
                className="inline-flex items-center gap-2 rounded-md border border-paper/25 px-5 py-3 text-sm font-semibold text-paper hover:border-marigold hover:text-marigold transition-colors"
              >
                See the full timeline →
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-xs font-mono uppercase tracking-widest text-paper/50">
              <span>· No credit card</span>
              <span>· 14 days free</span>
              <span>· Cancel any morning</span>
            </div>
          </div>

          {/* Sample post */}
          <div className="relative h-[420px]" id="sample">
            <div className="absolute inset-0 flex items-center justify-center">
              <TicketStub className="w-[280px]" rotate={-0.5} hover>
                <div className="p-3">
                  <PostPreview
                    brandName="Sharma Sweets"
                    brandInitial="S"
                    festival="DIWALI · OCT 20"
                    greeting="Wishing you a sweeter Diwali."
                    bgFrom="#FBF7EF"
                    bgTo="#F5D4A6"
                    accent="#E86C3A"
                    icon="diya"
                  />
                  <div className="tear my-3" />
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60">
                      OCT 20
                    </div>
                    <Stamp variant="marigold" rotate={-10}>
                      ✓ Delivered
                    </Stamp>
                  </div>
                </div>
              </TicketStub>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section id="timeline" className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionEyebrow color="marigold">The delivery pipeline</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Four stops. <br /> One seamless morning.
          </h2>

          <div className="mt-16 relative">
            {/* vertical line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border" />
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-marigold/30 to-transparent" />

            <div className="space-y-24 lg:space-y-32">
              {steps.map((step, i) => (
                <StepCard key={step.title} step={step} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS WHEN */}
      <section className="bg-midnight text-paper py-24 relative">
        <div className="absolute inset-0 starfield opacity-30" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionEyebrow color="marigold">A day in the life</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            What happens <br /> when a festival delivery runs.
          </h2>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                stamp: "06:00 AM",
                title: "Event detected",
                copy: "Calendar engine flags Diwali. Brand profile loaded.",
              },
              {
                stamp: "06:30 AM",
                title: "Post designed",
                copy: "AI generates on-brand artwork + caption. Human review optional.",
              },
              {
                stamp: "07:45 AM",
                title: "Quality check",
                copy: "Auto-checks brand compliance, dimensions, caption tone.",
              },
              {
                stamp: "08:00 AM",
                title: "Delivered",
                copy: "Post lands in your WhatsApp. Tap, share, done.",
              },
            ].map((t, i) => (
              <TicketStub key={t.stamp} className="bg-paper" rotate={i % 2 === 0 ? -0.5 : 0.5}>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <Stamp variant={i % 2 === 0 ? "marigold" : "ember"} rotate={-10}>
                      {t.stamp}
                    </Stamp>
                  </div>
                  <h3 className="font-display font-bold text-xl text-ink mb-2">{t.title}</h3>
                  <p className="text-sm text-ink/70">{t.copy}</p>
                  <div className="tear mt-6" />
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
                    Postmarked · Hour {i + 1} / 4
                  </div>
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
            Drop your email like an address on an envelope. We will take it from there.
          </p>
          <NewsletterForm />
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

const steps = [
  {
    stamp: "STOP 01 · SETUP",
    title: "Drop in your logo & colours",
    copy: "Takes about 90 seconds. You will never touch this again. Your logo, palette, and tone of voice are stored as your permanent brand profile.",
    detail:
      "Upload a logo, pick three colours, and choose a tone — playful, professional, warm, or punchy. That is it. Every future post inherits these settings automatically. No more hunting for brand files at 11 PM.",
    bullets: [
      "Logo + 3-colour palette stored securely",
      "Tone presets: playful, professional, warm, punchy",
      "Auto-applied to every future delivery",
      "Change anytime — new posts update instantly",
    ],
    rot: -1,
  },
  {
    stamp: "STOP 02 · CALENDAR",
    title: "We watch the calendar",
    copy: "Every festival, every region, every quiet Tuesday that matters. We track national holidays, regional festivals, and religious observances tuned to your city.",
    detail:
      "From Diwali in Mumbai to Onam in Kochi to Republic Day in Delhi — if it matters to your customers, it is on the calendar. You can also add custom dates for sales, anniversaries, or local events.",
    bullets: [
      "100+ festivals across India",
      "Region-specific event tuning",
      "Custom dates for sales & anniversaries",
      "Auto-skip days you mark as quiet",
    ],
    rot: 1.5,
  },
  {
    stamp: "STOP 03 · DESIGN",
    title: "Your post is designed",
    copy: "On-brand artwork and a caption that sounds like you, not a bot. Every post is rendered in both 1:1 (feed) and 9:16 (story) formats.",
    detail:
      "Our AI is tuned to your industry — a gym post does not sound like a real estate post. Artwork is generated in your exact brand colours. Captions match your tone. Everything is reviewed for brand compliance before delivery.",
    bullets: [
      "Industry-specific tone models",
      "Festival-appropriate messaging",
      "1:1 and 9:16 exports included",
      "Regenerate in seconds from WhatsApp",
    ],
    rot: -0.5,
  },
  {
    stamp: "STOP 04 · DELIVERY",
    title: "Lands in your WhatsApp",
    copy: "8:00 AM sharp. Tap, share, get on with your morning. No new app to download, no dashboard to check.",
    detail:
      "Your finished post lands in your WhatsApp at 8 AM local time. Tap to share directly to your feed and story, or regenerate if you want a different caption. Email backup included for days you are not on your phone.",
    bullets: [
      "WhatsApp delivery at 8 AM local time",
      "Email backup with one-tap share",
      "Tap to regenerate or skip",
      "Works on any phone, no app install",
    ],
    rot: 2,
  },
];

function StepCard({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const isEven = index % 2 === 0;
  return (
    <div className="relative lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
      {/* Step number on mobile */}
      <div className="lg:hidden font-mono text-[11px] uppercase tracking-widest text-ember mb-4">
        Step {String(index + 1).padStart(2, "0")} / 04
      </div>

      {/* Content */}
      <div className={`lg:order-${isEven ? "1" : "2"}`}>
        <div className="font-mono text-[11px] uppercase tracking-widest text-ember mb-3">
          {step.stamp}
        </div>
        <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">{step.title}</h3>
        <p className="text-ink/70 leading-relaxed mb-6">{step.detail}</p>
        <ul className="space-y-2">
          {step.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full flex items-center justify-center text-xs font-bold text-marigold">
                ✓
              </span>
              <span className="text-sm text-ink/80">{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Visual */}
      <div className={`lg:order-${isEven ? "2" : "1"} relative`}>
        <div className="hidden lg:block absolute -right-12 top-0 bottom-0 w-px bg-border" />
        <TicketStub rotate={step.rot} className="w-full max-w-sm mx-auto lg:mr-0">
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <StopIcon n={index} />
              <Stamp
                variant={index % 2 === 0 ? "marigold" : "ember"}
                rotate={index % 2 === 0 ? -10 : 8}
              >
                {step.stamp}
              </Stamp>
            </div>
            <h4 className="font-display font-bold text-xl text-ink mb-2">{step.title}</h4>
            <p className="text-sm text-ink/70">{step.copy}</p>
            <div className="tear my-4" />
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
              Postmarked · Stop {String(index + 1).padStart(2, "0")} / 04
            </div>
          </div>
        </TicketStub>
      </div>
    </div>
  );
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

const faqs = [
  {
    q: "Do I really not need to log in every day?",
    a: "Correct. Setup takes 90 seconds. After that, the only touch point is your WhatsApp at 8 AM. Log in only if you want to change your brand.",
  },
  {
    q: "Which festivals and events are covered?",
    a: "National, regional, and religious holidays for India, plus international festivals if you sell globally. Tell us your city; we will tune the calendar to it.",
  },
  {
    q: "What if I do not like a post?",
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
