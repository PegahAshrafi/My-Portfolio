"use client";

import React from "react";
import { useLanguage } from "@/provider/LanguageProvider";

const WorkExp = () => {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="Work Experience"
      dir={isRtl ? "rtl" : "ltr"}
      className="section-cream w-full py-12 transition-colors duration-300 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-[var(--sec-highlight)] opacity-70 sm:w-12" />
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight text-[var(--sec-highlight)] sm:text-4xl">
            {t("experience.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* کارت اول: سوابق مهندسی الکترونیک */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            <div>
              <div className="mb-4">
                <h3 className="font-serif text-xl font-bold text-[var(--sec-textcard)]">
                  {t("experience.electronics.title")}
                </h3>
                <span className="mt-1 inline-block font-mono text-xs font-medium text-[var(--sec-textcard)]">
                  {t("experience.electronics.period")}
                </span>
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[var(--sec-textcard)]">
                <p>• {t("experience.electronics.point1")}</p>
                <p>• {t("experience.electronics.point2")}</p>
                <p>• {t("experience.electronics.point3")}</p>
                <p>• {t("experience.electronics.point4")}</p>
                <p>• {t("experience.electronics.point5")}</p>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--sec-border)]/40 pt-4 text-xs leading-relaxed text-[var(--sec-textcard)]">
              <span className="font-semibold text-[var(--sec-textcard)]">
                {t("experience.electronics.skillsLabel")}{" "}
              </span>
              {t("experience.electronics.skills")}
            </div>
          </div>

          {/* کارت دوم: سوابق برنامه‌نویسی فرانت‌اند */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            <div>
              <div className="mb-4">
                <h3 className="font-serif text-xl font-bold text-[var(--sec-textcard)]">
                  {t("experience.frontend.title")}
                </h3>
                <span className="mt-1 inline-block font-mono text-xs font-medium text-[var(--sec-textcard)]">
                  {t("experience.frontend.period")}
                </span>
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[var(--sec-textcard)]">
                <p>• {t("experience.frontend.point1")}</p>
                <p>• {t("experience.frontend.point2")}</p>
                <p>• {t("experience.frontend.point3")}</p>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--sec-border)]/40 pt-4 text-xs leading-relaxed text-[var(--sec-textcard)]">
              <span className="font-semibold text-[var(--sec-textcard)]">
                {t("experience.frontend.focusLabel")}{" "}
              </span>
              {t("experience.frontend.focus")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExp;
