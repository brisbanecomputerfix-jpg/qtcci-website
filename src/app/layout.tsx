import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { AuthProvider } from "@/components/AuthProvider";
import { PulseBar } from "@/components/PulseBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { QTCCI_CONTACT } from "@/data/siteContent";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: {
    default: "QTCCI | Queensland Turkish Chamber of Commerce & Industry",
    template: "%s | QTCCI",
  },
  description:
    "Queensland Turkish Chamber of Commerce & Industry Association Incorporated — promoting bilateral trade, investment, executive seminars, and business partnerships between Queensland and Türkiye.",
  icons: {
    icon: "/images/brand/favicon.png",
  },
  openGraph: {
    title: "Queensland Turkish Chamber of Commerce & Industry (QTCCI)",
    description:
      "Expand your business between Queensland and Türkiye. Access verified member networks, trade intelligence, seminars, and bilateral advisory.",
    url: "https://qtcci.org.au",
    siteName: "QTCCI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: QTCCI_CONTACT.organizationName,
    alternateName: "QTCCI",
    url: QTCCI_CONTACT.website,
    email: QTCCI_CONTACT.email,
    telephone: QTCCI_CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      postOfficeBoxNumber: "PO Box 21",
      addressLocality: "Brisbane Market",
      addressRegion: "QLD",
      postalCode: "4106",
      addressCountry: "AU",
    },
    sameAs: [QTCCI_CONTACT.linkedin, QTCCI_CONTACT.facebook],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <AuthProvider>
          <LanguageProvider>
            <PulseBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
