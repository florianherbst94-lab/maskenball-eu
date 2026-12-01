"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface KeyholeImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
}

export default function KeyholeImage({ src, alt, className = "", imageClassName = "" }: KeyholeImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device supports touch
    setIsMobile(window.matchMedia("(hover: none) and (pointer: coarse)").matches);
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!containerRef.current) return;
    
    // For mobile, only update if they are actively touching/dragging
    if (isMobile && e.pointerType !== 'touch') return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Constrain to 0-100%
    setPosition({ 
      x: Math.max(0, Math.min(100, x)), 
      y: Math.max(0, Math.min(100, y)) 
    });
  };

  return (
    <div 
      ref={containerRef}
      className={`relative bg-[#050505] overflow-hidden ${className} ${!isMobile ? "cursor-none" : ""}`}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      // We don't prevent default on touch so scrolling still works, 
      // but touching will update the keyhole position
    >
      {/* Background faint image so it's not totally black */}
      <div className="absolute inset-0 opacity-20 pointer-events-none grayscale sepia-[0.3]">
        <Image src={src} alt={alt} fill className={`object-cover ${imageClassName}`} />
      </div>

      {/* The fully visible masked image */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        animate={{
          opacity: isHovered || isMobile ? 1 : 0.6 // Show full opacity when hovered or on mobile
        }}
        transition={{ duration: 0.5 }}
        style={{
          WebkitMaskImage: "url('/images/keyhole-mask.svg')",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: `${position.x}% ${position.y}%`,
          WebkitMaskSize: isMobile ? "200px 300px" : "250px 375px",
          maskImage: "url('/images/keyhole-mask.svg')",
          maskRepeat: "no-repeat",
          maskPosition: `${position.x}% ${position.y}%`,
          maskSize: isMobile ? "200px 300px" : "250px 375px",
        }}
      >
        <Image src={src} alt={alt} fill className={`object-cover ${imageClassName}`} />
      </motion.div>
    </div>
  );
}
