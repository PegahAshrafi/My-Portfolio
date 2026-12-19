"use client";

import React, { useState } from "react";
import { ExternalLink } from "lucide-react";

type Project = {
  image: string;
  year: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
};

const ProjectCard = ({
  image,
  year,
  title,
  description,
  liveUrl,
  githubUrl,
  tags,
}: Project) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="group relative h-[430px] w-full overflow-hidden rounded-[28px] border border-[var(--sec-border)] bg-[var(--sec-card)] p-2 transition-all duration-300">
      <div className="relative h-full overflow-hidden rounded-[20px] bg-[var(--sec-bg)]">
        {/* تصویر پروژه */}
        <img
          className="absolute inset-0 h-full w-full translate-y-[30%] object-cover transition-transform duration-700 ease-out group-hover:translate-y-0"
          src={image}
          alt={title}
        />

        {/* دکمه‌های بالا: Demo و GitHub */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 -translate-y-2 opacity-60 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full border border-[var(--sec-border)] bg-[var(--sec-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--sec-text)] shadow-md transition-all duration-200 hover:bg-[var(--sec-highlight)] hover:text-[var(--sec-bg)]"
            >
              <ExternalLink size={14} />
              <span>Demo</span>
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full border border-[var(--sec-border)] bg-[var(--sec-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--sec-text)] shadow-md transition-all duration-200 hover:bg-[var(--sec-highlight)] hover:text-[var(--sec-bg)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                <path d="M9 18c-4.51 2-5-2-7-2"></path>
              </svg>
              <span>GitHub</span>
            </a>
          )}
        </div>

        {/* پنل اطلاعات کارت */}
        <div
          onClick={() => setIsOpen((prev) => !prev)}
          style={{
            clipPath: isOpen
              ? "none"
              : "polygon(0% 0%, 54% 0%, 65% 22%, 100% 22%, 100% 100%, 0% 100%)",
          }}
          className={`absolute inset-x-0 bottom-0 z-20 flex cursor-pointer flex-col justify-between rounded-[28px] border-t border-[var(--sec-border)] bg-[var(--sec-card)] p-6 text-[#f9f6f1] shadow-[0_-6px_20px_rgba(0,0,0,0.15)] transition-all duration-300 ${
            isOpen ? "top-0 h-full overflow-y-auto" : "h-[190px]"
          }`}
        >
          <div className="flex h-full flex-col">
            {/* فلش باز و بسته شدن */}
            <div className="flex justify-end text-[var(--sec-border)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </div>

            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-[#e2c689] opacity-80">
                  <span>{year}</span>
                </div>
                <h3 className="mt-1 text-lg font-bold text-[#f9f6f1]">
                  {title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-5 text-[#f2eada] opacity-85 font-serif">
                  {description}
                </p>
              </div>

              {/* تگ‌ها */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tags?.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block rounded-md border border-[var(--sec-border)]/40 bg-[var(--sec-bg)]/20 px-2 py-0.5 text-xs font-medium text-[#f9f6f1] backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
