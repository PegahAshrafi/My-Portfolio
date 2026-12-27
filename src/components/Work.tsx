"use client";

import { useState } from "react";
import ProjectCard from "@/common/ProjectCard";
import { useLanguage } from "@/provider/LanguageProvider";

interface ProjectItem {
  id: string;
  image: string;
  year: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

const projectsData: ProjectItem[] = [
  {
    id: "project-1",
    image: "/certificate&prjct/INSTANTMARTPrjctCard.PNG",
    year: "2026",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
  {
    id: "project-2",
    image: "/certificate&prjct/emsprjctcard.PNG",
    year: "2026",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Hook Form",
      "TanStack Query",
      "Cloudflare D1",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
  {
    id: "project-3",
    image: "/certificate&prjct/projectcard.webp",
    year: "2025",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
  {
    id: "project-4",
    image: "/certificate&prjct/projectcard.webp",
    year: "2025",
    tags: ["Figma", "Design", "Prototype"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
  {
    id: "project-5",
    image: "/certificate&prjct/projectcard.webp",
    year: "2025",
    tags: ["Node.js", "API", "Automation"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/PegahAshrafi/Instatnt-Mart",
  },
];

export const Work = () => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projectsData : projectsData.slice(0, 3);

  return (
    <section
      id="project"
      className="section-burgundy w-full py-16 transition-colors duration-300 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="mb-10 flex items-center gap-3">
          <span className="h-px w-8 sm:w-12 bg-[var(--sec-muted)] opacity-60" />
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl text-[var(--sec-muted)]">
            {t("work.projects.sectionTitle")}
          </h2>
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              year={project.year}
              title={t(`work.projects.items.${project.id}.title`)}
              description={t(`work.projects.items.${project.id}.description`)}
              tags={project.tags}
              liveUrl={project.liveUrl}
              githubUrl={project.githubUrl}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="https://github.com/PegahAshrafi"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2.5 rounded-full border border-[var(--sec-border)] bg-[var(--sec-btn-bg)] px-8 py-3.5 font-bold text-[var(--sec-btn-text)] shadow-lg transition-all duration-200 whitespace-nowrap hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0.5 active:scale-95 text-base sm:text-lg"
          >
           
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
              className="transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
              <path d="M9 18c-4.51 2-5-2-7-2"></path>
            </svg>

            <span>{t("work.projects.viewGithub")}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Work;
