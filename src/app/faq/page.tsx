import type { Metadata } from "next";
import { faqs } from "@/data/faq";
import { FAQClient } from "./FAQClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about appointments, medications, therapy, insurance, and mental health emergencies at Dr. Mariam Alawadhi Polyclinic in Kuwait.",
  openGraph: {
    title: "FAQ | Dr. Mariam Alawadhi Polyclinic",
    description:
      "Everything you need to know before your first appointment — from what to expect to how medications work and what insurance covers.",
    images: [{ url: "/images/clinic/lounge-skyline.jpeg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ | Dr. Mariam Alawadhi Polyclinic",
    description:
      "Common questions about appointments, therapy, medications, and more — answered.",
    images: ["/images/clinic/lounge-skyline.jpeg"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FAQClient />
    </>
  );
}
