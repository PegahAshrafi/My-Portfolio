"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/provider/LanguageProvider";

const GitHubCalendarDynamic = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-36 w-full animate-pulse rounded-xl bg-[var(--sec-card)]/40" />
    ),
  },
);

const About = () => {
  const { t, isRtl } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const calRef = useRef<HTMLDivElement>(null);

  // مدیریت اتصال و ری‌مانت تمیز تقویم
  const [calendarKey, setCalendarKey] = useState(1);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      setIsOnline(navigator.onLine);
    }
  }, []);

  useEffect(() => {
    if (mounted && calRef.current) {
      calRef.current.scrollLeft = isRtl ? 0 : calRef.current.scrollWidth;
    }
  }, [mounted, isRtl]);

  // مدیریت رویدادهای آنلاین و آفلاین
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      // ابتدا مقدار صفر می‌شود تا کامپوننت unmount شود، سپس با تاخیر ناچیز mount مجدد
      setCalendarKey(0);
      const timer = setTimeout(() => {
        setCalendarKey(Date.now());
      }, 50);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
  useEffect(() => {
  const handleOnline = () => {
    console.log(">>> Browser is ONLINE event triggered!");
    // اینجا ببین استیت مربوط به رفرش تقویم چیست
  };

  window.addEventListener("online", handleOnline);
  return () => window.removeEventListener("online", handleOnline);
}, []);

  return (
    <section
      id="About"
      dir={isRtl ? "rtl" : "ltr"}
      className="section-cream w-full py-16 transition-colors duration-300 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        {/* عنوان بخش */}
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-[var(--sec-highlight)] sm:w-12" />
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              {t("about.heading")}
            </h2>
            <p className="mt-2 text-sm text-[var(--sec-textcard)] sm:text-base">
              {t("about.subtitle")}
            </p>
          </div>
        </div>

        <div className="grid gap-6 font-serif lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-6 text-[var(--sec-textcard)] shadow-lg transition-transform duration-300 hover:-translate-y-1">
            <h3 className="mb-4 text-2xl font-bold tracking-tight">
              {t("about.heading")}
            </h3>

            <p className="text-sm leading-relaxed sm:text-base">
              {t("about.bio")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <article className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 text-[var(--sec-textcard)] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sec-highlight)]">
              <h3 className="mb-2 text-lg font-bold">
                {t("about.cards.problemSolverTitle")}
              </h3>
              <p className="text-xs leading-5 sm:text-sm">
                {t("about.cards.problemSolverDesc")}
              </p>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 text-[var(--sec-textcard)] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sec-highlight)]">
              <h3 className="mb-2 text-lg font-bold">
                {t("about.cards.cleanCodeTitle")}
              </h3>
              <p className="text-xs leading-5 sm:text-sm">
                {t("about.cards.cleanCodeDesc")}
              </p>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 text-[var(--sec-textcard)] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sec-highlight)]">
              <h3 className="mb-2 text-lg font-bold">
                {t("about.cards.learnerTitle")}
              </h3>
              <p className="text-xs leading-5 sm:text-sm">
                {t("about.cards.learnerDesc")}
              </p>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 text-[var(--sec-textcard)] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--sec-highlight)]">
              <h3 className="mb-2 text-lg font-bold">
                {t("about.cards.userFocusedTitle")}
              </h3>
              <p className="text-xs leading-5 sm:text-sm">
                {t("about.cards.userFocusedDesc")}
              </p>
            </article>
          </div>
        </div>

        <div className="mt-14 w-full rounded-2xl p-5 pt-6 shadow-lg backdrop-blur sm:p-6">
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight text-[var(--sec-highlight)] sm:text-4xl">
            {t("about.contributions")}
          </h2>

          <div
            ref={calRef}
            dir="rtl"
            className="w-full overflow-x-auto rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-card)] p-5 text-[var(--sec-textcard)] shadow-lg backdrop-blur sm:p-6"
          >
            <div dir="ltr" className="flex w-max min-w-full justify-center">
              {mounted && isOnline && calendarKey > 0 ? (
                <div key={calendarKey}>
                  <GitHubCalendarDynamic
                    username="pegahashrafi"
                    blockSize={12}
                    blockMargin={4}
                    fontSize={13}
                  />
                </div>
              ) : (
                <div className="h-36 w-full min-w-[700px] animate-pulse rounded-lg bg-[var(--sec-bg)]/30" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
