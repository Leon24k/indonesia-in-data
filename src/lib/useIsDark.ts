"use client";

import { useEffect, useState } from "react";

/**
 * Baca status mode gelap untuk komponen yang butuh warna secara imperatif
 * (SVG chart/recharts). Mengikuti event "themechange" dari ThemeToggle.
 */
export function useIsDark(): boolean {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const read = () => setDark(document.documentElement.classList.contains("dark"));
    read();
    window.addEventListener("themechange", read);
    return () => window.removeEventListener("themechange", read);
  }, []);

  return dark;
}
