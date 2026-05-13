"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import type { Service } from "@/data/services";
import type { Condition } from "@/data/conditions";
import type { TeamMember } from "@/data/team";
import { UserCircle, ChevronRight } from "lucide-react";

interface Props {
  service: Service;
  relatedConditions: Condition[];
  relatedTeam: TeamMember[];
}

const categoryLabels: Record<string, string> = {
  assessment: "Assessment & Diagnosis",
  psychiatric: "Psychiatric Treatment",
  psychotherapy: "Psychotherapy",
  advanced: "Advanced Treatment",
};

export function ServiceDetailClient({ service, relatedConditions, relatedTeam }: Props) {
  return (
    <>
      {/* Breadcrumb */}
      <div className="py-4 px-6 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-xs font-sans" style={{ color: "#9A9690" }}>
          <Link href="/" className="hover:text-[#2B2B2B] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/services" className="hover:text-[#2B2B2B] transition-colors">Services</Link>
          <ChevronRight size={12} />
          <span style={{ color: "#2B2B2B" }}>{service.shortTitle}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="py-20" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.span
              variants={fadeUp}
              className="inline-block text-xs font-sans font-medium uppercase tracking-widest px-3 py-1 rounded-full mb-5"
              style={{ backgroundColor: "#EDE5D8", color: "#C5A882" }}
            >
              {categoryLabels[service.category]}
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-4"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              {service.title}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              {service.description}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Content */}
            <div className="lg:col-span-2 space-y-10">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.h2 variants={fadeUp} className="font-serif text-2xl mb-4" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                  About this treatment
                </motion.h2>
                <motion.p variants={fadeUp} className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                  {service.longDescription}
                </motion.p>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-8 rounded-2xl"
                style={{ backgroundColor: "#F5F0E8" }}
              >
                <motion.h2 variants={fadeUp} className="font-serif text-xl mb-4" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                  What to expect
                </motion.h2>
                <motion.p variants={fadeUp} className="text-sm font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                  {service.whatToExpect}
                </motion.p>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-8 rounded-2xl"
                style={{ backgroundColor: "#F5F0E8" }}
              >
                <motion.h2 variants={fadeUp} className="font-serif text-xl mb-4" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                  Who is this for?
                </motion.h2>
                <motion.p variants={fadeUp} className="text-sm font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                  {service.whoIsItFor}
                </motion.p>
              </motion.div>

              {relatedConditions.length > 0 && (
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <motion.h2 variants={fadeUp} className="font-serif text-xl mb-5" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                    Conditions we treat with this approach
                  </motion.h2>
                  <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
                    {relatedConditions.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/conditions/${c.slug}`}
                        className="px-4 py-2 rounded-full text-sm font-sans border transition-colors hover:border-[#C8BAA8] hover:text-[#C5A882]"
                        style={{ borderColor: "#DDD9D4", color: "#3D3D3D", backgroundColor: "#F5F0E8" }}
                      >
                        {c.title}
                      </Link>
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Book CTA */}
              <div className="p-6 rounded-2xl" style={{ backgroundColor: "#F5F0E8" }}>
                <h3 className="font-serif text-lg mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                  Ready to get started?
                </h3>
                <p className="text-sm font-sans mb-5" style={{ color: "#9A9690" }}>
                  Book an appointment or contact us to learn more.
                </p>
                <Link
                  href="/book"
                  className="flex items-center justify-center h-12 px-6 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90 w-full mb-3"
                  style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
                >
                  Book Appointment
                </Link>
                <a
                  href="https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20know%20more%20about%20{service.title}"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-12 px-6 rounded-full text-sm font-sans font-medium transition-all border w-full"
                  style={{ borderColor: "#DDD9D4", color: "#2B2B2B" }}
                >
                  WhatsApp Us
                </a>
              </div>

              {/* Team */}
              {relatedTeam.length > 0 && (
                <div className="p-6 rounded-2xl" style={{ backgroundColor: "#F5F0E8" }}>
                  <h3 className="font-serif text-lg mb-4" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                    Specialists offering this service
                  </h3>
                  <div className="space-y-3">
                    {relatedTeam.map((m) => (
                      <Link
                        key={m.slug}
                        href={`/team/${m.slug}`}
                        className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                      >
                        <div
                          className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full"
                          style={{ backgroundColor: "#EDE5D8" }}
                        >
                          <UserCircle size={20} style={{ color: "#C8BAA8" }} />
                        </div>
                        <div>
                          <div className="text-sm font-sans font-medium" style={{ color: "#2B2B2B" }}>
                            {m.name}
                          </div>
                          <div className="text-xs font-sans" style={{ color: "#9A9690" }}>
                            {m.shortTitle}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
