"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { eventConfig } from "@/config/event";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "THE EVENT", href: "/#experience" },
    { name: "THE PALAIS", href: "/#location" },
    { name: "EXPERIENCE", href: "/#dresscode" },
    { name: "FAQ", href: "/#faq" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-black/80 backdrop-blur-md py-4 border-b border-white/5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo / Left */}
          <Link href="/" className="relative h-8 w-8 md:h-10 md:w-10 flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity">
            <Image 
              src="/images/maskenball/12-schluessel-freigestellt.png" 
              alt="Maskenball Key" 
              fill
              className="object-contain"
            />
          </Link>

          {/* Desktop Nav / Center */}
          <nav className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs font-medium tracking-[0.15em] text-ivory/70 hover:text-gold transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA / Right */}
          <div className="hidden lg:block">
            <button
              onClick={() => window.dispatchEvent(new Event('openTicketModal'))}
              className="text-xs font-semibold tracking-[0.15em] border border-ivory/20 px-6 py-3 hover:bg-ivory hover:text-black transition-all"
            >
              TICKETS
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-ivory"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-6 right-6 lg:right-12 text-ivory"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-8 h-8" strokeWidth={1.5} />
            </button>
            <nav className="flex flex-col items-center space-y-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl tracking-widest text-ivory hover:text-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.dispatchEvent(new Event('openTicketModal'));
                }}
                className="mt-8 text-sm font-semibold tracking-[0.15em] border border-gold text-gold px-8 py-3 hover:bg-gold hover:text-black transition-all"
              >
                TICKETS
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
