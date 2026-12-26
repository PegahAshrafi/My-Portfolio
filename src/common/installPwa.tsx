"use client";

import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { useLanguage } from "@/provider/LanguageProvider";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export const InstallPwa = () => {
  const { t } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    // ۱. بررسی اینکه آیا کاربر قبلاً اپ را نصب کرده یا در حالت Standalone است
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;

    if (isStandalone) {
      setIsInstallable(false);
      return;
    }

    // ۲. گوش دادن به رویداد آماده بودن نصب
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);
    };

    // ۳. اگر کاربر نصب کرد، دکمه مخفی شود
    const handleAppInstalled = () => {
      setIsInstallable(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // نمایش پنجره دیالوگ نصب مرورگر
    await deferredPrompt.prompt();

    // بررسی انتخاب کاربر (اختیاری)
    const choiceResult = await deferredPrompt.userChoice;
    if (choiceResult.outcome === "accepted") {
      setIsInstallable(false);
    }
    setDeferredPrompt(null);
  };

  // اگر برنامه قابل نصب نبود یا قبلاً نصب شده بود، هیچی رندر نشود
  if (!isInstallable) {
    return null;
  }

  return (
    <button
      onClick={handleInstallClick}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#5b0f18] px-4 py-2.5 text-sm font-medium text-[#e7d3a7] shadow-lg transition-all duration-300 hover:scale-105 hover:opacity-90 active:scale-95"
      aria-label="Install App"
    >
      <Download size={18} />
      <span>{t("pwa.install") || "نصب اپلیکیشن"}</span>
    </button>
  );
};

export default InstallPwa;
