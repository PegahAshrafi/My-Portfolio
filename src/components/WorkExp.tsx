import React from "react";

const WorkExp = () => {
  return (
    <section
      id="Work Experience"
      className="section-cream w-full py-12 transition-colors duration-300 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        {/* عنوان سکشن همراه با خط راهنمای زرشکی */}
        <div className="mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-[var(--sec-highlight)] opacity-70 sm:w-12" />
          <span className="font-serif text-sm uppercase tracking-wider text-[var(--sec-highlight)] sm:text-base font-semibold">
            Experience
          </span>
        </div>

        {/* کارت‌های سوابق کاری */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* موقعیت اول: مهندسی الکترونیک و سیستم‌های امبدد */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[#f9f6f1] p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            <div>
              <div className="mb-4">
                <h3 className="font-serif text-xl font-bold text-[var(--sec-text)]">
                  Electronics Engineering & Embedded Systems Experience
                </h3>
                <span className="inline-block mt-1 text-xs font-mono font-medium text-[var(--sec-highlight)]">
                  December 2020 – March 2026
                </span>
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[var(--sec-text)]/85">
                <p>
                  • Designed electronic circuits and PCB layouts using Altium
                  Designer.
                </p>
                <p>
                  • Developed embedded software and low-level programming for
                  ARM microcontrollers.
                </p>
                <p>
                  • Worked with low-level programming concepts,
                  hardware-software interaction, and microcontroller-based
                  systems.
                </p>
                <p>
                  • Applied debugging, troubleshooting, and systematic testing
                  techniques to identify and resolve technical issues.
                </p>
                <p>
                  • Developed strong critical thinking, analytical reasoning,
                  and problem-solving skills through engineering projects and
                  technical challenges.
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--sec-border)]/40 pt-4 text-xs leading-relaxed text-[var(--sec-text)]/70">
              <span className="font-semibold text-[var(--sec-text)]">
                Relevant Skills:{" "}
              </span>
              C Programming, ARM Microcontrollers, Embedded Systems, Altium
              Designer, Debugging, Critical Thinking, Analytical Thinking,
              Problem-Solving.
            </div>
          </div>

          {/* موقعیت دوم: فرانت‌اند دولوپر */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--sec-border)] bg-[#f9f6f1] p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            <div>
              <div className="mb-4">
                <h3 className="font-serif text-xl font-bold text-[var(--sec-text)]">
                  Front-End Developer
                </h3>
                <span className="inline-block mt-1 text-xs font-mono font-medium text-[var(--sec-highlight)]">
                  CodeCoterie | March 2026 – Present
                </span>
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[var(--sec-text)]/85">
                <p>
                  • Developed and optimized cross-browser compatible front-end
                  applications using React.js, Next.js, and Tailwind CSS,
                  improving load speed.
                </p>
                <p>
                  • Designed and implemented reusable UI components with Redux
                  and Zustand, enhancing UI consistency and reducing development
                  time.
                </p>
                <p>
                  • Collaborated with UI/UX designers and backend developers to
                  implement mobile-first, responsive interfaces, improving user
                  experience and increasing user engagement.
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--sec-border)]/40 pt-4 text-xs leading-relaxed text-[var(--sec-text)]/70">
              <span className="font-semibold text-[var(--sec-text)]">
                Key Focus:{" "}
              </span>
              Next.js, React, Zustand, Tailwind CSS, Responsive Design &
              Performance Optimization.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExp;
