"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";

export function CTABlock() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/clinic/atrium-evening.jpeg"
          alt="Warm atrium at Dr. Mariam Alawadhi Polyclinic"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: "rgba(43,43,43,0.72)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-7"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-sans font-medium uppercase tracking-widest"
            style={{ color: "#C8BAA8" }}
          >
            Take the first step
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#FAF8F4",
              fontWeight: 300,
            }}
          >
            Ready to begin your journey?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg font-sans max-w-xl mx-auto"
            style={{ color: "#C8BAA8" }}
          >
            Our team is here to help. Reach out today — your first appointment
            is the hardest step, and we will make it as easy as possible.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Link
              href="/book"
              className="inline-flex items-center justify-center h-13 px-8 rounded-full text-base font-sans font-medium transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: "#FAF8F4",
                color: "#2B2B2B",
                minHeight: "52px",
              }}
            >
              Book Appointment
            </Link>
            <a
              href="https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-13 px-8 rounded-full text-base font-sans font-medium transition-all border hover:bg-white/10"
              style={{
                borderColor: "#FAF8F4",
                color: "#FAF8F4",
                minHeight: "52px",
              }}
            >
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
