import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useMatch, useNavigate } from "react-router-dom";
import { labelsApi } from "@/api/labels.api";
import ConfirmDialog from "@/components/app/ConfirmDialog";
import LabelDialog from "@/components/app/labels/LabelDialog";
import {
  LabelsContext,
  type LabelsContextValue,
  type LabelsStatus,
} from "./labels-context";
import { useTasks } from "./tasks-context";
import { useToast } from "./toast-context";
import type { Label, LabelInput } from "@/types/label";

type DialogState =
  | { type: "add" }
  | { type: "edit"; label: Label }
  | { type: "delete"; label: Label }
  | null;

export function LabelsProvider({ children }: { children: ReactNode }) {
  const { show } = useToast();
  const { tasks, removeLocalLabel } = useTasks();
  const navigate = useNavigate();
  const currentLabel = useMatch("/app/label/:labelId");

  const [labels, setLabels] = useState<Label[]>([]);
  const [status, setStatus] = useState<LabelsStatus>("loading");
  const [dialog, setDialog] = useState<DialogState>(null);

  useEffect(() => {
    let active = true;
    labelsApi
      .list()
      .then(({ labels }) => {
        if (active) {
          setLabels(labels);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);

  const reload = useCallback(async () => {
    setStatus("loading");
    try {
      const { labels } = await labelsApi.list();
      setLabels(labels);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  const closeDialog = useCallback(() => setDialog(null), []);

  const createLabel = useCallback(async (input: LabelInput) => {
    const { label } = await labelsApi.create(input);
    setLabels((prev) => [...prev, label]);
    return label;
  }, []);

  // Cập nhật lạc quan: lỗi thì hoàn lại bản cũ rồi ném lỗi cho nơi gọi hiển thị
  const updateLabel = async (id: string, patch: Partial<LabelInput>) => {
    const previous = labels.find((l) => l.id === id);
    if (!previous) return;
    setLabels((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    );
    try {
      const { label } = await labelsApi.update(id, patch);
      setLabels((prev) => prev.map((l) => (l.id === id ? label : l)));
    } catch (err) {
      setLabels((prev) => prev.map((l) => (l.id === id ? previous : l)));
      throw err;
    }
  };

  const toggleFavorite = async (label: Label) => {
    try {
      await updateLabel(label.id, { isFavorite: !label.isFavorite });
    } catch {
      show("Couldn’t update the label. Please try again.", { tone: "error" });
    }
  };

  const deleteLabel = async (id: string) => {
    await labelsApi.remove(id);
    setLabels((prev) => prev.filter((l) => l.id !== id));
    removeLocalLabel(id);
    if (currentLabel?.params.labelId === id)
      navigate("/app/filters-labels", { replace: true });
    show("Label deleted");
  };

  const openAddLabel = useCallback(() => setDialog({ type: "add" }), []);
  const openEditLabel = useCallback(
    (label: Label) => setDialog({ type: "edit", label }),
    [],
  );
  const openDeleteLabel = useCallback(
    (label: Label) => setDialog({ type: "delete", label }),
    [],
  );

  const value = useMemo<LabelsContextValue>(
    () => ({
      labels,
      status,
      reload,
      createLabel,
      toggleFavorite,
      openAddLabel,
      openEditLabel,
      openDeleteLabel,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      labels,
      status,
      reload,
      createLabel,
      openAddLabel,
      openEditLabel,
      openDeleteLabel,
    ],
  );

  const deleting = dialog?.type === "delete" ? dialog.label : null;
  const usedBy = deleting
    ? tasks.filter((t) => t.labelIds.includes(deleting.id)).length
    : 0;

  return (
    <LabelsContext.Provider value={value}>
      {children}

      {dialog?.type === "add" && (
        <LabelDialog
          title="Add label"
          submitLabel="Add"
          onClose={closeDialog}
          onSubmit={async (values) => {
            await createLabel(values);
            closeDialog();
          }}
        />
      )}

      {dialog?.type === "edit" && (
        <LabelDialog
          key={dialog.label.id}
          title="Edit label"
          submitLabel="Save"
          initial={{
            name: dialog.label.name,
            color: dialog.label.color,
            isFavorite: dialog.label.isFavorite,
          }}
          onClose={closeDialog}
          onSubmit={async (values) => {
            await updateLabel(dialog.label.id, values);
            closeDialog();
          }}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete label?"
          confirmLabel="Delete"
          onClose={closeDialog}
          onConfirm={async () => {
            await deleteLabel(deleting.id);
            closeDialog();
          }}
        >
          Are you sure you want to delete{" "}
          <strong className="text-[#202020]">@{deleting.name}</strong>?
          {usedBy > 0 &&
            ` It will be removed from ${usedBy} ${usedBy === 1 ? "task" : "tasks"}, which won’t be deleted.`}{" "}
          This can’t be undone.
        </ConfirmDialog>
      )}
    </LabelsContext.Provider>
  );
}
