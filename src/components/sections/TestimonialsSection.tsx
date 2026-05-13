"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "I had tried to find help for years without success. Coming to this clinic changed my life. Dr. Mariam's approach is kind, thorough, and completely without judgment. I finally feel like myself again.",
    label: "CBT Patient",
    initials: "N.A.",
  },
  {
    quote:
      "Raghda's DBT therapy gave me tools I use every single day. The skills she taught me changed how I handle emotions and relationships in ways I didn't think were possible. Truly transformative.",
    label: "DBT Patient",
    initials: "S.M.",
  },
  {
    quote:
      "After three antidepressants that didn't help, rTMS was suggested. I was skeptical. But by week three, I noticed something had shifted. I am so grateful this treatment exists — and that this clinic offers it.",
    label: "rTMS Patient",
    initials: "F.K.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 md:py-28" style={{ backgroundColor: "#EDE5D8" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-sans font-medium uppercase tracking-widest mb-3"
            style={{ color: "#C5A882" }}
          >
            Patient Stories
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2B2B2B", fontWeight: 300 }}
          >
            What our patients say
          </motion.h2>
        </motion.div>

        {/* Testimonial cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="flex flex-col p-8 rounded-2xl"
              style={{ backgroundColor: "#FAF8F4" }}
            >
              <Quote size={24} style={{ color: "#C8BAA8" }} className="mb-5 flex-shrink-0" />
              <p
                className="text-base font-sans leading-relaxed flex-1 mb-6"
                style={{ color: "#3D3D3D" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-full text-sm font-sans font-medium"
                  style={{ backgroundColor: "#EDE5D8", color: "#3D3D3D" }}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    className="text-sm font-sans font-medium"
                    style={{ color: "#2B2B2B" }}
                  >
                    Anonymous
                  </div>
                  <div className="text-xs font-sans" style={{ color: "#9A9690" }}>
                    {t.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
