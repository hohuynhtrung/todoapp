const AWARD_BLOB_SRC =
  "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_444/https%3A%2F%2Fwww.todoist.com%2F_astro%2Faward-blob-bg%401x.DEG6OGeX.png";

const AWARD_BLOB_SRCSET = [
  "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_360/https%3A%2F%2Fwww.todoist.com%2F_astro%2Faward-blob-bg%401x.DEG6OGeX.png 360w",
  "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_384/https%3A%2F%2Fwww.todoist.com%2F_astro%2Faward-blob-bg%401x.DEG6OGeX.png 384w",
  "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_480/https%3A%2F%2Fwww.todoist.com%2F_astro%2Faward-blob-bg%401x.DEG6OGeX.png 480w",
  "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_768/https%3A%2F%2Fwww.todoist.com%2F_astro%2Faward-blob-bg%401x.DEG6OGeX.png 768w",
  "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_960/https%3A%2F%2Fwww.todoist.com%2F_astro%2Faward-blob-bg%401x.DEG6OGeX.png 960w",
  "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_1120/https%3A%2F%2Fwww.todoist.com%2F_astro%2Faward-blob-bg%401x.DEG6OGeX.png 1120w",
].join(", ");

const PCMAG_LOGO_SRC =
  "https://res.cloudinary.com/imagist/image/upload/h_114,e_colorize,o_48,co_rgb:17150f7a/v1715868560/pc-mag_ak9mna.png";

const LEAF_PATH_D =
  "M15.18 6.7c0-1.54 1.8-4.26 3.54-5.37 1.82-1.15 4.3-1.35 4.3-.35 0 1.58-1.96 4.67-3.57 5.64-2.21 1.33-4.27 1.37-4.27.07Zm-7.55.39c0-1.6.37-3.37.83-3.93.45-.56 1.03-1.02 1.29-1.02.25 0 .93 1 1.5 2.23 1.14 2.46.92 6.01-.47 7.42-.69.7-1 .62-1.98-.48-.81-.9-1.17-2.2-1.17-4.22Zm-4.49 4.19c-1.4 2.65-.16 8.03 2.04 8.89 1.1.43 2.15-1.3 2.15-3.58a9.19 9.19 0 0 0-2.64-5.78c-.74-.62-1.02-.54-1.55.47Zm8.41 1.96c0-.3.89-1.13 1.97-1.85 1.5-1.01 2.63-1.26 4.84-1.07 1.58.13 3.02.38 3.18.55 1.24 1.26-2.99 4.17-6.04 4.17-1.8 0-3.95-.98-3.95-1.8Zm-.9 4.78c-1 .62-2.2 1.6-2.68 2.2-.75.92-.75 1.13 0 1.62 2.02 1.3 6.52.03 8.7-2.45 1-1.15 1.05-1.44.3-1.92-1.44-.92-4.38-.66-6.32.55ZM.75 26.9a8.59 8.59 0 0 1-.67-3.23c0-2.39 1.17-2.45 3.65-.2a6.37 6.37 0 0 1 2.2 4.3c.3 2.28.2 2.62-.79 2.6-1.39-.01-3.47-1.67-4.38-3.47Zm12.29-2.58c-2.07.58-4.77 3.23-5.38 5.3-.36 1.2-.2 1.38 1.29 1.38.93 0 2.54-.52 3.56-1.15 1.99-1.24 3.81-4.72 2.9-5.55-.3-.27-1.36-.27-2.37.02Zm-3.9 14.25c0-2.46 2.1-5.65 4.39-6.66a37 37 0 0 1 2.1-.88c.08-.02.15.94.15 2.13 0 1.6-.51 2.7-1.96 4.25-1.08 1.16-2.58 2.28-3.32 2.5-1.18.34-1.36.16-1.36-1.34ZM.08 34.03c0 2.84 3.59 6.2 6.61 6.2 1.46 0 1.55-.69.4-2.95-1.2-2.37-2.87-3.73-5.09-4.19-1.68-.34-1.92-.22-1.92.94Zm15.28 7.28a8.4 8.4 0 0 1 1.71-3.94c1.3-1.4 1.45-1.44 2.17-.44 1.6 2.24.35 8.15-1.92 9.04-1.35.52-2.33-1.82-1.96-4.66Zm7.14.6c-.58 1.12-.86 3.19-.75 5.47a5.8 5.8 0 0 0 1.27 2.76c1.19 1.42 1.23 1.43 2.12.26.5-.66.9-2.26.9-3.56 0-2.46-1.42-6-2.4-6-.32 0-.83.48-1.14 1.08ZM6.07 45.4c-1.21-1.32-1.3-1.64-.54-2.16.5-.34 2.07-.49 3.5-.35 1.8.19 3.16.8 4.38 1.99.97.95 1.77 1.92 1.77 2.17 0 .88-3.65 1.25-5.65.58a9.86 9.86 0 0 1-3.46-2.23Zm7.03 5.47c-1.03.77-1 .9.57 2.15 1.18.94 2.49 1.33 4.46 1.32 2.5-.02 4.9-1.02 4.9-2.03 0-.21-.8-.8-1.79-1.32-2.19-1.15-6.66-1.22-8.14-.12Z";

function LaurelLeaf({ className = "" }: { className?: string }) {
  return (
    <svg
      fill="none"
      viewBox="0 0 27 55"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d={LEAF_PATH_D}
      />
    </svg>
  );
}

export default function PressAwardsSection() {
  return (
    <section
      aria-label="Press reviews and awards"
      className=" py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-10 md:gap-8 text-center">
        {/* Cột 1: The Verge */}
        <figure className="flex flex-col items-center justify-center gap-4 px-2">
          <blockquote className="max-w-xs text-[17px] sm:text-[18px] font-medium leading-[1.45] text-[#44403C]">
            “Simple, straightforward,
            <br />
            and super powerful”
          </blockquote>
          <figcaption className="text-[20px] font-black tracking-[-0.06em] uppercase text-[#78716C] select-none">
            THE VERGE
          </figcaption>
        </figure>

        {/* Cột 2: 2026 Award + Laurel Wreath */}
        <div className="relative flex items-center justify-center py-4">
          <img
            src={AWARD_BLOB_SRC}
            srcSet={AWARD_BLOB_SRCSET}
            sizes="(max-width: 444px) 100vw, 444px"
            width={444}
            height={185}
            loading="lazy"
            decoding="async"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto h-46.25 w-111 max-w-full object-contain select-none"
          />

          <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
            <LaurelLeaf className="w-7 h-14 text-[#E0A52E] shrink-0" />

            <div className="flex flex-col items-center gap-3 px-1">
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-[15px] font-semibold text-[#78716C] leading-tight">
                  2026
                </span>
                <p className="text-[16px] sm:text-[17px] font-bold leading-tight text-[#1F1F1F]">
                  Best for Shared
                  <br />
                  Task Management
                </p>
              </div>

              <img
                src={PCMAG_LOGO_SRC}
                alt="PCMag customer logo"
                width={30}
                height={40}
                loading="lazy"
                decoding="async"
                className="h-10 w-auto object-contain"
              />
            </div>

            <LaurelLeaf className="w-7 h-14 text-[#E0A52E] shrink-0 -scale-x-100" />
          </div>
        </div>

        {/* Cột 3: TechRadar */}
        <figure className="flex flex-col items-center justify-center gap-4 px-2">
          <blockquote className="max-w-xs text-[17px] sm:text-[18px] font-medium leading-[1.45] text-[#44403C]">
            “Nothing short of stellar”
          </blockquote>
          <figcaption className="inline-flex items-center gap-1 text-[21px] font-bold tracking-[-0.03em] text-[#78716C] select-none">
            <span>techradar</span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="w-4 h-4 -mt-2 text-[#78716C]"
            >
              <path
                d="M3 10.5A5.5 5.5 0 0 1 8.5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M3 7A9 9 0 0 1 12 16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                transform="translate(0 -5)"
              />
              <circle cx="3.5" cy="12.5" r="1.3" fill="currentColor" />
            </svg>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
