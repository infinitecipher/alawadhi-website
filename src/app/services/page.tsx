"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { services } from "@/data/services";
import {
  Brain, MessageCircle, HeartHandshake, Compass, Search, Users, Users2, Heart, Zap, Droplets,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Brain, MessageCircle, HeartHandshake, Compass, Search, Users, Users2, Heart, Zap, Droplets,
};

const categories = [
  { id: "assessment", label: "Assessment & Diagnosis" },
  { id: "psychiatric", label: "Psychiatric Treatment" },
  { id: "psychotherapy", label: "Psychotherapy" },
  { id: "advanced", label: "Advanced Treatments" },
];

export default function ServicesPage() {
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
              Our Services
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Comprehensive mental healthcare in Kuwait
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              From initial assessment through advanced treatment, we offer the full spectrum of
              evidence-based psychiatric and psychological services.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services by category */}
      {categories.map((cat) => {
        const catServices = services.filter((s) => s.category === cat.id);
        return (
          <section
            key={cat.id}
            className="py-16"
            style={{ backgroundColor: cat.id === "advanced" ? "#EDE5D8" : "#FAF8F4" }}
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
                  {cat.id === "advanced" && (
                    <span
                      className="ml-3 text-xs font-sans font-medium px-2.5 py-1 rounded-full uppercase tracking-widest"
                      style={{ backgroundColor: "#C5A882", color: "#FAF8F4" }}
                    >
                      Advanced
                    </span>
                  )}
                </motion.h2>
                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {catServices.map((service) => {
                    const Icon = iconMap[service.icon] || Brain;
                    return (
                      <motion.div key={service.slug} variants={fadeUp}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="group block h-full p-8 rounded-2xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                          style={{
                            backgroundColor: cat.id === "advanced" ? "#FAF8F4" : "#F5F0E8",
                            borderColor: "#DDD9D4",
                          }}
                        >
                          <div
                            className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5"
                            style={{ backgroundColor: "#EDE5D8" }}
                          >
                            <Icon size={22} style={{ color: "#C5A882" }} />
                          </div>
                          <h3
                            className="font-serif text-xl mb-2"
                            style={{ color: "#2B2B2B", fontWeight: 400 }}
                          >
                            {service.title}
                          </h3>
                          <p
                            className="text-sm font-sans leading-relaxed mb-5"
                            style={{ color: "#9A9690" }}
                          >
                            {service.description}
                          </p>
                          <span
                            className="text-sm font-sans font-medium group-hover:text-[#C5A882] transition-colors"
                            style={{ color: "#3D3D3D" }}
                          >
                            Learn more →
                          </span>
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
      <section className="py-20" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl mb-4" style={{ color: "#2B2B2B", fontWeight: 300 }}>
            Not sure where to start?
          </h2>
          <p className="text-base font-sans mb-8 max-w-lg mx-auto" style={{ color: "#9A9690" }}>
            Contact us and we will help you find the right specialist for your situation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
              style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
            >
              Get in touch
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all border hover:bg-[#EDE5D8]"
              style={{ borderColor: "#2B2B2B", color: "#2B2B2B" }}
            >
              Read FAQs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
