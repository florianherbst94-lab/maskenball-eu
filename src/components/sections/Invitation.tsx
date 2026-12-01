"use client";

import { motion } from "framer-motion";
import { eventConfig } from "@/config/event";
import Image from "next/image";

export default function Invitation() {
  return (
    <section className="py-12 md:py-32 bg-black relative overflow-hidden flex items-center justify-center min-h-[80vh] px-4">
      {/* Background Image */}
      <Image 
        src="/images/maskenball/11-hintergrund-dunkler-marmor.png"
        alt="Dark Marble Texture"
        fill
        className="object-cover opacity-10 mix-blend-lighten pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center p-10 md:p-20 max-w-3xl mx-auto flex flex-col items-center border border-hairline bg-black/40 backdrop-blur-sm"
      >
        <div className="relative flex justify-center items-center w-12 h-24 mb-12 opacity-80">
          <div className="relative w-12 h-12">
            <Image 
              src="/images/maskenball/12-schluessel-freigestellt.png" 
              alt="Signature Key" 
              fill
              className="object-contain"
            />
          </div>
        </div>
        
        <p className="text-muted tracking-[0.3em] text-xs font-semibold uppercase mb-8">
          YOU ARE CORDIALLY INVITED
        </p>

        <h2 className="font-serif text-5xl md:text-7xl tracking-widest text-ivory mb-12 uppercase leading-snug">
          The Masquerade<br/>Ball
        </h2>

        <div className="space-y-2 mb-16">
          <p className="text-ivory/80 text-sm tracking-[0.2em] uppercase">
            {eventConfig.date}
          </p>
          <p className="text-ivory/80 text-sm tracking-[0.2em] uppercase">
            {eventConfig.location.name}
          </p>
        </div>

        <div className="w-16 h-[1px] bg-hairline mb-12 mx-auto" />

        <p className="font-serif italic text-2xl md:text-3xl text-ivory/90 tracking-wide leading-relaxed px-4">
          „Wenn das Palais zur Bühne des Außergewöhnlichen wird.“
        </p>
      </motion.div>
    </section>
  );
}
