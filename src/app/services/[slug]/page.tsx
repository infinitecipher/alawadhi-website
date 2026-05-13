import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services, getService } from "@/data/services";
import { conditions } from "@/data/conditions";
import { team } from "@/data/team";
import { ServiceDetailClient } from "./ServiceDetailClient";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.title} in Kuwait`,
    description: service.description,
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedConditions = conditions.filter((c) =>
    service.relatedConditions.includes(c.slug)
  );
  const relatedTeam = team.filter((m) =>
    service.relatedTeam.includes(m.slug)
  );

  return <ServiceDetailClient service={service} relatedConditions={relatedConditions} relatedTeam={relatedTeam} />;
}
