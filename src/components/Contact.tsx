"use client";

import React from "react";
import { ArrowUpRight, Calendar, Mail } from "lucide-react";
import { useLanguage } from "@/provider/LanguageProvider";

const Contact = () => {
  const { t, isRtl } = useLanguage();

  const myEmail = "pegahashrafi081@gmail.com";
  const whatsappNumber = "989197178203";
  const bookingLink = "https://calendly.com/your-username";

  const channels = [
    {
      id: "01",
      name: t("contact.channels.email"),
      icon: <Mail className="h-4 w-4 text-[var(--sec-highlight)]" />,
      href: `mailto:${myEmail}?subject=Project%20Inquiry`,
      isExternal: false,
    },
    {
      id: "02",
      name: t("contact.channels.whatsapp"),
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
          className="text-[var(--sec-highlight)]"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
      href: `https://wa.me/${whatsappNumber}`,
      isExternal: true,
    },
    // {
    //   id: "03",
    //   name: t("contact.channels.bookCall"),
    //   icon: <Calendar className="h-4 w-4 text-[var(--sec-highlight)]" />,
    //   href: bookingLink,
    //   isExternal: true,
    // },
    {
      id: "03",
      name: t("contact.channels.linkedin"),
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
          className="text-[var(--sec-highlight)]"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      href: "https://www.linkedin.com/in/pegah-ashrafi-565048456/",
      isExternal: true,
    },
  ];

  return (
    <section
      id="Contact"
      dir={isRtl ? "rtl" : "ltr"}
      className="section-burgundy w-full py-16 transition-colors duration-300 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        {/* عنوان سکشن */}
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-[var(--sec-muted)] opacity-60 sm:w-12" />
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight text-[var(--sec-muted)] sm:text-4xl">
            {t("contact.sectionTitle")}
          </h2>
        </div>

        {/* تیتر اصلی */}
        <h2 className="mb-6 font-serif text-4xl font-extrabold leading-tight tracking-tight text-[var(--sec-text)] sm:text-5xl">
          {t("contact.headingLine1")} <br />
          {t("contact.headingLine2")}
        </h2>

        {/* توضیحات */}
        <p className="mb-10 max-w-2xl text-base leading-relaxed text-[var(--sec-muted)] sm:text-lg">
          {t("contact.description")}
        </p>

        {/* کارت وضعیت در دسترس بودن */}
        <div className="relative mb-12 overflow-hidden rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-6 backdrop-blur-sm transition-all duration-300">
          {/* خط عمودی هماهنگ با RTL/LTR */}
          <div className="absolute bottom-6 top-6 start-0 w-1 rounded-e bg-[#c8d3c1]" />

          <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--sec-muted)]">
            <span className="font-semibold text-[var(--sec-highlight)]">
              01
            </span>
            <span>·</span>
            <span>{t("contact.liveStatusTitle")}</span>
          </div>

          <div className="mb-2 flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8d3c1] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#c8d3c1]" />
            </span>
            <span className="text-lg font-bold text-[var(--sec-text)]">
              {t("contact.availableTitle")}
            </span>
          </div>
          <p className="ps-4.5 text-sm text-[var(--sec-muted)]">
            {t("contact.availableSubtitle")}
          </p>
        </div>
        <div>
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--sec-muted)]">
            <span className="font-semibold text-[var(--sec-highlight)]">
              03
            </span>
            <span>·</span>
            <span>{t("contact.directChannelsTitle")}</span>
          </div>

          <div className="divide-y divide-[var(--sec-border)] border-b border-t border-[var(--sec-border)]">
            {channels.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.isExternal ? "_blank" : undefined}
                rel={channel.isExternal ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between rounded-lg px-3 py-4 transition-colors duration-200 hover:bg-[var(--sec-card)]/70"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-semibold text-[var(--sec-highlight)]">
                    {channel.id}
                  </span>
                  <span className="p-1">{channel.icon}</span>
                  <span className="font-mono text-xs font-medium tracking-widest text-[var(--sec-text)] group-hover:text-[var(--sec-highlight)]">
                    {channel.name}
                  </span>
                </div>

                <ArrowUpRight
                  className={`h-4 w-4 text-[var(--sec-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[var(--sec-text)] ${
                    isRtl
                      ? "group-hover:-translate-x-0.5 -scale-x-100"
                      : "group-hover:translate-x-0.5"
                  }`}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
