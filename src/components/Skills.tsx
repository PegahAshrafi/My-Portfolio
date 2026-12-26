"use client";
import { Monitor, Paintbrush, Wrench } from "lucide-react";
import FolderCard, { type SkillCategory } from "@/common/FolderCard";
import { useLanguage } from "@/provider/LanguageProvider";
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
        icon: "/next.svg",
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
      // {
      //   name: "Responsive Design",
      //   icon: "/responsive.svg",
      // },
      {
        name: "Accessibility",
        icon: "/accessibility-icon.svg",
      },
      // {
      //   name: "Material UI",
      //   icon: "/material-ui.svg",
      // },
      {
        name: "shadcn/ui",
        icon: "/shadcnui.svg",
      },
      // {
      //   name: "Framer Motion",
      //   icon: "/framer-motion.svg",
      // },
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
        icon: "/vite.svg",
      },
      {
        name: "npm",
        icon: "/npm_icon_130871.svg",
      },
    ],
  },
];

const Skills = () => {
  const { t } = useLanguage();
  return (
    <section
      id="skill"
      className="section-burgundy w-full py-16 transition-colors duration-300 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-8 sm:w-12 bg-[var(--sec-muted)] opacity-60" />
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight sm:text-4x text-[var(--sec-muted)]">
           {t("skills.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3 ">
          {skillFolders.map((category) => (
            <FolderCard key={category.title} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
