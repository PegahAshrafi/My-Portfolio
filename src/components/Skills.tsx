import React from "react";
import { Paintbrush, PaintBucket, Settings } from "lucide-react";
import Image from "next/image";
import { Icon } from "@iconify/react";
interface SkillItem {
  name: string;
  icon: string;
}
interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  count: string;
  skills: SkillItem[];
}
const SkillData: SkillCategory[] = [
  {
    title: "Frontend",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-monitor"
        aria-hidden="true"
      >
        <rect width="20" height="14" x="2" y="3" rx="2"></rect>
        <line x1="8" x2="16" y1="21" y2="21"></line>
        <line x1="12" x2="12" y1="17" y2="21"></line>
      </svg>
    ),
    count: "09",
    skills: [
      { name: "React", icon: "/react-original.svg" },
      { name: "Next.js", icon: "/next.js" },
      { name: "CSS", icon: "/css3-original.svg" },
      { name: "Zustand", icon: "/zustand.webp" },
      { name: "TypeScript", icon: "/typescript-original.svg" },
      { name: "JavaScript", icon: "/javascript-original.svg" },
      { name: "HTML", icon: "/html5-original.svg" },
      { name: "React Hook Form", icon: "/reacthookform.svg" },
      { name: "Tailwind CSS", icon: "/tailwind.webp" },
    ],
  },
  {
    title: "UI & Styling",
    icon: <Paintbrush />,
    count: "06",
    skills: [
      { name: "Figma", icon: "/figma-original.svg" },
      { name: "Responsive Design", icon: "/" },
      { name: "Accessibility", icon: "/accessibility-icon.svg" },
      { name: "Material UI", icon: "/icons/typescript.png" },
      { name: "shadcn/ui", icon: "/shadcnui.svg" },
      { name: "Farmer Motion", icon: "/icons/figma.png" },
    ],
  },
  {
    title: "Tool & Workflow",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-wrench"
        aria-hidden="true"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path>
      </svg>
    ),
    count: "05",
    skills: [
      { name: "Git", icon: "/git-original.svg" },
      { name: "GitHub", icon: "/github-svgrepo-com.svg" },
      { name: "Visual Studio Code", icon: "/vscode-original.svg" },
      { name: "Vite", icon: "/icons/typescript.png" },
      { name: "npm", icon: "/npm_icon_130871.svg" },
    ],
  },
];

const Skills = () => {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:px-8 lg:py-16">
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px w-8 sm:w-12 bg-orange-600" />
        <span className="font-serif text-sm uppercase tracking-wider text-orange-600 sm:text-base">
          Skills
        </span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SkillData.map((category) => (
          <section
            key={category.title}
            className="min-w-0 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                {category.icon}
              </div>

              <h3 className="min-w-0 flex-1 truncate font-bold text-gray-800">
                {category.title}
              </h3>

              <span className="shrink-0 font-mono text-sm text-gray-400">
                {category.count}
              </span>
            </div>

            <hr className="mb-4 border-gray-100" />

            <div className="grid grid-cols-1  gap-x-4 gap-y-3 sm:grid-cols-2">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex min-w-0 items-center gap-2.5 "
                >
                  <div className="flex p-2 shrink-0 items-center justify-center rounded-md border border-gray-100 transition-colors duration-200 hover:border-orange-500">
                    <Image
                      src={skill.icon}
                      alt={skill.name}
                      aria-hidden="true"
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0 object-contain"
                    />

                    <span className="truncate text-sm text-gray-700">
                      {skill.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
export default Skills;
