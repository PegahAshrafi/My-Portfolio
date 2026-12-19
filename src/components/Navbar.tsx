"use client";
import React, { useState } from "react";
import { Menu } from "lucide-react";
import { useLanguage } from "@/provider/LanguageProvider";
import ThemeToggle from "@/common/ThemeToggle";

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
  const [activeItem, setActiveItem] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 flex w-full flex-col items-center px-4 pt-6">
      <nav className="w- Navbar flex items-center justify-between gap-6 rounded-full border border-[var(--nav-border-card)] bg-[var(--nav-bg)]/85 px-4 py-2.5 shadow-md backdrop-blur-md transition-colors duration-300 md:gap-10">
        {/* Profile / Brand Info */}
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--nav-border-card)] bg-[var(--nav-active-bg)] text-[var(--nav-active-text)] text-xl font-serif font-bold  shadow-inner">
            P
          </span>

          <div className="hidden flex-col sm:flex">
            <span className="text-xs font-bold tracking-tight text-[var(--nav-text)]">
              {t("nav.name")}
            </span>
            <span className="text-[10px] font-medium tracking-wider opacity-75 text-[var(--nav-text)] uppercase">
              Frontend Developer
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
                className={`relative group inline-flex items-center font-bold transition-all duration-300 py-2 px-3 rounded-full border shadow-inner sm:text-sm whitespace-nowrap ${
                  isActive
                    ? "bg-[var(--nav-active-bg)] text-[var(--nav-active-text)] border-transparent font-semibold shadow-md"
                    : "bg-[var(--nav-card)] text-[var(--nav-text)] border-[var(--nav-border-card)]  hover:opacity-90"
                }`}
              >
                {t(item.key)}

                {/* خط زیرین هاور به رنگ زرشکی */}
                <span
                  className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-[var(--nav-hover-line)] origin-center transition-transform duration-300 ease-out ${
                    isActive
                      ? "scale-x-100 opacity-100"
                      : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* theme & lang & controls */}
        <div className="flex items-center gap-2 ">
          <ThemeToggle />

          {/* انتخاب زبان */}
          <select
            className="flex h-9 items-center rounded-full border border-[var(--nav-border-card)] font-bold  px-2.5 py- text-xs sm:text-sm bg-[var(--nav-active-bg)] text-[var(--nav-active-text)]  transition-colors cursor-pointer focus:outline-none"
            name="language"
            id="language"
            value={language}
            onChange={(event) => setLanguage(event.target.value as "fa" | "en")}
          >
            <option value="en">English</option>
            <option value="fa">فارسی</option>
          </select>

          {/* GitHub link */}
          <a
            href="https://github.com/pegahashrafi081-cyber"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="rounded-full p-2 bg-[var(--nav-active-bg)] text-[var(--nav-active-text)] transition-colors duration-200 hover:opacity-75"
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

          {/* منوی همبرگری موبایل */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--nav-border-card)] bg-[var(--nav-card)] text-[var(--nav-text)] transition-colors md:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* منوی بازشونده موبایل */}
      {isOpen && (
        <div className="Navbar mt-2 flex w-full max-w-sm flex-col gap-1 rounded-2xl border border-[var(--nav-border-card)] bg-[var(--nav-bg)]/95 p-3 shadow-xl backdrop-blur-md md:hidden">
          {navItems.map((item) => {
            const isActive = activeItem === item.name;
            return (
              <a
                key={item.key}
                href={item.href}
                onClick={() => {
                  setActiveItem(item.name);
                  setIsOpen(false);
                }}
                className={`rounded-lg px-4 py-2.5 text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-[var(--nav-active-bg)] text-[var(--nav-active-text)] font-semibold"
                    : "text-[var(--nav-text)] hover:bg-[var(--nav-card)]"
                }`}
              >
                {t(item.key)}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Navbar;
