import type { Metadata } from "next";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About the Clinic",
  description:
    "Founded in 2016 by Dr. Mariam Alawadhi, Kuwait's leading mental health clinic offers evidence-based psychiatry and psychology — delivered with privacy, dignity, and compassion in Al-Jabriya.",
  openGraph: {
    title: "About Dr. Mariam Alawadhi Polyclinic — Kuwait's Leading Mental Health Clinic",
    description:
      "A clinic built on science, compassion, and respect. Internationally trained specialists offering the full spectrum of psychiatric and psychological care since 2016.",
    images: [{ url: "/images/clinic/reception-desk.jpeg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Dr. Mariam Alawadhi Polyclinic",
    description:
      "Founded in 2016. Kuwait's trusted destination for evidence-based mental healthcare.",
    images: ["/images/clinic/reception-desk.jpeg"],
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
