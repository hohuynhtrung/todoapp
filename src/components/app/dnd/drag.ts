import type { CSSProperties } from "react";
import type {
  DraggableAttributes,
  DraggableSyntheticListeners,
} from "@dnd-kit/core";
import type { Transform } from "@dnd-kit/utilities";

// Các mảnh cần thiết để một dòng danh sách tham gia kéo thả (lấy từ useSortable)
export type DragBindings = {
  setNodeRef: (node: HTMLElement | null) => void;
  setActivatorNodeRef: (node: HTMLElement | null) => void;
  attributes: DraggableAttributes;
  listeners: DraggableSyntheticListeners;
  style: CSSProperties;
  isDragging: boolean;
};

// Chỉ cho dịch chuyển theo chiều dọc; dòng đang kéo nổi lên trên các dòng khác
export function dragStyle(
  transform: Transform | null,
  transition: string | undefined,
  isDragging: boolean,
): CSSProperties {
  return {
    transform: transform
      ? `translate3d(0, ${Math.round(transform.y)}px, 0)`
      : undefined,
    transition,
    position: isDragging ? "relative" : undefined,
    zIndex: isDragging ? 20 : undefined,
  };
}
