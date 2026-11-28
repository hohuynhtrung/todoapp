import { useEffect, useRef, useState } from "react";

const ASSET = "https://www.todoist.com/_astro";

type Tile = {
  id: string;
  title: string;
  description: string;
  image: string;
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
    id: "accountability",
    title: "Help your team stay accountable",
    description: " by giving every task an owner, a start date, and a deadline",
    image: "accountable.B19yHsmE.png",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="18" rx="3" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    id: "focus",
    title: "Stay focused on what matters most",
    description: " with reminders, priority levels, and labels",
    image: "focused.DiL_6gao.png",
    icon: (
      <svg {...iconProps}>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: "on-time",
    title: "Ensure every task is completed on time",
    description: " by automating alerts so problems surface early",
    image: "on-time.Cry3pFfX.png",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2 2M5 3L2 6M22 6l-3-3" />
      </svg>
    ),
  },
];

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

export default function WorkFlowSection() {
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
      id="home-work-flow"
      aria-labelledby="home-work-flow-heading"
      className="relative h-[400vh] "
    >
      <div className="sticky top-0 flex h-screen items-center">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Cột ảnh: nằm bên trái trên desktop (media-on-left) */}
            <div className="hidden md:order-first md:block">
              <div className="relative aspect-590/541 w-full">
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

            {/* Cột chữ: tiêu đề + tiles */}
            <div className="space-y-10">
              <h2
                id="home-work-flow-heading"
                className="text-4xl font-bold leading-tight text-[#202020] md:text-5xl"
              >
                Shift from work that overflows, to work that{" "}
                <em className="italic">flows</em>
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
                          name="home-work-flow"
                          value={tile.id}
                          checked={isActive}
                          onChange={() => scrollToTile(index)}
                          className="sr-only"
                        />

                        {/* Border trái chạy từ trên xuống theo scroll */}
                        {isActive && (
                          <span
                            className="absolute -left-0.5 top-0 w-0.5 bg-[#dc4c3e]"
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
          </div>
        </div>
      </div>
    </section>
  );
}
