"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { conditions } from "@/data/conditions";
import {
  CloudRain, Wind, Shield, Target, Activity, RotateCcw,
  Moon, Baby, Layers, User, Apple, EyeOff, BrainCircuit, AlertCircle, Archive, AlertTriangle,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  CloudRain, Wind, Shield, Target, Activity, RotateCcw,
  Moon, Baby, Layers, User, Apple, EyeOff, BrainCircuit, AlertCircle, Archive, AlertTriangle,
};

const categories = [
  { id: "mood", label: "Mood Disorders" },
  { id: "anxiety", label: "Anxiety & Phobias" },
  { id: "trauma", label: "Trauma" },
  { id: "womens", label: "Women's Mental Health" },
  { id: "neurological", label: "Neurological" },
  { id: "other", label: "Other Conditions" },
];

export default function ConditionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-sans font-medium uppercase tracking-widest mb-4"
              style={{ color: "#C5A882" }}
            >
              Conditions We Treat
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              We understand what you&apos;re going through
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              Browse our full list of conditions — from common to complex — and find the right
              path to treatment.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Conditions by category */}
      {categories.map((cat, idx) => {
        const catConditions = conditions.filter((c) => c.category === cat.id);
        if (catConditions.length === 0) return null;
        return (
          <section
            key={cat.id}
            className="py-16"
            style={{ backgroundColor: idx % 2 === 0 ? "#FAF8F4" : "#F5F0E8" }}
          >
            <div className="max-w-7xl mx-auto px-6">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.h2
                  variants={fadeUp}
                  className="font-serif text-2xl mb-8"
                  style={{ color: "#2B2B2B", fontWeight: 300 }}
                >
                  {cat.label}
                </motion.h2>
                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {catConditions.map((condition) => {
                    const Icon = iconMap[condition.icon] || CloudRain;
                    return (
                      <motion.div key={condition.slug} variants={fadeUp}>
                        <Link
                          href={`/conditions/${condition.slug}`}
                          className="group block h-full p-6 rounded-2xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                          style={{
                            backgroundColor: idx % 2 === 0 ? "#F5F0E8" : "#FAF8F4",
                            borderColor: "#DDD9D4",
                          }}
                        >
                          <div className="flex items-start gap-4">
                            <div
                              className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl"
                              style={{ backgroundColor: "#EDE5D8" }}
                            >
                              <Icon size={18} style={{ color: "#C5A882" }} />
                            </div>
                            <div>
                              <h3
                                className="font-sans font-semibold text-base mb-1.5"
                                style={{ color: "#2B2B2B" }}
                              >
                                {condition.title}
                              </h3>
                              <p className="text-sm font-sans leading-relaxed" style={{ color: "#9A9690" }}>
                                {condition.shortDescription}
                              </p>
                            </div>
                          </div>
                          <div
                            className="mt-4 text-sm font-sans font-medium group-hover:text-[#C5A882] transition-colors"
                            style={{ color: "#3D3D3D" }}
                          >
                            Learn more →
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="py-20" style={{ backgroundColor: "#EDE5D8" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl mb-4" style={{ color: "#2B2B2B", fontWeight: 300 }}>
            Don&apos;t see your condition listed?
          </h2>
          <p className="text-base font-sans mb-8 max-w-lg mx-auto" style={{ color: "#9A9690" }}>
            Contact us and we will let you know if we can help, or point you toward the right specialist.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
            style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
