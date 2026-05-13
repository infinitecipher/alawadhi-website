"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { BookOpen, Headphones, PlayCircle } from "lucide-react";

const resources = [
  {
    slug: "understanding-depression",
    type: "Article",
    icon: BookOpen,
    title: "Understanding Depression: More Than Feeling Sad",
    excerpt: "Depression is one of the most misunderstood conditions in Kuwait. Here's what it actually is — and what effective treatment looks like.",
    readTime: "5 min read",
  },
  {
    slug: "podcast-bekal-seraha",
    type: "Podcast",
    icon: Headphones,
    title: "بكل صراحة — Dr. Mariam's Podcast",
    excerpt: "Dr. Mariam Alawadhi's Arabic-language podcast covering mental health topics for a Gulf audience. Available on Spotify & Apple Podcasts.",
    readTime: "Available now",
  },
  {
    slug: "what-is-rtms",
    type: "Guide",
    icon: PlayCircle,
    title: "rTMS Explained: A Patient's Guide",
    excerpt: "What is rTMS? Who is it for? What does a session feel like? Everything you need to know before your first appointment.",
    readTime: "7 min read",
  },
];

export function ResourcesPreview() {
  return (
    <section className="py-24 md:py-28" style={{ backgroundColor: "#FAF8F4" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-sans font-medium uppercase tracking-widest mb-3"
            style={{ color: "#C5A882" }}
          >
            Resources
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2B2B2B", fontWeight: 300 }}
          >
            Knowledge is part of healing
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg font-sans max-w-xl"
            style={{ color: "#9A9690" }}
          >
            Articles, guides, and the Bekal Seraha podcast — created by our specialists to help
            you understand mental health and take the first step.
          </motion.p>
        </motion.div>

        {/* Resource cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {resources.map((resource) => (
            <motion.div key={resource.slug} variants={fadeUp}>
              <div
                className="group block h-full p-8 rounded-2xl border transition-all duration-200"
                style={{ backgroundColor: "#F5F0E8", borderColor: "#DDD9D4" }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <resource.icon size={16} style={{ color: "#C5A882" }} />
                  <span
                    className="text-xs font-sans font-medium uppercase tracking-widest"
                    style={{ color: "#C5A882" }}
                  >
                    {resource.type}
                  </span>
                </div>
                <h3
                  className="font-serif text-xl mb-3 leading-snug"
                  style={{ color: "#2B2B2B", fontWeight: 400 }}
                >
                  {resource.title}
                </h3>
                <p className="text-sm font-sans leading-relaxed mb-5" style={{ color: "#9A9690" }}>
                  {resource.excerpt}
                </p>
                <div className="text-xs font-sans" style={{ color: "#C8BAA8" }}>
                  {resource.readTime}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm font-sans font-medium hover:text-[#C5A882] transition-colors"
            style={{ color: "#3D3D3D" }}
          >
            Explore all resources →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
