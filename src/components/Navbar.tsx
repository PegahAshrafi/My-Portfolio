"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/provider/LanguageProvider";
import ThemeToggle from "@/common/ThemeToggle";

interface Nav {
  name: string;
  href: string;
  key: string;
}

const navItems: Nav[] = [
  { name: "Home", key: "nav.home", href: "#HERO" },
  { name: "about", key: "nav.about", href: "#About" },
  { name: "Projects", key: "nav.projects", href: "#project" },
  {
    name: "Work Experience",
    key: "nav.workExperience",
    href: "#Work Experience",
  },
  { name: "skills", key: "nav.skills", href: "#skill" },
  {
    name: "Certifications",
    key: "nav.certifications",
    href: "#Certifications",
  },
  { name: "contact", key: "nav.contact", href: "#Contact" },
];

const Navbar = () => {
  const { t, setLanguage, language } = useLanguage();

  const [activeItem, setActiveItem] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex w-full flex-col items-center px-3 pt-4 sm:px-4 sm:pt-6">
      <nav
        aria-label="Main navigation"
        className="Navbar flex w-full max-w-7xl items-center justify-between gap-2 rounded-full border border-[var(--nav-border-card)] bg-[var(--nav-bg)]/85 px-3 py-2.5 shadow-md backdrop-blur-md transition-colors duration-300 sm:gap-4 sm:px-4 xl:gap-3 2xl:gap-6"
      >
        {/* Logo and name */}
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--nav-border-card)] bg-[var(--nav-active-bg)] font-serif text-xl font-bold text-[var(--nav-active-text)] shadow-inner">
            P
          </span>

          <div className="hidden min-w-0 flex-col sm:flex">
            <span className="truncate text-xs font-bold tracking-tight text-[var(--nav-text)]">
              {t("nav.name")}
            </span>

            <span className="truncate text-[10px] font-medium uppercase tracking-wider text-[var(--nav-text)] opacity-75">
              {t("nav.role")}
            </span>
          </div>
        </div>

        {/* Desktop navigation */}
        <div className="hidden shrink-0 items-center gap-1 xl:flex 2xl:gap-2">
          {navItems.map((item) => {
            const isActive = activeItem === item.name;

            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  setActiveItem(item.name);
                  setIsOpen(false);
                }}
                className={`group relative inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-2 text-sm font-bold transition-all duration-300 2xl:px-3 ${
                  isActive
                    ? "border-transparent bg-[var(--nav-active-bg)] font-semibold text-[var(--nav-active-text)] shadow-md"
                    : "border-[var(--nav-border-card)] bg-[var(--nav-card)] text-[var(--nav-text)] shadow-inner hover:opacity-90"
                }`}
              >
                {t(item.key)}

                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-0 h-0.5 origin-center rounded-full bg-[var(--nav-hover-line)] transition-all duration-300 ease-out ${
                    isActive
                      ? "scale-x-100 opacity-100"
                      : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <div className="flex shrink-0 items-center justify-center">
            <ThemeToggle />
          </div>

          <select
            name="language"
            id="language"
            aria-label="Language"
            value={language}
            onChange={(event) => setLanguage(event.target.value as "fa" | "en")}
            className="h-9 w-20 cursor-pointer rounded-full border border-[var(--nav-border-card)] bg-[var(--nav-active-bg)] px-1.5 py-1 text-xs font-bold text-[var(--nav-active-text)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-active-text)] sm:w-auto sm:px-2.5 sm:text-sm"
          >
            <option value="en">English</option>
            <option value="fa">فارسی</option>
          </select>

          <a
            href="https://github.com/PegahAshrafi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--nav-active-bg)] text-[var(--nav-active-text)] transition-colors duration-200 hover:opacity-75"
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
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--nav-border-card)] bg-[var(--nav-card)] text-[var(--nav-text)] transition-colors xl:hidden"
          >
            {isOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="Navbar mt-2 flex max-h-[calc(100dvh-110px)] w-full max-w-sm flex-col gap-1 overflow-y-auto rounded-2xl border border-[var(--nav-border-card)] bg-[var(--nav-bg)]/95 p-3 shadow-xl backdrop-blur-md xl:hidden"
        >
          {navItems.map((item) => {
            const isActive = activeItem === item.name;

            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  setActiveItem(item.name);
                  setIsOpen(false);
                }}
                className={`rounded-lg px-4 py-2.5 text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-[var(--nav-active-bg)] font-semibold text-[var(--nav-active-text)]"
                    : "text-[var(--nav-text)] hover:bg-[var(--nav-card)]"
                }`}
              >
                {t(item.key)}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
