"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import React from "react";

const GitHubCalendarDynamic = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-36 w-full animate-pulse rounded-xl bg-gray-200/60 dark:bg-zinc-800/60" />
    ),
  },
);
const About = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="About"
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:px-8 lg:py-16"
    >
      {/* برچسب بالای بخش */}
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px w-8 sm:w-12 bg-orange-600" />
        <span className="font-serif text-sm uppercase tracking-wider text-orange-600 sm:text-base">
          About
        </span>
      </div>
      <div>
        <div className="flex flex-col justify-between  gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-12 font-serif">
          <div className="flex-1">
            <h1 className="font-serif text-4xl font-bold leading-tight text-orange-600 sm:text-5xl lg:text-6xl">
              Pegah Ashrafi
            </h1>
            <p className="mt-2 text-lg font-medium text-zinc-600 dark:text-zinc-400 sm:text-xl">
              Frontend Developer
            </p>
          </div>
          <div className="flex-1 max-w-xl">
            <p className="leading-relaxed font-bold text-3xl text-zinc-700 dark:text-zinc-300 sm:text-4xl sm:leading-loose">
              Frontend developer passionate about building scalable web
              applications with a focus on polished UI/UX. I turn complex
              designs into fast, interactive, and accessible experiences using
              React, Next.js, and TypeScript — where every pixel and every
              millisecond counts.
            </p>
          </div>
        </div>
        {/* ...................... */}
        <div>
          <span className="font-serif text-4xl font-bold leading-tight text-orange-600 sm:text-5xl lg:text-6xl">GitHub</span>
        <div className="w-full overflow-x-auto rounded-xl border border-zinc-200/80 bg-zinc-50/50 p-4 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6">
          <div className="min-w-650px sm:min-w-full">
            {mounted ? (
              <GitHubCalendarDynamic
                username="pegahashrafi081-cyber"
                blockSize={12}
                blockMargin={4}
                fontSize={13}
              />
            ) : (
              <div className="h-36 w-full animate-pulse rounded-lg bg-gray-200/60 dark:bg-zinc-800/60" />
            )}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
