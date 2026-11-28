import type { ReactNode } from "react";

const ic = {
  width: 12,
  height: 12,
  viewBox: "0 0 12 12",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const InboxIcon = () => (
  <svg {...ic}>
    <path d="M3.7 1.5h4.6l2.2 5.2V9a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V6.7z" />
    <path d="M1.5 6.7H4a2 2 0 0 0 4 0h2.5" />
  </svg>
);
const RepeatIcon = () => (
  <svg {...ic}>
    <path d="M10 5.5A4 4 0 1 0 8.9 8.4" />
    <path d="M10.5 2.5v3h-3" />
  </svg>
);
const HashIcon = () => (
  <svg {...ic}>
    <path d="M4.5 1.5l-1 9M8.5 1.5l-1 9M2 4h8M1.5 8h8" />
  </svg>
);
const TagIcon = () => (
  <svg {...ic}>
    <path d="M6 1.5h3.500A1 1 0 0 1 10.500 2.500V6L6.500 10a1 1 0 0 1-1.400 0L2 6.900a1 1 0 0 1 0-1.400z" />
    <circle cx="7.500" cy="4.500" r=".6" fill="currentColor" />
  </svg>
);

type Meta = { icon: ReactNode; label: string; color: string };

const TASKS: { title: string; meta: Meta[] }[] = [
  {
    title: "Finish Q3 budget",
    meta: [
      { icon: <InboxIcon />, label: "Inbox", color: "text-[#666]" },
      { icon: <RepeatIcon />, label: "Friday", color: "text-[#8b4fd9]" },
      { icon: <TagIcon />, label: "Finance", color: "text-[#3b82d6]" },
    ],
  },
  {
    title: "Schedule team sync",
    meta: [
      { icon: <HashIcon />, label: "Work", color: "text-[#666]" },
      { icon: <RepeatIcon />, label: "Thursday", color: "text-[#8b4fd9]" },
    ],
  },
  {
    title: "Buy milk after work",
    meta: [
      { icon: <InboxIcon />, label: "Inbox", color: "text-[#666]" },
      { icon: <RepeatIcon />, label: "Today", color: "text-[#2f9e44]" },
    ],
  },
];

/* ---------- Sóng âm ---------- */
const PEACH = [4, 4, 4, 5, 4, 5, 4, 5, 6, 8]; // thanh thấp, màu hồng nhạt
const RED = [14, 22, 12, 26, 18, 30, 12, 24, 16, 22, 10, 6]; // thanh cao, màu đỏ

function Waveform() {
  const bars = [
    ...PEACH.map((h) => ({ h, color: "#eda59e" })),
    ...RED.map((h) => ({ h, color: "#dc4c3e" })),
  ];
  return (
    <div className="flex h-8 items-center gap-0.75" aria-hidden="true">
      {bars.map((bar, i) => (
        <span
          key={i}
          className="wave-bar block w-[2.5px] rounded-full"
          style={{
            height: bar.h,
            background: bar.color,
            animationDelay: `${(i % 8) * 0.12}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function PhoneMockup() {
  return (
    <div className="w-75 rounded-[44px] border-[6px] border-white bg-white shadow-[0_10px_40px_rgba(220,76,62,0.15)]">
      <div className="overflow-hidden rounded-[38px] bg-[#fbe7e1]">
        <div className="flex h-13 items-center justify-between rounded-b-[26px] bg-[#8e8e8e]/80 px-6 pt-1 text-xs font-semibold text-[#202020]">
          <span>9:41</span>
          <span className="h-4 w-20 rounded-full bg-[#6f6f6f]" />
          <span className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-sm bg-[#202020]" />
            <span className="h-2 w-4 rounded-sm bg-[#202020]" />
          </span>
        </div>

        <div className="px-2.5 pb-4 pt-2">
          {/* Nút đóng */}
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/70">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              stroke="#202020"
              strokeWidth="1.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 3l8 8M11 3l-8 8" />
            </svg>
          </div>

          {/* Danh sách task */}
          <ul className="mt-3 space-y-2.5">
            {TASKS.map((task) => (
              <li key={task.title} className="rounded-xl bg-white px-3 py-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-full border border-dashed border-[#202020]/40" />
                  <div>
                    <p className="text-[12px] text-[#202020]">{task.title}</p>
                    <div className="mt-1.5 flex items-center gap-2.5 text-[9px]">
                      {task.meta.map((m) => (
                        <span
                          key={m.label}
                          className={`inline-flex items-center gap-1 ${m.color}`}
                        >
                          {m.icon}
                          {m.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Khu vực Listening */}
          <div className="mt-12 text-center">
            <p className="text-[13px] font-semibold text-[#202020]">
              Listening...
            </p>
            <p className="mt-2 text-[12px] text-[#202020]/65">
              Say everything you need to get done.
            </p>

            <div className="mt-5 flex items-center justify-center gap-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
                <span className="flex gap-0.75">
                  <span className="h-3 w-0.75 rounded-sm bg-[#202020]" />
                  <span className="h-3 w-0.75 rounded-sm bg-[#202020]" />
                </span>
              </span>
              <Waveform />
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dc4c3e]">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3.500 8.500l3 3 6-7" />
                </svg>
              </span>
            </div>

            <p className="mt-6 text-[9px] text-[#202020]/60">
              Ramble is a beta feature. Expect some quirks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
