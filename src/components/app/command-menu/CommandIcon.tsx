import type { ReactNode } from "react";

export type IconName =
  | "search"
  | "inbox"
  | "today"
  | "upcoming"
  | "home"
  | "filters"
  | "completed"
  | "reporting"
  | "projects"
  | "section"
  | "label"
  | "add"
  | "addProject"
  | "collapse"
  | "layout"
  | "comments"
  | "templates"
  | "import"
  | "export"
  | "email"
  | "productivity"
  | "bell"
  | "user"
  | "settings"
  | "keyboard"
  | "link"
  | "print"
  | "menu"
  | "sparkle"
  | "theme"
  | "sidebar"
  | "quickAdd"
  | "reminders"
  | "backups"
  | "subscription"
  | "integrations";

// Icon nét mảnh, bám theo phong cách icon 24px của Todoist
const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const ICONS: Record<IconName, () => ReactNode> = {
  // ---- 4 icon dưới đây dùng đúng path lấy từ devtools ----
  search: () => (
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.29 15.584a7 7 0 1 0-.707.707l3.563 3.563a.5.5 0 0 0 .708-.707zM11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12"
    />
  ),
  inbox: () => (
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.062 4h7.876a2 2 0 0 1 1.94 1.515l2.062 8.246q.06.24.06.486V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3.754a2 2 0 0 1 .06-.485L6.12 5.515A2 2 0 0 1 8.061 4m0 1a1 1 0 0 0-.97.758L5.03 14.004a1 1 0 0 0-.03.242V18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.754a1 1 0 0 0-.03-.242L16.91 5.758a1 1 0 0 0-.97-.758zm6.643 10a2.75 2.75 0 0 1-5.41 0H7a.5.5 0 1 1 0-1h2.75a.5.5 0 0 1 .5.5 1.75 1.75 0 1 0 3.5 0 .5.5 0 0 1 .5-.5H17a.5.5 0 0 1 0 1z"
    />
  ),
  upcoming: () => (
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m0 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1zm10 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-3-1a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-5 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2m9-5a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-5 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-3-1a1 1 0 1 1-2 0 1 1 0 0 1 2 0M7 8a.5.5 0 0 0 0 1h10a.5.5 0 0 0 0-1z"
    />
  ),
  today: () => (
    <g fill="currentColor" fillRule="evenodd">
      <path
        fillRule="nonzero"
        d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H6zm1 3h10a.5.5 0 1 1 0 1H7a.5.5 0 0 1 0-1z"
      />
      <text fontSize="9" fontWeight="500" transform="translate(4 2)">
        <tspan x="8" y="15" textAnchor="middle">
          {new Date().getDate()}
        </tspan>
      </text>
    </g>
  ),

  // ---- các icon còn lại vẽ lại bằng nét mảnh ----
  home: () => (
    <g {...S}>
      <path d="M4.5 11.5L12 4.5l7.5 7M6.5 10v9.5h11V10M10 19.5V14h4v5.5" />
    </g>
  ),
  filters: () => (
    <g {...S}>
      <rect x="4.5" y="4.5" width="6" height="6" rx="1.5" />
      <rect x="13.5" y="4.5" width="6" height="6" rx="1.5" />
      <rect x="4.5" y="13.5" width="6" height="6" rx="1.5" />
      <rect x="13.5" y="13.5" width="6" height="6" rx="1.5" />
    </g>
  ),
  completed: () => (
    <g {...S}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.2 12.2l2.6 2.6 5-5.2" />
    </g>
  ),
  reporting: () => (
    <g {...S}>
      <rect x="4.5" y="5.5" width="15" height="13" rx="2" />
      <path d="M4.5 12h3l1.5-3 2.5 6 2-5 1 2h5" />
    </g>
  ),
  projects: () => (
    <g {...S}>
      <path d="M10.5 6h9M10.5 12h9M10.5 18h9" />
      <circle cx="5.8" cy="6" r="1" fill="currentColor" />
      <circle cx="5.8" cy="12" r="1" fill="currentColor" />
      <circle cx="5.8" cy="18" r="1" fill="currentColor" />
    </g>
  ),
  section: () => (
    <g {...S}>
      <path d="M4.5 3.5h15M4.5 20.5h15" />
      <rect x="4.5" y="6.5" width="15" height="11" rx="2" />
    </g>
  ),
  label: () => (
    <g {...S}>
      <path d="M4.3 11.7l6.7-6.7a1.5 1.5 0 0 1 1-.5h6a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-.5 1l-6.7 6.7a1.5 1.5 0 0 1-2.1 0l-5.4-5.4a1.5 1.5 0 0 1 0-2.1z" />
      <circle cx="15" cy="9" r="1" fill="currentColor" />
    </g>
  ),
  add: () => (
    <g {...S}>
      <path d="M12 5.5v13M5.5 12h13" />
    </g>
  ),
  addProject: () => (
    <g {...S}>
      <path d="M10 5.5l-1 13M15 5.5l-1 13M6.5 9.5H18M6 14.5h11.5" />
    </g>
  ),
  collapse: () => (
    <g {...S}>
      <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
    </g>
  ),
  layout: () => (
    <g {...S}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" />
      <path d="M9 8v8M12 8v8M15 8v8" />
    </g>
  ),
  comments: () => (
    <g {...S}>
      <path d="M5 5.5h14A1.5 1.5 0 0 1 20.5 7v9a1.5 1.5 0 0 1-1.5 1.5h-4.5L11 21v-3.5H5A1.5 1.5 0 0 1 3.5 16V7A1.5 1.5 0 0 1 5 5.5z" />
    </g>
  ),
  templates: () => (
    <g {...S}>
      <path d="M7 3.5h7l4 4v13H7zM14 3.5v4h4" />
    </g>
  ),
  import: () => (
    <g {...S}>
      <path d="M12 4.5v10M8.5 11l3.5 3.5 3.5-3.5M5 19h14" />
    </g>
  ),
  export: () => (
    <g {...S}>
      <path d="M12 15V5M8.5 8.5L12 5l3.5 3.5M5 15v3a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18v-3" />
    </g>
  ),
  email: () => (
    <g {...S}>
      <rect x="4.5" y="5.5" width="15" height="13" rx="2" />
      <path d="M6.5 8l5.5 4.5L17.5 8" />
    </g>
  ),
  productivity: () => (
    <g {...S}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6.5 14.5l3-3 2.5 2.5 4.5-4.5M13.5 9.5h3v3" />
    </g>
  ),
  bell: () => (
    <g {...S}>
      <path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5zM10 20a2 2 0 0 0 4 0" />
    </g>
  ),
  user: () => (
    <g {...S}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="10" r="3" />
      <path d="M6.5 17.5c1.5-1.8 3.4-2.5 5.5-2.5s4 .7 5.5 2.5" />
    </g>
  ),
  settings: () => (
    <g {...S}>
      <circle cx="12" cy="12" r="3.2" />
      <circle cx="12" cy="12" r="7" />
      <path d="M12 3.5v2.3M12 18.2v2.3M3.5 12h2.3M18.2 12h2.3" />
    </g>
  ),
  keyboard: () => (
    <g {...S}>
      <rect x="3.5" y="6.5" width="17" height="11" rx="2" />
      <path d="M7 10h.01M10 10h.01M13 10h.01M16 10h.01M8 14h8" />
    </g>
  ),
  link: () => (
    <g {...S}>
      <path d="M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1M14 10a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1" />
    </g>
  ),
  print: () => (
    <g {...S}>
      <path d="M7 9V4.5h10V9M7 17H5.5A1.5 1.5 0 0 1 4 15.5v-5A1.5 1.5 0 0 1 5.5 9h13a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H17" />
      <rect x="7" y="14" width="10" height="6" rx="1" />
    </g>
  ),
  menu: () => (
    <g {...S}>
      <path d="M4.5 5.5h15M4.5 11.5h15M4.5 17.5h15" />
    </g>
  ),
  sparkle: () => (
    <g {...S}>
      <path d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8z" />
    </g>
  ),
  theme: () => (
    <g {...S}>
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-1 1.5-2.2-.5-1.1.2-2.3 1.5-2.3h2a3.5 3.5 0 0 0 3.5-3.5C20.5 7 16.7 3.5 12 3.5z" />
      <circle cx="8" cy="11" r=".6" fill="currentColor" />
      <circle cx="10.5" cy="7.5" r=".6" fill="currentColor" />
      <circle cx="15" cy="8" r=".6" fill="currentColor" />
    </g>
  ),
  sidebar: () => (
    <g {...S}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M9.5 4.5v15" />
    </g>
  ),
  quickAdd: () => (
    <g {...S}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="3" />
      <path d="M12 9v6M9 12h6" />
    </g>
  ),
  reminders: () => (
    <g {...S}>
      <circle cx="12" cy="13" r="6.5" />
      <path d="M12 10v3.5h2.5M5 5.5L3.5 7M19 5.5L20.5 7" />
    </g>
  ),
  backups: () => (
    <g {...S}>
      <path d="M7 18a4 4 0 0 1-.6-7.9 5.5 5.5 0 0 1 10.6 1.4A3.3 3.3 0 0 1 17 18M12 20v-7M9.5 15l2.5-2.5 2.5 2.5" />
    </g>
  ),
  subscription: () => (
    <g {...S}>
      <rect x="3.5" y="6.5" width="17" height="11" rx="2" />
      <path d="M3.5 10.5h17" />
    </g>
  ),
  integrations: () => (
    <g {...S}>
      <path d="M4.5 5.5h5.2a2 2 0 1 1 4 0h5.8v5.2a2 2 0 1 0 0 4v4.8H4.5z" />
    </g>
  ),
};

type Props = { name: IconName; size?: number; className?: string };

export default function CommandIcon({
  name,
  size = 20,
  className = "",
}: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      {ICONS[name]()}
    </svg>
  );
}
