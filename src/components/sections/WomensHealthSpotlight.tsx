"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { Heart, ShieldCheck, Award } from "lucide-react";

export function WomensHealthSpotlight() {
  return (
    <section className="py-24 md:py-28" style={{ backgroundColor: "#EDE5D8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-sans font-medium uppercase tracking-widest"
              style={{ color: "#C5A882" }}
            >
              Women&apos;s Mental Health
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-serif leading-[1.2]"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Specialized care
              <br />
              for women&apos;s unique
              <br />
              mental health needs.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base font-sans leading-relaxed"
              style={{ color: "#3D3D3D" }}
            >
              Dr. Mariam Alawadhi is Kuwait&apos;s foremost expert in women&apos;s mental health —
              a subspecialty that addresses the unique psychological impact of hormonal changes,
              pregnancy, postpartum experiences, and the specific pressures facing women in Kuwait and the Gulf.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-base font-sans leading-relaxed"
              style={{ color: "#3D3D3D" }}
            >
              From perinatal depression to postpartum recovery, premenstrual dysphoric disorder,
              and menopause-related mental health — you deserve care from someone who truly understands.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                href="/womens-health"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4", minHeight: "44px" }}
              >
                Women&apos;s Mental Health →
              </Link>
            </motion.div>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {[
              {
                icon: Award,
                title: "Kuwait's Leading Perinatal Psychiatrist",
                description: "Dr. Mariam's subspecialty in consultation-liaison psychiatry includes women's perinatal mental health — rare expertise in Kuwait.",
              },
              {
                icon: Heart,
                title: "Postpartum Depression Specialists",
                description: "Comprehensive assessment and treatment for postnatal depression, with medication options safe during breastfeeding.",
              },
              {
                icon: ShieldCheck,
                title: "Complete Privacy & Discretion",
                description: "A private, safe environment where women can speak freely about deeply personal health concerns without judgment.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="flex gap-5 p-6 rounded-2xl"
                style={{ backgroundColor: "#FAF8F4" }}
              >
                <div
                  className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl"
                  style={{ backgroundColor: "#EDE5D8" }}
                >
                  <item.icon size={20} style={{ color: "#C5A882" }} />
                </div>
                <div>
                  <h3
                    className="font-sans font-semibold text-sm mb-1.5"
                    style={{ color: "#2B2B2B" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm font-sans leading-relaxed" style={{ color: "#9A9690" }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
