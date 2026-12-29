import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageLoader } from "@/components/PageLoader";
import { BRAND } from "@/lib/content";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-plus-jakarta",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#002657",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || BRAND.domain),
  title: {
    default: "Medical Billing Services for U.S. Healthcare Practices | PayerMD",
    template: "%s | PayerMD",
  },
  description:
    "PayerMD provides technology-enabled medical billing services for claims, coding, denials, A/R recovery, credentialing, and full Revenue Cycle Management across U.S. healthcare practices.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "PayerMD",
    title: "Medical Billing Services for U.S. Healthcare Practices | PayerMD",
    description:
      "Simplifying Billing, Amplifying Revenue. End-to-end medical billing and AI-assisted Revenue Cycle Management for independent physicians and specialty practices.",
    images: [
      {
        url: "/images/hero-visual.jpg",
        width: 1408,
        height: 768,
        alt: "PayerMD Revenue Cycle Management Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PayerMD — Medical Billing & Revenue Cycle Management",
    description:
      "Technology-enabled medical billing, coding, denial recovery, and real-time analytics for U.S. healthcare practices.",
    images: ["/images/hero-visual.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    legalName: BRAND.legalName,
    url: BRAND.domain,
    logo: `${BRAND.domain}/images/payermd-logo.webp`,
    telephone: BRAND.phone,
    email: BRAND.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "30 N. Gould St. Ste. N",
      addressLocality: "Sheridan",
      addressRegion: "WY",
      postalCode: "82801",
      addressCountry: "US",
    },
  };

  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-screen flex flex-col bg-white text-slate-body antialiased pb-[56px] lg:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <PageLoader />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

