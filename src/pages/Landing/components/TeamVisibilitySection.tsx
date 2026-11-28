import { useEffect, useRef, useState } from "react";

const ASSET = "https://www.todoist.com/_astro";

type Tile = {
  id: string;
  title: string;
  description: string;
  image: string;
  aspect: string; // tỉ lệ ảnh (ảnh cuối có chiều cao khác)
  icon: React.ReactNode;
};

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const TILES: Tile[] = [
  {
    id: "project-health",
    title: "See where everything stands",
    description: " with project health insights",
    image: "status.mvVjslll.png",
    aspect: "590/541",
    icon: (
      <svg {...iconProps}>
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: "work-context",
    title: "Keep work moving forward",
    description:
      " by including descriptions, comments, and history with every task and project",
    image: "descriptions.CZoZzAhS.png",
    aspect: "590/541",
    icon: (
      <svg {...iconProps}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: "team-achievement",
    title: "Celebrate and review",
    description: " what your team has achieved",
    image: "reporting.sG_EBVNL.png",
    aspect: "590/498",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
];

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

export default function TeamVisibilitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0); // 0 -> 1 trên toàn section

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      setProgress(clamp(-rect.top / total));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Mỗi tile chiếm 1/3 quãng cuộn
  const raw = progress * TILES.length;
  const active = Math.min(TILES.length - 1, Math.floor(raw));
  const activeProgress = clamp(raw - active) * 100;

  // Click vào tile thì cuộn tới đoạn tương ứng
  const scrollToTile = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top =
      window.scrollY +
      el.getBoundingClientRect().top +
      (total * (index + 0.05)) / TILES.length;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="home-team-visibility"
      aria-labelledby="home-team-visibility-heading"
      className="relative h-[400vh] "
    >
      <div className="sticky top-0 flex h-screen items-center">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Cột chữ: tiêu đề + tiles */}
            <div className="space-y-10">
              <h2
                id="home-team-visibility-heading"
                className="text-4xl font-bold leading-tight text-[#202020] md:text-5xl"
              >
                No need to ask how things are going
              </h2>

              <ul role="radiogroup" className="space-y-2">
                {TILES.map((tile, index) => {
                  const isActive = index === active;
                  return (
                    <li key={tile.id}>
                      <label
                        className={`relative block cursor-pointer border-l-2 border-[#202020]/10 py-3 pl-5 transition-colors ${
                          isActive ? "" : "hover:bg-white/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="home-team-visibility"
                          value={tile.id}
                          checked={isActive}
                          onChange={() => scrollToTile(index)}
                          className="sr-only"
                        />

                        {/* Border trái chạy từ trên xuống theo scroll */}
                        {isActive && (
                          <span
                            className="absolute left-[-2px] top-0 w-0.5 bg-[#dc4c3e]"
                            style={{ height: `${activeProgress}%` }}
                          />
                        )}

                        <div className="flex items-start gap-4">
                          <div
                            className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                              isActive
                                ? "bg-[#dc4c3e] text-white"
                                : "bg-[#dc4c3e]/10 text-[#dc4c3e]"
                            }`}
                          >
                            {tile.icon}
                          </div>

                          <p
                            className={`text-lg font-medium transition-colors ${
                              isActive
                                ? "text-[#202020]/70"
                                : "text-[#202020]/50"
                            }`}
                          >
                            <span className="font-semibold text-[#202020]">
                              {tile.title}
                            </span>
                            {isActive && <span>{tile.description}</span>}
                          </p>
                        </div>

                        {/* Ảnh nằm trong tile trên mobile */}
                        {isActive && (
                          <img
                            src={`${ASSET}/${tile.image}`}
                            alt=""
                            className="mt-4 w-full max-w-sm md:hidden"
                          />
                        )}
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Cột ảnh: nằm bên phải, đổi theo tile đang active */}
            <div className="hidden md:block">
              <div className="relative aspect-[590/541] w-full">
                {TILES.map((tile, index) => (
                  <img
                    key={tile.id}
                    src={`${ASSET}/${tile.image}`}
                    alt=""
                    className={`absolute inset-0 h-full w-full object-contain transition-all duration-500 ${
                      index === active
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-3 opacity-0"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
