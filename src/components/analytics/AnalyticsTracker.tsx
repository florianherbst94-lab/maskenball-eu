"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const trackedPath = useRef<string | null>(null);

  useEffect(() => {
    // Prevent duplicate tracking on double renders (React 18 strict mode)
    if (trackedPath.current === pathname) return;
    
    trackedPath.current = pathname;

    const trackPageView = async () => {
      try {
        await fetch("/api/analytics", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            type: "PAGE_VIEW",
            path: pathname,
          }),
        });
      } catch (error) {
        console.error("Error tracking page view:", error);
      }
    };

    trackPageView();
  }, [pathname]);

  useEffect(() => {
    const handleTicketClick = async () => {
      try {
        await fetch("/api/analytics", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            type: "TICKET_CLICK",
            path: pathname,
          }),
        });
      } catch (error) {
        console.error("Error tracking ticket click:", error);
      }
    };

    window.addEventListener("openTicketModal", handleTicketClick);
    
    return () => {
      window.removeEventListener("openTicketModal", handleTicketClick);
    };
  }, [pathname]);

  return null;
}
