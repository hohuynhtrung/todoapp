const pad = (n: number) => String(n).padStart(2, "0");

export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const todayISO = () => toISODate(new Date());

export function parseISODate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(iso: string, n: number) {
  const d = parseISODate(iso);
  d.setDate(d.getDate() + n);
  return toISODate(d);
}

// a - b (tính theo ngày, không bị ảnh hưởng bởi giờ mùa hè)
export function diffDays(a: string, b: string) {
  const [ya, ma, da] = a.split("-").map(Number);
  const [yb, mb, db] = b.split("-").map(Number);
  return Math.round(
    (Date.UTC(ya, ma - 1, da) - Date.UTC(yb, mb - 1, db)) / 86_400_000,
  );
}

export const weekdayIndex = (iso: string) => parseISODate(iso).getDay(); // 0 = Chủ nhật

// Lần xuất hiện kế tiếp của một thứ trong tuần (luôn sau hôm nay)
export function nextWeekdayISO(today: string, target: number) {
  const delta = (target - weekdayIndex(today) + 7) % 7 || 7;
  return addDays(today, delta);
}

export const formatMonthDay = (iso: string) =>
  parseISODate(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

export const formatWeekday = (iso: string, long = true) =>
  parseISODate(iso).toLocaleDateString("en-US", {
    weekday: long ? "long" : "short",
  });

export type DueTone = "overdue" | "today" | "tomorrow" | "week" | "later";

export const DUE_TONE_CLASS: Record<DueTone, string> = {
  overdue: "text-[#d1453b]",
  today: "text-[#058527]",
  tomorrow: "text-[#ad6200]",
  week: "text-[#692fc2]",
  later: "text-[#202020]/60",
};

// Nhãn ngày đến hạn giống Todoist: Today, Tomorrow, Friday, Dec 12...
export function describeDue(
  iso: string,
  today: string,
): { label: string; tone: DueTone } {
  const diff = diffDays(iso, today);
  const sameYear =
    parseISODate(iso).getFullYear() === parseISODate(today).getFullYear();
  const dateText = sameYear
    ? formatMonthDay(iso)
    : parseISODate(iso).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

  if (diff === 0) return { label: "Today", tone: "today" };
  if (diff === 1) return { label: "Tomorrow", tone: "tomorrow" };
  if (diff === -1) return { label: "Yesterday", tone: "overdue" };
  if (diff < 0) return { label: dateText, tone: "overdue" };
  if (diff < 7) return { label: formatWeekday(iso), tone: "week" };
  return { label: dateText, tone: "later" };
}

// Tiêu đề từng ngày ở trang Upcoming: "Dec 2 · Tomorrow · Wednesday"
export function sectionTitle(iso: string, today: string) {
  const diff = diffDays(iso, today);
  const parts = [formatMonthDay(iso)];
  if (diff === 0) parts.push("Today");
  else if (diff === 1) parts.push("Tomorrow");
  parts.push(formatWeekday(iso));
  return parts.join(" · ");
}
