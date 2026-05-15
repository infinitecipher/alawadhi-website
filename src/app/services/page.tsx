import type { Metadata } from "next";
import { ServicesClient } from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Psychiatric assessment, pharmacotherapy, CBT, DBT, EMDR, rTMS, and Spravato — the full spectrum of evidence-based mental health services at Dr. Mariam Alawadhi Polyclinic, Kuwait.",
  openGraph: {
    title: "Mental Health Services | Dr. Mariam Alawadhi Polyclinic Kuwait",
    description:
      "From initial psychiatric assessment to advanced treatments like rTMS and Spravato. Evidence-based psychiatric and psychological services in Al-Jabriya, Kuwait.",
    images: [{ url: "/images/clinic/consultation-room.jpeg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mental Health Services | Dr. Mariam Alawadhi Polyclinic",
    description:
      "CBT, DBT, EMDR, rTMS, Spravato, and more. Full-spectrum psychiatric care in Kuwait.",
    images: ["/images/clinic/consultation-room.jpeg"],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
