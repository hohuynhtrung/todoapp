import type { Priority } from "@/types/task";
import { addDays, nextWeekdayISO } from "./date";

const WEEKDAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];
const WD = WEEKDAYS.join("|");

type DatePattern = {
  re: RegExp;
  resolve: (m: RegExpMatchArray, today: string) => string;
};

// Thứ tự quan trọng: mẫu dài/cụ thể đặt trước mẫu ngắn
const DATE_PATTERNS: DatePattern[] = [
  { re: /\bnext week\b/i, resolve: (_m, today) => nextWeekdayISO(today, 1) },
  {
    re: new RegExp(`\\bnext (${WD})\\b`, "i"),
    resolve: (m, today) =>
      nextWeekdayISO(today, WEEKDAYS.indexOf(m[1].toLowerCase())),
  },
  {
    re: /\bin (\d{1,3}) days?\b/i,
    resolve: (m, today) => addDays(today, Number(m[1])),
  },
  { re: /\b(?:tomorrow|tmr)\b/i, resolve: (_m, today) => addDays(today, 1) },
  { re: /\btoday\b/i, resolve: (_m, today) => today },
  {
    re: new RegExp(`\\b(${WD})\\b`, "i"),
    resolve: (m, today) =>
      nextWeekdayISO(today, WEEKDAYS.indexOf(m[1].toLowerCase())),
  },
];

export type ParsedQuickAdd = {
  title: string;
  dueDate?: string;
  priority?: Priority;
};

// enabled: nhận diện trường nào (tắt khi người dùng đã tự chọn thủ công trường đó)
export function parseQuickAdd(
  input: string,
  today: string,
  enabled: { date: boolean; priority: boolean },
): ParsedQuickAdd {
  let text = input;
  let dueDate: string | undefined;
  let priority: Priority | undefined;

  if (enabled.priority) {
    const m = text.match(/(?:^|\s)p([1-4])(?=\s|$)/i);
    if (m) {
      priority = Number(m[1]) as Priority;
      text = text.replace(m[0], " ");
    }
  }

  if (enabled.date) {
    for (const pattern of DATE_PATTERNS) {
      const m = text.match(pattern.re);
      if (m) {
        dueDate = pattern.resolve(m, today);
        text = text.replace(m[0], " ");
        break;
      }
    }
  }

  const title = text.replace(/\s+/g, " ").trim();
  // Chỉ gõ mỗi từ khóa (ví dụ "tomorrow") thì coi đó là tên task
  if (!title) return { title: input.trim() };
  return { title, dueDate, priority };
}
