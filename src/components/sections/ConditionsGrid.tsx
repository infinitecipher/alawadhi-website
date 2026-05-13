"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import {
  CloudRain, Wind, Shield, Target, Activity, RotateCcw,
  Moon, Baby, Layers, User, Apple, EyeOff, BrainCircuit, AlertCircle, Archive, AlertTriangle,
} from "lucide-react";

const conditionItems = [
  { slug: "depression", label: "Depression", icon: CloudRain },
  { slug: "anxiety", label: "Anxiety", icon: Wind },
  { slug: "ptsd", label: "PTSD", icon: Shield },
  { slug: "adhd", label: "ADHD", icon: Target },
  { slug: "bipolar-disorder", label: "Bipolar Disorder", icon: Activity },
  { slug: "ocd", label: "OCD", icon: RotateCcw },
  { slug: "sleep-disorders", label: "Sleep Disorders", icon: Moon },
  { slug: "postpartum-depression", label: "Postpartum Depression", icon: Baby },
  { slug: "schizophrenia", label: "Psychosis", icon: Layers },
  { slug: "personality-disorders", label: "Personality Disorders", icon: User },
  { slug: "eating-disorders", label: "Eating Disorders", icon: Apple },
  { slug: "social-anxiety", label: "Social Anxiety", icon: EyeOff },
  { slug: "dementia", label: "Dementia", icon: BrainCircuit },
  { slug: "panic-disorder", label: "Panic Disorder", icon: AlertCircle },
  { slug: "hoarding-disorder", label: "Hoarding", icon: Archive },
  { slug: "phobias", label: "Phobias", icon: AlertTriangle },
];

export function ConditionsGrid() {
  return (
    <section className="py-24 md:py-28" style={{ backgroundColor: "#FAF8F4" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-sans font-medium uppercase tracking-widest mb-3"
            style={{ color: "#C5A882" }}
          >
            Conditions We Treat
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2B2B2B", fontWeight: 300 }}
          >
            We understand what you&apos;re going through
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg font-sans max-w-xl mx-auto"
            style={{ color: "#9A9690" }}
          >
            Our specialists are experienced in a wide range of mental health conditions —
            from common to complex.
          </motion.p>
        </motion.div>

        {/* Conditions grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
        >
          {conditionItems.map((condition) => (
            <motion.div key={condition.slug} variants={fadeUp}>
              <Link
                href={`/conditions/${condition.slug}`}
                className="group flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 hover:shadow-sm hover:border-[#C8BAA8]"
                style={{
                  backgroundColor: "#F5F0E8",
                  borderColor: "#DDD9D4",
                }}
              >
                <condition.icon
                  size={18}
                  className="flex-shrink-0 transition-colors group-hover:text-[#C5A882]"
                  style={{ color: "#9A9690" }}
                />
                <span
                  className="text-sm font-sans font-medium leading-tight"
                  style={{ color: "#2B2B2B" }}
                >
                  {condition.label}
                </span>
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
            href="/conditions"
            className="inline-flex items-center gap-2 text-sm font-sans font-medium hover:text-[#C5A882] transition-colors"
            style={{ color: "#3D3D3D" }}
          >
            See all conditions →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
