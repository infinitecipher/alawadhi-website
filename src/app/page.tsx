import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { AboutSnippet } from "@/components/sections/AboutSnippet";
import { ConditionsGrid } from "@/components/sections/ConditionsGrid";
import { WomensHealthSpotlight } from "@/components/sections/WomensHealthSpotlight";
import { TeamHighlight } from "@/components/sections/TeamHighlight";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ResourcesPreview } from "@/components/sections/ResourcesPreview";
import { FAQPreview } from "@/components/sections/FAQPreview";
import { CTABlock } from "@/components/sections/CTABlock";
import { ContactStrip } from "@/components/sections/ContactStrip";

export const metadata: Metadata = {
  title: "Mental Health Clinic Kuwait | Dr. Mariam Alawadhi Polyclinic",
  description:
    "Kuwait's leading mental health clinic. Expert psychiatry, CBT, DBT, rTMS, and Spravato in Al-Jabriya. Book your appointment today.",
  openGraph: {
    title: "Dr. Mariam Alawadhi Polyclinic — Mental Health Kuwait",
    description:
      "Expert psychiatric care, compassionate therapy, and advanced treatments in Kuwait since 2016.",
    images: [{ url: "/images/clinic/lounge-skyline.jpeg", width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <AboutSnippet />
      <ConditionsGrid />
      <WomensHealthSpotlight />
      <TeamHighlight />
      <TestimonialsSection />
      <ResourcesPreview />
      <FAQPreview />
      <CTABlock />
      <ContactStrip />
    </>
  );
}
