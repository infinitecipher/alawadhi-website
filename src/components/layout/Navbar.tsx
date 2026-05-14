"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/conditions", label: "Conditions" },
  { href: "/team", label: "Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/media", label: "Media" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Utility bar */}
      <div
        className="hidden md:flex items-center justify-center gap-6 px-6 py-2 text-xs font-sans"
        style={{ backgroundColor: "#2B2B2B", color: "#C8BAA8" }}
      >
        <a
          href="tel:+96522269308"
          className="flex items-center gap-1.5 hover:text-white transition-colors"
        >
          <Phone size={12} />
          +965 2226 9308
        </a>
        <span style={{ color: "#C8BAA8", opacity: 0.4 }}>|</span>
        <span>Sun – Thu &nbsp; 9AM – 9PM</span>
        <span style={{ color: "#C8BAA8", opacity: 0.4 }}>|</span>
        <span>Al-Jabriya, Kuwait · 12th Floor, Mazaya Clover Center</span>
      </div>

      {/* Main navbar */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "shadow-sm"
            : "shadow-none"
        )}
        style={{
          backgroundColor: scrolled ? "#FAF8F4" : "#FAF8F4",
          borderBottom: scrolled ? "1px solid #DDD9D4" : "1px solid transparent",
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image
              src="/images/logo/logo.png"
              alt="Dr. Mariam Alawadhi Polyclinic"
              width={120}
              height={48}
              className="object-contain h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-sans font-medium transition-colors hover:text-[#C5A882] relative group"
                  style={{ color: "#3D3D3D" }}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-200"
                    style={{ backgroundColor: "#C5A882" }}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/book"
              className="inline-flex items-center justify-center h-10 px-5 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4", minHeight: "44px" }}
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full transition-colors"
            style={{ color: "#2B2B2B" }}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden"
            style={{ backgroundColor: "rgba(43, 43, 43, 0.5)" }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm flex flex-col shadow-2xl"
              style={{ backgroundColor: "#FAF8F4" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile nav header */}
              <div
                className="flex items-center justify-between px-6 py-4 border-b"
                style={{ borderColor: "#DDD9D4" }}
              >
                <Image
                  src="/images/logo/logo.png"
                  alt="Dr. Mariam Alawadhi Polyclinic"
                  width={100}
                  height={40}
                  className="object-contain h-9 w-auto"
                />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-10 h-10 rounded-full"
                  style={{ backgroundColor: "#EDE5D8", color: "#2B2B2B" }}
                  aria-label="Close navigation menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Mobile nav links */}
              <nav className="flex-1 overflow-y-auto py-6 px-6">
                <ul className="space-y-1">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center py-3 px-4 rounded-xl text-base font-sans font-medium transition-colors hover:bg-[#EDE5D8]"
                        style={{ color: "#2B2B2B" }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Mobile nav footer */}
              <div
                className="p-6 border-t space-y-3"
                style={{ borderColor: "#DDD9D4" }}
              >
                <Link
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-full h-12 rounded-full text-sm font-sans font-medium"
                  style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
                >
                  Book Appointment
                </Link>
                <a
                  href="https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full h-12 rounded-full text-sm font-sans font-medium border"
                  style={{ borderColor: "#DDD9D4", color: "#2B2B2B" }}
                >
                  WhatsApp Us
                </a>
                <div className="text-center text-xs font-sans" style={{ color: "#9A9690" }}>
                  <a href="tel:+96522269308" className="hover:text-[#2B2B2B]">
                    +965 2226 9308
                  </a>
                  {" · "}
                  <span>Sat–Thu 9AM–9PM</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
