import {
  useCallback,
  useEffect,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

export const SIDEBAR_MIN = 240;
export const SIDEBAR_MAX = 420;
const SIDEBAR_DEFAULT = 280;
const STORAGE_KEY = "todoapp:sidebar";

const clamp = (n: number) => Math.min(SIDEBAR_MAX, Math.max(SIDEBAR_MIN, n));

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { width?: number; collapsed?: boolean };
      return {
        width: clamp(Number(parsed.width) || SIDEBAR_DEFAULT),
        collapsed: Boolean(parsed.collapsed),
      };
    }
  } catch {
    // localStorage không dùng được thì dùng giá trị mặc định
  }
  return { width: SIDEBAR_DEFAULT, collapsed: false };
}

export function useResizableSidebar() {
  const [width, setWidth] = useState(() => readStored().width);
  const [collapsed, setCollapsed] = useState(() => readStored().collapsed);
  const [isDragging, setIsDragging] = useState(false);

  // Nhớ chiều rộng và trạng thái thu gọn cho lần mở sau
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ width, collapsed }));
    } catch {
      // bỏ qua
    }
  }, [width, collapsed]);

  // Khi đang kéo: con trỏ col-resize và không bôi đen chữ
  useEffect(() => {
    if (!isDragging) return;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    return () => {
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isDragging]);

  const onPointerDown = useCallback((e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId); // nhận sự kiện kể cả khi chuột ra ngoài tay nắm
    setIsDragging(true);
  }, []);

  const onPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    setWidth(clamp(e.clientX)); // sidebar nằm sát mép trái nên chiều rộng = vị trí chuột
  }, []);

  const onPointerUp = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  }, []);

  const onKeyDown = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setWidth((w) => clamp(w - 16));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setWidth((w) => clamp(w + 16));
    }
  }, []);

  const toggle = useCallback(() => setCollapsed((c) => !c), []);

  // Gắn thẳng vào tay nắm kéo: <div {...resizeHandleProps} />
  const resizeHandleProps = {
    role: "separator" as const,
    "aria-orientation": "vertical" as const,
    "aria-label": "Resize sidebar",
    "aria-valuenow": width,
    "aria-valuemin": SIDEBAR_MIN,
    "aria-valuemax": SIDEBAR_MAX,
    tabIndex: 0,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
    onKeyDown,
    onDoubleClick: () => setWidth(SIDEBAR_DEFAULT), // nhấp đúp để về mặc định
  };

  return { width, collapsed, isDragging, toggle, resizeHandleProps };
}
