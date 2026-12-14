import Link from "next/link";
import { PostmarkMark } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper/80">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-paper">
            <PostmarkMark className="text-marigold" />
            <span className="font-display text-xl font-bold">Postmark</span>
          </div>
          <p className="mt-4 text-sm max-w-xs">
            Branded festival posts, stamped and delivered to your WhatsApp at 8 AM. Every day of the
            year.
          </p>
        </div>
        <FooterCol
          title="Product"
          items={[
            { label: "Features", href: "/features" },
            { label: "How it works", href: "/how" },
            { label: "Pricing", href: "/pricing" },
            { label: "Dashboard preview", href: "/dashboard" },
          ]}
        />
        <FooterCol
          title="For"
          items={[
            { label: "Local businesses", href: "#" },
            { label: "Agencies", href: "/agencies" },
            { label: "Real estate", href: "#" },
            { label: "Gyms & studios", href: "#" },
          ]}
        />
        <FooterCol
          title="Company"
          items={[
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Privacy", href: "/privacy" },
            { label: "Terms", href: "/terms" },
          ]}
        />
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-paper/50">
          <span>© {new Date().getFullYear()} Postmark Delivery Co.</span>
          <span className="tracking-widest uppercase">STAMPED · SEALED · DELIVERED</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="text-xs font-mono uppercase tracking-widest text-marigold mb-4">{title}</div>
      <ul className="space-y-2 text-sm">
        {items.map((it) => {
          const isRouterLink = it.href.startsWith("/") && !it.href.startsWith("/#");
          return (
            <li key={it.label}>
              {isRouterLink ? (
                <Link href={it.href} className="hover:text-marigold transition-colors">
                  {it.label}
                </Link>
              ) : (
                <a href={it.href} className="hover:text-marigold transition-colors">
                  {it.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
