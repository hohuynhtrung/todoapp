import { useEffect, useRef, useState, type FormEvent } from "react";
import { getErrorMessage } from "@/api/errors";
import { DEFAULT_PROJECT_COLOR } from "@/utils/project-colors";
import { LABEL_NAME_RE } from "@/utils/labels";
import ColorPicker from "../ColorPicker";
import Modal from "../Modal";

type Values = { name: string; color: string; isFavorite: boolean };

type Props = {
  title: string;
  submitLabel: string;
  initial?: Values;
  onSubmit: (values: Values) => Promise<void>;
  onClose: () => void;
};

export default function LabelDialog({
  title,
  submitLabel,
  initial,
  onSubmit,
  onClose,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(initial?.name ?? "");
  const [color, setColor] = useState(initial?.color ?? DEFAULT_PROJECT_COLOR);
  const [isFavorite, setIsFavorite] = useState(initial?.isFavorite ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const invalid = name.length > 0 && !LABEL_NAME_RE.test(name);
  const canSubmit = name.length > 0 && !invalid && !saving;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSaving(true);
    setError("");
    try {
      await onSubmit({ name, color, isFavorite });
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <Modal label={title} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="space-y-4 p-5">
          <h2 className="text-[17px] font-bold">{title}</h2>

          <label className="block text-[13px] font-semibold">
            Name
            <div className="mt-1.5 flex items-center rounded-md border border-[#202020]/20 px-3 focus-within:border-[#202020]/50">
              <span className="text-[14px] text-[#202020]/50">@</span>
              <input
                ref={inputRef}
                value={name}
                onChange={(e) => setName(e.target.value.replace(/^@/, ""))}
                maxLength={60}
                placeholder="label-name"
                className="w-full bg-transparent py-2 pl-1 text-[14px] font-normal outline-none"
              />
            </div>
            {invalid && (
              <span className="mt-1 block text-xs font-normal text-[#d1453b]">
                Use letters, numbers, _ or - (no spaces).
              </span>
            )}
          </label>

          <ColorPicker value={color} onChange={setColor} />

          <label className="flex cursor-pointer items-center gap-2 text-[14px]">
            <input
              type="checkbox"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
              className="h-4 w-4 accent-[#dc4c3e]"
            />
            Add to favorites
          </label>

          {error && <p className="text-xs text-[#d1453b]">{error}</p>}
        </div>

        <div className="flex justify-end gap-2 border-t border-[#202020]/10 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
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
      </form>
    </Modal>
  );
}
