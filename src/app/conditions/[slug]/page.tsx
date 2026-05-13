import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { conditions, getCondition } from "@/data/conditions";
import { services } from "@/data/services";
import { team } from "@/data/team";
import { ConditionDetailClient } from "./ConditionDetailClient";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return conditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const condition = getCondition(slug);
  if (!condition) return {};
  return {
    title: `${condition.title} Treatment Kuwait`,
    description: condition.shortDescription,
  };
}

export default async function ConditionPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const condition = getCondition(slug);
  if (!condition) notFound();

  const relatedServices = services.filter((s) =>
    condition.relatedServices.includes(s.slug)
  );
  const relatedTeam = team.filter((m) =>
    condition.relatedTeam.includes(m.slug)
  );

  return <ConditionDetailClient condition={condition} relatedServices={relatedServices} relatedTeam={relatedTeam} />;
}
