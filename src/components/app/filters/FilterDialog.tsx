import { useEffect, useRef, useState, type FormEvent } from "react";
import { getErrorMessage } from "@/api/errors";
import { useLabels } from "@/contexts/labels-context";
import { useProjects } from "@/contexts/projects-context";
import { useTasks } from "@/contexts/tasks-context";
import { todayISO } from "@/utils/date";
import { FILTER_EXAMPLES, compileFilter } from "@/utils/filter-query";
import { DEFAULT_PROJECT_COLOR } from "@/utils/project-colors";
import ColorPicker from "../ColorPicker";
import Modal from "../Modal";

type Values = {
  name: string;
  query: string;
  color: string;
  isFavorite: boolean;
};

type Props = {
  title: string;
  submitLabel: string;
  initial?: Values;
  onSubmit: (values: Values) => Promise<void>;
  onClose: () => void;
};

export default function FilterDialog({
  title,
  submitLabel,
  initial,
  onSubmit,
  onClose,
}: Props) {
  const { tasks } = useTasks();
  const { projects } = useProjects();
  const { labels } = useLabels();
  const inputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(initial?.name ?? "");
  const [query, setQuery] = useState(initial?.query ?? "");
  const [color, setColor] = useState(initial?.color ?? DEFAULT_PROJECT_COLOR);
  const [isFavorite, setIsFavorite] = useState(initial?.isFavorite ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const result = query.trim()
    ? compileFilter(query, { today: todayISO(), projects, labels })
    : null;
  const matchCount = result?.ok ? tasks.filter(result.test).length : 0;
  const canSubmit = name.trim().length > 0 && result?.ok === true && !saving;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSaving(true);
    setError("");
    try {
      await onSubmit({
        name: name.trim(),
        query: query.trim(),
        color,
        isFavorite,
      });
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <Modal label={title} onClose={onClose} widthClass="max-w-[480px]">
      <form onSubmit={handleSubmit}>
        <div className="space-y-4 p-5">
          <h2 className="text-[17px] font-bold">{title}</h2>

          <label className="block text-[13px] font-semibold">
            Name
            <input
              ref={inputRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={120}
              placeholder="Filter name"
              className="mt-1.5 w-full rounded-md border border-[#202020]/20 px-3 py-2 text-[14px] font-normal outline-none focus:border-[#202020]/50"
            />
          </label>

          <div>
            <label
              className="block text-[13px] font-semibold"
              htmlFor="filter-query"
            >
              Query
            </label>
            <textarea
              id="filter-query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows={2}
              maxLength={1024}
              placeholder="e.g. today & p1"
              className="mt-1.5 w-full resize-none rounded-md border border-[#202020]/20 px-3 py-2 font-mono text-[13px] outline-none focus:border-[#202020]/50"
            />
            {result && !result.ok && (
              <p className="mt-1 text-xs text-[#d1453b]">{result.error}</p>
            )}
            {result?.ok && (
              <p className="mt-1 text-xs text-[#058527]">
                {matchCount} {matchCount === 1 ? "task matches" : "tasks match"}{" "}
                now
              </p>
            )}
            {!result && (
              <p className="mt-1 text-xs leading-5 text-[#202020]/55">
                Use <code>&amp;</code> (and), <code>|</code> (or),{" "}
                <code>!</code> (not) and parentheses. Examples:{" "}
                {FILTER_EXAMPLES.map((e) => `“${e}”`).join(", ")}.
              </p>
            )}
          </div>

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
