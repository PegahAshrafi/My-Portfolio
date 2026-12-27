"use client"
import React from 'react'
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 200);
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="scrollToTop"
      className={`section-burgundy fixed bottom-15 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--sec-border)] bg-[var(--sec-bg)] text-[var(--sec-muted)] shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[var(--sec-muted)] hover:text-[var(--sec-bg)] ${
        isVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};

export default ScrollToTopButton;
