"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { Headphones, PlayCircle } from "lucide-react";

const podcastLinks = [
  { label: "Apple Podcasts", href: "https://podcasts.apple.com" },
  { label: "Spotify", href: "https://open.spotify.com" },
  { label: "Simplecast", href: "https://simplecast.com" },
];

const tvTopics = [
  { topic: "Shopping Addiction & Compulsive Shopping", channel: "Gulf TV" },
  { topic: "Postpartum Depression", channel: "Kuwait Today" },
  { topic: "Depression During & After Pregnancy", channel: "Al-Arabia" },
  { topic: "COVID-19 and Mental Illness", channel: "Chai Al-Doha" },
  { topic: "Mental Health in Society", channel: "Multiple Channels" },
  { topic: "Hoarding Disorder", channel: "Gulf TV" },
  { topic: "Women's Mental Health", channel: "Kuwait Today" },
  { topic: "Mental Illness Diagnosis Myths", channel: "Al-Arabia" },
  { topic: "Schizophrenia vs. Dissociative Disorders", channel: "Multiple" },
  { topic: "Fear vs. Anxiety", channel: "Gulf Media" },
  { topic: "Eating Disorders", channel: "Kuwait Today" },
  { topic: "Childhood Anxiety", channel: "Al-Arabia" },
  { topic: "Sexual Harassment & Mental Health", channel: "Kuwait Media" },
  { topic: "Self-Understanding", channel: "Multiple Channels" },
  { topic: "Mental Health & Dermatological Conditions", channel: "Medical Media" },
  { topic: "Violence Against Women", channel: "Gulf Media" },
  { topic: "Multiple Sclerosis & Mental Health", channel: "Kuwait Today" },
];

export default function MediaPage() {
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
              Media & Podcast
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Dr. Mariam in the media
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              A leading voice for mental health awareness across Kuwait and the Gulf — through
              her podcast, television appearances, and public education.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Podcast section */}
      <section className="py-20" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={fadeUp}
              className="font-serif text-3xl mb-10"
              style={{ color: "#2B2B2B", fontWeight: 300 }}
            >
              Podcast
            </motion.h2>
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-10 rounded-2xl"
              style={{ backgroundColor: "#F5F0E8", border: "1px solid #DDD9D4" }}
            >
              <div className="space-y-5">
                <div
                  className="flex items-center justify-center w-20 h-20 rounded-2xl"
                  style={{ backgroundColor: "#EDE5D8" }}
                >
                  <Headphones size={36} style={{ color: "#C5A882" }} />
                </div>
                <div>
                  <h3 className="font-serif text-2xl mb-1" style={{ color: "#2B2B2B", fontWeight: 400 }}>
                    بكل صراحة
                  </h3>
                  <p className="text-base font-sans mb-1" style={{ color: "#C5A882" }}>
                    Bekal Seraha — Frankly Speaking
                  </p>
                  <p className="text-sm font-sans" style={{ color: "#9A9690" }}>
                    Hosted by Dr. Mariam Alawadhi
                  </p>
                </div>
                <p className="text-base font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
                  An Arabic-language podcast in which Dr. Mariam speaks openly and frankly about
                  mental health — breaking taboos, addressing misconceptions, and providing
                  evidence-based information for a Gulf audience. Topics range from depression
                  and anxiety to women&apos;s mental health, relationships, and more.
                </p>
                <div className="flex flex-wrap gap-2">
                  {podcastLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center h-10 px-5 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
                      style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
              <div
                className="rounded-xl flex items-center justify-center h-64 lg:h-auto"
                style={{ backgroundColor: "#EDE5D8" }}
              >
                <div className="text-center">
                  <Headphones size={48} className="mx-auto mb-3" style={{ color: "#C8BAA8" }} />
                  <p className="text-sm font-sans" style={{ color: "#9A9690" }}>
                    Listen on your favorite platform
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TV appearances */}
      <section className="py-20 pb-28" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={fadeUp}
              className="font-serif text-3xl mb-4"
              style={{ color: "#2B2B2B", fontWeight: 300 }}
            >
              Television & Media Appearances
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base font-sans mb-10 max-w-xl"
              style={{ color: "#9A9690" }}
            >
              Dr. Mariam is a frequent contributor to major Gulf television networks, speaking
              on a wide range of mental health topics.
            </motion.p>
            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {tvTopics.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex items-start gap-4 p-5 rounded-xl"
                  style={{ backgroundColor: "#FAF8F4" }}
                >
                  <div
                    className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg"
                    style={{ backgroundColor: "#EDE5D8" }}
                  >
                    <PlayCircle size={18} style={{ color: "#C5A882" }} />
                  </div>
                  <div>
                    <p className="text-sm font-sans font-medium leading-snug mb-1" style={{ color: "#2B2B2B" }}>
                      {item.topic}
                    </p>
                    <p className="text-xs font-sans" style={{ color: "#9A9690" }}>
                      {item.channel}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
