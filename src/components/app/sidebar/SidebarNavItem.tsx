import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

const itemClass =
  "flex h-[34px] w-full items-center gap-2.5 rounded-lg px-2 text-left text-[14px] transition-colors";
const idleClass = "text-[#202020] hover:bg-[#202020]/[0.06]";
const activeClass = "bg-[#ffefe5] text-[#c4302b]";

const IconSlot = ({ children }: { children: ReactNode }) => (
  <span className="flex h-6 w-6 shrink-0 items-center justify-center">
    {children}
  </span>
);

// Mục menu chuyển trang (tự tô nền đỏ nhạt khi đang ở trang đó)
export function SidebarLink({
  to,
  icon,
  label,
}: {
  to: string;
  icon: ReactNode;
  label: string;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${itemClass} ${isActive ? activeClass : idleClass}`
      }
    >
      <IconSlot>{icon}</IconSlot>
      <span className="truncate">{label}</span>
    </NavLink>
  );
}

// Mục menu bấm vào chưa chuyển trang (Search, More...)
export function SidebarButton({
  icon,
  label,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${itemClass} ${idleClass}`}
    >
      <IconSlot>{icon}</IconSlot>
      <span className="truncate">{label}</span>
    </button>
  );
}
