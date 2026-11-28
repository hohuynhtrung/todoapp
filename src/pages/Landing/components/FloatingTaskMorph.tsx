import { useEffect, useRef, useState } from "react";

const ASSET = "https://www.todoist.com/_astro";

type Item = {
  key: string;
  src: string;
  x: number; // % vị trí ban đầu (ngang)
  y: number; // % vị trí ban đầu (dọc)
  size: number; // % chiều rộng stage
  dx: number | null; // px lệch so với tâm ở hàng cuối (null = biến mất)
  delay: number;
  duration: number;
};

const ITEMS: Item[] = [
  {
    key: "idea",
    src: "item-idea.B3xPDuQS.svg",
    x: 88,
    y: 24,
    size: 8,
    dx: -254,
    delay: -5.2,
    duration: 4.6,
  },
  {
    key: "envelope",
    src: "item-envelope.CJywp9H_.svg",
    x: 17.5,
    y: 29,
    size: 5.6,
    dx: 106,
    delay: -5.8,
    duration: 4.0,
  },
  {
    key: "postit",
    src: "item-postit-alone.CjS0-vR8.svg",
    x: 31.5,
    y: 57,
    size: 3.2,
    dx: -98,
    delay: -1,
    duration: 4.5,
  },
  {
    key: "robot",
    src: "item-chat-robot.DbZ9-R4T.svg",
    x: 51.2,
    y: 44.5,
    size: 7.2,
    dx: -172,
    delay: -4.3,
    duration: 6.0,
  },
  {
    key: "message",
    src: "item-message.CF1vQ_PQ.svg",
    x: 41.6,
    y: 55,
    size: 7.3,
    dx: 276,
    delay: -0.4,
    duration: 4.1,
  },
  {
    key: "calendar",
    src: "item-calendar.DNIXg4Ni.svg",
    x: 8.6,
    y: 42.8,
    size: 8.7,
    dx: 194,
    delay: -4.7,
    duration: 4.9,
  },
  {
    key: "tick",
    src: "item-tick.Da27_wtQ.svg",
    x: 68.3,
    y: 58,
    size: 6.4,
    dx: 0,
    delay: -0.9,
    duration: 6.0,
  },
  {
    key: "reminder",
    src: "item-reminder.D4mngHdJ.svg",
    x: 82.2,
    y: 55,
    size: 7.1,
    dx: null,
    delay: -4.7,
    duration: 5.9,
  },
];

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export default function FloatingTaskMorph() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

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

  // Các mốc animation theo progress (0 -> 1)
  const morph = easeInOut(clamp(progress / 0.65)); // items bay về hàng giữa
  const copyOpacity = 1 - clamp((progress - 0.1) / 0.25); // text cũ mờ dần
  const resultOpacity = clamp((progress - 0.55) / 0.2); // "Someone has to remember."
  const titleOpacity = clamp((progress - 0.75) / 0.2); // "It might as well be Todoist."
  const titleY = (1 - titleOpacity) * 12;

  return (
    <section ref={sectionRef} className="relative h-[300vh]">
      <style>{`
        @keyframes float-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      <div className="sticky top-0 h-screen overflow-hidden">
        <img
          src={`${ASSET}/bg-static-back.BUMWEx7X.svg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 1 - morph * 0.6 }}
        />

        <div className="relative mx-auto h-full w-full max-w-288.75">
          <div
            className="absolute left-1/2 top-[18%] z-10 w-full max-w-xl -translate-x-1/2 space-y-6 px-6 text-center"
            style={{
              opacity: copyOpacity,
              pointerEvents: copyOpacity < 0.05 ? "none" : "auto",
            }}
          >
            <h2 className="text-4xl font-bold leading-tight text-[#202020] md:text-5xl">
              You don't have to be the system the whole business runs on
            </h2>
            <p className="text-lg font-medium text-[#202020]/70">
              Trying to keep track of all the important details in spreadsheets,
              inboxes, WhatsApp messages, and busy brains.
            </p>
            <p className="text-lg font-medium text-[#202020]/70">
              Inevitably, things fall through the cracks.
            </p>
          </div>

          {/* Các item bay lơ lửng rồi gom về một hàng */}
          {ITEMS.map((item) => {
            const hasTarget = item.dx !== null;
            const left = hasTarget ? lerp(item.x, 50, morph) : item.x;
            const top = hasTarget ? lerp(item.y, 48, morph) : item.y;
            const offsetX = hasTarget ? (item.dx as number) * morph : 0;
            const scale = hasTarget ? lerp(1, 0.8, morph) : 1;
            const opacity = hasTarget ? 1 : 1 - clamp(morph / 0.5);

            return (
              <div
                key={item.key}
                className="absolute"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${item.size}%`,
                  opacity,
                  transform: `translate(-50%, -50%) translateX(${offsetX}px) scale(${scale})`,
                }}
              >
                <img
                  src={`${ASSET}/${item.src}`}
                  alt=""
                  className="block w-full"
                  style={{
                    animation: `float-bob ${item.duration}s ease-in-out ${item.delay}s infinite`,
                  }}
                />
              </div>
            );
          })}

          {/* Kết quả cuối */}
          <p
            className="absolute left-1/2 top-[36%] -translate-x-1/2 whitespace-nowrap text-xl font-medium text-[#202020]/70"
            style={{ opacity: resultOpacity }}
          >
            Someone has to remember.
          </p>

          <h2
            className="absolute left-1/2 top-[60%] w-full -translate-x-1/2 px-6 text-center text-4xl font-bold text-[#202020] md:text-5xl"
            style={{
              opacity: titleOpacity,
              transform: `translate(-0%, ${titleY}px)`,
            }}
          >
            It might as well be Todoist.
          </h2>
        </div>
      </div>
    </section>
  );
}
