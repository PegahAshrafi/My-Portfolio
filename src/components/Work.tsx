"use client";

import { useState } from "react";
import ProjectCard from "@/common/ProjectCard";

const projects = [
  {
    id: "project-1",
    image: "/INSTANTMARTPrjctCard.PNG",
    year: "2026",
    title: "Instant Mart",
    description: "An AI-powered Discord bot that.",
    tags: ["React", "TypeScript", "vite", "Tailwind CSS", "React Router"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
  {
    id: "project-2",
    image: "/emsprjctcard.PNG",
    category: "Employee Management System",
    year: "2026",
    title: "Study Timer Bot",
    description:
      "A gamified productivity bot serving 12,000+ users with virtual pet mechanics.",
    tags: [
      "Next.js",
      "TypeScript",
      "Axios",
      "Tailwind CSS",
      "React Hook Form",
      "TanStack Query",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
  {
    id: "project-3",
    image: "/projectcard.webp",
    category: "Quick Resume",
    year: "2025",
    title: "Project Three",
    description: "A short description for the third project.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
  {
    id: "project-4",
    image: "/projectcard.webp",
    category: "UI/UX",
    year: "2025",
    title: "Project Four",
    description: "A short description for the fourth project.",
    tags: ["Figma", "Design", "Prototype"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
  {
    id: "project-5",
    image: "/projectcard.webp",
    category: "Automation",
    year: "2025",
    title: "Project Five",
    description: "A short description for the fifth project.",
    tags: ["Node.js", "API", "Automation"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
];

const Work = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section
      id="project"
      className="section-burgundy w-full py-16 transition-colors duration-300 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        {/* عنوان بخش با رنگ موتد/هایلایت بورگاندی */}
        <div className="mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-[var(--sec-muted)] sm:w-12 opacity-60" />
          <span className="font-serif text-sm uppercase tracking-wider text-[var(--sec-muted)] sm:text-base">
            My Projects
          </span>
        </div>

        {/* گرید پروژه‌ها */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              year={project.year}
              title={project.title}
              description={project.description}
              tags={project.tags}
              liveUrl={project.liveUrl}
              githubUrl={project.githubUrl}
            />
          ))}
        </div>

        {/* دکمه View all projects هماهنگ با تم */}
        {projects.length > 3 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              className="group flex items-center justify-center gap-1.5 rounded-full border border-[var(--sec-border)] bg-[var(--sec-btn-bg)] px-8 py-3.5 text-xs font-semibold text-[var(--sec-btn-text)] shadow-lg transition-all duration-200 whitespace-nowrap hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0.5 active:scale-95 sm:gap-2 sm:text-sm"
            >
              {showAll ? "View less" : "View all projects"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Work;
