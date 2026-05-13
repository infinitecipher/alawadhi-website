"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import type { Condition } from "@/data/conditions";
import type { Service } from "@/data/services";
import type { TeamMember } from "@/data/team";
import { UserCircle, AlertTriangle, ChevronRight } from "lucide-react";

interface Props {
  condition: Condition;
  relatedServices: Service[];
  relatedTeam: TeamMember[];
}

export function ConditionDetailClient({ condition, relatedServices, relatedTeam }: Props) {
  return (
    <>
      {/* Breadcrumb */}
      <div className="py-4 px-6 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-xs font-sans" style={{ color: "#9A9690" }}>
          <Link href="/" className="hover:text-[#2B2B2B] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/conditions" className="hover:text-[#2B2B2B] transition-colors">Conditions</Link>
          <ChevronRight size={12} />
          <span style={{ color: "#2B2B2B" }}>{condition.title}</span>
        </nav>
      </div>

      {/* Emergency note */}
      {condition.emergencyNote && (
        <div className="mx-6 max-w-7xl lg:mx-auto mt-4 p-4 rounded-xl border flex items-start gap-3" style={{ backgroundColor: "#FAF8F4", borderColor: "#B84A4A", borderLeftWidth: "4px" }}>
          <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" style={{ color: "#B84A4A" }} />
          <p className="text-sm font-sans" style={{ color: "#B84A4A" }}>{condition.emergencyNote}</p>
        </div>
      )}

      {/* Hero */}
      <section className="py-20" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-4"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              {condition.title}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              {condition.shortDescription}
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
                  Understanding {condition.title}
                </motion.h2>
                <motion.p variants={fadeUp} className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                  {condition.description}
                </motion.p>
              </motion.div>

              {condition.symptoms.length > 0 && (
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="p-8 rounded-2xl"
                  style={{ backgroundColor: "#F5F0E8" }}
                >
                  <motion.h2 variants={fadeUp} className="font-serif text-xl mb-5" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                    Common symptoms
                  </motion.h2>
                  <ul className="space-y-3">
                    {condition.symptoms.map((symptom) => (
                      <motion.li key={symptom} variants={fadeUp} className="flex items-start gap-3">
                        <div
                          className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2"
                          style={{ backgroundColor: "#C5A882" }}
                        />
                        <span className="text-sm font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                          {symptom}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {relatedServices.length > 0 && (
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <motion.h2 variants={fadeUp} className="font-serif text-xl mb-5" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                    How we treat {condition.title}
                  </motion.h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relatedServices.map((s) => (
                      <motion.div key={s.slug} variants={fadeUp}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="group block p-5 rounded-xl border transition-all hover:shadow-sm"
                          style={{ backgroundColor: "#F5F0E8", borderColor: "#DDD9D4" }}
                        >
                          <h3 className="font-sans font-semibold text-sm mb-1" style={{ color: "#2B2B2B" }}>
                            {s.title}
                          </h3>
                          <p className="text-xs font-sans line-clamp-2" style={{ color: "#9A9690" }}>
                            {s.description}
                          </p>
                          <span className="mt-2 block text-xs font-sans group-hover:text-[#C5A882] transition-colors" style={{ color: "#3D3D3D" }}>
                            Learn more →
                          </span>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl" style={{ backgroundColor: "#F5F0E8" }}>
                <h3 className="font-serif text-lg mb-4" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                  Book an appointment
                </h3>
                <p className="text-sm font-sans mb-5" style={{ color: "#9A9690" }}>
                  Our specialists are here to help. Take the first step today.
                </p>
                <Link
                  href="/book"
                  className="flex items-center justify-center h-12 px-6 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90 w-full mb-3"
                  style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
                >
                  Book Appointment
                </Link>
                <a
                  href="https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-12 px-6 rounded-full text-sm font-sans font-medium transition-all border w-full"
                  style={{ borderColor: "#DDD9D4", color: "#2B2B2B" }}
                >
                  WhatsApp Us
                </a>
              </div>

              {relatedTeam.length > 0 && (
                <div className="p-6 rounded-2xl" style={{ backgroundColor: "#F5F0E8" }}>
                  <h3 className="font-serif text-lg mb-4" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                    Our specialists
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

              <div className="p-6 rounded-2xl" style={{ backgroundColor: "#F5F0E8" }}>
                <h3 className="font-serif text-lg mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                  Need immediate help?
                </h3>
                <p className="text-sm font-sans mb-4" style={{ color: "#9A9690" }}>
                  If you are in crisis or need urgent support, please don&apos;t wait.
                </p>
                <Link
                  href="/emergency"
                  className="text-sm font-sans font-medium hover:text-[#C5A882] transition-colors"
                  style={{ color: "#3D3D3D" }}
                >
                  Emergency resources →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
