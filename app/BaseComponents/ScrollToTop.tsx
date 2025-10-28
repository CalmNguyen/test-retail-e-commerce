// app/components/system/BackToTopButton.tsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setVisible(window.scrollY > 300); // hiện sau khi kéo 300px
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    // passive để mượt hơn
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // chạy 1 lần khi mount
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    const prefersNoMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersNoMotion ? "auto" : "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollTop}
      aria-label="Back to top"
      className="
        fixed bottom-18 right-5 md:bottom-8 md:right-8 z-[1000]
        rounded-full bg-stone-900 text-white shadow-lg
        p-3 hover:bg-stone-800
        focus:outline-none focus:ring-2 focus:ring-stone-300
      "
    >
      {/* mũi tên lên */}
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 15l7-7 7 7"></path>
      </svg>
    </button>
  );
}
