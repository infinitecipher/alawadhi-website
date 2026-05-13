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
  return {
    title: `${member.name} — ${member.title}`,
    description: `${member.name} at Dr. Mariam Alawadhi Polyclinic. ${member.specialization}.`,
  };
}

export default async function TeamMemberPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const member = getTeamMember(slug);
  if (!member) notFound();

  const relatedServices = services.filter((s) =>
    s.relatedTeam.includes(slug)
  );

  return <TeamMemberClient member={member} relatedServices={relatedServices} />;
}
