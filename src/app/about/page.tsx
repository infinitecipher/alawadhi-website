"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight, staggerContainer } from "@/animations/variants";
import { ShieldCheck, Heart, Brain, Users, Award, BookOpen } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="relative py-28 overflow-hidden" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/clinic/awards-reception.jpeg"
            alt="Clinic interior"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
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
              About the Clinic
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              A clinic built on science, compassion, and respect.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              Since 2016, we have been Kuwait&apos;s trusted destination for evidence-based mental
              healthcare — delivered with the privacy and dignity every patient deserves.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Our story */}
      <section className="py-24" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2
                className="font-serif"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "#2B2B2B", fontWeight: 300 }}
              >
                Our story
              </h2>
              <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                Dr. Mariam Alawadhi founded this clinic in 2016 after completing her fellowship
                at the Royal College of Physicians and Surgeons of Canada — recognizing a critical
                gap in Kuwait&apos;s mental health landscape: the absence of a modern, evidence-based,
                patient-first psychiatric facility.
              </p>
              <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                What began as a one-woman practice has grown into a team of five internationally
                trained specialists, offering the full spectrum of psychiatric and psychological care
                — including advanced treatments like rTMS and Spravato that are rare even by Gulf standards.
              </p>
              <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                The clinic&apos;s design reflects its philosophy: the warm travertine reception, the
                central atrium with its living tree, the natural skylight — all chosen intentionally
                to create an environment of calm and safety from the moment you arrive.
              </p>
            </motion.div>
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden aspect-square lg:aspect-auto lg:h-[500px]"
            >
              <Image
                src="/images/clinic/reception-desk.jpeg"
                alt="Dr. Mariam Alawadhi Polyclinic reception"
                width={700}
                height={500}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-24" style={{ backgroundColor: "#EDE5D8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <motion.h2
              variants={fadeUp}
              className="font-serif"
              style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Mission, Vision & Values
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                label: "Mission",
                icon: Heart,
                text: "Taking care of the human psyche through science and medicine — recognizing that psychotherapy has great importance in the evolution of society.",
              },
              {
                label: "Vision",
                icon: Brain,
                text: "To deliver high-quality mental health services with expanded accessibility, while establishing trustworthy, comfortable, and private patient relationships.",
              },
              {
                label: "Values",
                icon: ShieldCheck,
                text: "Professional ethics, patient privacy, information confidentiality, patient comfort, safety and reassurance, and the advancement of community wellness.",
              },
            ].map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="p-8 rounded-2xl"
                style={{ backgroundColor: "#FAF8F4" }}
              >
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-xl mb-6"
                  style={{ backgroundColor: "#EDE5D8" }}
                >
                  <item.icon size={22} style={{ color: "#C5A882" }} />
                </div>
                <h3
                  className="font-serif text-xl mb-3"
                  style={{ color: "#2B2B2B", fontWeight: 400 }}
                >
                  {item.label}
                </h3>
                <p className="text-sm font-sans leading-relaxed" style={{ color: "#9A9690" }}>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our approach */}
      <section className="py-24" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center"
          >
            <motion.div variants={fadeUp} className="space-y-6">
              <h2
                className="font-serif"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "#2B2B2B", fontWeight: 300 }}
              >
                Our clinical philosophy
              </h2>
              <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                Every patient who walks through our doors receives a comprehensive, individualized
                assessment — not a quick diagnosis and a prescription. We take the time to understand
                the full picture: biological, psychological, social, and cultural.
              </p>
              <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                We practice evidence-based medicine: every treatment we offer has a solid foundation
                in peer-reviewed research. We don&apos;t offer trends. We offer what works.
              </p>
              <div className="space-y-3 pt-2">
                {[
                  { icon: Users, text: "Patient-first approach — your comfort and dignity always come first" },
                  { icon: ShieldCheck, text: "Complete confidentiality — we never share patient information without explicit consent" },
                  { icon: BookOpen, text: "Evidence-based — every therapy and medication has a research foundation" },
                  { icon: Award, text: "Collaborative — you are a partner in your own treatment, not a passive recipient" },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <item.icon size={16} className="flex-shrink-0 mt-0.5" style={{ color: "#C5A882" }} />
                    <span className="text-sm font-sans" style={{ color: "#3D3D3D" }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <Image
                src="/images/clinic/consultation-room.jpeg"
                alt="Consultation room at Dr. Mariam Alawadhi Polyclinic"
                width={700}
                height={525}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.h2
              variants={fadeUp}
              className="font-serif"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Meet the team behind the clinic
            </motion.h2>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/team"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4", minHeight: "44px" }}
              >
                Meet our specialists →
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all border hover:bg-[#EDE5D8]"
                style={{ borderColor: "#2B2B2B", color: "#2B2B2B", minHeight: "44px" }}
              >
                Book an appointment
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
