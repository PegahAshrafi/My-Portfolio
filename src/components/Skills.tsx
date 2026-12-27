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
        icon: "/icons/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "/icons/next.svg",
      },
      {
        name: "CSS",
        icon: "/icons/css3-original.svg",
      },
      {
        name: "Zustand",
        icon: "/icons/zustand.webp",
      },
      {
        name: "TypeScript",
        icon: "/icons/typescript-original.svg",
      },
      {
        name: "JavaScript",
        icon: "/icons/javascript-original.svg",
      },
      {
        name: "HTML",
        icon: "/icons/html5-original.svg",
      },
      {
        name: "React Hook Form",
        icon: "/icons/reacthookform.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "/icons/tailwind.webp",
      },
      {
        name: "PWA",
        icon: "/icons/PWA.jpg",
      },
    ],
  },
  {
    title: "UI & Styling",
    icon: <Paintbrush />,
    items: [
      {
        name: "Figma",
        icon: "/icons/figma-original.svg",
      },
      {
        name: "Material UI",
        icon: "/icons/mui.png",
      },
      {
        name: "Responsive Design",
        icon: "/icons/responsive.icon.png",
      },
      {
        name: "Accessibility",
        icon: "/icons/accessibility-icon.svg",
      },
      {
        name: "shadcn/ui",
        icon: "/icons/shadcnui.svg",
      },

      // {
      //   name: "Framer Motion",
      //   icon: "/icons/framer-motion.svg",
      // },
    ],
  },
  {
    title: "Tool & Workflow",
    icon: <Wrench />,
    items: [
      {
        name: "Git",
        icon: "/icons/git-original.svg",
      },
      {
        name: "GitHub",
        icon: "/icons/github-svgrepo-com.svg",
      },
      {
        name: "Visual Studio Code",
        icon: "/icons/vscode-original.svg",
      },
      {
        name: "Vite",
        icon: "/icons/vite.svg",
      },
      {
        name: "npm",
        icon: "/icons/npm_icon_130871.svg",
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
