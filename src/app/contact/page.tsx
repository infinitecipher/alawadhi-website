import type { Metadata } from "next";
import { ContactPageClient } from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us — Book an Appointment",
  description: "Contact Dr. Mariam Alawadhi Polyclinic. Call, WhatsApp, or send a message. Al-Jabriya, Kuwait.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
