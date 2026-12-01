"use client";

import { motion } from "framer-motion";

export default function HairlineDivider() {
  return (
    <div className="w-full flex justify-center py-16 md:py-24 bg-black">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-center w-full max-w-3xl px-6 opacity-40"
      >
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#c6a882] to-transparent" />
      </motion.div>
    </div>
  );
}
