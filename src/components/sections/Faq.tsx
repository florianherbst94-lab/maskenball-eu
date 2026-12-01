"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { eventConfig } from "@/config/event";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-32 bg-deepBlack border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-5xl text-ivoryWhite tracking-widest uppercase mb-16 text-center"
        >
          FREQUENTLY ASKED<br/>QUESTIONS
        </motion.h2>

        <div className="space-y-4">
          {eventConfig.faq.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border-b border-white/10"
            >
              <button
                onClick={() => toggleOpen(index)}
                className="w-full py-6 flex items-center justify-between text-left group focus:outline-none"
              >
                <span className="font-serif text-lg tracking-widest text-ivoryWhite/90 group-hover:text-champagneGold transition-colors pr-8">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-champagneGold transition-transform duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.87, 0, 0.13, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-mutedGrey font-light leading-relaxed max-w-2xl">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
