"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/animations/variants";
import { Building2, Users, Brain, Award, ShieldCheck } from "lucide-react";

const trustItems = [
  { icon: Building2, text: "Est. 2016" },
  { icon: Users, text: "5 Specialists" },
  { icon: Brain, text: "7 Therapy Types" },
  { icon: Award, text: "Gulf's Only DBT-Certified Therapist" },
  { icon: ShieldCheck, text: "Full Confidentiality" },
];

export function TrustBar() {
  return (
    <section className="py-6 overflow-x-auto" style={{ backgroundColor: "#EDE5D8" }}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 flex items-center justify-start md:justify-center gap-8 md:gap-12 min-w-max md:min-w-0"
      >
        {trustItems.map((item, i) => (
          <motion.div
            key={i}
            variants={fadeIn}
            className="flex items-center gap-2.5 flex-shrink-0"
          >
            <item.icon
              size={16}
              className="flex-shrink-0"
              style={{ color: "#C5A882" }}
            />
            <span className="text-sm font-sans font-medium whitespace-nowrap" style={{ color: "#2B2B2B" }}>
              {item.text}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
