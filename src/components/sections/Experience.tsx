"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Experience() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    "/images/maskenball/gallery/02_Maskenball_Sepia_00005.png",
    "/images/maskenball/gallery/04_Maskenball_Sepia_00056.png",
    "/images/maskenball/gallery/05_Maskenball_Sepia_00130.png",
    "/images/maskenball/gallery/06_Maskenball_Sepia_00131.png",
    "/images/maskenball/gallery/07_Maskenball_Sepia_00147.png",
    "/images/maskenball/gallery/10_Maskenball_Sepia_00156.png"
  ];

  return (
    <section id="experience" className="py-12 md:py-32 bg-black relative">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-24 md:mb-32">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-6xl text-ivory tracking-widest uppercase mb-4"
          >
            MORE THAN A PARTY.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gold text-xs md:text-sm tracking-[0.2em] font-semibold uppercase mb-12"
          >
            AN EXPERIENCE BEYOND THE ORDINARY
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.4 }}
            className="max-w-2xl mx-auto text-muted font-light leading-relaxed tracking-wide"
          >
            Hinter den historischen Mauern des Palais trifft zeitlose Eleganz auf eine geheimnisvolle Atmosphäre. Musik, besondere Begegnungen und das Gefühl, für einen Moment in eine andere Welt einzutauchen.
          </motion.p>
        </div>

        {/* Masonry Gallery Grid */}
        <div className="columns-2 md:columns-2 lg:columns-3 gap-3 md:gap-6 space-y-3 md:space-y-6">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: (idx % 3) * 0.1 }}
              className="relative break-inside-avoid overflow-hidden border border-gold/10 cursor-pointer group"
              onClick={() => setSelectedImage(src)}
            >
              <Image
                src={src}
                alt={`Maskenball Impression ${idx + 1}`}
                width={1365}
                height={2048}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-12 cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 md:top-10 md:right-10 z-50 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative w-full h-full max-w-6xl mx-auto flex items-center justify-center">
              <Image
                src={selectedImage}
                alt="Enlarged Impression"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
