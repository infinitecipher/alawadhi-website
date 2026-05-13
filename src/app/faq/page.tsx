"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { faqs, faqCategories } from "@/data/faq";
import { SimpleAccordion } from "@/components/ui/simple-accordion";
import { MessageCircle } from "lucide-react";

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("general");

  const filtered = faqs
    .filter((f) => f.category === activeCategory)
    .map((f) => ({ id: f.id, question: f.question, answer: f.answer }));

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
              FAQ
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Your questions, answered.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              Everything you need to know before reaching out — from what to expect at your first
              appointment to how medications work.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Category tabs */}
      <section className="py-6 border-b sticky top-16 z-30" style={{ backgroundColor: "#FAF8F4", borderColor: "#DDD9D4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-sans font-medium transition-all"
                style={{
                  backgroundColor: activeCategory === cat.id ? "#2B2B2B" : "#EDE5D8",
                  color: activeCategory === cat.id ? "#FAF8F4" : "#3D3D3D",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="py-16 pb-24" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <SimpleAccordion items={filtered} />
          </motion.div>
        </div>
      </section>

      {/* Still have questions CTA */}
      <section className="py-20" style={{ backgroundColor: "#EDE5D8" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center justify-center w-14 h-14 rounded-full mx-auto"
              style={{ backgroundColor: "#FAF8F4" }}
            >
              <MessageCircle size={24} style={{ color: "#C5A882" }} />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-3xl"
              style={{ color: "#2B2B2B", fontWeight: 300 }}
            >
              Didn&apos;t find your answer?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base font-sans max-w-lg mx-auto"
              style={{ color: "#9A9690" }}
            >
              We&apos;re happy to answer any questions you have. Reach out via WhatsApp, phone,
              or our contact form.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/96522269308?text=I%20have%20a%20question%20about%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
                style={{ backgroundColor: "#25D366", color: "#ffffff" }}
              >
                WhatsApp Us
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all border hover:bg-[#FAF8F4]"
                style={{ borderColor: "#2B2B2B", color: "#2B2B2B" }}
              >
                Contact form
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
