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
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px w-8 sm:w-12 bg-orange-600" />
        <span className="font-serif text-sm uppercase tracking-wider text-orange-600 sm:text-base">
          Experience
        </span>
      </div>
      <div>
        <div className="flex flex-col justify-between  gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-12 font-serif"></div>
        <div className="grid lg:grid-cols-2 gap-2 text-zinc-600 dark:text-zinc-300 font-serif">
          <div className="border rounded-2xl p-2 mb-2 border-zinc-200  margin-block: 80px mx-auto bg-orange-100 shadow-[5px_5px_15px_5px_rgba(0,0,0,0.5)] ">
            <h1 className="mb-2 font-bold text-xl">About Me</h1>
            <p className="mb-2 text-base">
              I'm a Front-End Developer with a background in Electronics
              Engineering and a strong passion for technology, problem-solving,
              and continuous learning.
            </p>
            <p className="mb-2">
              My engineering background has shaped the way I approach
              challenges. It has strengthened my analytical and critical
              thinking skills, taught me to pay attention to detail, and helped
              me develop a structured approach to identifying problems,
              evaluating different solutions, and making thoughtful decisions.
            </p>
            <p className="mb-2">
              I enjoy turning ideas into functional, responsive, and engaging
              web applications. Working with technologies like React, Next.js,
              TypeScript, and Tailwind CSS allows me to combine logical thinking
              with creativity to build intuitive user interfaces and meaningful
              digital experiences.
            </p>
            <p className="mb-2">
              I value clean, maintainable code, continuous improvement, and
              staying curious about emerging technologies. I believe that
              becoming a great developer is an ongoing journey that requires
              curiosity, adaptability, critical thinking, and a genuine
              commitment to learning.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 ">
            <div className="border rounded-2xl p-2 mb-2 border-zinc-200  margin-block: 80px mx-auto bg-orange-100 shadow-[5px_5px_15px_5px_rgba(0,0,0,0.5)]">
              <p className="text-xl font-bold">Problem Solver</p>
              <p>
                I approach complex challenges with analytical thinking and turn
                them into practical, well-structured solutions.
              </p>
            </div>
            <div className="border rounded-2xl p-2 mb-2 border-zinc-200  margin-block: 80px mx-auto bg-orange-100 shadow-[5px_5px_15px_5px_rgba(0,0,0,0.5)]">
              <p className="text-xl font-bold">Clean Code Advocate</p>
              <p>
                I focus on writing clean, reusable, and maintainable code while
                following modern development practices.
              </p>
            </div>
            <div className="border rounded-2xl p-2 mb-2 border-zinc-200  margin-block: 80px mx-auto bg-orange-100 shadow-[5px_5px_15px_5px_rgba(0,0,0,0.5)]">
              <p className="text-xl font-bold">Continuous Learner</p>
              <p>
                I'm always exploring new technologies, improving my skills, and
                adapting to the evolving world of web development.
              </p>
            </div>
            <div className="border justify-center  rounded-2xl p-2 mb-2 border-zinc-200  margin-block: 80px mx-auto bg-orange-100 shadow-[5px_5px_15px_5px_rgba(0,0,0,0.5)] ">
              <p className="text-xl font-bold">User-Focused</p>
              <p>
                I strive to create intuitive, responsive, and accessible
                interfaces that deliver meaningful user experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* ...................... */}
      <div className="pt-8">
        <span className="font-serif text-4xl font-bold leading-tight text-orange-600 sm:text-5xl lg:text-6xl ">
          GitHub
        </span>
        <div className="w-full overflow-x-auto rounded-xl border border-zinc-200/80 bg-zinc-50/50 p-4 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6">
          <div className="min-w-650px sm:min-w-full">
            {mounted ? (
              <GitHubCalendarDynamic
                username="pegahashrafi"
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
    </section>
  );
};
export default About;
