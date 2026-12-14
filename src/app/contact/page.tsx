import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata = {
  title: "Contact — Postmark Deliveries",
};

export default function ContactPage() {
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
            Get in <span className="text-marigold">touch</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-paper/70">
            We answer every message. Whether you have a question, need support, or want to say hello
            — we are here.
          </p>
        </div>
      </section>

      {/* CONTACT METHODS */}
      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TicketStub rotate={-0.7}>
              <div className="p-6">
                <Stamp variant="marigold" rotate={-10}>
                  EMAIL
                </Stamp>
                <h3 className="font-display font-bold text-xl text-ink mt-4 mb-3">
                  Send us a letter
                </h3>
                <p className="text-sm text-ink/70 mb-4">
                  For general inquiries, support, or partnership questions.
                </p>
                <a
                  href="mailto:hello@postmarkdeliveries.com"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-marigold hover:text-ink transition-colors"
                >
                  hello@postmarkdeliveries.com
                  <span className="text-lg">→</span>
                </a>
              </div>
            </TicketStub>

            <TicketStub rotate={0.6}>
              <div className="p-6">
                <Stamp variant="ember" rotate={8}>
                  WHATSAPP
                </Stamp>
                <h3 className="font-display font-bold text-xl text-ink mt-4 mb-3">Chat with us</h3>
                <p className="text-sm text-ink/70 mb-4">
                  Quick questions? We are on WhatsApp during business hours.
                </p>
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ember hover:text-ink transition-colors"
                >
                  Start WhatsApp chat
                  <span className="text-lg">→</span>
                </a>
              </div>
            </TicketStub>

            <TicketStub rotate={-0.5}>
              <div className="p-6">
                <Stamp variant="sage" rotate={-8}>
                  RESPONSE TIME
                </Stamp>
                <h3 className="font-display font-bold text-xl text-ink mt-4 mb-3">
                  When to expect us
                </h3>
                <p className="text-sm text-ink/70 mb-4">
                  We typically respond within 24 hours on business days.
                </p>
                <div className="font-mono text-xs text-ink/60">Mon–Fri · 9 AM–6 PM IST</div>
              </div>
            </TicketStub>
          </div>

          {/* FAQ Section */}
          <div className="mt-24 max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-ember mb-4">
                <span className="h-px w-8 bg-ember" /> Common questions{" "}
                <span className="h-px w-8 bg-ember" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold">Before you reach out</h2>
            </div>

            <div className="space-y-4">
              {contactFAQs.map((faq, i) => (
                <TicketStub key={faq.q} rotate={i % 2 === 0 ? -0.5 : 0.5}>
                  <div className="p-6">
                    <h3 className="font-display font-bold text-lg text-ink mb-2">{faq.q}</h3>
                    <p className="text-sm text-ink/70 leading-relaxed">{faq.a}</p>
                  </div>
                </TicketStub>
              ))}
            </div>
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

const contactFAQs = [
  {
    q: "How quickly will I hear back?",
    a: "We respond to all emails within 24 hours on business days. For urgent matters, WhatsApp is usually faster.",
  },
  {
    q: "Do you offer phone support?",
    a: "Currently, we support customers via email and WhatsApp. If you need a call, book a time via email and we will make it happen.",
  },
  {
    q: "I am an agency. Can we schedule a demo?",
    a: "Absolutely. Email us at hello@postmarkdeliveries.com with 'Agency Demo' in the subject line. We will set up a 30-minute walkthrough.",
  },
  {
    q: "Where are you based?",
    a: "We are a remote team across India, with our main operations in Bangalore and Delhi.",
  },
];
