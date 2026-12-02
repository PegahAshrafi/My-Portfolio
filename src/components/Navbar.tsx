"use client";
import { Menu, Moon, Sun } from "lucide-react";
import { useState,useEffect } from "react";
import { useLanguage } from "@/provider/LanguageProvider";
import { useTheme } from "next-themes";

interface Nav {
  name: string;
  href: string;
  key: string;
}

const navItems: Nav[] = [
  { name: "Home", key: "nav.Home", href: "#HERO" },
  { name: "about", key: "nav.about", href: "#About" },
  { name: "Projects", key: "nav.Projects", href: "#project" },
  {
    name: "Work Experience",
    key: "nav.Work Experience",
    href: "#Work Experience",
  },
  { name: "skills", key: "nav.skill", href: "#skill" },
  {
    name: "Certifications",
    key: "nav.Certifications",
    href: "#Certifications",
  },
  { name: "contact", key: "nav.contact", href: "#Contact" },
];
const Navbar = () => {
  const { t, setLanguage, language } = useLanguage();
  const [activeItem, setActiveItem] = useState("work");
  const [isOpen, setIsOpen] = useState(false);
   const { theme, setTheme, resolvedTheme } = useTheme();
   const [mounted, setMounted] = useState(false);
    useEffect(() => {
      setMounted(true);
    }, []);

    const isDark = resolvedTheme === "dark";
  return (
    <header className="fixed top-0 flex left-0 z-50 w-full flex-col items-center px-4 pt-6">
      <nav className="flex items-center justify-between gap-6 rounded-full border border-neutral-200/80 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-md transition-all md:gap-10 dark:border-neutral-800 dark:bg-neutral-900/80 ">
        {/* Profile / Brand Info */}
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-sm font-semibold text-neutral-800 shadow-inner dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
            P
          </span>
          <div className="hidden flex-col sm:flex ">
            <span className="text-xs font-bold tracking-tight text-neutral-900">
              {t("nav.name")}
            </span>
            <span className="text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
              Fronted DEVELOPER
            </span>
          </div>
        </div>
        {/* NavItems */}
        <div className="hidden items-center gap-2 md:flex lg:gap-3">
          {navItems.map((item) => {
            const isActive = activeItem === item.name;
            return (
              <a
                href={item.href}
                key={item.name}
                onClick={() => setActiveItem(item.name)}
                className={`relative inline-flex group text-xs font-medium transition-colors py-2 duration-200 rounded-full border border-neutral-200 bg-neutral-50 p-2 text-neutral-800 shadow-inner sm:text-sm whitespace-nowrap ${
                  isActive
                    ? "text-neutral-900 font-semibold"
                    : "text-neutral-500 hover:text-neutral-900   "
                }`}
              >
                {t(item.key)}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-orange-500 origin-left transition-transform duration-300 ease-out ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </div>
        {/* theme & lang */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle Theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200/80 bg-neutral-50/50 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-300 dark:hover:bg-neutral-700"
          >
            {mounted ? (
              isDark ? (
                <Sun size={15} />
              ) : (
                <Moon size={15} />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>
          {/* lang */}
          <select
            className="flex h-9 items-center gap-1 rounded-full border border-neutral-200/80 bg-neutral-50/50 px-2.5 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
            name="language"
            id="language"
            onChange={(event) => setLanguage(event.target.value as "fa" | "en")}
          >
            <option value="en">English</option>
            <option value="fa">فارسی</option>
          </select>
          <a
            href="https://github.com/pegahashrafi081-cyber"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg  px-4 py-2 text-xs sm:text-sm font-medium text-neutral-500 transition-colors duration-200 hover:text-orange-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-github"
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
              <path d="M9 18c-4.51 2-5-2-7-2"></path>
            </svg>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200/80 bg-neutral-50/50 text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 md:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>
      {isOpen && (
        <div className="mt-2 flex w-full max-w-sm flex-col gap-1 rounded-2xl border border-neutral-200/80 bg-white/95 p-3 shadow-xl backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/95 md:hidden">
          {navItems.map((item) => (
            <a key={item.key} href={item.href}>
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
