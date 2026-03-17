import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. [Name] | Clinical Psychologist in Pune",
  description:
    "Professional psychological services in Pune. Specializing in therapy for professionals, anxiety, stress management, and building real-world resilience. Trusted by Pune's frontline — from Railway personnel to corporate leaders.",
  openGraph: {
    title: "Dr. [Name] | Clinical Psychologist in Pune",
    description:
      "Real-world resilience for professionals. Clinical psychologist in Pune specializing in therapy, counseling, and stress management.",
    locale: "en_IN",
    type: "website",
  },
  robots: "index, follow",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Psychologist",
  name: "Dr. [Name]",
  url: "https://example.com",
  telephone: "+91-XXXXXXXXXX",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  description:
    "Clinical psychologist in Pune specializing in therapy for professionals, anxiety, and stress management.",
  priceRange: "$$",
  openingHours: "Mo-Sa 09:00-18:00",
  areaServed: { "@type": "City", name: "Pune" },
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
