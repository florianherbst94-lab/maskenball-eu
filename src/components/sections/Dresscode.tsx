"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Dresscode() {
  const categories = [
    {
      title: "MASKS",
      image: "/images/maskenball/05-details-venezianische-maske.png",
      description: "Eine elegante Maske gehört zu dieser besonderen Nacht.",
    },
    {
      title: "ELEGANCE",
      image: "/images/maskenball/07-dresscode-black-tie.png",
      description: "Abendgarderobe, elegante Kleider und stilvolle Anzüge.",
    },
    {
      title: "MYSTERY",
      image: "/images/maskenball/08-dresscode-abendkleid.png",
      description: "Für eine Nacht darf die eigene Identität in den Hintergrund treten.",
    },
  ];

  return (
    <section id="dresscode" className="py-12 md:py-32 bg-black">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-6xl text-ivory tracking-widest uppercase mb-4"
          >
            THE ART OF DISGUISE.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gold text-xs md:text-sm tracking-[0.2em] font-semibold uppercase"
          >
            DRESS TO IMPRESS.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group flex flex-col items-center text-center w-full relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 text-left opacity-90 transition-opacity duration-500 group-hover:opacity-100">
                <h3 className="font-serif text-2xl tracking-[0.2em] text-ivory mb-2 uppercase">
                  {cat.title}
                </h3>
                <p className="text-muted text-sm font-light leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
