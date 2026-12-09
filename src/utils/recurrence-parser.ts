import type { Recurrence } from "./recurrence-core";

const DAY_NAMES = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const DAY_ALIASES: Record<string, number> = {
  sunday: 0,
  sun: 0,
  monday: 1,
  mon: 1,
  tuesday: 2,
  tue: 2,
  tues: 2,
  wednesday: 3,
  wed: 3,
  thursday: 4,
  thu: 4,
  thur: 4,
  thurs: 4,
  friday: 5,
  fri: 5,
  saturday: 6,
  sat: 6,
};

const SHORTHAND: Record<string, string> = {
  hourly: "every hour",
  daily: "every day",
  weekly: "every week",
  monthly: "every month",
  yearly: "every year",
  annually: "every year",
};

export const capitalize = (s: string) =>
  s ? s.charAt(0).toUpperCase() + s.slice(1) : s;

const ordinal = (n: number) => {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10 > 3 ? 0 : n % 10]}`;
};

const joinList = (items: string[]) =>
  items.length <= 1
    ? (items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

// Chữ hiển thị chuẩn cho một quy tắc, ví dụ "every monday and friday", "every 2 weeks", "every! 3 days"
export function formatRecurrence(rule: Omit<Recurrence, "text">): string {
  const prefix = rule.fromCompletion ? "every!" : "every";
  const { freq, interval } = rule;

  if (freq === "week" && rule.weekdays) {
    const days = [...rule.weekdays].sort((a, b) => a - b);
    const key = days.join(",");
    if (interval === 1) {
      if (key === "1,2,3,4,5") return `${prefix} weekday`;
      if (key === "0,6") return `${prefix} weekend`;
      return `${prefix} ${joinList(days.map((d) => DAY_NAMES[d]))}`;
    }
    return `${prefix} ${interval} weeks on ${joinList(days.map((d) => DAY_NAMES[d]))}`;
  }

  if (freq === "month" && rule.monthDay !== undefined) {
    const day = rule.monthDay === -1 ? "last day" : ordinal(rule.monthDay);
    return interval === 1
      ? `${prefix} ${day}`
      : `${prefix} ${day} of every ${interval} months`;
  }

  return `${prefix} ${interval === 1 ? freq : `${interval} ${freq}s`}`;
}

// Hiểu một cụm như "every monday", "every 2 weeks", "daily"... Không hiểu thì trả null
export function parseRecurrence(input: string): Recurrence | null {
  let s = input
    .toLowerCase()
    .replace(/[.;]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (Object.hasOwn(SHORTHAND, s)) s = SHORTHAND[s];

  const head = s.match(/^every(!?)\s+(.+)$/);
  if (!head) return null;
  const fromCompletion = head[1] === "!";
  const rest = head[2].replace(/,\s*$/, "").trim();

  const make = (r: Omit<Recurrence, "text" | "fromCompletion">): Recurrence => {
    const rule = { ...r, fromCompletion };
    return { ...rule, text: formatRecurrence(rule) };
  };

  if (/^weekdays?$/.test(rest))
    return make({ freq: "week", interval: 1, weekdays: [1, 2, 3, 4, 5] });
  if (/^weekends?$/.test(rest))
    return make({ freq: "week", interval: 1, weekdays: [0, 6] });
  if (rest === "last day")
    return make({ freq: "month", interval: 1, monthDay: -1 });

  let m = rest.match(/^other (hour|day|week|month|year)$/);
  if (m) return make({ freq: m[1] as Recurrence["freq"], interval: 2 });

  m = rest.match(/^(?:(\d{1,3}) )?(hour|day|week|month|year)s?$/);
  if (m) {
    const n = m[1] ? Number(m[1]) : 1;
    if (n < 1 || n > 366) return null;
    return make({ freq: m[2] as Recurrence["freq"], interval: n });
  }

  m = rest.match(/^(\d{1,2})(?:st|nd|rd|th)$/);
  if (m) {
    const n = Number(m[1]);
    if (n < 1 || n > 31) return null;
    return make({ freq: "month", interval: 1, monthDay: n });
  }

  // Danh sách thứ: "monday", "mon, wed, fri", "monday and thursday"
  const tokens = rest.split(/\s*(?:,|&|\band\b)\s*|\s+/).filter(Boolean);
  if (tokens.length > 0 && tokens.every((t) => Object.hasOwn(DAY_ALIASES, t))) {
    const weekdays = [...new Set(tokens.map((t) => DAY_ALIASES[t]))].sort(
      (a, b) => a - b,
    );
    return make({ freq: "week", interval: 1, weekdays });
  }

  return null;
}

// Tìm cụm "every ..." dài nhất hiểu được trong một câu (ví dụ "Tưới cây every monday p1")
export function findRecurrenceInText(
  text: string,
): { rule: Recurrence; match: string; index: number } | null {
  for (const m of text.matchAll(/\bevery!?\s/gi)) {
    const index = m.index ?? 0;
    const tail = text.slice(index);
    const words = [...tail.matchAll(/\S+/g)];
    for (let n = Math.min(words.length, 8); n >= 2; n--) {
      const last = words[n - 1];
      const candidate = tail.slice(0, (last.index ?? 0) + last[0].length);
      const rule = parseRecurrence(candidate);
      if (rule) return { rule, match: candidate, index };
    }
  }
  return null;
}
