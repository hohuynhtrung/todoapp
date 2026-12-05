import type { ReactNode } from "react";
import { useDndContext, useDroppable } from "@dnd-kit/core";
import TaskSection from "./TaskSection";

type Props = { date: string; title: string; children: ReactNode };

export default function DaySection({ date, title, children }: Props) {
  const { setNodeRef, isOver } = useDroppable({
    id: `day-${date}`,
    data: { type: "date", date },
  });
  const { active } = useDndContext();
  const highlight = isOver && active?.data.current?.type === "task";

  return (
    // -mx-2 / px-2: chừa chỗ cho viền sáng mà không làm lệch bố cục trang
    <div
      ref={setNodeRef}
      className={`-mx-2 rounded-lg px-2 pb-2 transition-shadow ${
        highlight ? "bg-[#ffefe5]/70 ring-2 ring-[#dc4c3e]/30" : ""
      }`}
    >
      <TaskSection title={title}>{children}</TaskSection>
    </div>
  );
}
