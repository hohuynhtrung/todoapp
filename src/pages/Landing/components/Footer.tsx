const COLUMNS: {
  title: string;
  links: { label: string; badge?: string }[];
}[] = [
  {
    title: "Get started",
    links: [
      { label: "Download apps" },
      { label: "Pricing" },
      { label: "Templates" },
      { label: "Teams Toolkit" },
      { label: "Help center" },
      { label: "Compare" },
      { label: "Import from Microsoft To Do" },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "For individuals" },
      { label: "For businesses" },
      { label: "Real estate" },
      { label: "Agencies" },
      { label: "Law firms" },
      { label: "For founders" },
    ],
  },
  {
    title: "Integrations & AI",
    links: [
      { label: "AI tools" },
      { label: "AI agents" },
      { label: "Integrations" },
      { label: "Developer API" },
      { label: "Status" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Productivity quiz" },
      { label: "Customer stories" },
      { label: "Inspiration Hub" },
      { label: "Task management" },
      { label: "Time management" },
      { label: "Habit forming" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us" },
      { label: "Careers", badge: "We’re hiring!" },
      { label: "Press" },
      { label: "Channel partners" },
    ],
  },
];

const LEGAL = [
  "Security",
  "Trust center",
  "Privacy",
  "Terms",
  "Cookie preferences",
  "Your Privacy Choices",
];

const LogoMark = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
    <rect width="30" height="30" rx="7" fill="#202020" />
    <path
      d="M7 10l8 4.5 8-5M7 15.5l8 4.5 8-5M7 21l8 4.5 8-5"
      stroke="#fff"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      transform="translate(0 -3)"
    />
  </svg>
);

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
};

const SOCIALS = [
  {
    label: "YouTube",
    icon: (
      <svg {...iconProps}>
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    icon: (
      <svg {...iconProps}>
        <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2.5 6.5V18h2.6V9.5H6.5zM7.8 5.8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 9.5V18h2.6v-4.3c0-1.1.5-1.9 1.5-1.9s1.3.8 1.3 1.9V18H19v-4.8c0-2.2-1.2-3.9-3-3.9-1 0-1.8.5-2.4 1.3V9.5H11z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    icon: (
      <svg {...iconProps}>
        <path d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zm0 2A2.5 2.5 0 0 0 5 7.5v9A2.5 2.5 0 0 0 7.5 19h9a2.5 2.5 0 0 0 2.5-2.5v-9A2.5 2.5 0 0 0 16.5 5h-9zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.8-3.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
      </svg>
    ),
  },
  {
    label: "Reddit",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5.2 8.6a1.5 1.5 0 0 1 .6 2.8c0 .2.1.4.1.6 0 2.4-2.7 4.3-5.9 4.3S6 16.4 6 14c0-.2 0-.4.1-.6a1.5 1.5 0 1 1 1.6-2.4c.9-.6 2.100-1 3.400-1l.7-3.200 2.200.5a1.1 1.1 0 1 1-.1.8l-1.600-.4-.5 2.300c1.200.1 2.300.5 3.200 1a1.500 1.500 0 0 1 2.200-.3zM9.300 12.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm5.400 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-4.600 3.300c.5.400 1.200.700 1.900.700s1.400-.2 1.900-.7" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#fff6f0] px-6 pb-8 pt-20 text-[#202020]">
      <div className="mx-auto max-w-6xl">
        {/* Hàng 1: các cột link */}
        <div className="border-t border-[#202020]/15 pt-12">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-sm font-bold">{col.title}</h3>
                <ul className="mt-7 space-y-4.5">
                  {col.links.map((link) => (
                    <li key={link.label} className="flex items-center gap-2">
                      <a
                        href="#"
                        className="text-[15px] text-[#202020]/65 transition-colors hover:text-[#202020]"
                      >
                        {link.label}
                      </a>
                      {link.badge && (
                        <span className="rounded bg-[#dcf2dc] px-2 py-1 text-xs font-medium text-[#2f6b36]">
                          {link.badge}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Hàng 2: logo + khẩu hiệu + mạng xã hội */}
        <div className="mt-14 flex flex-col gap-6 border-t border-[#202020]/15 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="flex items-center gap-2"
              aria-label="Todoist"
            >
              <LogoMark />
              <span className="text-2xl font-bold tracking-tight">todoist</span>
            </a>
            <p className="text-base text-[#202020]/60">
              Join millions of people who organize work and life with Todoist.
            </p>
          </div>

          <ul className="flex items-center gap-5">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href="#"
                  aria-label={s.label}
                  className="text-[#202020] hover:opacity-70"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Hàng 3: link pháp lý + ngôn ngữ */}
        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center text-xs text-[#202020]/65">
            {LEGAL.map((item) => (
              <a
                key={item}
                href="#"
                className="mr-2 border-l border-[#1a5fa8]/50 pl-2 first:border-l-0 first:pl-0 hover:text-[#202020]"
              >
                {item}
              </a>
            ))}
            <span className="ml-1">© Todoist Inc.</span>
          </div>

          <label className="relative inline-flex w-fit items-center rounded-lg bg-[#202020]/[0.07] px-3 py-2.5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#202020"
              strokeOpacity=".45"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.500 2.700 3.800 5.700 3.800 9s-1.300 6.300-3.800 9c-2.500-2.700-3.800-5.700-3.800-9S9.500 5.700 12 3z" />
            </svg>
            <select
              defaultValue="en"
              className="ml-2 w-32 cursor-pointer appearance-none bg-transparent text-sm font-medium outline-none"
              aria-label="Language"
            >
              <option value="en">English</option>
              <option value="vi">Tiếng Việt</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
            <svg
              width="10"
              height="14"
              viewBox="0 0 10 14"
              fill="none"
              stroke="#202020"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute right-3"
              aria-hidden="true"
            >
              <path d="M2 5l3-3 3 3M2 9l3 3 3-3" />
            </svg>
          </label>
        </div>
      </div>
    </footer>
  );
}
