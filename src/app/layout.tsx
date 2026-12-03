import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { BrandLogoProvider } from "@/components/BrandLogoContext";
import { getBrandLogos } from "@/lib/brand-kit";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";

// Self-hosted, preloaded, swap — no render-blocking external font request,
// no layout shift. Exposed as CSS vars consumed by tailwind's font families.
const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tyashin — The AI growth & commerce OS for modern storefronts",
    template: "%s · Tyashin",
  },
  description:
    "Bring your site or port the one you built with an AI app builder. Tyashin runs the AI chatbot that sells, the SEO autopilot that gets you found, and payments in every market.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tyashin — AI growth & commerce OS",
    description:
      "Make your storefront a self-growing business. AI chatbot, SEO autopilot and global payments, with every feature on every plan.",
    type: "website",
    url: SITE_URL,
    siteName: "Tyashin",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tyashin — AI growth & commerce OS",
    description:
      "Make your storefront a self-growing business. AI chatbot, SEO autopilot and global payments, with every feature on every plan.",
    images: [OG_IMAGE.url],
  },
  // Paper-plane mark (official logo since 30 Nov 2026). PNG/ICO first: the SVG
  // at /favicon.svg is the full traced mark (91 KB) and is kept only so the
  // old URL never serves the retired "T" again.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/brand/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/brand/tyashin-mark-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070A",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Brand kit first: the logo uploaded in Tyashin replaces the built-in wordmark.
  const logos = await getBrandLogos();
  return (
    // Inline `backgroundColor: #06070A` (colors.ink.DEFAULT) on BOTH <html>
    // and <body> so the dark canvas paints on the very first frame — before
    // the render-blocking Tailwind bundle loads. Without this the viewport
    // flashes white for ~2-3 blank filmstrip frames, which was inflating
    // mobile Speed Index to 7.5s even though FCP/LCP were fine.
    <html
      lang="en"
      className={`dark ${sans.variable} ${display.variable}`}
      style={{ backgroundColor: '#06070A' }}
    >
      <body style={{ backgroundColor: '#06070A' }}>
        <BrandLogoProvider logos={logos}>
          <SiteShell>{children}</SiteShell>
        </BrandLogoProvider>
      </body>
    </html>
  );
}
