import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Postmark — Your marketing, delivered before your morning coffee",
  description:
    "Postmark designs a fully branded festival, holiday, and event post and drops it in your WhatsApp at 8 AM. Zero logins. Zero templates. Just delivered.",
  authors: [{ name: "Postmark" }],
  openGraph: {
    title: "Postmark — Delivered before your morning coffee",
    description:
      "Every festival. Every holiday. On-brand social posts, delivered to your WhatsApp at 8 AM.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700;9..144,900&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
