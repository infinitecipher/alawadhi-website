"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "I had tried to find help for years without success. Coming to this clinic changed my life. Dr. Mariam's approach is kind, thorough, and completely without judgment. I finally feel like myself again.",
    treatment: "CBT Therapy",
    initials: "N.A.",
  },
  {
    quote: "Raghda's DBT therapy gave me tools I use every single day. The skills she taught me changed how I handle emotions and relationships in ways I didn't think were possible. Truly transformative.",
    treatment: "DBT Therapy",
    initials: "S.M.",
  },
  {
    quote: "After three antidepressants that didn't help, rTMS was suggested. I was skeptical. But by week three, I noticed something had shifted. I am so grateful this treatment exists — and that this clinic offers it.",
    treatment: "rTMS Treatment",
    initials: "F.K.",
  },
  {
    quote: "The clinic itself made such a difference. The moment I walked in I felt calm. The space is beautiful — nothing like I expected from a psychiatric clinic. And the team is exceptional.",
    treatment: "Psychiatric Evaluation",
    initials: "L.A.",
  },
  {
    quote: "My husband and I were in a very difficult place in our marriage. Raghda helped us communicate in ways we never had before. The Gottman approach was exactly what we needed.",
    treatment: "Couples Therapy",
    initials: "H.R.",
  },
  {
    quote: "I was diagnosed with postpartum depression and was terrified. Dr. Mariam was incredibly understanding. She found a medication plan safe for breastfeeding and I improved dramatically within weeks.",
    treatment: "Postpartum Care",
    initials: "D.Y.",
  },
];

export default function ReviewsPage() {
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
              Patient Stories
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              What our patients say
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              These stories are shared anonymously with patient consent. They represent real
              experiences of real people who found their way to better mental health.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Reviews grid */}
      <section className="py-16 pb-24" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex flex-col p-8 rounded-2xl border h-full"
                style={{ backgroundColor: "#F5F0E8", borderColor: "#DDD9D4" }}
              >
                <div className="flex gap-0.5 mb-5">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} size={14} fill="#C5A882" style={{ color: "#C5A882" }} />
                  ))}
                </div>
                <Quote size={22} style={{ color: "#C8BAA8" }} className="mb-4 flex-shrink-0" />
                <p
                  className="text-base font-sans leading-relaxed flex-1 mb-6"
                  style={{ color: "#3D3D3D" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-full text-sm font-sans font-medium"
                    style={{ backgroundColor: "#EDE5D8", color: "#3D3D3D" }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-sans font-medium" style={{ color: "#2B2B2B" }}>
                      Anonymous
                    </div>
                    <div className="text-xs font-sans" style={{ color: "#9A9690" }}>
                      {t.treatment}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ backgroundColor: "#EDE5D8" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl mb-4" style={{ color: "#2B2B2B", fontWeight: 300 }}>
            Ready to start your own journey?
          </h2>
          <p className="text-base font-sans mb-8 max-w-lg mx-auto" style={{ color: "#9A9690" }}>
            Every patient&apos;s journey begins with a single step. Let ours help you take yours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/book"
              className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
              style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
            >
              Book an Appointment
            </Link>
            <a
              href="https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all border hover:bg-[#FAF8F4]"
              style={{ borderColor: "#2B2B2B", color: "#2B2B2B" }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
