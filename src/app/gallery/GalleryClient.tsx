"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { galleryImages, galleryCategories } from "@/data/gallery";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

type CategoryId = "all" | "reception" | "atrium" | "corridors" | "lounge" | "consultation";

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "all"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, goNext, goPrev]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIndex]);

  const currentImage = lightboxIndex !== null ? filtered[lightboxIndex] : null;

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
              Gallery
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#2B2B2B", fontWeight: 300 }}
            >
              A calm, private space designed for healing
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg font-sans leading-relaxed"
              style={{ color: "#9A9690" }}
            >
              Every detail of our clinic has been thoughtfully designed to create a feeling of
              safety, warmth, and calm from the moment you walk through the door.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Category filter */}
      <section className="py-6 sticky top-16 z-30 border-b" style={{ backgroundColor: "#FAF8F4", borderColor: "#DDD9D4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as CategoryId)}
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

      {/* Masonry grid */}
      <section className="py-12 pb-24" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-0"
          >
            {filtered.map((image, index) => (
              <motion.div
                key={image.id}
                variants={fadeUp}
                className="break-inside-avoid mb-4 cursor-pointer group overflow-hidden rounded-2xl relative"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5"
                  style={{ background: "linear-gradient(to top, rgba(43,43,43,0.7) 0%, transparent 60%)" }}
                >
                  <div>
                    <span
                      className="inline-block text-xs font-sans font-medium uppercase tracking-widest px-2.5 py-1 rounded-full mb-2"
                      style={{ backgroundColor: "rgba(255,255,255,0.2)", color: "#FAF8F4" }}
                    >
                      {image.categoryLabel}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: "#EDE5D8" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl mb-4" style={{ color: "#2B2B2B", fontWeight: 300 }}>
            Ready to visit us?
          </h2>
          <p className="text-base font-sans mb-8 max-w-lg mx-auto" style={{ color: "#9A9690" }}>
            12th Floor, Mazaya Clover Center, Al-Jabriya, Kuwait — Saturday through Thursday, 9AM–9PM.
          </p>
          <Link
            href="/book"
            className="inline-flex items-center justify-center h-12 px-7 rounded-full text-sm font-sans font-medium transition-all hover:opacity-90"
            style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
          >
            Book an appointment
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ backgroundColor: "rgba(20,18,16,0.95)" }}
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 flex items-center justify-center w-11 h-11 rounded-full transition-colors"
              style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "#FAF8F4" }}
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            {/* Prev button */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 z-10 flex items-center justify-center w-11 h-11 rounded-full transition-colors"
              style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "#FAF8F4" }}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Next button */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 z-10 flex items-center justify-center w-11 h-11 rounded-full transition-colors"
              style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "#FAF8F4" }}
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>

            {/* Image */}
            <motion.div
              key={currentImage.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-5xl max-h-[85vh] w-full h-full mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>

            {/* Caption */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <p className="text-sm font-sans" style={{ color: "rgba(255,255,255,0.7)" }}>
                {lightboxIndex + 1} / {filtered.length} &nbsp;·&nbsp; {currentImage.categoryLabel}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
