import { ExternalLink } from "lucide-react";
type Project = {
  image: string;
  year: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
};

const ProjectCard = ({
  image,
  year,
  title,
  description,
  liveUrl,
  githubUrl,
}: Project) => {
  return (
    <article className="group relative h-[430px] w-full overflow-hidden rounded-[28px] border border-[#e6c9a8] bg-[#f28c28] p-2">
      <div className="relative h-full overflow-hidden rounded-[20px] bg-[#f28c28]">
        {/* تصویر پروژه؛ در حالت عادی پایین کارت است و با هاور بالا می‌آید */}
        <img
          className="absolute inset-0 h-full w-full translate-y-full object-cover transition-transform duration-700 ease-out group-hover:translate-y-0"
          src={image}
          alt={title}
        />
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0 -translate-y-2">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-[#f4eadb] px-3.5 py-1.5 text-xs font-semibold text-[#3b2a1a] shadow-md transition-all hover:bg-[#ea580c] hover:text-white"
            >
              <ExternalLink size={14} />
              <span>Demo</span>
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-[#f4eadb] px-3.5 py-1.5 text-xs font-semibold text-[#3b2a1a] shadow-md transition-all hover:bg-[#ea580c] hover:text-white"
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
              <span>GitHub</span>
            </a>
          )}
        </div>
        {/* پنل اطلاعات */}
        <div className="absolute inset-x-0 bottom-0 top-[15%] z-10 rounded-tl-[28px] rounded-tr-[20px] bg-[#f4eadb] p-5 transition-transform duration-700 ease-out group-hover:translate-y-[65%]">
          <div className="flex h-full flex-col">
            <div className="flex justify-end">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </div>

            <div className="mt-auto">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-600">
                <span>{year}</span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900">{title}</h3>

              <p className="mt-2 line-clamp-2 text-sm leading-5 text-slate-500">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
