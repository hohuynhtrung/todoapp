// Tên nhãn: chữ, số, _ và - (không có khoảng trắng); cùng quy tắc với API
export const LABEL_NAME_RE = /^[\p{L}\p{N}_-]+$/u;

export function normalizeLabelName(text: string) {
  return text
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^\p{L}\p{N}_-]/gu, "");
}
