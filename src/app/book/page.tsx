import type { Metadata } from "next";
import { BookPageClient } from "./BookPageClient";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Book your appointment at Dr. Mariam Alawadhi Polyclinic. Saturday–Thursday, 9AM–9PM. Al-Jabriya, Kuwait.",
};

export default function BookPage() {
  return <BookPageClient />;
}
