"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight, staggerContainer } from "@/animations/variants";
import { Heart, ShieldCheck, Baby, Award, Calendar } from "lucide-react";

const conditions = [
  {
    title: "Postpartum Depression",
    description: "Depression following childbirth that affects up to 1 in 5 new mothers. Comprehensive assessment and medication-safe treatment plans.",
    href: "/conditions/postpartum-depression",
  },
  {
    title: "Premenstrual Dysphoric Disorder (PMDD)",
    description: "Severe emotional and physical symptoms in the week before menstruation — distinct from PMS and responsive to targeted treatment.",
    href: "/conditions/anxiety",
  },
  {
    title: "Perinatal Anxiety & Depression",
    description: "Mental health challenges during pregnancy require careful, evidence-based management to protect both mother and baby.",
    href: "/conditions/depression",
  },
  {
    title: "Menopause & Mental Health",
    description: "Hormonal changes during menopause can significantly affect mood, sleep, and cognitive function — with effective treatments available.",
    href: "/conditions/sleep-disorders",
  },
  {
    title: "Trauma & Domestic Violence",
    description: "Sensitive, confidential support for women navigating the psychological impact of trauma, abuse, or domestic violence.",
    href: "/conditions/ptsd",
  },
  {
    title: "Identity & Role Transitions",
    description: "Career, marriage, motherhood, and social expectations create unique psychological pressures for women in Kuwait.",
    href: "/conditions/anxiety",
  },
];

export default function WomensHealthPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="absolute inset-0 z-0 opacity-10">
          <Image
            src="/images/clinic/atrium-closeup.jpeg"
            alt="Clinic atrium"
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
              Women&apos;s Mental Health
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              You are not alone.
              <br />
              And you deserve help.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed mb-8"
              style={{ color: "#9A9690" }}
            >
              Dr. Mariam Alawadhi is Kuwait&apos;s leading specialist in women&apos;s mental health —
              offering expert, compassionate care in a private and safe environment.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/book"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4", minHeight: "44px" }}
              >
                Book with Dr. Mariam
              </Link>
              <a
                href="https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment%20for%20women%27s%20mental%20health"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all border hover:bg-[#EDE5D8]"
                style={{ borderColor: "#2B2B2B", color: "#2B2B2B", minHeight: "44px" }}
              >
                WhatsApp Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Dr. Mariam highlight */}
      <section className="py-24" style={{ backgroundColor: "#EDE5D8" }}>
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
                Kuwait&apos;s foremost expert in women&apos;s psychiatric care
              </h2>
              <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                Dr. Mariam Alawadhi holds a subspecialty in Consultation-Liaison Psychiatry with
                a particular focus on women&apos;s mental health — a rare combination of expertise
                that encompasses the unique psychological dimensions of reproductive health,
                hormonal transitions, and gender-specific social pressures.
              </p>
              <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                As a Fellow of the Royal College of Physicians and Surgeons of Canada and an
                Assistant Professor at Kuwait University, Dr. Mariam brings world-class academic
                and clinical training to every patient she sees.
              </p>
              <div className="space-y-3">
                {[
                  { icon: Award, text: "Fellow RCPSC Canada — highest international psychiatric qualification" },
                  { icon: Baby, text: "Perinatal psychiatry specialist — pregnancy and postpartum care" },
                  { icon: ShieldCheck, text: "Complete confidentiality for deeply personal health concerns" },
                  { icon: Calendar, text: "Urgent appointments within 48 hours for acute situations" },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <item.icon size={16} className="flex-shrink-0 mt-0.5" style={{ color: "#C5A882" }} />
                    <span className="text-sm font-sans" style={{ color: "#3D3D3D" }}>{item.text}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/team/dr-mariam-alawadhi"
                className="inline-flex items-center gap-2 text-sm font-sans font-medium hover:text-[#C5A882] transition-colors"
                style={{ color: "#3D3D3D" }}
              >
                View Dr. Mariam&apos;s full profile →
              </Link>
            </motion.div>
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <Image
                src="/images/clinic/consultation-room.jpeg"
                alt="Private consultation room at Dr. Mariam Alawadhi Polyclinic"
                width={700}
                height={525}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="py-24" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <motion.h2
              variants={fadeUp}
              className="font-serif mb-3"
              style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Conditions specific to women
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans max-w-xl"
              style={{ color: "#9A9690" }}
            >
              Women&apos;s mental health is shaped by unique biological, hormonal, and social factors
              that require specialized understanding.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {conditions.map((condition) => (
              <motion.div key={condition.title} variants={fadeUp}>
                <Link
                  href={condition.href}
                  className="group block h-full p-7 rounded-2xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                  style={{ backgroundColor: "#F5F0E8", borderColor: "#DDD9D4" }}
                >
                  <h3
                    className="font-serif text-lg mb-2"
                    style={{ color: "#2B2B2B", fontWeight: 400 }}
                  >
                    {condition.title}
                  </h3>
                  <p className="text-sm font-sans leading-relaxed mb-4" style={{ color: "#9A9690" }}>
                    {condition.description}
                  </p>
                  <span
                    className="text-sm font-sans font-medium group-hover:text-[#C5A882] transition-colors"
                    style={{ color: "#3D3D3D" }}
                  >
                    Learn more →
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Privacy guarantee */}
      <section className="py-20" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center space-y-5"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center justify-center w-14 h-14 rounded-full mx-auto"
              style={{ backgroundColor: "#EDE5D8" }}
            >
              <Heart size={24} style={{ color: "#C5A882" }} />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-serif"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Your privacy is our absolute commitment.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              We understand that mental health concerns — particularly those related to women&apos;s
              health — are deeply personal. Our clinic maintains strict medical confidentiality.
              What you share with your doctor stays between you and your doctor, always.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                href="/book"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4", minHeight: "44px" }}
              >
                Book a confidential appointment
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
