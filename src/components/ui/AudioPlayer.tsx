"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const manuallyMuted = useRef(false);

  useEffect(() => {
    // Show the button after a slight delay
    const visibilityTimer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);
    return () => clearTimeout(visibilityTimer);
  }, []);

  useEffect(() => {
    // Initialize audio object once
    const audio = new Audio("/audio/Nicholas Britell Adagio.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (hasStarted) return;

    let lastAttempt = 0;

    const handleInteraction = async (e: Event) => {
      // If user has already clicked the mute button, don't auto-play
      if (manuallyMuted.current) {
        cleanup();
        return;
      }
      
      const now = Date.now();
      // Throttle attempts to play (max once per second) to avoid spamming the console on scroll/wheel
      if (now - lastAttempt < 1000) return;
      lastAttempt = now;
      
      try {
        if (audioRef.current && audioRef.current.paused) {
           if (audioRef.current.currentTime === 0) {
             audioRef.current.currentTime = 0;
           }
           await audioRef.current.play();
           setIsPlaying(true);
           setHasStarted(true);
           cleanup(); // Success, remove listeners
        }
      } catch (err) {
        // We do not remove listeners here, because a scroll/wheel event might fail (browser policy),
        // but a subsequent click/touch will succeed. The throttle prevents console spam.
        console.log("Autoplay prevented, waiting for next interaction...");
      }
    };

    const cleanup = () => {
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("scroll", handleInteraction);
      document.removeEventListener("wheel", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
      document.removeEventListener("pointerdown", handleInteraction);
    };

    // Attach listeners for first interaction
    document.addEventListener("click", handleInteraction);
    document.addEventListener("scroll", handleInteraction);
    document.addEventListener("wheel", handleInteraction);
    document.addEventListener("keydown", handleInteraction);
    document.addEventListener("touchstart", handleInteraction);
    document.addEventListener("pointerdown", handleInteraction);

    return cleanup;
  }, [hasStarted]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent document click handler
    
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      manuallyMuted.current = true; // Mark as manually muted so auto-play doesn't override
    } else {
      if (!hasStarted) {
        audioRef.current.currentTime = 0;
        setHasStarted(true);
      }
      manuallyMuted.current = false;
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => console.error("Toggle play error:", err));
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5 }}
          onClick={toggleMute}
          className="fixed bottom-[120px] md:bottom-6 right-6 z-[100] p-4 rounded-full bg-black/60 backdrop-blur-md border border-hairline text-ivory hover:text-gold hover:border-gold transition-all duration-300 shadow-xl group"
          aria-label={isPlaying ? "Mute background music" : "Play background music"}
        >
          {isPlaying ? (
            <Volume2 className="w-5 h-5 transition-transform group-hover:scale-110" strokeWidth={1.5} />
          ) : (
            <VolumeX className="w-5 h-5 transition-transform group-hover:scale-110" strokeWidth={1.5} />
          )}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
