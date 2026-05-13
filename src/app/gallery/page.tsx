import type { Metadata } from "next";
import { GalleryClient } from "./GalleryClient";

export const metadata: Metadata = {
  title: "Clinic Gallery — A Calm Space for Healing",
  description: "Explore Dr. Mariam Alawadhi Polyclinic's serene spaces. Premium mental health clinic in Al-Jabriya, Kuwait.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
