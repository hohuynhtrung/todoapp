import type { CSSProperties } from "react";
import type {
  DraggableAttributes,
  DraggableSyntheticListeners,
} from "@dnd-kit/core";
import type { Transform } from "@dnd-kit/utilities";

// Các mảnh cần thiết để một dòng danh sách tham gia kéo thả
export type DragBindings = {
  setNodeRef: (node: HTMLElement | null) => void;
  setActivatorNodeRef: (node: HTMLElement | null) => void;
  attributes: DraggableAttributes;
  listeners: DraggableSyntheticListeners;
  style: CSSProperties;
  isDragging: boolean;
  // true: kéo để đổi thứ tự trong danh sách (và chuyển project); false: chỉ để chuyển project
  sortable: boolean;
};

// Chỉ cho dịch chuyển theo chiều dọc (dòng nhường chỗ cho dòng đang kéo)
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
