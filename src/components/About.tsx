"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import React from "react";

const GitHubCalendarDynamic = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-36 w-full animate-pulse rounded-xl bg-[var(--sec-card)]/40" />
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
      className="section-cream w-full py-16 transition-colors duration-300 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        {/* هدر بخش Experience */}
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-[var(--sec-highlight)] sm:w-12" />
          <span className="font-serif text-sm uppercase tracking-wider text-[var(--sec-highlight)] sm:text-base">
            Experience
          </span>
        </div>

        {/* محتوای متنی و کارت‌ها */}
        <div className="grid gap-6 lg:grid-cols-2 font-serif">
          {/* ستون چپ: کارت بزرگ About Me */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-6 text-[#f9f6f1] shadow-lg transition-transform duration-300 hover:-translate-y-1">
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#f9f6f1]">
              About Me
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-[#ecdec1] sm:text-base">
              <p>
                I&apos;m a Front-End Developer with a background in Electronics
                Engineering and a strong passion for technology,
                problem-solving, and continuous learning.
              </p>
              <p>
                My engineering background has shaped the way I approach
                challenges. It has strengthened my analytical and critical
                thinking skills, taught me to pay attention to detail, and
                helped me develop a structured approach to identifying problems,
                evaluating different solutions, and making thoughtful decisions.
              </p>
              <p>
                I enjoy turning ideas into functional, responsive, and engaging
                web applications. Working with technologies like React, Next.js,
                TypeScript, and Tailwind CSS allows me to combine logical
                thinking with creativity to build intuitive user interfaces and
                meaningful digital experiences.
              </p>
              <p>
                I value clean, maintainable code, continuous improvement, and
                staying curious about emerging technologies. I believe that
                becoming a great developer is an ongoing journey that requires
                curiosity, adaptability, critical thinking, and a genuine
                commitment to learning.
              </p>
            </div>
          </div>

          {/* ستون راست: کارت‌های ویژگی‌های کلیدی */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 text-[#f9f6f1] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sec-highlight)]">
              <h3 className="mb-2 text-lg font-bold text-[#f9f6f1]">
                Problem Solver
              </h3>
              <p className="text-xs leading-5 text-[#ecdec1] sm:text-sm">
                I approach complex challenges with analytical thinking and turn
                them into practical, well-structured solutions.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 text-[#f9f6f1] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sec-highlight)]">
              <h3 className="mb-2 text-lg font-bold text-[#f9f6f1]">
                Clean Code Advocate
              </h3>
              <p className="text-xs leading-5 text-[#ecdec1] sm:text-sm">
                I focus on writing clean, reusable, and maintainable code while
                following modern development practices.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 text-[#f9f6f1] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sec-highlight)]">
              <h3 className="mb-2 text-lg font-bold text-[#f9f6f1]">
                Continuous Learner
              </h3>
              <p className="text-xs leading-5 text-[#ecdec1] sm:text-sm">
                I&apos;m always exploring new technologies, improving my skills,
                and adapting to the evolving world of web development.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 text-[#f9f6f1] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sec-highlight)]">
              <h3 className="mb-2 text-lg font-bold text-[#f9f6f1]">
                User-Focused
              </h3>
              <p className="text-xs leading-5 text-[#ecdec1] sm:text-sm">
                I strive to create intuitive, responsive, and accessible
                interfaces that deliver meaningful user experiences.
              </p>
            </div>
          </div>
        </div>

        {/* بخش تقویم گیت‌هاب */}
        <div className="mt-14 pt-6">
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight text-[var(--sec-highlight)] sm:text-4xl">
            GitHub Contributions
          </h2>
          <div className="w-full overflow-x-auto rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 shadow-lg backdrop-blur sm:p-6">
            <div className="flex min-w-[650px] justify-center sm:min-w-full">
              {mounted ? (
                <GitHubCalendarDynamic
                  username="pegahashrafi"
                  blockSize={12}
                  blockMargin={4}
                  fontSize={13}
                  theme={{
                    light: [
                      "#f2eada",
                      "#e2c689",
                      "#c8d3c1",
                      "#5b0f18",
                      "#3d0a11",
                    ],
                    dark: [
                      "#1f1f1f",
                      "#3f4e3c",
                      "#7b8b6f",
                      "#e2c689",
                      "#f9f6f1",
                    ],
                  }}
                />
              ) : (
                <div className="h-36 w-full animate-pulse rounded-lg bg-[var(--sec-bg)]/30" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
