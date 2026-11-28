import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className=" text-[#1F1F1F] py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Tiêu đề chính */}
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-tight leading-[1.12] text-[#1A1A1A]">
          The task system you'll
          <br />
          actually stick with
        </h1>

        {/* Đoạn mô tả ngắn */}
        <p className="mt-6 max-w-2xl text-lg sm:text-[21px] leading-[1.55] text-[#57534E] font-normal">
          Capture tasks from anywhere and put routines on repeat. Todoist
          <br className="hidden sm:inline" /> keeps everyone on schedule - no
          chasing required.
        </p>

        <div className="mt-8">
          <Link
            to="/register"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-linear-to-b from-[#E54837] to-[#DC3B2A] px-6 py-3.5 text-[16px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(228,67,50,0.45)] hover:from-[#EB5040] hover:to-[#D63524] active:translate-y-px transition-all duration-150"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 h-10 w-16 rotate-[-25deg] bg-white/20 blur-[1px] transition-transform duration-300 group-hover:translate-x-1"
            />
            <span className="relative">Start for free</span>
          </Link>
        </div>

        <p className="mt-4 text-xs sm:text-[13px] leading-[1.55] text-[#78716C]">
          Available on phone, tablet, watch, desktop, and the web
          <br />
          (yep, all of them)
        </p>
      </div>
    </section>
  );
}
