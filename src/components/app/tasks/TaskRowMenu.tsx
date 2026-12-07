import { useTasks } from "@/contexts/tasks-context";
import { usePopover } from "@/hooks/usePopover";
import { MAX_SUBTASK_DEPTH, subtreeHeight } from "@/utils/task-tree";
import IconButton from "../IconButton";
import { MoreIcon, PlusIcon } from "../icons";
import type { Task } from "@/types/task";

type Props = { task: Task; depth: number; onAddSubtask: () => void };

export default function TaskRowMenu({ task, depth, onAddSubtask }: Props) {
  const { open, setOpen, ref, toggle } = usePopover();
  const { siblingsOf, childrenByParent, indentTask, outdentTask } = useTasks();

  const hasPreviousSibling =
    siblingsOf(task).findIndex((t) => t.id === task.id) > 0;
  const height = subtreeHeight(childrenByParent, task.id);

  const canAdd = depth < MAX_SUBTASK_DEPTH;
  const canIndent = hasPreviousSibling && depth + height <= MAX_SUBTASK_DEPTH;
  const canOutdent = task.parentId !== null;

  const item =
    "flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-[14px] hover:bg-[#202020]/[0.06] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <div ref={ref} className="relative">
      <IconButton
        label="More task actions"
        onClick={toggle}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <MoreIcon width={18} height={18} />
      </IconButton>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-30 mt-1 w-56 rounded-lg border border-[#202020]/10 bg-white p-1 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            disabled={!canAdd}
            onClick={() => {
              setOpen(false);
              onAddSubtask();
            }}
            className={item}
          >
            <PlusIcon width={18} height={18} />
            Add sub-task
          </button>
          <button
            type="button"
            role="menuitem"
            disabled={!canIndent}
            onClick={() => {
              setOpen(false);
              void indentTask(task);
            }}
            className={item}
          >
            <span className="w-4.5 text-center">→</span>
            Make sub-task of task above
          </button>
          <button
            type="button"
            role="menuitem"
            disabled={!canOutdent}
            onClick={() => {
              setOpen(false);
              void outdentTask(task);
            }}
            className={item}
          >
            <span className="w-4.5 text-center">←</span>
            Move out of parent
          </button>
        </div>
      )}
    </div>
  );
}
