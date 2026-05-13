"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/96522269308?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment";

export function WhatsAppFAB() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-24 right-5 z-40 md:bottom-8 md:right-6 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95"
      style={{
        backgroundColor: "#25D366",
        color: "#ffffff",
        boxShadow: "0 4px 24px rgba(37,211,102,0.35)",
      }}
    >
      <MessageCircle size={26} fill="white" strokeWidth={0} />
    </a>
  );
}
