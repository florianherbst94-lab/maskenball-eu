"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { eventConfig } from "@/config/event";
import Image from "next/image";

export default function Location() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    "/images/maskenball/palace/05_Palais_Gartenanlage.png",
    "/images/maskenball/palace/07_Statue_Eingang_Palais.png",
    "/images/maskenball/palace/01_Grosser_Saal_Kronleuchter.png",
    "/images/maskenball/palace/06_Palais_Wasserbecken.png",
    "/images/maskenball/palace/04_Saal_Mauerwerk.png",
    "/images/maskenball/palace/02_Fensterblick_Park.png"
  ];

  return (
    <section id="location" className="py-12 md:py-32 bg-charcoal overflow-hidden relative">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col items-center">
        
        {/* Text Content */}
        <div className="w-full max-w-3xl flex flex-col items-center text-center relative z-10 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl text-ivory tracking-widest uppercase mb-6 leading-none"
          >
            A NIGHT AT<br/>THE PALAIS.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gold text-xs tracking-[0.2em] font-semibold uppercase mb-10"
          >
            {eventConfig.location.name} &middot; {eventConfig.location.city}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-muted font-light leading-relaxed max-w-2xl mb-12 text-center"
          >
            „Mitten im Großen Garten erhebt sich eines der eindrucksvollsten barocken Bauwerke Dresdens. Am 1. Mai 2027 wird diese besondere Kulisse zum Schauplatz einer außergewöhnlichen Nacht.“
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.6 }}
            href={eventConfig.location.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-b border-hairline text-ivory pb-1 text-xs tracking-[0.15em] font-medium hover:text-gold hover:border-gold transition-colors"
          >
            LOCATION AUF GOOGLE MAPS
          </motion.a>
        </div>

        {/* Masonry Gallery Grid */}
        <div className="w-full columns-2 md:columns-2 lg:columns-3 gap-3 md:gap-6 space-y-3 md:space-y-6 mb-0 md:mb-24">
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
                alt={`Palais Impression ${idx + 1}`}
                width={1365}
                height={2048}
                className={`w-full h-auto object-cover transition-transform duration-700 ${
                  idx === 5 
                    ? 'scale-[1.05] rotate-[1.5deg] group-hover:scale-[1.1]' 
                    : 'group-hover:scale-105'
                }`}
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
