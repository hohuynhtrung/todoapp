import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { getErrorMessage } from "@/api/errors";
import { useLabels } from "@/contexts/labels-context";
import { useProjects } from "@/contexts/projects-context";
import { parseQuickAdd } from "@/utils/quick-add-parser";
import { todayISO } from "@/utils/date";
import DatePicker from "./DatePicker";
import PriorityPicker from "./PriorityPicker";
import LabelPicker from "../labels/LabelPicker";
import ProjectPicker from "../projects/ProjectPicker";
import type { Priority, TaskFormValues } from "@/types/task";

type Props = {
  initial?: TaskFormValues; // có thì là chế độ sửa
  defaultDueDate?: string | null;
  defaultProjectId?: string | null;
  defaultLabelIds?: string[];
  submitLabel: string;
  variant?: "inline" | "modal";
  onSubmit: (values: TaskFormValues) => Promise<void>;
  onCancel: () => void;
};

export default function TaskForm({
  initial,
  defaultDueDate,
  defaultProjectId,
  defaultLabelIds,
  submitLabel,
  variant = "inline",
  onSubmit,
  onCancel,
}: Props) {
  const today = todayISO();
  const { projects } = useProjects();
  const { labels, createLabel } = useLabels();
  const titleRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [manualDue, setManualDue] = useState<string | null | undefined>(
    initial ? initial.dueDate : (defaultDueDate ?? undefined),
  );
  const [manualPriority, setManualPriority] = useState<Priority | undefined>(
    initial?.priority,
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    initial ? initial.projectId : (defaultProjectId ?? null),
  );
  const [manualLabelIds, setManualLabelIds] = useState<string[]>(
    initial?.labelIds ?? defaultLabelIds ?? [],
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const el = titleRef.current;
    if (el) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }, []);

  const projectId =
    selectedProjectId && projects.some((p) => p.id === selectedProjectId)
      ? selectedProjectId
      : null;

  // Chỉ nhận diện @nhãn khi thêm mới (sửa task thì dùng nút Labels, tránh hiểu nhầm chữ "@abc" sẵn có)
  const parsed = parseQuickAdd(title, today, {
    date: manualDue === undefined,
    priority: manualPriority === undefined,
    labels: !initial,
  });
  const dueDate =
    manualDue !== undefined ? manualDue : (parsed.dueDate ?? null);
  const priority: Priority = manualPriority ?? parsed.priority ?? 4;

  // Nhãn gõ trong tên: có sẵn thì dùng, chưa có thì tạo khi lưu
  const typed = parsed.labelNames.map((name) => ({
    name,
    label: labels.find((l) => l.name.toLowerCase() === name.toLowerCase()),
  }));
  const typedIds = typed.flatMap((t) => (t.label ? [t.label.id] : []));
  const newNames = typed.filter((t) => !t.label).map((t) => t.name);
  const labelIds = [...new Set([...manualLabelIds, ...typedIds])].filter((id) =>
    labels.some((l) => l.id === id),
  );

  const canSubmit = parsed.title.length > 0 && !saving;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSaving(true);
    setError("");
    try {
      const createdIds: string[] = [];
      for (const name of newNames) {
        const created = await createLabel({ name });
        createdIds.push(created.id);
      }
      await onSubmit({
        title: parsed.title,
        description: description.trim(),
        dueDate,
        priority,
        projectId,
        labelIds: [...labelIds, ...createdIds],
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onCancel();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      className={
        variant === "inline"
          ? "rounded-xl border border-[#202020]/20 bg-white"
          : ""
      }
    >
      <div className="px-3 pt-3">
        <input
          ref={titleRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={500}
          placeholder="Task name"
          aria-label="Task name"
          className="w-full bg-transparent text-[16px] font-semibold outline-none placeholder:font-normal placeholder:text-[#202020]/40"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          maxLength={5000}
          placeholder="Description"
          aria-label="Description"
          className="mt-1 w-full resize-none bg-transparent text-[14px] outline-none placeholder:text-[#202020]/40"
        />
        <div className="mt-1 flex flex-wrap items-center gap-2 pb-3">
          <DatePicker value={dueDate} onChange={setManualDue} today={today} />
          <PriorityPicker value={priority} onChange={setManualPriority} />
          <LabelPicker
            value={labelIds}
            lockedIds={typedIds}
            newNames={newNames}
            onChange={setManualLabelIds}
          />
        </div>
        {error && <p className="pb-2 text-xs text-[#d1453b]">{error}</p>}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#202020]/10 px-3 py-2.5">
        <ProjectPicker value={projectId} onChange={setSelectedProjectId} />
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md bg-[#202020]/[0.06] px-3 py-1.5 text-[14px] font-medium hover:bg-[#202020]/10"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="rounded-md bg-[#dc4c3e] px-3 py-1.5 text-[14px] font-semibold text-white hover:bg-[#c4302b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? "Saving..." : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
