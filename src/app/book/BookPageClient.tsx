"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";
import { fadeUp, staggerContainer } from "@/animations/variants";

export function BookPageClient() {
  return (
    <>
      {/* Hero */}
      <section className="py-20" style={{ backgroundColor: "#F5F0E8" }}>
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
              Book an Appointment
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              Take the first step.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              Reach out to us directly by phone or WhatsApp and our team will confirm your appointment.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact options */}
      <section className="py-20" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            {/* Call */}
            <motion.a
              variants={fadeUp}
              href="tel:+96522269308"
              className="flex items-center gap-6 p-8 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-md group"
              style={{ backgroundColor: "#F5F0E8" }}
            >
              <div
                className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-full"
                style={{ backgroundColor: "#EDE5D8" }}
              >
                <Phone size={24} style={{ color: "#2B2B2B" }} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-sans font-medium uppercase tracking-widest mb-1" style={{ color: "#9A9690" }}>
                  Call Us
                </p>
                <p
                  className="text-xl font-sans font-semibold group-hover:text-[#C5A882] transition-colors"
                  style={{ color: "#2B2B2B" }}
                >
                  +965 2226 9308
                </p>
                <p className="text-sm font-sans mt-0.5" style={{ color: "#9A9690" }}>
                  +965 2226 9307
                </p>
              </div>
              <div
                className="text-2xl font-sans opacity-30 group-hover:opacity-60 transition-opacity"
                style={{ color: "#2B2B2B" }}
              >
                →
              </div>
            </motion.a>

            {/* WhatsApp */}
            <motion.a
              variants={fadeUp}
              href="https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-6 p-8 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-md group"
              style={{ backgroundColor: "#F5F0E8" }}
            >
              <div
                className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-full"
                style={{ backgroundColor: "#EDE5D8" }}
              >
                <MessageCircle size={24} style={{ color: "#25D366" }} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-sans font-medium uppercase tracking-widest mb-1" style={{ color: "#9A9690" }}>
                  Message us on WhatsApp
                </p>
                <p
                  className="text-xl font-sans font-semibold group-hover:text-[#25D366] transition-colors"
                  style={{ color: "#2B2B2B" }}
                >
                  +965 2226 9308
                </p>
                <p className="text-sm font-sans mt-0.5" style={{ color: "#9A9690" }}>
                  Quickest way to reach us
                </p>
              </div>
              <div
                className="text-2xl font-sans opacity-30 group-hover:opacity-60 transition-opacity"
                style={{ color: "#2B2B2B" }}
              >
                →
              </div>
            </motion.a>

            {/* Hours & Location */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <div className="flex items-start gap-4 p-6 rounded-2xl" style={{ backgroundColor: "#F5F0E8" }}>
                <div
                  className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full"
                  style={{ backgroundColor: "#EDE5D8" }}
                >
                  <Clock size={18} style={{ color: "#C5A882" }} />
                </div>
                <div>
                  <p className="text-xs font-sans font-medium uppercase tracking-widest mb-1" style={{ color: "#9A9690" }}>
                    Clinic Hours
                  </p>
                  <p className="text-sm font-sans font-semibold" style={{ color: "#2B2B2B" }}>
                    Saturday – Thursday
                  </p>
                  <p className="text-sm font-sans" style={{ color: "#9A9690" }}>
                    9:00 AM – 9:00 PM
                  </p>
                  <p className="text-xs font-sans mt-1" style={{ color: "#C8BAA8" }}>
                    Closed on Fridays
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-2xl" style={{ backgroundColor: "#F5F0E8" }}>
                <div
                  className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full"
                  style={{ backgroundColor: "#EDE5D8" }}
                >
                  <MapPin size={18} style={{ color: "#C5A882" }} />
                </div>
                <div>
                  <p className="text-xs font-sans font-medium uppercase tracking-widest mb-1" style={{ color: "#9A9690" }}>
                    Location
                  </p>
                  <p className="text-sm font-sans font-semibold" style={{ color: "#2B2B2B" }}>
                    Mazaya Clover Center
                  </p>
                  <p className="text-sm font-sans" style={{ color: "#9A9690" }}>
                    12th Floor, Al-Jabriya, Kuwait
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-sm font-sans text-center pt-2"
              style={{ color: "#9A9690" }}
            >
              All appointments are by appointment only. Walk-ins are not available.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
