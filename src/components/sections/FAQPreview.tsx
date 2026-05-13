"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { SimpleAccordion } from "@/components/ui/simple-accordion";

const previewFAQs = [
  {
    id: "faq-1",
    question: "What happens at my first appointment?",
    answer:
      "Your first appointment is a comprehensive assessment. Your specialist will take time to understand your history, current concerns, and goals. For psychiatric appointments this takes 45–50 minutes; for psychology sessions 50–60 minutes. By the end, you will have a clear understanding of the recommended path forward.",
  },
  {
    id: "faq-2",
    question: "What is the difference between a psychiatrist and a psychologist?",
    answer:
      "A psychiatrist is a medical doctor who can prescribe medications. A psychologist provides therapy and cannot prescribe. Many patients benefit from both. Our team includes both psychiatrists and clinical psychologists — and we will help you determine who is the right first point of contact.",
  },
  {
    id: "faq-3",
    question: "Does the clinic accept health insurance?",
    answer:
      "Unfortunately, mental health services are not currently covered by most health insurance in Kuwait. We are a private pay clinic. If you are unable to afford private treatment, we can point you to the Kuwait Center for Mental Health (Ministry of Health) which offers subsidized services.",
  },
  {
    id: "faq-4",
    question: "How do I book an appointment?",
    answer:
      "The easiest way is via WhatsApp at +96522269308. You can also call +965 22269308, use our contact form, or book online. We are available Saturday–Thursday, 9AM–9PM. All appointments are by appointment only.",
  },
];

export function FAQPreview() {
  return (
    <section className="py-24 md:py-28" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Header */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-sans font-medium uppercase tracking-widest"
              style={{ color: "#C5A882" }}
            >
              Common Questions
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-serif leading-[1.2]"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Everything you
              <br />
              need to know.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              We understand that reaching out for mental health care can feel daunting.
              These answers are here to help you take the first step with confidence.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-sm font-sans font-medium hover:text-[#C5A882] transition-colors"
                style={{ color: "#3D3D3D" }}
              >
                View all FAQs →
              </Link>
            </motion.div>
          </motion.div>

          {/* Accordion */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <SimpleAccordion
              items={previewFAQs}
              itemClassName="bg-[#FAF8F4]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
