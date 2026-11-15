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
      { name: "Next.js", icon: "/next.svg" },
      { name: "CSS", icon: "/next.svg" },
      { name: "Zustand", icon: "/icons/zustand.png" },
      { name: "TypeScript", icon: "/icons/figma.png" },
      { name: "JavaScript", icon: "/icons/figma.png" },
      { name: "HTML", icon: "/html5-original" },
      { name: "React Hook Form", icon: "/icons/figma.png" },
      { name: "Tailwind CSS", icon: "/icons/figma.png" },
    ],
  },
  {
    title: "UI & Styling",
    icon: <Paintbrush />,
    count: "06",
    skills: [
      { name: "Figma", icon: "/icons/node.png" },
      { name: "Responsive Design", icon: "/icons/express.png" },
      { name: "Accessibility", icon: "/icons/mongodb.png" },
      { name: "Material UI", icon: "/icons/typescript.png" },
      { name: "shadcn/ui", icon: "/icons/figma.png" },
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
      { name: "Git", icon: "/icons/node.png" },
      { name: "GitHub", icon: "/icons/express.png" },
      { name: "Visual Studio Code", icon: "/icons/mongodb.png" },
      { name: "Vite", icon: "/icons/typescript.png" },
      { name: "npm", icon: "/icons/typescript.png" },
    ],
  },
];

const Skills = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-gray-50 rounded-2xl">
      {SkillData.map((value: SkillCategory, index) => (
        <div
          key={index}
          className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm"
        >
          <div className="flex justify-between items-center mb-6">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">{value.icon}</div>
            <h3 className="font-bold text-gray-800 text-lg">{value.title}</h3>
            <span className="text-gray-400 font-mono">{value.count}</span>
          </div>
          <hr className="mb-6 border-gray-100" />
          <div className="grid grid-cols-2 gap-y-4">
            {value.skills.map((value: SkillItem, indexskill: number) => (
              <div className="flex items-center justify-center gap-3" key={indexskill}>
                <span className="w-6 h-6 flex items-center justify-center">
                  {value.name}
                </span>
                <Image
                  className="text-xs"
                  src={value.icon}
                  alt={value.name}
                  width={20}
                  height={20}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skills;
