import { useEffect, useRef, useState, type FormEvent } from "react";
import { getErrorMessage } from "@/api/errors";
import {
  DEFAULT_PROJECT_COLOR,
  PROJECT_COLORS,
  projectColorName,
} from "@/utils/project-colors";
import Modal from "../Modal";

type Values = { name: string; color: string };

type Props = {
  title: string;
  submitLabel: string;
  initial?: Values;
  onSubmit: (values: Values) => Promise<void>;
  onClose: () => void;
};

export default function ProjectDialog({
  title,
  submitLabel,
  initial,
  onSubmit,
  onClose,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(initial?.name ?? "");
  const [color, setColor] = useState(initial?.color ?? DEFAULT_PROJECT_COLOR);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const canSubmit = name.trim().length > 0 && !saving;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSaving(true);
    setError("");
    try {
      await onSubmit({ name: name.trim(), color });
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <Modal label={title} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="p-5">
          <h2 className="text-[17px] font-bold">{title}</h2>

          <label className="mt-4 block text-[13px] font-semibold">
            Name
            <input
              ref={inputRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={120}
              placeholder="Project name"
              className="mt-1.5 w-full rounded-md border border-[#202020]/20 px-3 py-2 text-[14px] font-normal outline-none focus:border-[#202020]/50"
            />
          </label>

          <div className="mt-4">
            <p className="text-[13px] font-semibold">
              Color{" "}
              <span className="font-normal text-[#202020]/55">
                · {projectColorName(color)}
              </span>
            </p>
            <div
              role="radiogroup"
              aria-label="Color"
              className="mt-2 grid grid-cols-10 gap-2"
            >
              {PROJECT_COLORS.map((c) => {
                const selected = c.key === color;
                return (
                  <button
                    key={c.key}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={c.name}
                    title={c.name}
                    onClick={() => setColor(c.key)}
                    className={`h-6 w-6 rounded-full ring-offset-2 transition ${
                      selected
                        ? "ring-2 ring-[#202020]/70"
                        : "hover:ring-2 hover:ring-[#202020]/20"
                    }`}
                    style={{ background: c.hex }}
                  />
                );
              })}
            </div>
          </div>

          {error && <p className="mt-3 text-xs text-[#d1453b]">{error}</p>}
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
