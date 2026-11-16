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
    Image: "/certificate.png",
    title: "Docker Compose: Simplified Multi-Container Application Management",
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
  {
    id: 5,
    Image: "/certificate.png",
    title: "Docker Compose: Simplified Multi-Container Application Management",
    year: "2026",
    academy: "LINKEDIN LEARNING",
    credentialUrl: "https://www.linkedin.com/learning/...",
  },
  {
    id: 6,
    Image: "/certificate.png",
    title: "Docker Compose: Simplified Multi-Container Application Management",
    year: "2026",
    academy: "LINKEDIN LEARNING",
    credentialUrl: "https://www.linkedin.com/learning/...",
  },
  {
    id: 7,
    Image: "/certificate.png",
    title: "Docker Compose: Simplified Multi-Container Application Management",
    year: "2026",
    academy: "LINKEDIN LEARNING",
    credentialUrl: "https://www.linkedin.com/learning/...",
  },
  {
    id: 8,
    Image: "/certificate.png",
    title: "Docker Compose: Simplified Multi-Container Application Management",
    year: "2026",
    academy: "LINKEDIN LEARNING",
    credentialUrl: "https://www.linkedin.com/learning/...",
  },
  {
    id: 9,
    Image: "/certificate.png",
    title: "Docker Compose: Simplified Multi-Container Application Management",
    year: "2026",
    academy: "LINKEDIN LEARNING",
    credentialUrl: "https://www.linkedin.com/learning/...",
  },
  {
    id: 10,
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
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:px-8 lg:py-16"
    >
      <div className="container mx-auto px-4 sm:px-6 ">
        <div className="flex flex-col justify-between sm:flex-row sm:items-center gap-4 mb-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 sm:w-12 bg-orange-600" />
            <span className="font-serif text-sm uppercase tracking-wider text-orange-600 sm:text-base">
              Certificates
            </span>
          </div>
          <a
            href=""
            className=" inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-gray-400 rounded-2xl px-4 py-2 text-sm font-medium transition"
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
        {/* certificate card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CertificateItem.map((value: Certificate, id: number) => (
            <div
              key={value.id}
              className="flex flex-col justify-between border border-gray-300 rounded-3xl p-4 bg-white shadow-sm hover:shadow-2xl transition-shadow"
            >
              <div className="w-full h-48 bg-gray-50 rounded-2xl mb-4 border border-gray-100 flex items-center justify-center overflow-hidden ">
                <Image
                  src={value.Image}
                  alt={value.title}
                  width={400}
                  height={300}
                  className=" rounded-3xl w-full h-full object-contain p-2 "
                />
              </div>
              <div className="flex flex-col justify-between">
                <h3 className=" font-semibold text-[12px] text-gray-900 mb-2">
                  {value.title}
                </h3>
                <div className="text-gray-500 font-sans text-[10px] gap-2 ">
                  <span>{value.academy}</span>
                  <span>.</span>
                  <span>{value.year}</span>
                </div>

                <a
                  href={value.credentialUrl}
                  className="flex gap-2 items-center"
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
                  </svg>{" "}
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
