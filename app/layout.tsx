import type { Metadata, Viewport } from "next";
import { Inter, DM_Serif_Display, Oswald, Barlow } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Grain } from "@/components/ui/grain";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-dm-serif",
});

// Parent-brand pairing (worthadvisors.com). Variables are declared globally but
// only applied under the homepage `.home` scope — see globals.css.
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-oswald",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-barlow",
});

const DESCRIPTION =
  "Worth One Plan is redefining how financial advisors create client reports. Request Early Access to experience a faster, smarter way to deliver professional client reporting before public launch.";

export const metadata: Metadata = {
  metadataBase: new URL("https://worthone.worthadvisors.com"),
  title: "Worth One Plan — Founding Access",
  description: DESCRIPTION,
  applicationName: "Worth One Plan",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Worth One Plan — Founding Access",
    description: DESCRIPTION,
    siteName: "Worth One Plan",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Worth One Plan — Founding Access",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#141210",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Worth One Plan",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "An AI reporting workspace for financial advisors that turns data from Orion, Redtail, and Google Drive into finished, branded, compliance-ready client reports.",
  offers: { "@type": "Offer", availability: "https://schema.org/PreOrder" },
  publisher: {
    "@type": "Organization",
    name: "Worth Advisors",
    url: "https://www.worthadvisors.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSerifDisplay.variable} ${oswald.variable} ${barlow.variable}`}
    >
      <body>
        <a href="#top" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
        <Grain />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
