import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { AuthProvider } from "@/components/AuthProvider";
import { PulseBar } from "@/components/PulseBar";
import { DesktopSidebar, Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { QTCCI_CONTACT } from "@/data/siteContent";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <AuthProvider>
          <LanguageProvider>
            <div className="min-h-screen flex">
              <DesktopSidebar />
              <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
                <div className="sticky top-0 z-30">
                  <PulseBar />
                  <Navbar />
                </div>
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
            </div>
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
