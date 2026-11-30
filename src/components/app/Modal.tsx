import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

type Props = {
  label: string;
  onClose: () => void;
  children: ReactNode;
  widthClass?: string;
};

export default function Modal({
  label,
  onClose,
  children,
  widthClass = "max-w-[440px]",
}: Props) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[16vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={`w-full ${widthClass} rounded-xl bg-white shadow-[0_12px_48px_rgba(0,0,0,0.2)]`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
