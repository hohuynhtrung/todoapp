import { todayISO } from "./date";

type Row = { date: string; action: string; task: string; project: string };

// Tên task do người dùng nhập; bắt đầu bằng = + - @ thì Excel có thể hiểu là công thức, nên thêm dấu ' phía trước
const escape = (value: string) => {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
};

export function exportActivityCsv(rows: Row[]) {
  const lines = [
    "Date,Action,Task,Project",
    ...rows.map((r) =>
      [r.date, r.action, r.task, r.project].map(escape).join(","),
    ),
  ];
  // \uFEFF (BOM) giúp Excel hiển thị đúng tiếng Việt
  const blob = new Blob(["\uFEFF" + lines.join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `activity-${todayISO()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
