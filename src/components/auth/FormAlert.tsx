import type { ReactNode } from "react";

type Props = { variant?: "error" | "success"; children: ReactNode };

export default function FormAlert({ variant = "error", children }: Props) {
  const color =
    variant === "error"
      ? "bg-[#fdeceb] text-[#b3261e]"
      : "bg-[#e7f5e8] text-[#1f6b2c]";
  return (
    <p
      role={variant === "error" ? "alert" : "status"}
      className={`rounded-md px-3 py-2 text-sm ${color}`}
    >
      {children}
    </p>
  );
}
