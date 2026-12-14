"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { NewsletterForm } from "@/components/NewsletterForm";
import Link from "next/link";

export default function AboutPage() {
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
            We built Postmark <br />
            <span className="text-marigold">because every festival</span> <br />
            deserves a post that looks like you meant it.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/70">
            Three years ago, one of our founders was frantically Googling "Diwali Instagram caption"
            at 11:47 PM — the night before her family's sweet shop's biggest day of the year. The
            post went live with a stock photo and a caption that sounded like a chatbot. She
            promised herself she would never do that again.
          </p>
          <p className="mt-4 max-w-2xl text-lg text-paper/70">
            That moment became Postmark. We set out to make sure no small business owner ever has to
            scramble for festival marketing again.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionEyebrow color="marigold">Our mission</SectionEyebrow>
              <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-md">
                Stamp your story. <br />
                <span className="text-ember">Let it arrive on time.</span>
              </h2>
              <p className="mt-6 text-lg text-ink/70 leading-relaxed">
                We believe the best marketing is the kind that shows up without you lifting a
                finger. Your brand, your festivals, your voice — designed once, delivered every
                morning.
              </p>
              <p className="mt-4 text-lg text-ink/70 leading-relaxed">
                Postmark is a small team of designers, engineers, and former small-business owners
                who remember what it felt like to post at midnight with a shaking phone. We built
                the tool we wish we had.
              </p>
            </div>

            <div className="relative h-[420px] flex items-center justify-center">
              <TicketStub className="w-[280px]" rotate={-1.5} hover>
                <div className="p-4">
                  <Stamp variant="marigold" rotate={-8}>
                    WHY WE STARTED
                  </Stamp>
                  <p className="mt-4 text-sm text-ink/80 leading-relaxed">
                    "I was up until 2 AM the night before Diwali, trying to make a post that didn't
                    look like every other business in the city. Postmark would have saved me 4 hours
                    and a lot of shame."
                  </p>
                  <div className="tear my-4" />
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                    — Priya, Co-founder
                  </div>
                </div>
              </TicketStub>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-midnight text-paper py-24 relative">
        <div className="absolute inset-0 starfield opacity-30" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionEyebrow color="marigold">What we stand for</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-2xl">
            Six beliefs that <br />
            <span className="text-marigold">stamped themselves in.</span>
          </h2>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <TicketStub key={v.title} className="bg-paper" rotate={i % 2 === 0 ? -1 : 1}>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <ValueIcon n={i} />
                    <Stamp
                      variant={i % 3 === 0 ? "marigold" : i % 3 === 1 ? "ember" : "sage"}
                      rotate={i % 2 === 0 ? -10 : 8}
                    >
                      {v.stamp}
                    </Stamp>
                  </div>
                  <h3 className="font-display font-bold text-xl text-ink mb-2">{v.title}</h3>
                  <p className="text-sm text-ink/70 leading-relaxed">{v.copy}</p>
                </div>
              </TicketStub>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionEyebrow>The people behind the postmark</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-2xl">
            Meet the <br />
            <span className="text-ember">stamps & the ink.</span>
          </h2>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((person, i) => (
              <TicketStub key={person.name} rotate={i % 2 === 0 ? -1 : 1}>
                <div className="p-6 text-center">
                  <div
                    className="mx-auto h-20 w-20 rounded-full flex items-center justify-center font-display font-black text-2xl text-ink mb-4"
                    style={{ background: person.avatarBg }}
                  >
                    {person.name[0]}
                  </div>
                  <h3 className="font-display font-bold text-xl text-ink">{person.name}</h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-ink/50">
                    {person.role}
                  </p>
                  <p className="mt-4 text-sm text-ink/70 leading-relaxed">{person.bio}</p>
                </div>
              </TicketStub>
            ))}
          </div>
        </div>
      </section>

      {/* BEHIND THE SCENES */}
      <section className="bg-ink text-paper py-24 relative overflow-hidden">
        <div className="absolute inset-0 starfield opacity-40" aria-hidden />
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(1200px 500px at 20% 110%, rgba(245,166,35,0.12), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionEyebrow color="marigold">Under the hood</SectionEyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-2xl">
            The <span className="text-marigold">engine room.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-paper/70">
            Postmark runs on Next.js, renders posts with Satori, generates captions with Google
            Gemini, and delivers via WhatsApp Business API. Data lives in PostgreSQL on Neon. Every
            post is a serverless function that wakes up at 6 AM, does its job, and goes back to
            sleep.
          </p>

          <div className="mt-16 grid md:grid-cols-2 gap-6">
            <TicketStub className="bg-paper" rotate={-0.5}>
              <div className="p-6">
                <Stamp variant="ember" rotate={-8}>
                  100+ FESTIVALS
                </Stamp>
                <p className="mt-4 text-sm text-ink/80">
                  National holidays, regional festivals, and religious observances — tuned to your
                  city. We track 100+ events across India and growing.
                </p>
              </div>
            </TicketStub>
            <TicketStub className="bg-paper" rotate={0.5}>
              <div className="p-6">
                <Stamp variant="sage" rotate={8}>
                  8 AM SHARP
                </Stamp>
                <p className="mt-4 text-sm text-ink/80">
                  Every post lands in your WhatsApp at 8 AM local time. No delays, no missed
                  mornings. Just a buzz and a post ready to share.
                </p>
              </div>
            </TicketStub>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-paper py-24 border-t border-border">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-marigold mb-6">
            <span className="h-px w-8 bg-marigold" /> Postmarked · Ready to send{" "}
            <span className="h-px w-8 bg-marigold" />
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black leading-tight">
            Set it up once. <br />
            Get <span className="text-marigold">delivered</span> all year.
          </h2>
          <p className="mt-6 text-ink/70 max-w-xl mx-auto">
            Drop your email like an address on an envelope. We'll take it from there.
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

function ValueIcon({ n }: { n: number }) {
  const icons = [
    // heart / purpose
    <svg
      key="0"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-marigold"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M20 34C10 28 6 22 6 14a8 8 0 0 1 16-4 8 8 0 0 1 16 4c0 8-4 14-14 20z" />
    </svg>,
    // shield / trust
    <svg
      key="1"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-ember"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M20 4l14 8v10c0 6-4 12-14 16-10-4-14-10-14-16V12z" />
      <path d="M16 20l4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    // clock / time
    <svg
      key="2"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-sage"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="20" cy="20" r="14" />
      <path d="M20 20V10M20 20l6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    // users / community
    <svg
      key="3"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-marigold"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="14" cy="14" r="5" />
      <circle cx="26" cy="14" r="5" />
      <path d="M6 30c4-6 10-10 18-10s14 4 18 10" />
    </svg>,
    // leaf / sustainability
    <svg
      key="4"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-ember"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M20 4c-4 6-6 12-6 18 0 6 4 10 10 10s10-4 10-10c0-6-2-12-6-18z" />
      <path d="M20 22c-2-2-2-6 0-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    // sparkles / quality
    <svg
      key="5"
      viewBox="0 0 40 40"
      className="h-10 w-10 text-sage"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M20 6l2.5 7.5L30 16l-7.5 2.5L20 26l-2.5-7.5L10 16l7.5-2.5z" fill="currentColor" />
      <path d="M32 28l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="currentColor" />
    </svg>,
  ];
  return icons[n];
}

const values = [
  {
    title: "Festival-first thinking",
    copy: "We obsess over the calendar so you don't have to. Every regional festival, every quiet Tuesday that matters to your customers.",
    stamp: "WHY",
  },
  {
    title: "Brand fidelity",
    copy: "Your logo, your colours, your voice. Every post inherits your brand profile. No generic templates, no stock photos.",
    stamp: "BRAND",
  },
  {
    title: "Time is precious",
    copy: "If you're thinking about your post at 8 AM, we've already failed. The post should arrive ready to share, every morning.",
    stamp: "8 AM",
  },
  {
    title: "Small business roots",
    copy: "We're former shop owners, designers, and parents who know what it's like to post at midnight. We build for people like us.",
    stamp: "ROOTS",
  },
  {
    title: "No dark patterns",
    copy: "No hidden fees, no surprise charges, no data selling. Cancel any morning. We earn trust, not tricks.",
    stamp: "HONEST",
  },
  {
    title: "Craft over volume",
    copy: "One thoughtful post beats ten generic ones. We'd rather you skip a day than post something that doesn't feel like you.",
    stamp: "CRAFT",
  },
];

const team = [
  {
    name: "Priya Sharma",
    role: "Co-founder & CEO",
    bio: "Former owner of Sharma Sweets, Delhi. Started Postmark after forgetting Diwali 2022. Still sends the 8 AM WhatsApp to her own shop every morning.",
    avatarBg: "#F5A623",
  },
  {
    name: "Rahul Menon",
    role: "Co-founder & Design",
    bio: "Ex-creative director at a Bangalore ad agency. Designed the ticket-stub motif after finding his old postage album in his grandmother's attic.",
    avatarBg: "#FF6B4A",
  },
  {
    name: "Anjali Desai",
    role: "Engineering Lead",
    bio: "Built the calendar engine that tracks 100+ festivals across India. Previously at Swiggy, where she learned the true meaning of 'on time'.",
    avatarBg: "#7FA88C",
  },
  {
    name: "Arjun Patel",
    role: "AI & Captioning",
    bio: "Tuned the niche-aware caption models so a gym post never sounds like a real estate post. PhD in Computational Linguistics.",
    avatarBg: "#1B1B3A",
  },
  {
    name: "Meera Nair",
    role: "Customer Success",
    bio: "Answers every WhatsApp at 7:59 AM. Former community manager who believes the best support is the kind you never need to ask for.",
    avatarBg: "#2A2A4E",
  },
  {
    name: "Vikram Rao",
    role: "Growth & Partnerships",
    bio: "Brings the Postmark story to local businesses across India. Speaks five languages and still handwrites thank-you notes.",
    avatarBg: "#E86C3A",
  },
];
