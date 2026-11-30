import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { label: string };

export default function IconButton({
  label,
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`flex h-8 w-8 items-center justify-center rounded-md text-[#202020]/60 transition-colors hover:bg-[#202020]/[0.07] hover:text-[#202020] cursor-pointer ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
