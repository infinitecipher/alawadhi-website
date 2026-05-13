"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/clinic/lounge-skyline.jpeg"
          alt="Dr. Mariam Alawadhi Polyclinic — serene waiting lounge with Kuwait City skyline"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Warm gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(250,248,244,0.35) 0%, rgba(245,240,232,0.70) 50%, rgba(250,248,244,0.95) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-12 pb-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-sans font-medium uppercase tracking-widest mb-5"
            style={{ color: "#C5A882" }}
          >
            Est. 2016 · Al-Jabriya, Kuwait
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-serif leading-[1.15] mb-6"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              color: "#2B2B2B",
              fontWeight: 300,
            }}
          >
            Your mental health
            <br />
            journey begins here.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl leading-relaxed mb-10 max-w-xl font-sans"
            style={{ color: "#3D3D3D" }}
          >
            Expert psychiatric care, compassionate therapy, and advanced
            treatments — in a private, calming environment designed for healing.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Link
              href="/book"
              className="inline-flex items-center justify-center h-13 px-8 rounded-full text-base font-sans font-medium transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: "#2B2B2B",
                color: "#FAF8F4",
                minHeight: "52px",
              }}
            >
              Book Appointment
            </Link>
            <a
              href="https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-13 px-8 rounded-full text-base font-sans font-medium transition-all border hover:bg-[#EDE5D8]"
              style={{
                borderColor: "#2B2B2B",
                color: "#2B2B2B",
                minHeight: "52px",
              }}
            >
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs font-sans uppercase tracking-widest" style={{ color: "#9A9690" }}>
          Scroll
        </span>
        <div
          className="w-px h-8 animate-pulse"
          style={{ backgroundColor: "#C8BAA8" }}
        />
      </div>
    </section>
  );
}
