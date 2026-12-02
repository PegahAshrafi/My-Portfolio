import React from "react";

const WorkExp = () => {
  return (
    <div
      id="Work Experience"
      className=" mx-auto font-serif w-full max-w-6xl px-4 py-10 sm:px-6 md:px-8 lg:py-16"
    >
      <div className="mb-6 flex items-center  gap-3">
        <span className="h-px w-8 sm:w-12 bg-orange-600" />
        <span className=" text-sm uppercase tracking-wider text-orange-600 sm:text-base">
          Experience
        </span>
      </div>
      <div className="flex  gap-2 py-5 ">
        <div className="border rounded-2xl p-2">
          <p className="font-bold text-xl py-1">
            Electronics Engineering & Embedded Systems Experience
          </p>
          <p>
            Designed electronic circuits and PCB layouts using Altium Designer.
          </p>
          <p>
            Developed embedded software and low-level programming for ARM
            microcontrollers.
          </p>
          <p>
            Worked with low-level programming concepts, hardware-software
            interaction, and microcontroller-based systems.
          </p>
          <p>
            Applied debugging, troubleshooting, and systematic testing
            techniques to identify and resolve technical issues.
          </p>
          Developed strong critical thinking, analytical reasoning, and
          problem-solving skills through engineering projects and technical
          challenges.
          <p>
            Relevant Skills: C Programming, ARM Microcontrollers, Embedded
            Systems, Altium Designer, Debugging, Critical Thinking, Analytical
            Thinking, Problem-Solving, and Technical Analysis.
          </p>
          <p className=" font-bold">December 2020 – March 2026</p>
        </div>
        <div className="border rounded-2xl p-2">
          <p className="font-bold text-xl py-1">Front-End Developer</p>
          <p>
            Developed and optimized cross-browser compatible front-end
            applications using React.js, Next.js, and Tailwind CSS, improving
            load speed.
          </p>
          <p>
            Designed and implemented reusable UI components with Redux and
            Zustand, enhancing UI consistency and reducing development time.
          </p>
          <p>
            Collaborated with UI/UX designers and backend developers to
            implement mobile-first, responsive interfaces, improving user
            experience and increasing user engagement.
          </p>
          <p className="py-2 font-bold">CodeCoterie | March 2026 – Present</p>
        </div>
      </div>
    </div>
  );
};

export default WorkExp;
