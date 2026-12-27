"use client";

import { useEffect } from "react";

export default function SWRegister() {
  useEffect(() => {
    // فقط در محیط پروداکشن (بیلد نهایی و دپلوی) ثبت شود
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .catch((error) => console.error("SW registration failed:", error));
    }
  }, []);

  return null;
}
