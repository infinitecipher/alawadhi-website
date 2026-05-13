"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "@/animations/variants";

export function AboutSnippet() {
  return (
    <section className="py-24 md:py-28" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden aspect-[4/3]"
          >
            <Image
              src="/images/clinic/atrium-wide.jpeg"
              alt="Warm and welcoming atrium at Dr. Mariam Alawadhi Polyclinic"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p
              className="text-sm font-sans font-medium uppercase tracking-widest"
              style={{ color: "#C5A882" }}
            >
              About Us
            </p>
            <h2
              className="font-serif leading-[1.2]"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Caring for Kuwait&apos;s
              <br />
              mental health since 2016.
            </h2>
            <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
              Founded by Dr. Mariam Alawadhi, our polyclinic was built on a simple belief: every
              person deserves access to world-class mental healthcare in an environment of complete
              privacy, dignity, and compassion.
            </p>
            <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
              We bring together Kuwait&apos;s most qualified psychiatric and psychological specialists
              under one roof — offering the full spectrum of care, from evaluation and therapy to
              advanced treatments like rTMS and Spravato.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-2">
              {[
                { number: "2016", label: "Founded" },
                { number: "5", label: "Specialists" },
                { number: "10+", label: "Therapy types" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="font-serif text-3xl mb-1"
                    style={{ color: "#C5A882", fontWeight: 300 }}
                  >
                    {stat.number}
                  </div>
                  <div className="text-xs font-sans uppercase tracking-wider" style={{ color: "#9A9690" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-sans font-medium hover:text-[#C5A882] transition-colors"
              style={{ color: "#2B2B2B" }}
            >
              About the clinic →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
