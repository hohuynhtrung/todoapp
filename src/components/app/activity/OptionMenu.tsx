import type { ReactNode } from "react";
import { usePopover } from "@/hooks/usePopover";
import { CheckIcon } from "../icons";
import type { Option } from "./options";

type Props<T extends string> = {
  label: string; // tên cho trình đọc màn hình
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
  trigger: ReactNode;
  triggerClassName: string;
  menuClassName?: string;
};

export default function OptionMenu<T extends string>({
  label,
  value,
  options,
  onChange,
  trigger,
  triggerClassName,
  menuClassName = "w-56",
}: Props<T>) {
  const { open, setOpen, ref, toggle } = usePopover();

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        className={triggerClassName}
      >
        {trigger}
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className={`absolute left-0 top-full z-30 mt-1 max-h-72 overflow-y-auto rounded-lg border border-[#202020]/10 bg-white py-1 shadow-lg ${menuClassName}`}
        >
          {options.map((o) => (
            <li
              key={o.value}
              role="option"
              aria-selected={o.value === value}
              aria-disabled={o.disabled}
            >
              <button
                type="button"
                disabled={o.disabled}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className="flex h-9 w-full items-center gap-2.5 px-3 text-left text-[14px] hover:bg-[#202020]/[0.05] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-transparent"
              >
                {o.icon}
                <span className="min-w-0 flex-1 truncate">{o.label}</span>
                {o.hint && (
                  <span className="text-[11px] text-[#202020]/50">
                    {o.hint}
                  </span>
                )}
                {o.value === value && (
                  <CheckIcon
                    width={16}
                    height={16}
                    className="text-[#202020]/60"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
