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
    id: "capture-work",
    title: "Capture work from an email",
    description:
      ", a Slack thread, a photo, or your voice with AI-powered task capture",
    image: "ramble-mobile.BWbTMQKk.png",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
      </svg>
    ),
  },
  {
    id: "organize-operations",
    title: "Organize daily operations",
    description:
      " into shared projects, so every task pops up for the right person, at the right time",
    image: "project-planning.lyxZObkV.png",
    icon: (
      <svg {...iconProps}>
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      </svg>
    ),
  },
  {
    id: "build-routines",
    title: "Build your work routines",
    description: " once with recurring tasks and templates",
    image: "add-recurring.CXqjFHmk.png",
    icon: (
      <svg {...iconProps}>
        <path d="M17 2l4 4-4 4" />
        <path d="M3 11V9a3 3 0 0 1 3-3h15" />
        <path d="M7 22l-4-4 4-4" />
        <path d="M21 13v2a3 3 0 0 1-3 3H3" />
      </svg>
    ),
  },
];

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

export default function LightweightSystem() {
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
      id="home-lightweight-system"
      aria-labelledby="home-lightweight-system-heading"
      className="relative h-[400vh]"
    >
      <div className="sticky top-0 flex h-screen items-center">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Cột trái: tiêu đề + tiles */}
            <div className="space-y-10">
              <h2
                id="home-lightweight-system-heading"
                className="text-4xl font-bold leading-tight text-[#202020] md:text-5xl"
              >
                Create a lightweight system for all your tasks and deadlines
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
                          name="home-lightweight-system"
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

            {/* Cột phải: ảnh đổi theo tile đang active */}
            <div className="hidden md:block">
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
          </div>
        </div>
      </div>
    </section>
  );
}
