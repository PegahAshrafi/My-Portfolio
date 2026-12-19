"use client";
import React, { useState } from "react";
import { ArrowUpRight, Calendar, Download } from "lucide-react";
import Image from "next/image";
import CallModalForm from "@/common/CallModalForm";

const Hero = () => {
  const [formIsOpen, setFormIsOpen] = useState(false);
  return (
    <section
      className="section-cream relative min-h-screen overflow-hidden transition-colors duration-300"
      id="HERO"
    >
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-[4px] h-[420px] rounded-full border	border-[var(--sec-border)]" />
      <div className="pointer-events-none absolute -bottom-10 left-10 w-[220px] h-[220px] rounded-full border	border-[var(--sec-border)]" />

      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-20 lg:grid-cols-2 lg:pt-28">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="relative flex size-3 items-center justify-center">
              {/* هاله پشت */}
              <span className="absolute inline-flex size-3 animate-[pulse_0.8s_cubic-bezier(0.4,0,0.6,1)_infinite] rounded-full bg-emerald-400/40" />
              {/* نقطه مرکزی */}
              <span className="inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-mono uppercase tracking-wider opacity-80">
              Available for work
            </span>
          </div>

          <h1 className="mt-6 leading-[1.05] tracking-tight">
            <span className="block font-serif text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              Frontend
            </span>
            <span className="ml-5 block font-serif text-5xl font-bold leading-tight text-(--highlight) sm:text-6xl lg:text-7xl">
              Developer
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed opacity-85 md:text-lg font-serif">
            I specialize in building modern, responsive, and interactive web
            applications using React, Next.js, and TypeScript. With an
            engineering background and a passion for technology, I turn ideas
            into functional and engaging digital experiences.
          </p>

          <div className="mt-5 flex items-center gap-2 sm:gap-3">
            {/* دکمه اول: Book a call */}
            <button
              type="button"
              onClick={() => setFormIsOpen(true)}
              className="group flex flex-1 items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[var(--sec-text)] px-3 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-semibold text-[var(--sec-bg)] shadow-lg border-b-2 border-[var(--sec-bg)] transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0.5 active:scale-95 whitespace-nowrap"
            >
              <span>Book a call</span>
              <Calendar className="size-3.5 sm:size-4 shrink-0 transition-transform group-hover:scale-110" />
            </button>

            {/* مدال فرم */}
            <CallModalForm
              isOpen={formIsOpen}
              onClose={() => setFormIsOpen(false)}
            />

            {/* دکمه دوم: View Projects */}
            <a
              href="#projects"
              className="flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-full border border-(--border-color) bg-(--card-bg) px-4 py-3 text-medium font-bold font-serif  shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sec-text)] hover:text-[var(--sec-bg)] 
               active:translate-y-0.5 active:scale-95 whitespace-nowrap"
            >
              <span>Projects</span>
              <ArrowUpRight className="size-3.5 sm:size-4 shrink-0 " />
            </a>

            {/* دکمه سوم: Download CV */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-full border  bg-(--card-bg) px-4 py-3 text-medium font-bold font-serif  shadow-md transition-all duration-200 hover:-translate-y-0.5  hover:bg-[var(--sec-text)] hover:text-[var(--sec-bg)] active:translate-y-0.5 active:scale-95 whitespace-nowrap"
            >
              <span>CV</span>
              <Download className="size-3.5 sm:size-4 shrink-0" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 opacity-75">
            <span className="font-semibold text-[10px] tracking-[0.25em] uppercase">
              Trusted by
            </span>
            <span className="h-px w-10 bg-[#3f4e3c] opacity-60" />

            <div className="flex items-center gap-4 animate-bounce">
              <img
                src="/react-original.svg"
                alt="React Icon"
                className="h-[26px] w-[26px] transition-transform duration-200 hover:scale-125"
              />
              <img
                src="/javascript-original.svg"
                alt="JS Icon"
                className="h-[26px] w-[26px] hover:scale-125 hover:grayscale-0"
              />
              <img
                src="/typescript-original.svg"
                alt="TS Icon"
                className="h-[26px] w-[26px] hover:scale-125 "
              />
              <img
                src="/nodejs-original.svg"
                alt="NodeJS Icon"
                className="h-[26px] w-[26px] hover:scale-125 "
              />
            </div>
          </div>
        </div>

        {/* --- right section --- */}
        <div className="relative w-full min-h-[620px] lg:min-h-[720px]">
          {/* اسم بزرگ پشت عکس */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-max -translate-x-[42%] -translate-y-1/2 whitespace-nowrap font-serif font-bold leading-[0.82] tracking-tight text-[var(--sec-highlight)]"
          >
            <span className="block pr-49 text-[clamp(6rem,12vw,10rem)]">
              Pegah
            </span>
            <span className="block text-[clamp(6rem,12vw,10rem)] pl-7">
              Ashrafi
            </span>
          </div>

          {/* کانتینر عکس به همراه آیکن‌های متصل به آن */}
          <div className="absolute left-1/2 top-1/2 z-20 w-[min(340px,72vw)] -translate-x-1/2 -translate-y-1/2">
            {/* فریم عکس */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-[3rem] border-[6px] border-[var(--sec-card)] shadow-xl opacity-80">
              <Image
                src="/herogirl.jpg"
                alt="Pegah Ashrafi"
                fill
                priority
                sizes="(max-width: 1024px) 72vw, 340px"
                className="object-cover"
              />
            </div>

            <div className="absolute -left-8 top-8 z-30 grid size-12 place-items-center rounded-2xl border  bg-[var(--sec-card)]/40 (--sec-card)]/40  shadow-lg animate-float">
              <div className="text-[var(--sec-highlight)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m18 16 4-4-4-4"></path>
                  <path d="m6 8-4 4 4 4"></path>
                  <path d="m14.5 4-5 16"></path>
                </svg>
              </div>
            </div>

            {/* آیکن راکت - متصل به لبه پایین-راست عکس */}
            <div className="absolute -right-5 bottom-12 z-30 grid size-12 place-items-center rounded-2xl border  bg-[var(--sec-card)]/40 shadow-lg animate-float">
              <div className="text-[var(--sec-highlight)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
                  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
