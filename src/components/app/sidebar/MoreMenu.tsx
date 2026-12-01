import { NavLink } from "react-router-dom";
import { usePopover } from "@/hooks/usePopover";
import CommandIcon from "../command-menu/CommandIcon";
import { MoreIcon } from "../icons";
import { activeClass, idleClass, itemClass } from "./SidebarNavItem";

const ITEMS = [
  {
    to: "/app/filters-labels",
    label: "Filters & Labels",
    icon: "filters" as const,
  },
  { to: "/app/completed", label: "Reporting", icon: "reporting" as const },
];

export default function MoreMenu() {
  const { open, setOpen, ref, toggle } = usePopover();

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`${itemClass} ${open ? "bg-[#202020]/6" : idleClass}`}
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center">
          <MoreIcon />
        </span>
        <span className="truncate">More</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute inset-x-0 top-full z-30 mt-1 rounded-lg border border-[#202020]/10 bg-white p-1 shadow-lg"
        >
          {ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              role="menuitem"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex h-9 items-center gap-2.5 rounded-md px-2.5 text-[14px] ${
                  isActive ? activeClass : "hover:bg-[#202020]/6"
                }`
              }
            >
              <CommandIcon name={item.icon} size={20} />
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}
