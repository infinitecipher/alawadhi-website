import type { Metadata } from "next";
import { MediaClient } from "./MediaClient";

export const metadata: Metadata = {
  title: "Podcast & Media",
  description:
    "Dr. Mariam Alawadhi hosts 'Bekal Seraha' (بكل صراحة), an Arabic mental health podcast on Apple Podcasts and Spotify, and has appeared on Gulf TV, Kuwait Today, Al-Arabia, and more.",
  openGraph: {
    title: "Podcast & Media | Dr. Mariam Alawadhi",
    description:
      "A leading voice for mental health awareness across Kuwait and the Gulf — through her podcast 'Bekal Seraha' and 17+ television appearances.",
    images: [{ url: "/images/clinic/lounge-skyline.jpeg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Podcast & Media | Dr. Mariam Alawadhi",
    description:
      "'Bekal Seraha' — Arabic mental health podcast by Dr. Mariam. Available on Apple Podcasts & Spotify.",
    images: ["/images/clinic/lounge-skyline.jpeg"],
  },
};

export default function MediaPage() {
  return <MediaClient />;
}
