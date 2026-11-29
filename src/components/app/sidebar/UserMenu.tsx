import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { ChevronDownIcon } from "../icons";

export default function UserMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Bấm ra ngoài hoặc nhấn Esc thì đóng menu
  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate("/auth/login", { replace: true });
  };

  const name = user?.name ?? "";
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <div ref={ref} className="relative min-w-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex max-w-full items-center gap-2 rounded-md px-1.5 py-1 hover:bg-[#202020]/[0.06]"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#6a9f2f] text-sm font-semibold text-white">
          {initial}
        </span>
        <span className="truncate text-sm font-semibold">{name}</span>
        <ChevronDownIcon className="shrink-0 text-[#202020]/60" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full z-20 mt-1 w-56 rounded-lg border border-[#202020]/10 bg-white p-1 shadow-lg"
        >
          <div className="px-3 py-2">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="truncate text-xs text-[#202020]/60">{user?.email}</p>
          </div>
          <div className="my-1 border-t border-[#202020]/10" />
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="w-full rounded-md px-3 py-2 text-left text-sm text-[#c4302b] hover:bg-[#ffefe5]"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
