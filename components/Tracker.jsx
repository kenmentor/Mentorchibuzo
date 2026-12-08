"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const Tracker = () => {
  const pathname = usePathname();

  useEffect(() => {
    try {
      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: pathname || "/" }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      /* analytics must never break the page */
    }
  }, [pathname]);

  return null;
};

export default Tracker;
