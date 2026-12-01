"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function KeyDivider() {
  return (
    <div className="w-full flex justify-center py-12 md:py-16 bg-[#0a0a0a]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-row items-center justify-center gap-6 opacity-60 hover:opacity-100 transition-opacity duration-500 w-full max-w-xl px-6"
      >
        <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-champagneGold" />
        <div className="relative flex justify-center items-center w-24 h-10 flex-shrink-0">
          <div className="relative w-24 h-24 rotate-90">
            <Image
              src="/key.png"
              alt="Key Divider"
              fill
              className="object-contain drop-shadow-[0_0_10px_rgba(197,171,131,0.3)]"
            />
          </div>
        </div>
        <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-champagneGold" />
      </motion.div>
    </div>
  );
}
