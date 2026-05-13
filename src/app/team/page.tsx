"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { team } from "@/data/team";
import { UserCircle } from "lucide-react";

export default function TeamPage() {
  const featured = team.find((m) => m.slug === "dr-mariam-alawadhi");
  const rest = team.filter((m) => m.slug !== "dr-mariam-alawadhi");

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
              Our Team
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Meet our specialists
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              Five internationally trained mental health professionals, united by a commitment to
              evidence-based, compassionate care.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Featured doctor */}
      {featured && (
        <section className="py-16" style={{ backgroundColor: "#FAF8F4" }}>
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-10 rounded-2xl"
              style={{ backgroundColor: "#F5F0E8", border: "1px solid #DDD9D4" }}
            >
              {/* Avatar */}
              <motion.div
                variants={fadeUp}
                className="flex flex-col items-center gap-4"
              >
                <div
                  className="flex items-center justify-center w-32 h-32 rounded-full"
                  style={{ backgroundColor: "#EDE5D8" }}
                >
                  <UserCircle size={64} style={{ color: "#C8BAA8" }} />
                </div>
                <Link
                  href={`/team/${featured.slug}`}
                  className="inline-flex items-center justify-center h-10 px-6 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
                  style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
                >
                  View Profile
                </Link>
              </motion.div>

              {/* Info */}
              <motion.div variants={fadeUp} className="lg:col-span-2 space-y-4">
                <div>
                  <h2 className="font-serif text-3xl mb-1" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                    {featured.name}
                  </h2>
                  <p className="text-base font-sans" style={{ color: "#C5A882" }}>{featured.title}</p>
                </div>
                <p className="text-sm font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                  {featured.bio.slice(0, 380)}...
                </p>
                <div className="space-y-2">
                  {featured.credentials.map((c) => (
                    <div key={c} className="flex items-start gap-2">
                      <span style={{ color: "#C5A882" }} className="mt-1">·</span>
                      <span className="text-sm font-sans" style={{ color: "#3D3D3D" }}>{c}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {featured.therapyTypes.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-sans"
                      style={{ backgroundColor: "#EDE5D8", color: "#3D3D3D" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Rest of team */}
      <section className="py-16 pb-28" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {rest.map((member) => (
              <motion.div key={member.slug} variants={fadeUp}>
                <Link
                  href={`/team/${member.slug}`}
                  className="group flex gap-6 p-8 rounded-2xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 h-full"
                  style={{ backgroundColor: "#F5F0E8", borderColor: "#DDD9D4" }}
                >
                  <div
                    className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full"
                    style={{ backgroundColor: "#EDE5D8" }}
                  >
                    <UserCircle size={32} style={{ color: "#C8BAA8" }} />
                  </div>
                  <div className="min-w-0">
                    <h3
                      className="font-serif text-xl mb-0.5"
                      style={{ color: "#2B2B2B", fontWeight: 400 }}
                    >
                      {member.name}
                    </h3>
                    <p className="text-sm font-sans mb-3" style={{ color: "#C5A882" }}>
                      {member.title}
                    </p>
                    <p className="text-sm font-sans leading-relaxed mb-4 line-clamp-3" style={{ color: "#9A9690" }}>
                      {member.specialization}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {member.therapyTypes.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full text-xs font-sans"
                          style={{ backgroundColor: "#EDE5D8", color: "#3D3D3D" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div
                      className="mt-4 text-sm font-sans font-medium group-hover:text-[#C5A882] transition-colors"
                      style={{ color: "#3D3D3D" }}
                    >
                      View full profile →
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
