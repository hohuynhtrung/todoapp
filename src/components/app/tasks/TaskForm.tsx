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
import { useSections } from "@/contexts/sections-context";
import { parseQuickAdd } from "@/utils/quick-add-parser";
import { currentClock, todayISO } from "@/utils/date";
import DatePicker from "./DatePicker";
import PriorityPicker from "./PriorityPicker";
import LabelPicker from "../labels/LabelPicker";
import ProjectPicker from "../projects/ProjectPicker";
import SectionPicker from "../sections/SectionPicker";
import type { Priority, TaskFormValues } from "@/types/task";
import {
  firstDue,
  firstOccurrence,
  type Recurrence,
} from "@/utils/recurrence-core";

type Props = {
  initial?: TaskFormValues; // có thì là chế độ sửa
  defaultDueDate?: string | null;
  defaultProjectId?: string | null;
  defaultSectionId?: string | null;
  defaultLabelIds?: string[];
  lockProject?: boolean; // task con: project và section theo task cha nên không cho chọn
  submitLabel: string;
  variant?: "inline" | "modal";
  onSubmit: (values: TaskFormValues) => Promise<void>;
  onCancel: () => void;
};

export default function TaskForm({
  initial,
  defaultDueDate,
  defaultProjectId,
  defaultSectionId,
  defaultLabelIds,
  lockProject = false,
  submitLabel,
  variant = "inline",
  onSubmit,
  onCancel,
}: Props) {
  const today = todayISO();
  const { projects } = useProjects();
  const { sections } = useSections();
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
  const [manualTime, setManualTime] = useState<string | null | undefined>(
    initial ? initial.dueTime : undefined,
  );
  const [manualReminders, setManualReminders] = useState<number[] | undefined>(
    initial ? initial.reminders : undefined,
  );
  const [manualRecurrence, setManualRecurrence] = useState<
    Recurrence | null | undefined
  >(initial ? initial.recurrence : undefined);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    initial ? initial.projectId : (defaultProjectId ?? null),
  );
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(
    initial ? initial.sectionId : (defaultSectionId ?? null),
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
  // Section phải thuộc đúng project đang chọn
  const sectionId =
    projectId &&
    selectedSectionId &&
    sections.some(
      (s) => s.id === selectedSectionId && s.projectId === projectId,
    )
      ? selectedSectionId
      : null;

  // Chỉ nhận diện @nhãn khi thêm mới (sửa task thì dùng nút Labels)
  const nowClock = currentClock();
  const parsed = parseQuickAdd(title, today, {
    date: manualDue === undefined,
    priority: manualPriority === undefined,
    labels: !initial,
    recurrence: manualRecurrence === undefined,
    time: manualTime === undefined,
  });
  const recurrence =
    manualRecurrence !== undefined
      ? manualRecurrence
      : (parsed.recurrence ?? null);
  // Hạn đầu tiên theo quy tắc lặp lại (lặp theo giờ thì bắt đầu từ bây giờ)
  const firstFromRule = recurrence
    ? firstDue(recurrence, { date: today, time: nowClock })
    : null;
  const dueDate =
    manualDue !== undefined
      ? manualDue
      : (parsed.dueDate ??
        firstFromRule?.date ??
        (parsed.dueTime ? today : null));
  // Giờ chỉ có khi có ngày; nhắc việc chỉ có khi có giờ (mặc định nhắc đúng giờ)
  const rawTime =
    manualTime !== undefined
      ? manualTime
      : (parsed.dueTime ?? firstFromRule?.time ?? null);
  const dueTime = dueDate ? rawTime : null;
  const reminders = dueTime ? (manualReminders ?? [0]) : [];
  const priority: Priority = manualPriority ?? parsed.priority ?? 4;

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
        dueTime,
        reminders,
        priority,
        projectId,
        sectionId,
        recurrence,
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

  // Chọn quy tắc lặp lại thì đặt luôn hạn về lần xuất hiện đầu tiên
  const handleRecurrenceChange = (rule: Recurrence | null) => {
    setManualRecurrence(rule);
    if (rule) {
      const first = firstDue(rule, { date: today, time: nowClock });
      setManualDue(first.date);
      if (first.time) setManualTime(first.time);
    }
  };

  // Chọn giờ mà chưa có ngày thì lấy hôm nay
  const handleTimeChange = (t: string | null) => {
    setManualTime(t);
    if (t && !dueDate) setManualDue(today);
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
          <DatePicker
            value={dueDate}
            time={dueTime}
            reminders={reminders}
            recurrence={recurrence}
            onChange={setManualDue}
            onTimeChange={handleTimeChange}
            onRemindersChange={setManualReminders}
            onRecurrenceChange={handleRecurrenceChange}
            today={today}
          />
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
        {lockProject ? (
          <span className="text-[13px] text-[#202020]/55">Sub-task</span>
        ) : (
          <div className="flex min-w-0 items-center gap-1">
            <ProjectPicker
              value={projectId}
              onChange={(id) => {
                setSelectedProjectId(id);
                setSelectedSectionId(null); // đổi project thì section cũ không còn hợp lệ
              }}
            />
            {projectId && (
              <SectionPicker
                projectId={projectId}
                value={sectionId}
                onChange={setSelectedSectionId}
              />
            )}
          </div>
        )}
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md bg-[#202020]/6 px-3 py-1.5 text-[14px] font-medium hover:bg-[#202020]/10"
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
