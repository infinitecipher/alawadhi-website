import type { Metadata } from "next";
import { ConditionsClient } from "./ConditionsClient";

export const metadata: Metadata = {
  title: "Conditions We Treat",
  description:
    "Expert care for depression, anxiety, PTSD, bipolar disorder, OCD, ADHD, eating disorders, postpartum depression, schizophrenia, and more. Psychiatric and psychological treatment in Kuwait.",
  openGraph: {
    title: "Mental Health Conditions We Treat | Dr. Mariam Alawadhi Polyclinic",
    description:
      "From mood disorders and anxiety to trauma and women's mental health — browse our full list of conditions and find the right path to treatment in Kuwait.",
    images: [{ url: "/images/clinic/lounge-skyline.jpeg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Conditions We Treat | Dr. Mariam Alawadhi Polyclinic",
    description:
      "Depression, anxiety, PTSD, bipolar disorder, OCD, ADHD, and more. Expert care in Kuwait.",
    images: ["/images/clinic/lounge-skyline.jpeg"],
  },
};

export default function ConditionsPage() {
  return <ConditionsClient />;
}
