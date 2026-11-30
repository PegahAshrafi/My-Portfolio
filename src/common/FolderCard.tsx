"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Minus } from "lucide-react";

export interface SkillItem {
  name: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  items: SkillItem[];
}

interface FolderCardProps {
  category: SkillCategory;
}

// چیدمان آیکون‌ها روی قوس طبیعی در فرورفتگی سمت راست (طبق رفرنس image-12)
const iconPositions = [
  { x: -50, y: -26, rotate: -8 },
  { x: -8, y: -34, rotate: -2 },
  { x: 34, y: -30, rotate: 6 },
  { x: 74, y: -16, rotate: 14 },
  { x: 110, y: 6, rotate: 22 },
];

export const FolderCard = ({ category }: FolderCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  // تعداد آیکون‌های پیش‌نمایش متناسب با فضای خالی
  const visibleItems = category?.items?.slice(0, 5) || [];

  return (
    <div
      onClick={() => setIsOpen(!isOpen)}
      className={`group relative w-full cursor-pointer select-none transition-all duration-300 ${
        isOpen ? "h-[390px]" : "h-60"
      }`}
    >
      {/* 1. لایه پشت پوشه (Folder Back) */}
      <div className="absolute inset-0 z-0 rounded-[28px] bg-[#dfd4c3] shadow-inner" />

      {/* 2. لایه آیکون‌ها که پشت برش جلو قرار دارند */}
      <div className="pointer-events-none absolute inset-x-0 top-10 z-10 h-32 overflow-visible">
        {visibleItems.map((item, index) => {
          const position = iconPositions[index % iconPositions.length];

          return (
            <div
              key={item.name}
              title={item.name}
              style={{
                left: `calc(50% + ${position.x}px)`,
                top: `${position.y}px`,
                transform: `translateX(-50%) rotate(${position.rotate}deg)`,
              }}
              className="absolute flex h-14 w-14 items-center justify-center rounded-2xl border border-stone-200/80 bg-white shadow-md transition-all duration-300 ease-out group-hover:-translate-y-3.5 group-hover:rotate-0"
            >
              <div className="relative h-8 w-8">
                <Image
                  src={item.icon}
                  alt={item.name}
                  fill
                  sizes="32px"
                  className="object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/*(Folder Front with Cutout) */}
      <div
        style={{
          clipPath: isOpen
            ? "none"
            : "polygon(0% 0%, 54% 0%, 65% 22%, 100% 22%, 100% 100%, 0% 100%)",
        }}
        className={`absolute inset-x-0 bottom-0 z-20 flex flex-col justify-between rounded-[28px] bg-[#f5ede2] p-6 shadow-[0_-6px_20px_rgba(0,0,0,0.04)] transition-all duration-300 ${
          isOpen ? "top-0 h-full overflow-y-auto" : "h-[190px]"
        }`}
      >
        {/* ردیف بالا: آیکون دسته‌بندی و عنوان */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-600">
              {category.icon}
            </span>
            <span className="text-lg font-bold tracking-tight text-stone-800">
              {category.title}
            </span>
          </div>
        </div>

        {/* توضیحات وسطی در صورت باز بودن یا متنی کوتاه */}
        {isOpen && (
          <div className="my-3 grid grid-cols-2 gap-2 border-t border-stone-300/40 pt-4">
            {category.items.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-2.5 rounded-xl bg-white/70 px-3 py-2 shadow-xs"
              >
                <div className="relative h-5 w-5 shrink-0">
                  <Image
                    src={item.icon}
                    alt={item.name}
                    fill
                    sizes="20px"
                    className="object-contain"
                  />
                </div>
                <span className="truncate text-xs font-medium text-stone-700">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* ردیف پایین: شمارنده و دکمه Open/Close */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-mono text-xs font-semibold text-stone-500">
            01 · {String(category.items.length).padStart(2, "0")} items
          </span>

          <span className="flex items-center gap-1.5 rounded-full border border-stone-300/60 bg-stone-100/80 px-3.5 py-1 text-xs font-medium text-stone-700 shadow-2xs transition-colors group-hover:border-stone-400 group-hover:bg-white">
            <span>{isOpen ? "Close" : "Open"}</span>
            {isOpen ? <Minus size={13} /> : <Plus size={13} />}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FolderCard;
