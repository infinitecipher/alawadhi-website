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
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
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
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFAB />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
