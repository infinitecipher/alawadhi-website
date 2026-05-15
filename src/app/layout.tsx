import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFAB } from "@/components/global/WhatsAppFAB";
import { StickyMobileCTA } from "@/components/global/StickyMobileCTA";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cormorant",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mariamalawadhi.com"),
  title: {
    default: "Dr. Mariam Alawadhi Polyclinic | Mental Health Kuwait",
    template: "%s | Dr. Mariam Alawadhi Polyclinic",
  },
  description:
    "Kuwait's leading mental health clinic offering psychiatry, CBT, DBT, rTMS, and Spravato. Expert care for depression, anxiety, PTSD, and more. Al-Jabriya, Kuwait.",
  keywords: [
    "psychiatrist Kuwait",
    "mental health clinic Kuwait",
    "CBT therapy Kuwait",
    "DBT Kuwait",
    "rTMS Kuwait",
    "depression treatment Kuwait",
    "anxiety treatment Kuwait",
    "women's mental health Kuwait",
  ],
  openGraph: {
    siteName: "Dr. Mariam Alawadhi Polyclinic",
    locale: "en_KW",
    type: "website",
    title: "Dr. Mariam Alawadhi Polyclinic | Mental Health Kuwait",
    description:
      "Expert psychiatric care, compassionate therapy, and advanced treatments in Kuwait since 2016.",
    images: [{ url: "/images/clinic/lounge-skyline.jpeg", width: 1200, height: 630, alt: "Dr. Mariam Alawadhi Polyclinic" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@dr_malawadhi",
    title: "Dr. Mariam Alawadhi Polyclinic | Mental Health Kuwait",
    description:
      "Kuwait's leading mental health clinic. Expert psychiatry, CBT, DBT, rTMS, and Spravato in Al-Jabriya.",
    images: ["/images/clinic/lounge-skyline.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "LocalBusiness"],
  name: "Dr. Mariam Alawadhi Polyclinic",
  alternateName: "مستوصف د.مريم العوضي",
  url: "https://www.mariamalawadhi.com",
  logo: "https://www.mariamalawadhi.com/images/logo/logo.jpeg",
  description:
    "Kuwait's leading mental health clinic offering evidence-based psychiatry, CBT, DBT, rTMS, and Spravato. Founded in 2016 by Dr. Mariam Alawadhi.",
  foundingDate: "2016",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mazaya Clover Center, 12th Floor, Block 1A, Street 1",
    addressLocality: "Al-Jabriya",
    addressCountry: "KW",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "29.3270",
    longitude: "47.9945",
  },
  telephone: "+96522269308",
  email: "contact@mariamalawadhi.com",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  sameAs: [
    "https://instagram.com/dr_mariam_alawadhi",
    "https://twitter.com/dr_malawadhi",
  ],
  medicalSpecialty: ["Psychiatry", "Clinical Psychology", "Mental Health"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col antialiased" style={{ backgroundColor: "#FAF8F4", color: "#2B2B2B" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFAB />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
