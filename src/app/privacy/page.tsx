import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Dr. Mariam Alawadhi Polyclinic. Patient confidentiality is our highest priority.",
};

export default function PrivacyPage() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-sans font-medium uppercase tracking-widest mb-4" style={{ color: "#C5A882" }}>
          Legal
        </p>
        <h1 className="font-serif mb-3" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2B2B2B", fontWeight: 300 }}>
          Privacy Policy
        </h1>
        <p className="text-sm font-sans mb-10" style={{ color: "#9A9690" }}>
          Last updated: May 2026
        </p>

        <div className="space-y-10 text-sm font-sans leading-relaxed" style={{ color: "#3D3D3D" }}>
          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              1. Our Commitment to Your Privacy
            </h2>
            <p>
              At Dr. Mariam Alawadhi Polyclinic, patient confidentiality is not merely a legal
              obligation — it is a core clinical value. All patient information, including your
              reason for seeking treatment, your diagnosis, your treatment history, and any
              information shared during sessions, is held in the strictest medical confidence.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              2. Information We Collect
            </h2>
            <p className="mb-3">We collect the following categories of information:</p>
            <ul className="space-y-2 ml-4">
              {[
                "Personal identification: name, date of birth, contact information",
                "Medical and clinical information provided during appointments",
                "Contact form submissions and WhatsApp communications",
                "Website usage data (anonymized analytics)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span style={{ color: "#C5A882" }}>·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              3. How We Use Your Information
            </h2>
            <p>
              Patient information is used exclusively for clinical care — to provide you with
              appropriate treatment, coordinate between members of our clinical team where
              necessary, and maintain your medical records in compliance with Kuwaiti health law.
              We do not sell, rent, or share your personal or medical information with any third
              party for commercial purposes, ever.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              4. When We May Disclose Information
            </h2>
            <p className="mb-3">We may only share patient information in the following circumstances:</p>
            <ul className="space-y-2 ml-4">
              {[
                "With your explicit written consent (e.g., to share records with another physician)",
                "When required by law or a court order",
                "In genuine emergencies where disclosure is necessary to protect your life or the life of another person",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span style={{ color: "#C5A882" }}>·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              5. Data Security
            </h2>
            <p>
              Patient records are stored securely in compliance with applicable Kuwaiti healthcare
              regulations. Electronic records are protected by appropriate technical safeguards.
              Physical records are stored in secure, access-controlled environments within the clinic.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              6. Your Rights
            </h2>
            <p>
              You have the right to access your medical records, request corrections, and understand
              how your information is used. To exercise these rights, please contact us at{" "}
              <a href="mailto:contact@mariamalawadhi.com" style={{ color: "#C5A882" }}>
                contact@mariamalawadhi.com
              </a>.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3" style={{ color: "#2B2B2B", fontWeight: 400 }}>
              7. Contact
            </h2>
            <p>
              For any privacy-related questions or concerns:<br />
              <strong>Dr. Mariam Alawadhi Polyclinic</strong><br />
              12th Floor, Mazaya Clover Center, Al-Jabriya, Kuwait<br />
              Email:{" "}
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
