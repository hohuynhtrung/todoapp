import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { getErrorMessage } from "@/api/errors";

type Props = {
  initialName?: string;
  submitLabel: string;
  onSubmit: (name: string) => Promise<void>;
  onCancel: () => void;
};

export default function SectionNameForm({
  initialName = "",
  submitLabel,
  onSubmit,
  onCancel,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(initialName);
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
      await onSubmit(name.trim());
    } catch (err) {
      setError(getErrorMessage(err));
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
      className="min-w-0 flex-1"
    >
      <input
        ref={inputRef}
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={120}
        placeholder="Name this section"
        aria-label="Section name"
        className="w-full rounded-md border border-[#202020]/20 px-3 py-1.5 text-[14px] font-semibold outline-none focus:border-[#202020]/50"
      />
      {error && <p className="mt-1 text-xs text-[#d1453b]">{error}</p>}
      <div className="mt-2 flex gap-2">
        <button
          type="submit"
          disabled={!canSubmit}
          className="rounded-md bg-[#dc4c3e] px-3 py-1.5 text-[14px] font-semibold text-white hover:bg-[#c4302b] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving..." : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md bg-[#202020]/6 px-3 py-1.5 text-[14px] font-medium hover:bg-[#202020]/10"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
