"use client";
import { ArrowUp, ArrowUpRight, Calendar, Mail, Phone } from "lucide-react";
import React from "react";

const Contact = () => {
  const myEmail = "pegahashrafi081@gmail.com";
  const whatsappNumber = "989197178203";
  const bookingLink = "https://calendly.com/your-username";
  const scrollToTop= ()=> {
    window.scrollTo({top:0, behavior:'smooth'});
  };
  const channels = [
    {
      id: "01",
      name: "EMAIL",
      icon: <Mail className="w-4 h-4 text-orange-600" />,
      href: `mailto:${myEmail}?subject=Project%20Inquiry`,
      isExternal: false,
    },
    {
      id: "02",
      name: "WHATSAPP",
      icon: <Phone className="w-4 h-4 text-orange-600" />,
      href: `https://wa.me/${whatsappNumber}`,
      isExternal: true,
    },
    {
      id: "03",
      name: "BOOK A CALL",
      icon: <Calendar className="w-4 h-4 text-orange-600" />,
      href: bookingLink,
      isExternal: true,
    },
    {
      id: "04",
      name: "Linkdin",
      icon: (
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
          className="lucide lucide-linkedin text-orange-600"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect width="4" height="12" x="2" y="9"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
      ),
      href: ` https://www.linkedin.com/`,
      isExternal: true,
    },
  ];
  return (
    <section
      id="Contact"
      className="bg-[#f7f4ee] min-h-screen text-neutral-900 py-16 px-6 sm:px-12 flex"
    >
      <div>
        <div className="flex items-center gap-2">
          <span className="w-6 h-px flex  bg-orange-600"></span>
          <span className="text-xs uppercase tracking-widest text-orange-600 font-semibold">
            CHAT WITH ME
          </span>
        </div>
        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-8 leading-tight">
          Let’s build <br />
          something useful
        </h1>

        {/* Description */}
        <p className="text-neutral-600 text-base sm:text-lg mb-8 leading-relaxed">
          Share what you’re working on and I’ll get back to you within a day.
          Prefer chat? Reach me directly.
        </p>

        {/* Live Availability Card */}
        <div className="border border-neutral-300 rounded-2xl p-6 mb-12 bg-white/50 backdrop-blur-sm relative overflow-hidden">
          {/* Vertical Green Accent Line */}
          <div className="absolute left-0 top-6 bottom-6 w-1 bg-emerald-500 rounded-r"></div>

          <div className="text-xs font-mono tracking-wider text-neutral-700 uppercase mb-3 flex items-center gap-2">
            <span className="text-orange-600 font-semibold">01</span>
            <span>·</span>
            <span>LIVE AVAILABILITY</span>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-lg font-bold text-neutral-900">
              Available for work
            </span>
          </div>
          <p className="text-sm text-neutral-600 pl-4.5">
            Currently accepting new projects and collaborations.
          </p>
        </div>
        {/* Direct Channels Section */}
        <div>
          <div className="text-xs font-mono tracking-wider text-orange-600 uppercase mb-4 flex items-center gap-2">
            <span>04</span>
            <span>·</span>
            <span className="text-neutral-700">DIRECT CHANNELS</span>
          </div>
          <div className="divide-y divide-neutral-300 border-t border-b border-neutral-300">
            {channels.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.isExternal ? "_blank" : undefined}
                rel={channel.isExternal ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between py-4 transition-colors hover:bg-neutral-200/50 px-2 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-orange-600 font-medium">
                    {channel.id}
                  </span>
                  <span className="p-1">{channel.icon}</span>
                  <span className="text-xs tracking-widest font-mono font-medium text-neutral-800 group-hover:text-neutral-950">
                    {channel.name}
                  </span>
                </div>

                <ArrowUpRight className="w-4 h-4 text-neutral-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-900" />
              </a>
            ))}
          </div>
        </div>

        {/* Scroll to Top Button */}
        <div className="mt-12 flex justify-start">
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-12 h-12 rounded-full bg-white border border-neutral-200 shadow-sm flex items-center justify-center text-neutral-700 hover:text-neutral-950 hover:shadow-md transition-all"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
