import React from "react";
import Image from "next/image";
interface Certificate {
  id: number;
  Image: string;
  title: string;
  academy: string;
  year: string;
  credentialUrl?: string;
}
const CertificateItem: Certificate[] = [
  {
    id: 1,
    Image: "/certificate1.jpg",
    title: "Bamdad Academy",
    year: "2026",
    academy: "LINKEDIN LEARNING",
    credentialUrl: "https://www.linkedin.com/learning/...",
  },
  {
    id: 2,
    Image: "/certificate.png",
    title: "Docker Compose: Simplified Multi-Container Application Management",
    year: "2026",
    academy: "LINKEDIN LEARNING",
    credentialUrl: "https://www.linkedin.com/learning/...",
  },
  {
    id: 3,
    Image: "/certificate.png",
    title: "Docker Compose: Simplified Multi-Container Application Management",
    year: "2026",
    academy: "LINKEDIN LEARNING",
    credentialUrl: "https://www.linkedin.com/learning/...",
  },
  {
    id: 4,
    Image: "/certificate.png",
    title: "Docker Compose: Simplified Multi-Container Application Management",
    year: "2026",
    academy: "LINKEDIN LEARNING",
    credentialUrl: "https://www.linkedin.com/learning/...",
  },
 
];


const Certifications = () => {
  return (
    <section
      id="Certifications"
      className="w-full bg-burgundy-base py-12 transition-colors duration-300 lg:py-20 dark:bg-burgundy-deep"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">
        {/* هدر بخش و دکمه مشاهده همه */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-rose-accent sm:w-12 dark:bg-rose-accent" />
            <span className="font-serif text-sm uppercase tracking-wider text-cream-light sm:text-base dark:text-rose-accent">
              Certificates
            </span>
          </div>

          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-cream-soft/30 px-4 py-2 text-sm font-medium text-cream-light transition-all duration-200 hover:border-cream-soft hover:bg-cream-soft/10 dark:border-sage-base dark:hover:bg-dark-card"
          >
            View All Certificates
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
              className="lucide lucide-arrow-up-right"
              aria-hidden="true"
            >
              <path d="M7 7h10v10"></path>
              <path d="M7 17 17 7"></path>
            </svg>
          </a>
        </div>

        {/* کارت‌های مدارک */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CertificateItem.map((value: Certificate) => (
            <div
              key={value.id}
              className="flex flex-col justify-between rounded-3xl border border-cream-soft/40 bg-cream-soft p-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-sage-base dark:bg-dark-card"
            >
              {/* کادر تصویر مدرک */}
              <div className="mb-4 flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-cream-base/50 bg-cream-base/30 dark:border-sage-base/40 dark:bg-dark-bg/60">
                <Image
                  src={value.Image}
                  alt={value.title}
                  width={400}
                  height={300}
                  className="h-full w-full rounded-2xl object-contain p-2"
                />
              </div>

              {/* جزئیات متنی و لینک */}
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="mb-1 text-sm font-bold text-burgundy-dark dark:text-cream-light">
                    {value.title}
                  </h3>
                  <div className="mb-3 flex items-center gap-1.5 text-xs text-sage-base dark:text-cream-muted">
                    <span>{value.academy}</span>
                    <span>•</span>
                    <span>{value.year}</span>
                  </div>
                </div>

                <a
                  href={value.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy-base transition-colors hover:text-rose-hover dark:text-rose-accent dark:hover:text-cream-light"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-external-link"
                    aria-hidden="true"
                  >
                    <path d="M15 3h6v6"></path>
                    <path d="M10 14 21 3"></path>
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  </svg>
                  Verify Certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
