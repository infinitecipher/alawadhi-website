import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Dr. Mariam Alawadhi Polyclinic.",
};

export default function TermsPage() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-sans font-medium uppercase tracking-widest mb-4" style={{ color: "#C5A882" }}>
          Legal
        </p>
        <h1 className="font-serif mb-3" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2B2B2B", fontWeight: 300 }}>
          Terms of Service
        </h1>
        <p className="text-sm font-sans mb-10" style={{ color: "#9A9690" }}>
          Last updated: May 2026
        </p>

        <div className="space-y-10 text-sm font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              1. Services
            </h2>
            <p>
              Dr. Mariam Alawadhi Polyclinic provides psychiatric and psychological services on an
              appointment-only basis. All services are delivered by qualified licensed professionals.
              Services are not a substitute for emergency medical care.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              2. Appointments
            </h2>
            <p>
              Appointments must be booked in advance. We require 24 hours notice to cancel or
              reschedule an appointment. Late cancellations or no-shows may be subject to a fee.
              The clinic reserves the right to decline appointments at its clinical discretion.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              3. Website Use
            </h2>
            <p>
              The content on this website is for informational purposes only and does not constitute
              medical advice. Nothing on this website establishes a doctor-patient relationship.
              Do not use this website in place of professional medical consultation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              4. Emergencies
            </h2>
            <p>
              This website and our WhatsApp line are not monitored 24/7. In a mental health
              emergency, please call emergency services (112) or go to your nearest hospital
              emergency department immediately. Do not rely on this website or contact form
              for emergency situations.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              5. Intellectual Property
            </h2>
            <p>
              All content on this website, including text, images, and design, is the property
              of Dr. Mariam Alawadhi Polyclinic and may not be reproduced without written permission.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              6. Governing Law
            </h2>
            <p>
              These terms are governed by the laws of the State of Kuwait. Any disputes shall be
              subject to the exclusive jurisdiction of Kuwaiti courts.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              7. Contact
            </h2>
            <p>
              For questions about these terms:{" "}
              <a href="mailto:contact@mariamalawadhi.com" style={{ color: "#C5A882" }}>
                contact@mariamalawadhi.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
