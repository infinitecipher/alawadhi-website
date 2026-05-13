import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#2B2B2B", color: "#C8BAA8" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-5">
            <Image
              src="/images/logo/logo.jpeg"
              alt="Dr. Mariam Alawadhi Polyclinic"
              width={140}
              height={56}
              className="object-contain h-12 w-auto"
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <p className="text-sm leading-relaxed" style={{ color: "#9A9690" }}>
              Kuwait&apos;s leading mental health clinic, offering compassionate, evidence-based
              psychiatric and psychological care since 2016.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/dr_mariam_alawadhi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-colors hover:bg-white/10 text-sm font-sans"
                style={{ color: "#C8BAA8" }}
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="https://twitter.com/dr_malawadhi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-colors hover:bg-white/10 text-sm font-sans"
                style={{ color: "#C8BAA8" }}
                aria-label="Twitter / X"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider mb-5" style={{ color: "#FAF8F4" }}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/team", label: "Our Team" },
                { href: "/services", label: "Services" },
                { href: "/conditions", label: "Conditions" },
                { href: "/womens-health", label: "Women's Health" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-sans transition-colors hover:text-white"
                    style={{ color: "#9A9690" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider mb-5" style={{ color: "#FAF8F4" }}>
              Resources
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/resources", label: "Articles & Guides" },
                { href: "/media", label: "Podcast & Media" },
                { href: "/gallery", label: "Gallery" },
                { href: "/faq", label: "FAQ" },
                { href: "/reviews", label: "Patient Reviews" },
                { href: "/emergency", label: "Emergency Help" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-sans transition-colors hover:text-white"
                    style={{ color: "#9A9690" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider mb-5" style={{ color: "#FAF8F4" }}>
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+96522269308"
                  className="flex items-start gap-3 text-sm font-sans transition-colors hover:text-white"
                  style={{ color: "#9A9690" }}
                >
                  <Phone size={14} className="mt-0.5 flex-shrink-0" style={{ color: "#C8BAA8" }} />
                  +965 2226 9308 / +965 2226 9307
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@mariamalawadhi.com"
                  className="flex items-start gap-3 text-sm font-sans transition-colors hover:text-white"
                  style={{ color: "#9A9690" }}
                >
                  <Mail size={14} className="mt-0.5 flex-shrink-0" style={{ color: "#C8BAA8" }} />
                  contact@mariamalawadhi.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm font-sans" style={{ color: "#9A9690" }}>
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: "#C8BAA8" }} />
                  12th Floor, Mazaya Clover Center, Al-Jabriya, Block 1A, Street 1, Kuwait
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm font-sans" style={{ color: "#9A9690" }}>
                  <Clock size={14} className="mt-0.5 flex-shrink-0" style={{ color: "#C8BAA8" }} />
                  Saturday – Thursday<br />9:00 AM – 9:00 PM
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(200,186,168,0.15)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans" style={{ color: "#9A9690" }}>
          <span>© 2026 Dr. Mariam Alawadhi Polyclinic. All rights reserved.</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/emergency" className="hover:text-white transition-colors">
              Emergency
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
