"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { Brain, HeartHandshake, Zap, Droplets, Users, MessageCircle } from "lucide-react";

const featuredServices = [
  {
    slug: "cbt",
    title: "Cognitive Behavioral Therapy",
    shortTitle: "CBT",
    description: "Evidence-based therapy that reshapes unhelpful thought patterns for lasting change.",
    icon: MessageCircle,
  },
  {
    slug: "dbt",
    title: "Dialectical Behavior Therapy",
    shortTitle: "DBT",
    description: "The Gulf's only DBT-certified therapy for emotion regulation and borderline conditions.",
    icon: HeartHandshake,
  },
  {
    slug: "rtms",
    title: "rTMS Treatment",
    shortTitle: "rTMS",
    description: "Non-invasive magnetic brain stimulation for treatment-resistant depression. FDA-cleared.",
    icon: Zap,
  },
  {
    slug: "spravato",
    title: "Spravato (Esketamine)",
    shortTitle: "Spravato",
    description: "Rapid-acting nasal spray treatment for depression unresponsive to standard medication.",
    icon: Droplets,
  },
  {
    slug: "psychiatry",
    title: "Psychiatric Evaluation",
    shortTitle: "Psychiatry",
    description: "Comprehensive psychiatric assessment and individualized pharmacological treatment.",
    icon: Brain,
  },
  {
    slug: "couples-therapy",
    title: "Couples Therapy",
    shortTitle: "Couples",
    description: "Gottman Method couples therapy to restore communication and deepen connection.",
    icon: Users,
  },
];

export function ServicesGrid() {
  return (
    <section className="py-24 md:py-28" style={{ backgroundColor: "#FAF8F4" }}>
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
            Our Services
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2B2B2B", fontWeight: 300 }}
          >
            How we can help
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg font-sans max-w-xl"
            style={{ color: "#9A9690" }}
          >
            Evidence-based care tailored to your needs, delivered by Kuwait&apos;s most qualified specialists.
          </motion.p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {featuredServices.map((service) => (
            <motion.div key={service.slug} variants={fadeUp}>
              <Link
                href={`/services/${service.slug}`}
                className="group block h-full p-8 rounded-2xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                style={{
                  backgroundColor: "#F5F0E8",
                  borderColor: "#DDD9D4",
                }}
              >
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-6"
                  style={{ backgroundColor: "#EDE5D8" }}
                >
                  <service.icon size={22} style={{ color: "#C5A882" }} />
                </div>
                <h3
                  className="font-serif text-xl mb-3"
                  style={{ color: "#2B2B2B", fontWeight: 400 }}
                >
                  {service.title}
                </h3>
                <p className="text-sm font-sans leading-relaxed" style={{ color: "#9A9690" }}>
                  {service.description}
                </p>
                <div
                  className="mt-5 text-sm font-sans font-medium flex items-center gap-1 transition-colors group-hover:text-[#C5A882]"
                  style={{ color: "#3D3D3D" }}
                >
                  Learn more
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View all */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-sans font-medium hover:text-[#C5A882] transition-colors"
            style={{ color: "#3D3D3D" }}
          >
            View all services →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
