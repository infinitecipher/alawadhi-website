import type { Metadata } from "next";
import { TeamClient } from "./TeamClient";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet Dr. Mariam Alawadhi and our five internationally trained mental health specialists — consultant psychiatrists, clinical psychologists, and therapists serving Kuwait.",
  openGraph: {
    title: "Our Specialist Team | Dr. Mariam Alawadhi Polyclinic",
    description:
      "Five internationally trained mental health professionals, united by a commitment to evidence-based, compassionate care in Kuwait.",
    images: [{ url: "/images/clinic/lounge-skyline.jpeg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Team | Dr. Mariam Alawadhi Polyclinic",
    description:
      "Consultant psychiatrists, clinical psychologists, and certified therapists in Kuwait.",
    images: ["/images/clinic/lounge-skyline.jpeg"],
  },
};

export default function TeamPage() {
  return <TeamClient />;
}
