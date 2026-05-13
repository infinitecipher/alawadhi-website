"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import type { TeamMember } from "@/data/team";
import type { Service } from "@/data/services";
import { UserCircle, Globe, ChevronRight } from "lucide-react";

interface Props {
  member: TeamMember;
  relatedServices: Service[];
}

export function TeamMemberClient({ member, relatedServices }: Props) {
  return (
    <>
      {/* Breadcrumb */}
      <div className="py-4 px-6 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-xs font-sans" style={{ color: "#9A9690" }}>
          <Link href="/" className="hover:text-[#2B2B2B] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/team" className="hover:text-[#2B2B2B] transition-colors">Team</Link>
          <ChevronRight size={12} />
          <span style={{ color: "#2B2B2B" }}>{member.name}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="py-16" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start"
          >
            {/* Sidebar */}
            <motion.div variants={fadeUp} className="space-y-6">
              <div
                className="flex items-center justify-center w-32 h-32 rounded-full"
                style={{ backgroundColor: "#EDE5D8" }}
              >
                <UserCircle size={64} style={{ color: "#C8BAA8" }} />
              </div>
              <div>
                <div
                  className="flex items-center gap-2 text-sm font-sans mb-3"
                  style={{ color: "#9A9690" }}
                >
                  <Globe size={14} />
                  {member.languages.join(" · ")}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {member.therapyTypes.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full text-xs font-sans"
                      style={{ backgroundColor: "#EDE5D8", color: "#3D3D3D" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/book"
                className="flex items-center justify-center h-12 px-6 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90 w-full"
                style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
              >
                Book with {member.name.split(" ")[1]}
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
            </motion.div>

            {/* Main */}
            <motion.div variants={fadeUp} className="lg:col-span-2 space-y-6">
              <div>
                <p className="text-sm font-sans font-medium uppercase tracking-widest mb-2" style={{ color: "#C5A882" }}>
                  {member.title}
                </p>
                <h1 className="font-serif mb-3" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2B2B2B", fontWeight: 300 }}>
                  {member.name}
                </h1>
                <p className="text-base font-sans" style={{ color: "#9A9690" }}>
                  {member.specialization}
                </p>
              </div>

              <div className="prose max-w-none">
                <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                  {member.bio}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-2xl mb-6" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                Credentials & Qualifications
              </h2>
              <ul className="space-y-3">
                {member.credentials.map((cred) => (
                  <li key={cred} className="flex items-start gap-3">
                    <div
                      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                      style={{ backgroundColor: "#EDE5D8" }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#C5A882" }} />
                    </div>
                    <span className="text-sm font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                      {cred}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedServices.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl mb-6" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                  Services Offered
                </h2>
                <ul className="space-y-3">
                  {relatedServices.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex items-center gap-2 text-sm font-sans hover:text-[#C5A882] transition-colors"
                        style={{ color: "#3D3D3D" }}
                      >
                        <span style={{ color: "#C5A882" }}>→</span>
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
