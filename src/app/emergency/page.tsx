import type { Metadata } from "next";
import { EmergencyClient } from "./EmergencyClient";

export const metadata: Metadata = {
  title: "Mental Health Emergency Support",
  description:
    "If you are in a mental health crisis, help is available. Call Kuwait emergency services (112), visit the nearest hospital, or contact our clinic for an urgent appointment within 48 hours.",
  openGraph: {
    title: "Mental Health Emergency Support | Dr. Mariam Alawadhi Polyclinic",
    description:
      "You are not alone. Immediate steps to take in a mental health crisis — including urgent clinic access within 48 hours and Kuwait emergency contacts.",
    images: [{ url: "/images/clinic/lounge-skyline.jpeg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mental Health Emergency Support",
    description:
      "Crisis help available. Call 112 or contact our clinic for urgent mental health support in Kuwait.",
    images: ["/images/clinic/lounge-skyline.jpeg"],
  },
};

export default function EmergencyPage() {
  return <EmergencyClient />;
}
