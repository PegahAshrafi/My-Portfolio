"use client";

import { Monitor, Paintbrush, Wrench } from "lucide-react";
import FolderCard, { type SkillCategory } from "@/common/FolderCard";

const skillFolders: SkillCategory[] = [
  {
    title: "Frontend",
    icon: <Monitor />,
    items: [
      {
        name: "React",
        icon: "/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "/next.js",
      },
      {
        name: "CSS",
        icon: "/css3-original.svg",
      },
      {
        name: "Zustand",
        icon: "/zustand.webp",
      },
      {
        name: "TypeScript",
        icon: "/typescript-original.svg",
      },
      {
        name: "JavaScript",
        icon: "/javascript-original.svg",
      },
      {
        name: "HTML",
        icon: "/html5-original.svg",
      },
      {
        name: "React Hook Form",
        icon: "/reacthookform.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "/tailwind.webp",
      },
    ],
  },
  {
    title: "UI & Styling",
    icon: <Paintbrush />,
    items: [
      {
        name: "Figma",
        icon: "/figma-original.svg",
      },
      {
        name: "Responsive Design",
        icon: "/responsive.svg",
      },
      {
        name: "Accessibility",
        icon: "/accessibility-icon.svg",
      },
      {
        name: "Material UI",
        icon: "/material-ui.svg",
      },
      {
        name: "shadcn/ui",
        icon: "/shadcnui.svg",
      },
      {
        name: "Framer Motion",
        icon: "/framer-motion.svg",
      },
    ],
  },
  {
    title: "Tool & Workflow",
    icon: <Wrench />,
    items: [
      {
        name: "Git",
        icon: "/git-original.svg",
      },
      {
        name: "GitHub",
        icon: "/github-svgrepo-com.svg",
      },
      {
        name: "Visual Studio Code",
        icon: "/vscode-original.svg",
      },
      {
        name: "Vite",
        icon: "/vite-original.svg",
      },
      {
        name: "npm",
        icon: "/npm_icon_130871.svg",
      },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:px-8 lg:py-16"
    >
      <div className="mb-10 flex items-center gap-3">
        <span className="h-px w-8 bg-orange-600 sm:w-12" />

        <h2 className="font-serif text-sm uppercase tracking-wider text-orange-600 sm:text-base">
          Skills
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {skillFolders.map((category) => (
          <FolderCard key={category.title} category={category} />
        ))}
      </div>
    </section>
  );
};

export default Skills;
