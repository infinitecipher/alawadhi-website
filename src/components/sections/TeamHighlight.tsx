"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { UserCircle } from "lucide-react";

const highlightedTeam = [
  {
    slug: "dr-mariam-alawadhi",
    name: "Dr. Mariam Alawadhi",
    title: "Consultant Psychiatrist & Founder",
    highlight: "Fellow RCPSC Canada · Kuwait University Faculty",
    tags: ["Psychiatry", "Women's Health", "rTMS", "Spravato"],
  },
  {
    slug: "raghda-bow",
    name: "Raghda Faisal Bow",
    title: "Clinical & Marriage/Family Therapist",
    highlight: "Only DBT-certified therapist in the Gulf",
    tags: ["DBT", "EMDR", "Couples Therapy", "Sex Therapy"],
  },
  {
    slug: "dr-mai-elassy",
    name: "Dr. Mai Elassy",
    title: "Senior Specialist Psychiatrist",
    highlight: "PhD Clinical Psychiatry · NIH Research",
    tags: ["Psychiatry", "Mood Disorders", "Schizophrenia", "Geriatric"],
  },
];

export function TeamHighlight() {
  return (
    <section className="py-24 md:py-28" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-sans font-medium uppercase tracking-widest mb-3"
            style={{ color: "#C5A882" }}
          >
            Our Team
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2B2B2B", fontWeight: 300 }}
          >
            Meet our specialists
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg font-sans max-w-xl"
            style={{ color: "#9A9690" }}
          >
            Internationally trained specialists who bring world-class expertise to Kuwait.
          </motion.p>
        </motion.div>

        {/* Team cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {highlightedTeam.map((member) => (
            <motion.div key={member.slug} variants={fadeUp}>
              <Link
                href={`/team/${member.slug}`}
                className="group block h-full p-8 rounded-2xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                style={{ backgroundColor: "#FAF8F4", borderColor: "#DDD9D4" }}
              >
                {/* Avatar placeholder */}
                <div
                  className="flex items-center justify-center w-16 h-16 rounded-full mb-6"
                  style={{ backgroundColor: "#EDE5D8" }}
                >
                  <UserCircle size={32} style={{ color: "#C8BAA8" }} />
                </div>

                <h3
                  className="font-serif text-xl mb-1"
                  style={{ color: "#2B2B2B", fontWeight: 400 }}
                >
                  {member.name}
                </h3>
                <p className="text-sm font-sans mb-2" style={{ color: "#9A9690" }}>
                  {member.title}
                </p>
                <p
                  className="text-xs font-sans italic mb-5"
                  style={{ color: "#C5A882" }}
                >
                  {member.highlight}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {member.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-xs font-sans"
                      style={{ backgroundColor: "#EDE5D8", color: "#3D3D3D" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className="mt-6 text-sm font-sans font-medium flex items-center gap-1 transition-colors group-hover:text-[#C5A882]"
                  style={{ color: "#3D3D3D" }}
                >
                  View profile →
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-sm font-sans font-medium hover:text-[#C5A882] transition-colors"
            style={{ color: "#3D3D3D" }}
          >
            Meet all specialists →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
