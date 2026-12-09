import type { Priority } from "@/types/task";
import { addDays, nextWeekdayISO } from "./date";
import type { Recurrence } from "./recurrence-core";
import { findRecurrenceInText } from "./recurrence-parser";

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
const pad = (n: number) => String(n).padStart(2, "0");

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

// Giờ: "3pm", "3:30 pm", "at 9am", "15:30", "at 09:05"
function extractTime(text: string): { time: string; text: string } | null {
  let m = text.match(
    /(?:^|\s)(?:at\s+)?(\d{1,2})(?::([0-5]\d))?\s*(am|pm)(?=\s|$|[.,;!?])/i,
  );
  if (m) {
    let hour = Number(m[1]);
    if (hour >= 1 && hour <= 12) {
      const pm = m[3].toLowerCase() === "pm";
      if (hour === 12) hour = pm ? 12 : 0;
      else if (pm) hour += 12;
      return {
        time: `${pad(hour)}:${m[2] ?? "00"}`,
        text: text.replace(m[0], " "),
      };
    }
  }
  m = text.match(
    /(?:^|\s)(?:at\s+)?([01]?\d|2[0-3]):([0-5]\d)(?=\s|$|[.,;!?])/,
  );
  if (m)
    return {
      time: `${pad(Number(m[1]))}:${m[2]}`,
      text: text.replace(m[0], " "),
    };
  return null;
}

export type ParsedQuickAdd = {
  title: string;
  dueDate?: string;
  dueTime?: string;
  priority?: Priority;
  recurrence?: Recurrence;
  labelNames: string[]; // tên nhãn gõ dạng @tên (không có dấu @)
};

// enabled: nhận diện trường nào (tắt khi người dùng đã tự chọn thủ công trường đó)
export function parseQuickAdd(
  input: string,
  today: string,
  enabled: {
    date: boolean;
    priority: boolean;
    labels: boolean;
    recurrence: boolean;
    time: boolean;
  },
): ParsedQuickAdd {
  let text = input;
  let dueDate: string | undefined;
  let dueTime: string | undefined;
  let priority: Priority | undefined;
  let recurrence: Recurrence | undefined;
  const labelNames: string[] = [];

  if (enabled.labels) {
    const re = /(?:^|\s)@([\p{L}\p{N}_-]+)(?=\s|$)/gu;
    for (const m of text.matchAll(re)) {
      if (!labelNames.some((n) => n.toLowerCase() === m[1].toLowerCase()))
        labelNames.push(m[1]);
    }
    text = text.replace(re, " ");
  }

  if (enabled.priority) {
    const m = text.match(/(?:^|\s)p([1-4])(?=\s|$)/i);
    if (m) {
      priority = Number(m[1]) as Priority;
      text = text.replace(m[0], " ");
    }
  }

  if (enabled.recurrence) {
    const found = findRecurrenceInText(text);
    if (found) {
      recurrence = found.rule;
      text = `${text.slice(0, found.index)} ${text.slice(found.index + found.match.length)}`;
    }
  }

  if (enabled.time) {
    const found = extractTime(text);
    if (found) {
      dueTime = found.time;
      text = found.text;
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
  if (!title) return { title: input.trim(), labelNames: [] };
  return { title, dueDate, dueTime, priority, recurrence, labelNames };
}
