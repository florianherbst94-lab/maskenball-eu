"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past a certain point (e.g. 300px)
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    const handleModalOpen = () => setIsModalOpen(true);
    const handleModalClose = () => setIsModalOpen(false);

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("openTicketModal", handleModalOpen);
    window.addEventListener("closeTicketModal", handleModalClose);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("openTicketModal", handleModalOpen);
      window.removeEventListener("closeTicketModal", handleModalClose);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && !isModalOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm md:max-w-md"
        >
          <button
            onClick={() => window.dispatchEvent(new Event('openTicketModal'))}
            className="group relative flex w-full items-center justify-center bg-gold text-black px-6 py-4 overflow-hidden shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-transform hover:scale-105 active:scale-95"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10 font-serif font-bold uppercase tracking-[0.15em] text-xs md:text-sm text-center">
              JETZT FÜR DIE GÄSTELISTE ANMELDEN
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
