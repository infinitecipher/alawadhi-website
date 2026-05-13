"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { Phone, Heart, Building2 } from "lucide-react";

export default function EmergencyPage() {
  return (
    <>
      {/* Hero — calm, not alarming */}
      <section className="py-24" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-6"
              style={{ backgroundColor: "#EDE5D8" }}
            >
              <Heart size={26} style={{ color: "#C5A882" }} />
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              If you need immediate help
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#3D3D3D" }}
            >
              You are not alone. Help is available. Please reach out — to someone you trust,
              to emergency services, or to our clinic for an urgent appointment.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Emergency steps */}
      <section className="py-16" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-3xl mx-auto px-6 space-y-5">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            <motion.h2
              variants={fadeUp}
              className="font-serif text-2xl mb-6"
              style={{ color: "#2B2B2B", fontWeight: 400 }}
            >
              Steps to take right now
            </motion.h2>

            {[
              {
                step: "1",
                icon: Heart,
                title: "Reach out to someone you trust",
                text: "Tell a family member, friend, or someone close to you that you need support right now. You do not need to face this alone.",
              },
              {
                step: "2",
                icon: Building2,
                title: "Go to your nearest emergency department",
                text: "If you or someone you know is in immediate danger, go to the nearest hospital emergency department or call emergency services: 112 (Kuwait emergency).",
              },
              {
                step: "3",
                icon: Phone,
                title: "Contact our clinic for an urgent appointment",
                text: "If you need urgent (non-emergency) mental health support, we can see you within 48 hours. Call or WhatsApp us and describe the situation.",
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={fadeUp}
                className="flex gap-5 p-7 rounded-2xl border"
                style={{ backgroundColor: "#F5F0E8", borderColor: "#DDD9D4" }}
              >
                <div
                  className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full font-sans font-semibold text-sm"
                  style={{ backgroundColor: "#EDE5D8", color: "#C5A882" }}
                >
                  {item.step}
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-base mb-2" style={{ color: "#2B2B2B" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Emergency contacts */}
      <section className="py-16" style={{ backgroundColor: "#EDE5D8" }}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={fadeUp}
              className="font-serif text-2xl mb-8"
              style={{ color: "#2B2B2B", fontWeight: 400 }}
            >
              Emergency contacts
            </motion.h2>
            <motion.div variants={staggerContainer} className="space-y-4">
              {[
                {
                  label: "Kuwait Emergency Services",
                  value: "112",
                  href: "tel:112",
                  note: "Police, Ambulance, Fire — available 24/7",
                },
                {
                  label: "Dr. Mariam Alawadhi Polyclinic",
                  value: "+965 2226 9308",
                  href: "tel:+96522269308",
                  note: "For urgent appointments — Saturday–Thursday, 9AM–9PM",
                },
                {
                  label: "Clinic WhatsApp (Urgent)",
                  value: "+965 2226 9308",
                  href: "https://wa.me/96522269308?text=I%20need%20urgent%20mental%20health%20support",
                  note: "WhatsApp for urgent contact — please describe your situation",
                },
                {
                  label: "Kuwait Center for Mental Health",
                  value: "1891100",
                  href: "tel:1891100",
                  note: "Government mental health center — Ibn Rushd Hospital, Shuwaikh",
                },
              ].map((contact) => (
                <motion.div
                  key={contact.label}
                  variants={fadeUp}
                  className="flex items-center justify-between p-6 rounded-2xl"
                  style={{ backgroundColor: "#FAF8F4" }}
                >
                  <div>
                    <div className="text-sm font-sans font-medium mb-0.5" style={{ color: "#2B2B2B" }}>
                      {contact.label}
                    </div>
                    <div className="text-xs font-sans" style={{ color: "#9A9690" }}>
                      {contact.note}
                    </div>
                  </div>
                  <a
                    href={contact.href}
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center justify-center h-10 px-5 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90 flex-shrink-0 ml-4"
                    style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
                  >
                    {contact.value}
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Message of hope */}
      <section className="py-20" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            <motion.h2
              variants={fadeUp}
              className="font-serif text-2xl"
              style={{ color: "#2B2B2B", fontWeight: 300 }}
            >
              There is no judgment here.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              Whatever you are going through, you deserve support. Mental health crises are
              medical emergencies — as real and as treatable as any physical condition.
              Please reach out.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/book"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
              >
                Book Urgent Appointment
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all border hover:bg-[#EDE5D8]"
                style={{ borderColor: "#2B2B2B", color: "#2B2B2B" }}
              >
                Read FAQs
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
