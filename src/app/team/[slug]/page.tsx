import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { team, getTeamMember } from "@/data/team";
import { services } from "@/data/services";
import { TeamMemberClient } from "./TeamMemberClient";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return team.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMember(slug);
  if (!member) return {};

  const title = `${member.name} — ${member.title}`;
  const description = `${member.name} is a ${member.title} at Dr. Mariam Alawadhi Polyclinic, Kuwait. Specialising in ${member.specialization}. ${member.credentials[0]}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: "/images/clinic/lounge-skyline.jpeg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/clinic/lounge-skyline.jpeg"],
    },
  };
}

export default async function TeamMemberPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const member = getTeamMember(slug);
  if (!member) notFound();

  const relatedServices = services.filter((s) => s.relatedTeam.includes(slug));

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.title,
    worksFor: {
      "@type": "MedicalBusiness",
      name: "Dr. Mariam Alawadhi Polyclinic",
      url: "https://www.mariamalawadhi.com",
    },
    description: member.bio,
    knowsLanguage: member.languages,
    hasCredential: member.credentials.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: c,
    })),
    url: `https://www.mariamalawadhi.com/team/${member.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <TeamMemberClient member={member} relatedServices={relatedServices} />
    </>
  );
}
