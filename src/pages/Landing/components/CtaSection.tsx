const BADGES_URL =
  "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_342/https%3A%2F%2Fwww.todoist.com%2F_astro%2Fg2-badges%402x.BqppgakO.png";

const AVATARS = [
  "from-[#8b6f5c] to-[#3d2f27]",
  "from-[#9fb4c0] to-[#4a5f6b]",
  "from-[#b89a86] to-[#5a4538]",
];

const CalendarIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const LabelIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V4a1 1 0 0 1 1-1h9l7.6 7.6a2 2 0 0 1 0 2.8z" />
    <circle cx="8" cy="8" r="1.2" />
  </svg>
);

export default function CtaSection() {
  return (
    <section className="bg-linear-to-b from-[#fcfcfc] to-[#fff6f0] px-6 pb-24 pt-16 md:pb-32 md:pt-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* Huy hiệu G2 */}
        <img
          src={BADGES_URL}
          alt="G2 Fall 2026: Leader Small Business, Leader Mid-Market, High Performer Enterprise"
          loading="lazy"
          className="w-65 md:w-85.5"
        />

        {/* Tiêu đề */}
        <h2 className="mt-12 text-4xl font-bold leading-tight text-[#202020] md:text-5xl">
          Let’s build the system you’ve been looking for
        </h2>

        {/* Card task mẫu */}
        <div className="mt-10 flex w-full max-w-125 items-start justify-between gap-4 rounded-xl border border-[#202020]/10 bg-white px-4 py-3 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-[1.5px] border-[#202020]/40" />
            <div>
              <p className="text-base text-[#202020]">
                Set up team routines on Todoist
              </p>
              <div className="mt-1.5 flex items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1 text-[#2f8f3a]">
                  <CalendarIcon /> Today
                </span>
                <span className="inline-flex items-center gap-1 text-[#4a90d9]">
                  <LabelIcon /> Work
                </span>
              </div>
            </div>
          </div>

          {/* Nhóm avatar + số người */}
          <div className="flex shrink-0 items-center pt-0.5">
            {AVATARS.map((gradient, i) => (
              <span
                key={i}
                className={`-ml-2 h-6 w-6 rounded-full border-2 border-white bg-linear-to-br first:ml-0 ${gradient}`}
              />
            ))}
            <span className="-ml-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#202020] text-[10px] font-semibold text-white">
              29
            </span>
          </div>
        </div>

        {/* Nút */}
        <div className="mt-8 flex items-center gap-8">
          <a
            href="#"
            className="relative inline-flex items-center rounded-xl bg-[#e44332] px-6 py-3.5 text-lg font-bold text-white shadow-[0_5px_0_0_#fcc3b8] transition-all hover:translate-y-px hover:bg-[#d93a29] hover:shadow-[0_4px_0_0_#fcc3b8] active:translate-y-0.75 active:shadow-[0_2px_0_0_#fcc3b8]"
          >
            Start for free
          </a>
          <a
            href="#"
            className="text-base font-medium text-[#202020] hover:underline"
          >
            See pricing
          </a>
        </div>
      </div>
    </section>
  );
}
