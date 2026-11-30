import { usePopover } from "@/hooks/usePopover";
import { CheckIcon, FlagIcon } from "../icons";
import { PRIORITIES, priorityColor } from "./priority";
import type { Priority } from "@/types/task";

type Props = { value: Priority; onChange: (value: Priority) => void };

export default function PriorityPicker({ value, onChange }: Props) {
  const { open, setOpen, ref, toggle } = usePopover();

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-7 items-center gap-1.5 rounded-md border border-[#202020]/20 px-2 text-[13px] text-[#202020]/60 hover:bg-[#202020]/4"
      >
        <FlagIcon
          width={16}
          height={16}
          style={{ color: priorityColor(value) }}
        />
        {value === 4 ? "Priority" : `P${value}`}
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Priority"
          className="absolute left-0 top-full z-30 mt-1 w-44 rounded-lg border border-[#202020]/10 bg-white py-1 shadow-lg"
        >
          {PRIORITIES.map((p) => (
            <li key={p.value} role="option" aria-selected={p.value === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(p.value);
                  setOpen(false);
                }}
                className="flex h-9 w-full items-center gap-2.5 px-3 text-left text-[14px] hover:bg-[#202020]/5"
              >
                <FlagIcon width={18} height={18} style={{ color: p.color }} />
                <span className="flex-1">{p.label}</span>
                {p.value === value && (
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
