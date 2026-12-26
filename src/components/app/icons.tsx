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

export const CalendarIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="4.5" y="5.5" width="15" height="14" rx="2.5" />
    <path d="M4.5 9.5h15M8.5 3.5v3M15.5 3.5v3" />
  </svg>
);

export const FlagIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 20.5V4.5M6 5.5h11l-2.5 3.5 2.5 3.5H6" />
  </svg>
);

export const EditIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M14.5 5.5l4 4M5 19l1-4.2L16.3 4.5a1.4 1.4 0 0 1 2 0l1.2 1.2a1.4 1.4 0 0 1 0 2L9.2 18z" />
  </svg>
);

export const TrashIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 7.5h14M10 4.5h4M7 7.5l.8 11a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4l.8-11M10.5 11v5M13.5 11v5" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="M5.5 12.5l4.2 4.2L18.5 8" />
  </svg>
);

export const BanIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8" />
    <path d="M6.5 17.5l11-11" />
  </svg>
);

export const CheckCircleIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8.2 12.2l2.6 2.6 5-5.2" />
  </svg>
);

export const HashIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M9.500 5L8 19M16 5l-1.500 14M5.500 9.500h14M4.500 14.500h14" />
  </svg>
);

export const DownloadIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 4.5v10M8.500 11l3.500 3.500 3.500-3.500M5 19h14" />
  </svg>
);

export const TagIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4.500 11.500l6.500-6.500a1.500 1.500 0 0 1 1-.5H18a1.500 1.500 0 0 1 1.500 1.500V12a1.500 1.500 0 0 1-.5 1l-6.500 6.500a1.500 1.500 0 0 1-2 0l-5-5a1.500 1.500 0 0 1 0-2z" />
    <circle cx="15" cy="9" r="1" fill="currentColor" />
  </svg>
);

export const StarIcon = ({
  filled = false,
  ...p
}: IconProps & { filled?: boolean }) => (
  <svg {...base} {...p} fill={filled ? "currentColor" : "none"}>
    <path d="M12 4.500l2.200 4.600 5 .7-3.600 3.500.9 5-4.500-2.400-4.500 2.400.9-5-3.600-3.500 5-.7z" />
  </svg>
);

export const GripIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path
      strokeWidth="2.600"
      d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"
    />
  </svg>
);

export const RepeatIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M17 3.500l3 3-3 3M4 11V9.500a3 3 0 0 1 3-3h13M7 20.500l-3-3 3-3M20 13v1.500a3 3 0 0 1-3 3H4" />
  </svg>
);

export const ShareIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
  </svg>
);
