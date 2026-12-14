"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TicketStub, Stamp } from "@/components/TicketStub";
import { PricingSection } from "../page";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="bg-ink text-paper relative overflow-hidden">
        <div className="absolute inset-0 starfield opacity-40" aria-hidden />
        <SiteHeader theme="dark" />
        <div className="relative mx-auto max-w-4xl px-6 py-16 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-marigold mb-6">
            <span className="h-px w-8 bg-marigold" /> Postage rates{" "}
            <span className="h-px w-8 bg-marigold" />
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-black leading-tight">
            Pay for the <span className="text-marigold">deliveries</span>. <br />
            Not the software.
          </h1>
          <p className="mt-6 text-paper/70 max-w-xl mx-auto">
            One flat monthly rate. Every festival, every 8 AM. Cancel any morning.
          </p>
        </div>
      </div>

      <PricingSection standalone />

      {/* Feature comparison table */}
      <section className="bg-paper py-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6">
          <div className="font-mono text-[11px] uppercase tracking-widest text-ember mb-3">
            The full ledger
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Every stamp, per plan.</h2>

          <div className="mt-10 rounded-xl bg-paper border border-ink/15 overflow-hidden shadow-[0_20px_50px_-30px_rgba(27,27,58,0.4)]">
            <div className="grid grid-cols-4 bg-ink text-paper">
              <div className="p-4 font-mono text-[11px] uppercase tracking-widest">Feature</div>
              {["Starter", "Pro", "Agency"].map((t) => (
                <div
                  key={t}
                  className="p-4 font-display font-bold text-center border-l border-paper/10"
                >
                  {t}
                </div>
              ))}
            </div>
            {compareRows.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-4 ${i % 2 === 0 ? "bg-paper" : "bg-muted/50"}`}
              >
                <div className="p-4 text-sm font-medium">{row.label}</div>
                {row.values.map((v, j) => (
                  <div
                    key={j}
                    className="p-4 text-center text-sm border-l border-ink/10 flex items-center justify-center"
                  >
                    {v === true ? (
                      <span className="text-sage font-bold">✓</span>
                    ) : v === false ? (
                      <span className="text-ink/25">—</span>
                    ) : (
                      <span className="font-mono text-xs">{v}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <TicketStub>
              <div className="p-6">
                <Stamp variant="marigold" rotate={-8}>
                  NEED HELP CHOOSING?
                </Stamp>
                <p className="mt-4 text-ink">
                  If you run one business, Starter is enough. If you run several locations or
                  brands, jump to Pro. Managing 5+ clients? Agency pays for itself in a week.
                </p>
              </div>
            </TicketStub>
            <TicketStub>
              <div className="p-6">
                <Stamp variant="sage" rotate={7}>
                  NO CARD REQUIRED
                </Stamp>
                <p className="mt-4 text-ink">
                  Every plan starts with a 14-day trial. Your first delivery arrives the next
                  morning at 8 AM. If it's not for you, walk away — nothing to cancel.
                </p>
              </div>
            </TicketStub>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

type Cell = boolean | string;
const compareRows: { label: string; values: [Cell, Cell, Cell] }[] = [
  { label: "Brand profiles", values: ["1", "3", "25"] },
  { label: "Daily 8 AM WhatsApp delivery", values: [true, true, true] },
  { label: "Regional + national festivals", values: [true, true, true] },
  { label: "Custom event dates", values: [false, true, true] },
  { label: "1:1 & 9:16 exports", values: [true, true, true] },
  { label: "Advanced caption tuning", values: [false, true, true] },
  { label: "Multiple delivery numbers", values: [false, true, true] },
  { label: "White-label sender", values: [false, false, true] },
  { label: "Team seats", values: ["1", "3", "10"] },
  { label: "Priority support", values: [false, true, true] },
  { label: "Dedicated onboarding", values: [false, false, true] },
];
