"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import React from "react";

const GitHubCalendarDynamic = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-32 w-full animate-pulse rounded-lg bg-gray-200/50" />
    ),
  },
);
const About = () => {
  
   const [mounted, setMounted] = useState(false);

   useEffect(() => {
     setMounted(true);
   }, []);

  return (
    <div id="About" className="p-8">
      <div className="flex items-center gap-3 pb-3 ">
        <span className="h-px w-10 bg-orange-600 "></span>
        <span className="font-serif">About</span>
      </div>
      <div>
        <div className="flex justify-between">
          <span className=" font-serif font-bold text-6xl text-orange-600 text-">
            Pegah Ashrafi
          </span>
          <span>
            Frontend developer passionate about building scalable web
            applications with a focus on polished UI/UX. I turn complex designs
            into fast, interactive, and accessible experiences using React,
            Next.js and TypeScript — where every pixel and every millisecond
            counts.
          </span>
        </div>
      </div>
      <span>Frontend Developer</span>
      <div>
        <h2>GitHub</h2>
        <div>
          {mounted ? (
            <GitHubCalendarDynamic username="pegahashrafi081-cyber" />
          ) : (
            <div className="h-32 w-full animate-pulse rounded-lg bg-gray-200/50" />
          )}
        </div>
      </div>
    </div>
  );
};

export default About;
