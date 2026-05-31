import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // TODO: set to the live domain once chosen, e.g. "https://summersvision.com"
  metadataBase: new URL("https://example.com"),
  title: {
    default: `${site.practiceName} | ${site.tagline} in ${site.address.city}, ${site.address.state}`,
    template: `%s | ${site.practiceName}`,
  },
  description: `${site.doctor.name} provides specialty and scleral contact lens care in ${site.address.city}, ${site.address.state}. Personalized optometry for hard-to-fit eyes.`,
  keywords: [
    "scleral lenses",
    "specialty contact lenses",
    "optometrist",
    `${site.address.city} optometrist`,
    "hard to fit contact lenses",
    "keratoconus",
  ],
  openGraph: {
    type: "website",
    title: `${site.practiceName} — ${site.tagline}`,
    description: `Specialty and scleral contact lens care in ${site.address.city}, ${site.address.state}.`,
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // LocalBusiness structured data helps the practice surface in local search.
  // TODO: fill the placeholder address/phone/geo once available.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Optician",
    name: site.practiceName,
    description: `${site.tagline} — ${site.doctor.name}`,
    medicalSpecialty: "Optometric",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "US",
    },
    telephone: site.phone,
  };

  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
