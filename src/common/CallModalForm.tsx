"use client";

import React, { useState } from "react";
import { X, Phone, Copy, Check, Send, ArrowUpRight } from "lucide-react";

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookCallModal = ({ isOpen, onClose }: BookCallModalProps) => {
  const [copied, setCopied] = useState(false);
  const [showPhoneActions, setShowPhoneActions] = useState(false);

  // شماره و لینک‌ها
  const phoneNumber = "+989197178203";
  const telegramUrl = "https://t.me/@Peg1373";
  const whatsappUrl = "https://wa.me/989197178203";

  if (!isOpen) return null;

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      {/* Container اصلی مدال */}
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        {/* دکمه بستن */}
        <button
          type="button"
           onClick={onClose}
          className="absolute top-5 right-5 z-10 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
        >
          <X className="w-5 h-5 text-zinc-500" />
        </button>

        {/* عنوان */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Let’s connect
          </h3>
          <p className="text-sm text-zinc-500 mt-1">
            Choose your preferred way to reach out or drop a message.
          </p>
        </div>
        {/* کانال‌های ارتباط سریع */}
        <div className="flex flex-col gap-3">
          {/* ۱. آیتم شماره تلفن (همراه با Call و Copy) */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 gap-3">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-500">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-zinc-500 font-medium">
                  Direct Call
                </span>
                <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  {phoneNumber}
                </span>
              </div>
            </div>

            {/* دو دکمه Call و Copy */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {/* دکمه کپی شماره */}
              <button
                type="button"
                onClick={handleCopyPhone}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700/50 text-zinc-700 dark:text-zinc-300 transition"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-500" />
                    <span className="text-green-500">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              {/* دکمه تماس مستقیم */}
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl bg-orange-500 hover:bg-orange-600 text-white transition shadow-sm"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
            </div>
          </div>

          {/* ۲. آیتم تلگرام و ۳. آیتم واتساپ در یک گرید دو ستونه */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* تلگرام */}
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 hover:border-sky-500/50 transition group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-500 group-hover:scale-105 transition-transform">
                  {/* یا از آیکون SVG اختصاصی تلگرام یا MessageCircle استفاده کن */}
                  <Send className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs text-zinc-500 font-medium">
                    Telegram
                  </span>
                  <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    Chat directly
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-sky-500 transition-colors" />
            </a>

            {/* واتساپ */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 hover:border-emerald-500/50 transition group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs text-zinc-500 font-medium">
                    WhatsApp
                  </span>
                  <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    Chat directly
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-emerald-500 transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCallModal;
