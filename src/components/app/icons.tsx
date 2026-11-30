import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const SearchIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
);

export const InboxIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 13l2.2-7a1.5 1.5 0 0 1 1.4-1h8.8a1.5 1.5 0 0 1 1.4 1L20 13v5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z" />
    <path d="M4 13h4.5a3.5 3.5 0 0 0 7 0H20" />
  </svg>
);

// Icon "Today" hiển thị đúng ngày hiện tại trong tháng
export const TodayIcon = ({ day, ...p }: IconProps & { day: number }) => (
  <svg {...base} {...p}>
    <rect x="4" y="4.5" width="16" height="15" rx="2.5" />
    <path d="M4 8.5h16" />
    <text
      x="12"
      y="16.5"
      textAnchor="middle"
      fontSize="7.5"
      fontWeight="600"
      fill="currentColor"
      stroke="none"
    >
      {day}
    </text>
  </svg>
);

export const UpcomingIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="4" y="4.5" width="16" height="15" rx="2.5" />
    <path d="M4 8.5h16" />
    <path
      strokeWidth="2"
      d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"
    />
  </svg>
);

export const MoreIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path strokeWidth="2.4" d="M5 12h.01M12 12h.01M19 12h.01" />
  </svg>
);

export const BellIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 1.5h-15z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </svg>
);

export const SidebarToggleIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <path d="M9.5 4.5v15" />
  </svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <svg {...base} width={14} height={14} {...p}>
    <path d="M7 10l5 5 5-5" />
  </svg>
);

export const PlusIcon = (p: IconProps) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const WaveformIcon = (p: IconProps) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="M3 9v6M7.500 4v16M12 8v8M16.500 5v14M21 9.500v5" />
  </svg>
);

export const ExternalLinkIcon = (p: IconProps) => (
  <svg {...base} width={18} height={18} {...p}>
    <path d="M13 5h6v6M19 5l-8 8M17 14v4a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V9a1.5 1.5 0 0 1 1.5-1.5H10" />
  </svg>
);

export const HelpIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 1-1 1.700M12 16.500h.01" />
  </svg>
);

export const DisplayIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="4" y="4.5" width="16" height="15" rx="2.5" />
    <path d="M8 9.500h8M8 13h8M8 16.500h5" />
  </svg>
);

export const CommentIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5.500 5h13A1.500 1.500 0 0 1 20 6.500v8a1.500 1.500 0 0 1-1.500 1.500H11l-4 3.500V16H5.500A1.500 1.500 0 0 1 4 14.500v-8A1.500 1.500 0 0 1 5.500 5z" />
  </svg>
);

export const MarkReadIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3.500 10.500l2.800 2.800 5.200-6.300" />
    <path d="M14 8h6.500M12.500 13h8M8 18h12.500" />
  </svg>
);
