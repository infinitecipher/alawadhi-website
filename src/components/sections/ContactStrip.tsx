"use client";

import React from "react";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";

export function ContactStrip() {
  return (
    <section className="py-16" style={{ backgroundColor: "#EDE5D8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center"
        >
          {[
            {
              icon: Phone,
              title: "Call Us",
              content: "+965 2226 9308",
              href: "tel:+96522269308",
              sub: "Saturday–Thursday, 9AM–9PM",
            },
            {
              icon: MessageCircle,
              title: "WhatsApp",
              content: "+965 2226 9308",
              href: "https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment",
              sub: "Quickest way to book",
            },
            {
              icon: MapPin,
              title: "Find Us",
              content: "Mazaya Clover Center",
              href: "https://maps.google.com/?q=Mazaya+Clover+Center+Kuwait",
              sub: "12th Floor, Al-Jabriya, Kuwait",
            },
          ].map((item) => (
            <motion.div key={item.title} variants={fadeUp}>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex flex-col items-center gap-3 p-6 rounded-2xl transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: "#FAF8F4" }}
              >
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-full"
                  style={{ backgroundColor: "#EDE5D8" }}
                >
                  <item.icon size={20} style={{ color: "#C5A882" }} />
                </div>
                <div>
                  <div
                    className="text-xs font-sans font-medium uppercase tracking-widest mb-1"
                    style={{ color: "#9A9690" }}
                  >
                    {item.title}
                  </div>
                  <div
                    className="text-base font-sans font-semibold mb-0.5 group-hover:text-[#C5A882] transition-colors"
                    style={{ color: "#2B2B2B" }}
                  >
                    {item.content}
                  </div>
                  <div className="text-xs font-sans" style={{ color: "#9A9690" }}>
                    {item.sub}
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
