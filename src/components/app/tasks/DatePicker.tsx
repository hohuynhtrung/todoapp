import { usePopover } from "@/hooks/usePopover";
import { BanIcon, CalendarIcon } from "../icons";
import {
  DUE_TONE_CLASS,
  addDays,
  describeDue,
  formatMonthDay,
  formatWeekday,
  nextWeekdayISO,
} from "@/utils/date";

type Props = {
  value: string | null;
  onChange: (value: string | null) => void;
  today: string;
};

export default function DatePicker({ value, onChange, today }: Props) {
  const { open, setOpen, ref, toggle } = usePopover();
  const due = value ? describeDue(value, today) : null;

  const pick = (v: string | null) => {
    onChange(v);
    setOpen(false);
  };

  const hint = (iso: string) =>
    `${formatWeekday(iso, false)} ${formatMonthDay(iso)}`;

  const options = [
    { key: "today", label: "Today", date: today, color: "#058527" },
    {
      key: "tomorrow",
      label: "Tomorrow",
      date: addDays(today, 1),
      color: "#ad6200",
    },
    {
      key: "weekend",
      label: "This weekend",
      date: nextWeekdayISO(today, 6),
      color: "#246fe0",
    },
    {
      key: "next-week",
      label: "Next week",
      date: nextWeekdayISO(today, 1),
      color: "#692fc2",
    },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`flex h-7 items-center gap-1.5 rounded-md border border-[#202020]/20 px-2 text-[13px] hover:bg-[#202020]/4 ${
          due ? DUE_TONE_CLASS[due.tone] : "text-[#202020]/60"
        }`}
      >
        <CalendarIcon width={16} height={16} />
        {due ? due.label : "Date"}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Due date"
          className="absolute left-0 top-full z-30 mt-1 w-64 rounded-lg border border-[#202020]/10 bg-white py-1 shadow-lg"
        >
          {options.map((o) => (
            <button
              key={o.key}
              type="button"
              onClick={() => pick(o.date)}
              className="flex h-9 w-full items-center gap-2.5 px-3 text-left text-[14px] hover:bg-[#202020]/5"
            >
              <CalendarIcon width={18} height={18} style={{ color: o.color }} />
              <span className="flex-1">{o.label}</span>
              <span className="text-[12px] text-[#202020]/50">
                {hint(o.date)}
              </span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => pick(null)}
            className="flex h-9 w-full items-center gap-2.5 border-t border-[#202020]/10 px-3 text-left text-[14px] hover:bg-[#202020]/5"
          >
            <BanIcon width={18} height={18} className="text-[#202020]/50" />
            No date
          </button>

          <label className="block border-t border-[#202020]/10 px-3 py-2 text-[12px] text-[#202020]/60">
            Pick a date
            <input
              type="date"
              value={value ?? ""}
              onChange={(e) => {
                const v = e.target.value;
                // Chỉ nhận khi đã gõ đủ năm (tránh nhận giá trị dở dang như 0002-12-03)
                if (v.length === 10 && Number(v.slice(0, 4)) >= 2000)
                  onChange(v);
              }}
              className="mt-1 w-full rounded-md border border-[#202020]/20 px-2 py-1 text-[14px] text-[#202020]"
            />
          </label>
        </div>
      )}
    </div>
  );
}
