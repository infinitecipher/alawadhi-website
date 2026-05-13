"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment";

export function StickyMobileCTA() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden flex gap-2 px-4 py-3 border-t"
      style={{
        backgroundColor: "#FAF8F4",
        borderColor: "#DDD9D4",
        boxShadow: "0 -2px 20px rgba(0,0,0,0.08)",
      }}
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className="flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0"
        style={{ backgroundColor: "#25D366", color: "#ffffff", minHeight: "44px", minWidth: "44px" }}
      >
        <MessageCircle size={20} fill="white" strokeWidth={0} />
      </a>
      <Link
        href="/book"
        className="flex-1 flex items-center justify-center h-12 rounded-full text-sm font-sans font-medium transition-opacity hover:opacity-90"
        style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4", minHeight: "44px" }}
      >
        Book Appointment
      </Link>
    </div>
  );
}
