"use client";

import { motion } from "framer-motion";
import { eventConfig } from "@/config/event";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-32 md:py-40">
      {/* Background Image with Parallax & Dark Overlay */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full"
        initial={{ scale: 1.1, rotate: -1.5 }}
        animate={{ scale: 1.05, rotate: -1.5 }}
        transition={{ duration: 10, ease: "easeOut" }}
      >
        <div
          className="w-full h-full pointer-events-none"
          dangerouslySetInnerHTML={{
            __html: `
              <video
                src="/videos/maskenball-new-compressed.mp4"
                autoplay
                loop
                muted
                playsinline
                class="object-cover object-[47%_center] md:object-center w-full h-full"
                style="pointer-events: none;"
              ></video>
            `
          }}
        />
        {/* Dark Cinematic Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none" 
          style={{ background: "linear-gradient(180deg, rgba(5,5,5,.35) 0%, rgba(5,5,5,.16) 30%, rgba(5,5,5,.52) 66%, #080808 100%)" }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 mt-16 max-w-4xl mx-auto flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-ivory/80 tracking-[0.2em] text-xs font-light mb-8 uppercase"
        >
          01. MAI 2027 &middot; PALAIS IM GROSSEN GARTEN &middot; DRESDEN
        </motion.p>

        <div className="relative w-[340px] h-[170px] md:w-[500px] md:h-[250px] lg:w-[600px] lg:h-[300px] mb-12 max-w-[90vw]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="w-full h-full relative"
          >
            <Image
              src="/images/maskenball/15-logo-kombi-neu.png"
              alt="Luft und Liebe präsentiert den Maskenball im Palais"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex items-center gap-4 mb-8 w-full max-w-sm opacity-60"
        >
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-ivory/90 text-sm md:text-base tracking-[0.1em] mb-12 max-w-xl font-light"
        >
          Zwischen Schein und Sein, Eleganz und Geheimnis.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <button
            onClick={() => window.dispatchEvent(new Event('openTicketModal'))}
            className="w-full sm:w-auto px-10 py-4 border border-hairline text-ivory font-semibold tracking-[0.15em] text-xs hover:bg-ivory/5 transition-all duration-300 flex items-center justify-center gap-3 uppercase"
          >
            TICKETS ENTDECKEN
          </button>
          <Link
            href="#experience"
            className="w-full sm:w-auto px-10 py-4 border border-hairline text-ivory font-semibold tracking-[0.15em] text-xs hover:bg-ivory/5 transition-all duration-300 uppercase"
          >
            DAS ERLEBNIS
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
