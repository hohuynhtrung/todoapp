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

// Giờ hiện tại của máy dạng "HH:mm"
export const currentClock = () => {
  const d = new Date();
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

// Nhãn ngày đến hạn giống Todoist: Today, Tomorrow, Friday, Dec 12... kèm giờ nếu có ("Today 15:00")
export function describeDue(
  iso: string,
  today: string,
  time?: string | null,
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

  let label: string;
  let tone: DueTone;
  if (diff === 0) {
    label = "Today";
    tone = "today";
  } else if (diff === 1) {
    label = "Tomorrow";
    tone = "tomorrow";
  } else if (diff === -1) {
    label = "Yesterday";
    tone = "overdue";
  } else if (diff < 0) {
    label = dateText;
    tone = "overdue";
  } else if (diff < 7) {
    label = formatWeekday(iso);
    tone = "week";
  } else {
    label = dateText;
    tone = "later";
  }

  if (time) {
    label = `${label} ${time}`;
    if (diff === 0 && time < currentClock()) tone = "overdue"; // hôm nay nhưng đã quá giờ
  }
  return { label, tone };
}

// Tiêu đề từng ngày ở trang Upcoming: "Dec 2 · Tomorrow · Wednesday"
export function sectionTitle(iso: string, today: string) {
  const diff = diffDays(iso, today);
  const parts = [formatMonthDay(iso)];
  if (diff === 0) parts.push("Today");
  else if (diff === 1) parts.push("Tomorrow");
  else if (diff === -1) parts.push("Yesterday");
  parts.push(formatWeekday(iso));
  return parts.join(" · ");
}

export const formatTime = (isoDateTime: string) =>
  new Date(isoDateTime).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

export const formatDayMonth = (iso: string) =>
  parseISODate(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

// Tiêu đề nhóm: "30 Nov · Yesterday · Monday"
export function activityDayTitle(iso: string, today: string) {
  const diff = diffDays(iso, today);
  const parts = [formatDayMonth(iso)];
  if (diff === 0) parts.push("Today");
  else if (diff === -1) parts.push("Yesterday");
  parts.push(formatWeekday(iso));
  return parts.join(" · ");
}

// Trong 24 giờ gần nhất: "22 hours ago"; cũ hơn: "27 Nov 2026 09:30"
export function formatActivityTime(iso: string, now: number) {
  const date = new Date(iso);
  const diffMs = now - date.getTime();
  const minutes = Math.floor(diffMs / 60_000);

  if (diffMs >= 0 && minutes < 24 * 60) {
    if (minutes < 1) return "just now";
    if (minutes < 60)
      return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  }
  const day = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${day} ${time}`;
}
