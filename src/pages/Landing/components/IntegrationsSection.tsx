import type { ReactNode } from "react";

/* ---------- Logo (SVG đơn giản, bạn có thể thay bằng logo thật) ---------- */

const Asterisk = ({ color, lines }: { color: string; lines: number }) => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    stroke={color}
    strokeWidth="3"
    strokeLinecap="round"
  >
    {Array.from({ length: lines }).map((_, i) => (
      <line
        key={i}
        x1="20"
        y1="4"
        x2="20"
        y2="36"
        transform={`rotate(${(180 / lines) * i} 20 20)`}
      />
    ))}
  </svg>
);

const ChatGPTLogo = () => (
  <svg
    width="36"
    height="36"
    viewBox="0 0 40 40"
    fill="none"
    stroke="#111"
    strokeWidth="2.2"
  >
    {[0, 60, 120].map((r) => (
      <rect
        key={r}
        x="9"
        y="4"
        width="22"
        height="32"
        rx="11"
        transform={`rotate(${r} 20 20)`}
      />
    ))}
  </svg>
);

const GoogleCalendarLogo = () => (
  <svg width="36" height="36" viewBox="0 0 40 40">
    <rect
      x="4"
      y="4"
      width="32"
      height="32"
      rx="6"
      fill="#fff"
      stroke="#4285f4"
      strokeWidth="4"
    />
    <path d="M4 30h14v6H10a6 6 0 0 1-6-6z" fill="#34a853" />
    <path d="M30 36v-8h6v2a6 6 0 0 1-6 6z" fill="#ea4335" />
    <rect x="30" y="4" width="6" height="14" fill="#fbbc04" />
    <rect
      x="14"
      y="14"
      width="12"
      height="12"
      rx="2"
      fill="#4285f4"
      opacity=".15"
    />
  </svg>
);

const TeamsLogo = () => (
  <svg width="38" height="38" viewBox="0 0 40 40">
    <circle cx="29" cy="11" r="5" fill="#7b83eb" />
    <rect x="22" y="17" width="16" height="15" rx="5" fill="#7b83eb" />
    <circle cx="16" cy="10" r="6" fill="#5059c9" />
    <rect x="4" y="16" width="24" height="20" rx="4" fill="#4b53bc" />
    <text
      x="16"
      y="31"
      textAnchor="middle"
      fontSize="14"
      fontWeight="700"
      fill="#fff"
    >
      T
    </text>
  </svg>
);

const ChromeLogo = () => (
  <div
    className="flex h-10 w-10 items-center justify-center rounded-full"
    style={{
      background:
        "conic-gradient(#ea4335 0 33%, #fbbc04 0 66%, #34a853 0 100%)",
    }}
  >
    <div className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white">
      <div className="h-3 w-3 rounded-full bg-[#4285f4]" />
    </div>
  </div>
);

const SlackLogo = () => (
  <svg width="38" height="38" viewBox="0 0 40 40">
    <rect x="16" y="4" width="8" height="14" rx="4" fill="#36c5f0" />
    <rect x="22" y="16" width="14" height="8" rx="4" fill="#2eb67d" />
    <rect x="16" y="22" width="8" height="14" rx="4" fill="#ecb22e" />
    <rect x="4" y="16" width="14" height="8" rx="4" fill="#e01e5a" />
  </svg>
);

const N8nLogo = () => (
  <svg
    width="40"
    height="24"
    viewBox="0 0 40 24"
    fill="none"
    stroke="#ea4b71"
    strokeWidth="2.5"
    strokeLinecap="round"
  >
    <circle cx="6" cy="12" r="3" />
    <circle cx="20" cy="12" r="3" />
    <circle cx="34" cy="5" r="3" />
    <circle cx="34" cy="19" r="3" />
    <path d="M9 12h8M23 12h4l8-6M27 12h4l3 6" />
  </svg>
);

const OutlookLogo = () => (
  <svg width="40" height="40" viewBox="0 0 40 40">
    <path d="M10 8l12-4 14 8v6H10z" fill="#28a8ea" />
    <rect x="10" y="16" width="26" height="18" rx="3" fill="#0a6cc4" />
    <rect x="3" y="14" width="20" height="20" rx="4" fill="#0f5ebd" />
    <circle cx="13" cy="24" r="5" fill="none" stroke="#fff" strokeWidth="3" />
  </svg>
);

/* ---------- Dữ liệu ---------- */

const TOP_ROW: { name: string; icon: ReactNode }[] = [
  { name: "Claude", icon: <Asterisk color="#d97757" lines={6} /> },
  { name: "ChatGPT", icon: <ChatGPTLogo /> },
];

const GRID_LOGOS: { name: string; icon: ReactNode }[][] = [
  [
    { name: "Google Calendar", icon: <GoogleCalendarLogo /> },
    { name: "Microsoft Teams", icon: <TeamsLogo /> },
    { name: "Zapier", icon: <Asterisk color="#ff4f00" lines={4} /> },
    { name: "Chrome", icon: <ChromeLogo /> },
  ],
  [
    { name: "Slack", icon: <SlackLogo /> },
    { name: "n8n", icon: <N8nLogo /> },
    { name: "Outlook", icon: <OutlookLogo /> },
  ],
];

const DEV_TOOLS = [
  {
    title: "API",
    description:
      "Automate the routines only your business has, built straight on your team’s tasks.",
    link: "Read the API docs",
    href: "#",
    icon: (
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#202020]">
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <rect x="4" y="3" width="20" height="22" rx="5" />
          <path d="M9 10l4 2 6-3M9 15l4 2 6-3M9 20l4 2 6-3" />
        </svg>
      </div>
    ),
  },
  {
    title: "CLI",
    description: "Run your team’s daily routines from the command line.",
    link: "Install the CLI",
    href: "#",
    icon: (
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#171717]">
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <rect x="4" y="5" width="12" height="14" rx="3" fill="#e44332" />
          <path
            d="M7 10l3 1.5 3-2M7 14l3 1.5 3-2"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="18" y="22" width="8" height="2.5" rx="1" fill="#e44332" />
        </svg>
      </div>
    ),
  },
  {
    title: "MCP server",
    description: "Let your AI agent work from the team’s to-do list.",
    link: "Set up the MCP server",
    href: "#",
    icon: (
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
        stroke="#111"
        strokeWidth="3.5"
        strokeLinecap="round"
      >
        <path d="M18 34l16-16a6 6 0 0 1 9 9L24 46a10 10 0 0 1-14-14L28 14" />
        <path d="M22 38l14-14" />
      </svg>
    ),
  },
];

/* ---------- Component ---------- */

const Chevron = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 3l4 4-4 4" />
  </svg>
);

const logoTile =
  "flex h-[89px] w-[89px] items-center justify-center rounded-2xl border border-[#202020]/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]";

export default function IntegrationsSection() {
  return (
    <section className=" px-6 py-20 md:py-28">
      {/* Header */}
      <header className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold text-[#c4302b]">
          For systems people
        </p>
        <h2 className="mt-4 text-4xl font-bold leading-tight text-[#202020] md:text-5xl">
          Wire your stack in, and through, Todoist
        </h2>
        <p className="mt-6 text-lg font-medium text-[#202020]/60">
          Todoist works with the tools your team already uses. Now all your
          tasks are in one place.
        </p>
      </header>

      {/* Cards */}
      <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2">
        {/* Left card */}
        <div className="flex flex-col items-center rounded-2xl border border-[#202020]/10 bg-[#fff8ea] px-6 py-8">
          <h3 className="text-xl font-bold text-[#202020]">
            Create your perfect workflow
          </h3>

          <div className="mt-10 flex flex-col items-center gap-3">
            {/* Hàng 1: 2 tile rộng có tên */}
            <div className="flex gap-3">
              {TOP_ROW.map((item) => (
                <div
                  key={item.name}
                  className="flex h-16.75 items-center gap-3 rounded-2xl border border-[#202020]/10 bg-white px-9 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  {item.icon}
                  <span className="text-lg font-semibold text-[#202020]">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Hàng 2 + 3: tile vuông */}
            {GRID_LOGOS.map((row, i) => (
              <div key={i} className="flex gap-3">
                {row.map((item) => (
                  <div key={item.name} className={logoTile} title={item.name}>
                    {item.icon}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* "... and many more!" + mũi tên vẽ tay */}
          <div className="mt-8 self-end pr-4">
            <p
              className="text-lg text-[#202020]/60"
              style={{ fontFamily: "'Caveat', 'Comic Sans MS', cursive" }}
            >
              … and many more!
            </p>
          </div>
          <svg
            width="90"
            height="60"
            viewBox="0 0 90 60"
            fill="none"
            stroke="#7a7a6a"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="-mt-1 self-center"
          >
            <path d="M70 6C40 4 10 14 14 34c1 6 4 12 8 18" />
            <path d="M12 44l10 8 4-12" />
          </svg>

          <a
            href="#"
            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#1a5fa8] hover:underline"
          >
            Explore all integrations <Chevron />
          </a>
        </div>

        {/* Right card */}
        <div className="rounded-2xl border border-[#202020]/10 bg-[#fff4ef] px-6 py-8">
          <h3 className="text-center text-xl font-bold text-[#202020]">
            Connect via developer tools
          </h3>

          <ul className="mt-8 space-y-4">
            {DEV_TOOLS.map((tool) => (
              <li
                key={tool.title}
                className="flex items-start gap-4 rounded-lg border border-[#202020]/10 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              >
                <div className="shrink-0">{tool.icon}</div>
                <div>
                  <h4 className="font-semibold text-[#202020]">{tool.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#202020]/60">
                    {tool.description}
                  </p>
                  <a
                    href={tool.href}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#1a5fa8] hover:underline"
                  >
                    {tool.link} <Chevron />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
