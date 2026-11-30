import { createContext, useContext } from "react";

export type ToastOptions = {
  actionLabel?: string;
  onAction?: () => void;
  tone?: "default" | "error";
};

export type ToastContextValue = {
  show: (message: string, options?: ToastOptions) => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
