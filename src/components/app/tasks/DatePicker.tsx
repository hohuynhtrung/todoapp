import { useState } from "react";
import { usePopover } from "@/hooks/usePopover";
import {
  DUE_TONE_CLASS,
  addDays,
  describeDue,
  formatMonthDay,
  formatWeekday,
  nextWeekdayISO,
} from "@/utils/date";
import { capitalize, parseRecurrence } from "@/utils/recurrence-parser";
import type { Recurrence } from "@/utils/recurrence-core";
import { BanIcon, CalendarIcon, RepeatIcon } from "../icons";

const PRESETS = [
  "every day",
  "every weekday",
  "every week",
  "every month",
  "every year",
];

type Props = {
  value: string | null;
  recurrence: Recurrence | null;
  onChange: (value: string | null) => void;
  onRecurrenceChange: (rule: Recurrence | null) => void;
  today: string;
};

export default function DatePicker({
  value,
  recurrence,
  onChange,
  onRecurrenceChange,
  today,
}: Props) {
  const { open, setOpen, ref, toggle } = usePopover();
  const [repeatText, setRepeatText] = useState("");
  const [repeatError, setRepeatError] = useState("");
  const due = value ? describeDue(value, today) : null;

  const pick = (v: string | null) => {
    onChange(v);
    if (v === null) onRecurrenceChange(null); // bỏ ngày thì cũng bỏ lặp lại
    setOpen(false);
  };

  const applyRepeat = (text: string) => {
    const rule = parseRecurrence(text);
    if (!rule) {
      setRepeatError("Try “every monday” or “every 2 weeks”.");
      return;
    }
    setRepeatError("");
    setRepeatText("");
    onRecurrenceChange(rule);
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

  const buttonLabel = recurrence
    ? capitalize(recurrence.text)
    : due
      ? due.label
      : "Date";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`flex h-7 max-w-60 items-center gap-1.5 rounded-md border border-[#202020]/20 px-2 text-[13px] hover:bg-[#202020]/4 ${
          due ? DUE_TONE_CLASS[due.tone] : "text-[#202020]/60"
        }`}
      >
        {recurrence ? (
          <RepeatIcon width={16} height={16} className="shrink-0" />
        ) : (
          <CalendarIcon width={16} height={16} className="shrink-0" />
        )}
        <span className="truncate">{buttonLabel}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Due date and repeat"
          className="absolute left-0 top-full z-30 mt-1 w-72 rounded-lg border border-[#202020]/10 bg-white py-1 shadow-lg"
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

          <div className="border-t border-[#202020]/10 px-3 py-2">
            <label className="block text-[12px] text-[#202020]/60">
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

          <div className="border-t border-[#202020]/10 px-3 py-2">
            <p className="flex items-center gap-1.5 text-[12px] text-[#202020]/60">
              <RepeatIcon width={14} height={14} />
              Repeat
              {recurrence && (
                <span className="ml-auto truncate font-medium text-[#202020]">
                  {capitalize(recurrence.text)}
                </span>
              )}
            </p>

            <div className="mt-1.5 flex gap-1.5">
              <input
                value={repeatText}
                onChange={(e) => {
                  setRepeatText(e.target.value);
                  setRepeatError("");
                }}
                onKeyDown={(e) => {
                  // Enter trong ô này không được gửi cả form task
                  if (e.key === "Enter") {
                    e.preventDefault();
                    applyRepeat(repeatText);
                  }
                }}
                placeholder="e.g. every 2 weeks"
                aria-label="Repeat rule"
                className="min-w-0 flex-1 rounded-md border border-[#202020]/20 px-2 py-1 text-[13px] outline-none focus:border-[#202020]/50"
              />
              <button
                type="button"
                onClick={() => applyRepeat(repeatText)}
                disabled={!repeatText.trim()}
                className="rounded-md bg-[#dc4c3e] px-2.5 text-[13px] font-semibold text-white hover:bg-[#c4302b] disabled:opacity-50"
              >
                Set
              </button>
            </div>
            {repeatError && (
              <p className="mt-1 text-[12px] text-[#d1453b]">{repeatError}</p>
            )}

            <div className="mt-2 flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => applyRepeat(p)}
                  className="rounded-md bg-[#202020]/6 px-2 py-1 text-[12px] hover:bg-[#202020]/10"
                >
                  {capitalize(p)}
                </button>
              ))}
            </div>

            {recurrence && (
              <button
                type="button"
                onClick={() => {
                  onRecurrenceChange(null);
                  setOpen(false);
                }}
                className="mt-2 text-[12px] text-[#c4302b] underline"
              >
                Stop repeating
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
