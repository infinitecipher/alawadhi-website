"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { BookOpen, Headphones, PlayCircle, FileText, Heart } from "lucide-react";

const categories = [
  { id: "all", label: "All" },
  { id: "articles", label: "Articles" },
  { id: "videos", label: "Videos" },
  { id: "podcast", label: "Podcast" },
  { id: "womens", label: "Women's Health" },
  { id: "guides", label: "Guides" },
];

const resources = [
  {
    id: "understanding-depression",
    type: "articles",
    icon: BookOpen,
    title: "Understanding Depression: Beyond Feeling Sad",
    excerpt: "Depression is one of Kuwait's most underdiagnosed conditions. Learn the difference between normal sadness and clinical depression — and what effective treatment looks like.",
    readTime: "5 min read",
    tag: "Depression",
  },
  {
    id: "dbt-explained",
    type: "guides",
    icon: FileText,
    title: "What is DBT? A Patient's Guide to Dialectical Behavior Therapy",
    excerpt: "DBT has transformed outcomes for thousands of people with emotion regulation difficulties. This guide explains the four core skill sets in plain language.",
    readTime: "8 min read",
    tag: "DBT",
  },
  {
    id: "podcast-bekal-seraha",
    type: "podcast",
    icon: Headphones,
    title: "بكل صراحة — Frankly Speaking Podcast",
    excerpt: "Dr. Mariam Alawadhi's Arabic-language podcast covering mental health in the Gulf. Episodes on depression, postpartum health, anxiety, and more. Available on Apple Podcasts and Spotify.",
    readTime: "Available now",
    tag: "Podcast",
  },
  {
    id: "rtms-guide",
    type: "guides",
    icon: FileText,
    title: "rTMS: A Complete Patient Guide",
    excerpt: "What is rTMS? Who is it for? What does the treatment feel like? Everything you need to know before your first session at our clinic.",
    readTime: "7 min read",
    tag: "rTMS",
  },
  {
    id: "postpartum-awareness",
    type: "womens",
    icon: Heart,
    title: "Postpartum Depression: What New Mothers in Kuwait Need to Know",
    excerpt: "Up to 1 in 5 new mothers experience postpartum depression. This article explains the signs, why it is not your fault, and when to seek help.",
    readTime: "6 min read",
    tag: "Postpartum",
  },
  {
    id: "anxiety-vs-normal-worry",
    type: "articles",
    icon: BookOpen,
    title: "Anxiety vs. Normal Worry: How to Tell the Difference",
    excerpt: "Everyone worries. But when does worry become an anxiety disorder? This guide covers the key signs and what evidence-based treatment can do.",
    readTime: "4 min read",
    tag: "Anxiety",
  },
  {
    id: "tv-shopping-addiction",
    type: "videos",
    icon: PlayCircle,
    title: "Shopping Addiction & Compulsive Shopping — TV Interview",
    excerpt: "Dr. Mariam Alawadhi discusses the psychology of compulsive shopping and when it becomes a clinical problem. Featured on major Gulf television.",
    readTime: "Watch",
    tag: "Media",
  },
  {
    id: "medication-myths",
    type: "articles",
    icon: BookOpen,
    title: "5 Myths About Psychiatric Medication — Debunked",
    excerpt: "Fear and misinformation about psychiatric medications prevents many people from accessing effective treatment. Let's set the record straight.",
    readTime: "5 min read",
    tag: "Medications",
  },
  {
    id: "spravato-guide",
    type: "guides",
    icon: FileText,
    title: "Spravato (Esketamine): A Guide for Patients",
    excerpt: "Spravato is a breakthrough treatment for treatment-resistant depression. This guide explains who it's for, how it works, and what to expect from each session.",
    readTime: "6 min read",
    tag: "Spravato",
  },
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all"
    ? resources
    : resources.filter((r) => r.type === activeCategory);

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
              Resources
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Knowledge is part of healing
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              Articles, patient guides, podcast episodes, and more — created and curated by
              our specialists to help you understand mental health.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Category filter */}
      <section className="py-6 border-b sticky top-16 z-30" style={{ backgroundColor: "#FAF8F4", borderColor: "#DDD9D4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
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

      {/* Resources grid */}
      <section className="py-16 pb-28" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((resource) => {
              const Icon = resource.icon;
              return (
                <motion.div key={resource.id} variants={fadeUp}>
                  <div
                    className="h-full p-8 rounded-2xl border"
                    style={{ backgroundColor: "#F5F0E8", borderColor: "#DDD9D4" }}
                  >
                    <div className="flex items-center gap-2 mb-5">
                      <Icon size={16} style={{ color: "#C5A882" }} />
                      <span
                        className="text-xs font-sans font-medium uppercase tracking-widest"
                        style={{ color: "#C5A882" }}
                      >
                        {resource.tag}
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
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-sans" style={{ color: "#C8BAA8" }}>
                        {resource.readTime}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
}
