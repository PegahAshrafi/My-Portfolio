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

const getIconPosition = (index: number, total: number) => {
  // اگر تعداد آیتم‌ها زیاد بود (بالای ۶ تا مثل دسته فرانت‌اند)، فواصل فشرده‌تر می‌شوند
  // تا عرض کل چیدمان از کادر کارت بیرون نزند
  const stepX = total > 6 ? 26 : 38;

  // پیدا کردن نقطه وسط بر اساس تعداد آیتم‌ها
  const centerIndex = (total - 1) / 2;
  const offset = index - centerIndex;

  // محاسبه X متقارن حول محور 0 (مرکز)
  const x = offset * stepX;

  // زاویه چرخش متقارن (برای تعداد بیشتر، ملایم‌تر می‌چرخد)
  const rotate = offset * (total > 6 ? 2.2 : 3);

  // فرمول سهمی برای انحنای نرم قوسی (وسط بالاتر، لبه‌ها کمی پایین‌تر)
  const y = Math.pow(offset, 2) * (total > 6 ? 1.1 : 1.5) - 15;

  return { x, y, rotate };
};

export const FolderCard = ({ category }: FolderCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const visibleItems = category?.items?.slice(0, 10) || [];

  return (
    <div
      onClick={() => setIsOpen(!isOpen)}
      className={`group relative w-full cursor-pointer select-none transition-all duration-300 ${
        isOpen ? "h-100" : "h-60"
      }`}
    >
      {/* کارت پشت پوشه */}
      <div className="absolute inset-0 z-0 rounded-[28px] border border-[var(--sec-border)] bg-[var(--sec-muted)] shadow-inner transition-colors duration-300" />

      {/* بخش آیکون‌ها */}
      <div className="pointer-events-none absolute inset-x-0 top-10 z-10 h-50 overflow-visible">
        {visibleItems.map((item, index) => {
          const position = getIconPosition(index, visibleItems.length);

          return (
            <div
              key={item.name}
              title={item.name}
              style={{
                left: `calc(50% + ${position.x}px)`,
                top: `${position.y}px`,
                transform: `translateX(-50%) rotate(${position.rotate}deg)`,
                zIndex: index + 1, // لایه‌بندی مرتب آیکون‌ها روی یکدیگر
              }}
              className="absolute flex h-12 w-12 sm:h-14 sm:w-14 -translate-y-3 items-center justify-center rounded-2xl border border-[var(--sec-border)]/50 bg-[var(--sec-muted)]/40 shadow-md backdrop-blur-[2px] transition-all duration-300 ease-out animate-float md:animate-none group-hover:-translate-y-10 group-hover:rotate-0"
            >
              <div className="relative h-6 w-6 sm:h-8 sm:w-8">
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

      {/* بخش جلوی پوشه (زبانه دار با clipPath) */}
      <div
        style={{
          clipPath: isOpen
            ? "none"
            : "polygon(0% 0%, 54% 0%, 65% 22%, 100% 22%, 100% 100%, 0% 100%)",
        }}
        className={`absolute inset-x-0 bottom-0 z-20 flex flex-col justify-between rounded-[28px] border border-[var(--sec-border)]/70 bg-[var(--sec-card)] p-6 shadow-[0_-6px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ${
          isOpen ? "top-0 h-full overflow-y-auto" : "h-[190px]"
        }`}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--sec-border)]/40 bg-[var(--sec-highlight)]/10 text-[var(--sec-muted)]">
              {category.icon}
            </span>
            <span className="text-lg font-bold tracking-tight text-[var(--sec-muted)]">
              {category.title}
            </span>
          </div>
        </div>

        {isOpen && (
          <div className="my-3 grid grid-cols-2 gap-2 border-t border-[var(--sec-border)]/30 pt-4">
            {category.items.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--sec-border)]/30 bg-[var(--sec-bg)]/30 px-3 py-2 shadow-xs transition-colors hover:bg-[var(--sec-bg)]/60"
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
                <span className="truncate text-xs font-medium text-[var(--sec-text)]">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-4 text-[var(--sec-muted)]">
          <span className="font-mono text-xs font-semibold">
            01 · {String(category.items.length).padStart(2, "0")} items
          </span>

          <span className="flex items-center gap-1.5 rounded-full border border-[var(--sec-border)] bg-[var(--sec-bg)]/50 px-3.5 py-1 text-xs font-medium text-[var(--sec-text)] shadow-xs transition-all duration-200 group-hover:bg-[var(--sec-highlight)] group-hover:text-[var(--sec-btn-text)]">
            <span>{isOpen ? "Close" : "Open"}</span>
            {isOpen ? <Minus size={13} /> : <Plus size={13} />}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FolderCard;
