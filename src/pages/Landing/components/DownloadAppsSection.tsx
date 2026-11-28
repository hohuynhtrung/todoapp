import type { ReactNode } from "react";

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const PLATFORMS: { label: string; icon: ReactNode }[] = [
  {
    label: "Phone",
    icon: (
      <svg {...iconProps}>
        <rect x="7" y="2" width="10" height="20" rx="2.5" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
  {
    label: "Tablet",
    icon: (
      <svg {...iconProps}>
        <rect x="5" y="2" width="14" height="20" rx="2.5" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
  {
    label: "Wearables",
    icon: (
      <svg {...iconProps}>
        <rect x="7" y="6" width="10" height="12" rx="3" />
        <path d="M9 6l.8-3h4.4L15 6M9 18l.8 3h4.4L15 18" />
      </svg>
    ),
  },
  {
    label: "Browser extensions",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
      </svg>
    ),
  },
  {
    label: "Email add-ons",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

export default function DownloadAppsSection() {
  return (
    <section className=" px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Ảnh thiết bị (bên trái) */}
        <div>
          <img
            src="https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_1344/https%3A%2F%2Fwww.todoist.com%2F_astro%2Fdevice_downloads%402x.B0Fz_xFH.png"
            alt="Todoist trên điện thoại, máy tính bảng và đồng hồ"
            loading="lazy"
            className="w-full"
          />
        </div>

        {/* Nội dung (bên phải) */}
        <div className="max-w-md">
          <h2 className="text-4xl font-bold leading-tight text-[#202020] md:text-[40px]">
            Built for teams rarely
            <br />
            in the same room
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#202020]/60">
            If it’s got a screen, your next task will meet you there. One system
            that goes wherever your team does.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-5">
            {PLATFORMS.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-2 text-base font-medium text-[#202020]"
              >
                <span className="text-[#e44332]">{item.icon}</span>
                {item.label}
              </li>
            ))}
          </ul>

          <a
            href="#"
            className="mt-8 inline-flex items-center rounded-lg bg-[#e44332] px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#c9382a]"
          >
            Download apps
          </a>
        </div>
      </div>
    </section>
  );
}
