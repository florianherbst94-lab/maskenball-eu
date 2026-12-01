"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { eventConfig } from "@/config/event";
import Image from "next/image";

export default function TicketModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    instagram: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleClose = () => setIsOpen(false);

    window.addEventListener("openTicketModal", handleOpen);
    window.addEventListener("closeTicketModal", handleClose);
    
    return () => {
      window.removeEventListener("openTicketModal", handleOpen);
      window.removeEventListener("closeTicketModal", handleClose);
    };
  }, []);

  // Lock body scroll when modal is open to fix iOS Safari input focus bugs
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStatus("idle");
      setErrorMessage("");
    }, 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email) {
      setErrorMessage("Bitte fülle alle Pflichtfelder aus.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/registration", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Ein Fehler ist aufgetreten.");
      }

      setStatus("success");
      setFormData({ firstName: "", lastName: "", email: "", instagram: "" });
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Ein Fehler ist aufgetreten.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6"
        >
          <div className="absolute inset-0 z-0 bg-black/90 backdrop-blur-md" onClick={closeModal} />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 w-full max-w-2xl bg-[#050505] border border-gold/20 overflow-hidden shadow-2xl rounded-sm"
          >
            <button 
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-[9999] text-white/50 hover:text-white transition-colors p-2 bg-black/50 rounded-full touch-manipulation"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative z-10 p-8 md:p-12 text-center max-h-[90vh] overflow-y-auto custom-scrollbar">
              {/* Key Logo Integration */}
              <div className="mb-8 relative w-10 h-24 md:w-12 md:h-28 mx-auto">
                <Image
                  src="/images/maskenball/12-schluessel-freigestellt.png"
                  alt="Der Schlüssel zum Maskenball"
                  fill
                  className="object-contain opacity-80"
                />
              </div>

              <h2 className="font-serif text-3xl md:text-4xl text-ivory tracking-widest uppercase mb-4">
                Die Einladung
              </h2>

              <p className="text-gold text-[10px] md:text-xs tracking-[0.2em] font-semibold uppercase mb-10">
                Streng limitiertes Kontingent
              </p>

              <div className="bg-[#0A0A0A] p-6 md:p-10 border border-gold/20 backdrop-blur-md relative">
                {/* Decorative Corner Elements */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/40" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/40" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/40" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/40" />

                {eventConfig.tickets.available ? (
                  <div className="flex flex-col items-center">
                    <p className="text-ivory/70 mb-8 font-light">
                      Sichere dir jetzt deinen Zugang zu einer unvergesslichen Nacht.
                    </p>
                    <a
                      href={eventConfig.tickets.url}
                      className="w-full sm:w-auto px-10 py-4 bg-gold/10 text-gold border border-gold/30 font-semibold tracking-[0.15em] text-xs hover:bg-gold hover:text-black transition-all duration-500 uppercase"
                    >
                      {eventConfig.tickets.buttonText}
                    </a>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    {status === "success" ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-8"
                      >
                        <p className="text-gold text-sm tracking-[0.15em] uppercase mb-4">
                          Deine Voranmeldung war erfolgreich.
                        </p>
                        <p className="text-ivory/70 font-light leading-relaxed max-w-md mx-auto text-sm">
                          Wir werden dich rechtzeitig kontaktieren, sobald sich die Tore für den Ticketvorverkauf öffnen.
                        </p>
                      </motion.div>
                    ) : (
                      <>
                        <p className="text-ivory/80 font-light mb-8 max-w-md mx-auto text-sm leading-relaxed">
                          Registriere dich jetzt vorab für die exklusive Gästeliste. 
                          Nur registrierte Gäste erhalten als Erste Zugang zu den limitierten und günstigsten Early-Bird-Tickets, 
                          bevor der offizielle Verkauf startet.
                        </p>
                        {errorMessage && (
                          <div className="mb-4 text-red-400 text-xs tracking-widest px-4 py-2 border border-red-500/20 bg-red-500/10">
                            {errorMessage}
                          </div>
                        )}
                        <form onSubmit={handleSubmit} className="w-full max-w-sm mx-auto flex flex-col gap-4 relative z-50">
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="VORNAME*"
                            required
                            className="w-full bg-black/80 border border-white/20 px-5 py-3 text-[16px] md:text-xs tracking-widest text-white placeholder:text-white/40 focus:outline-none focus:border-gold/80 transition-colors pointer-events-auto touch-manipulation"
                          />
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="NACHNAME*"
                            required
                            className="w-full bg-black/80 border border-white/20 px-5 py-3 text-[16px] md:text-xs tracking-widest text-white placeholder:text-white/40 focus:outline-none focus:border-gold/80 transition-colors pointer-events-auto touch-manipulation"
                          />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="E-MAIL ADRESSE*"
                            required
                            className="w-full bg-black/80 border border-white/20 px-5 py-3 text-[16px] md:text-xs tracking-widest text-white placeholder:text-white/40 focus:outline-none focus:border-gold/80 transition-colors pointer-events-auto touch-manipulation"
                          />
                          <input
                            type="text"
                            name="instagram"
                            value={formData.instagram}
                            onChange={handleChange}
                            placeholder="INSTAGRAM (OPTIONAL)"
                            className="w-full bg-black/80 border border-white/20 px-5 py-3 text-[16px] md:text-xs tracking-widest text-white placeholder:text-white/40 focus:outline-none focus:border-gold/80 transition-colors pointer-events-auto touch-manipulation"
                          />
                          <button
                            type="submit"
                            disabled={status === "loading"}
                            className="w-full mt-2 px-6 py-4 bg-gold text-black font-bold tracking-[0.15em] text-xs hover:bg-white hover:text-black transition-all duration-500 uppercase cursor-pointer touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {status === "loading" ? "WIRD GESENDET..." : "AUF DIE GÄSTELISTE"}
                          </button>
                        </form>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
