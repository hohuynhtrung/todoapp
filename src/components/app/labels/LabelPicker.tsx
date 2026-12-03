import { useState } from "react";
import { getErrorMessage } from "@/api/errors";
import { useLabels } from "@/contexts/labels-context";
import { usePopover } from "@/hooks/usePopover";
import { normalizeLabelName } from "@/utils/labels";
import { projectColorHex } from "@/utils/project-colors";
import { CheckIcon, PlusIcon, TagIcon } from "../icons";
import type { Label } from "@/types/label";

type Props = {
  value: string[]; // id các nhãn đang chọn
  lockedIds: string[]; // nhãn đến từ chữ @tên trong tên task (xóa chữ đó để bỏ nhãn)
  newNames: string[]; // nhãn gõ dạng @tên nhưng chưa tồn tại (sẽ được tạo khi lưu task)
  onChange: (ids: string[]) => void;
};

export default function LabelPicker({
  value,
  lockedIds,
  newNames,
  onChange,
}: Props) {
  const { labels, createLabel } = useLabels();
  const { open, ref, toggle } = usePopover();
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const selected = value
    .map((id) => labels.find((l) => l.id === id))
    .filter((l): l is Label => Boolean(l));
  const buttonText = [...selected.map((l) => l.name), ...newNames]
    .map((n) => `@${n}`)
    .join(" ");

  const q = query.trim().replace(/^@/, "").toLowerCase();
  const visible = labels.filter((l) => l.name.toLowerCase().includes(q));
  const normalized = normalizeLabelName(q);
  const canCreate =
    normalized.length > 0 &&
    !labels.some((l) => l.name.toLowerCase() === normalized.toLowerCase());

  const toggleLabel = (id: string) =>
    onChange(
      value.includes(id) ? value.filter((v) => v !== id) : [...value, id],
    );

  const handleCreate = async () => {
    setCreating(true);
    setError("");
    try {
      const label = await createLabel({ name: normalized });
      onChange([...value, label.id]);
      setQuery("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setCreating(false);
    }
  };

  return (
    <div ref={ref} className="relative min-w-0">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-7 max-w-[220px] items-center gap-1.5 rounded-md border border-[#202020]/20 px-2 text-[13px] text-[#202020]/60 hover:bg-[#202020]/[0.04]"
      >
        <TagIcon width={16} height={16} className="shrink-0" />
        <span className="truncate">{buttonText || "Labels"}</span>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-30 mt-1 w-60 rounded-lg border border-[#202020]/10 bg-white shadow-lg">
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => {
              // Enter trong ô tìm không được gửi cả form task
              if (e.key === "Enter") {
                e.preventDefault();
                if (canCreate) void handleCreate();
                else if (
                  visible.length === 1 &&
                  !lockedIds.includes(visible[0].id)
                )
                  toggleLabel(visible[0].id);
              }
            }}
            placeholder="Type a label"
            aria-label="Search or create a label"
            className="w-full rounded-t-lg border-b border-[#202020]/10 px-3 py-2 text-[14px] outline-none"
          />

          <ul
            role="listbox"
            aria-label="Labels"
            className="max-h-56 overflow-y-auto py-1"
          >
            {visible.map((l) => {
              const checked = value.includes(l.id);
              const locked = lockedIds.includes(l.id);
              return (
                <li key={l.id} role="option" aria-selected={checked}>
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => toggleLabel(l.id)}
                    className="flex h-9 w-full items-center gap-2.5 px-3 text-left text-[14px] hover:bg-[#202020]/[0.05] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent"
                  >
                    <TagIcon
                      width={18}
                      height={18}
                      style={{ color: projectColorHex(l.color) }}
                    />
                    <span className="flex-1 truncate">{l.name}</span>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded border ${
                        checked
                          ? "border-[#dc4c3e] bg-[#dc4c3e] text-white"
                          : "border-[#202020]/30"
                      }`}
                    >
                      {checked && <CheckIcon width={12} height={12} />}
                    </span>
                  </button>
                </li>
              );
            })}

            {visible.length === 0 && !canCreate && (
              <li className="px-3 py-2 text-[13px] text-[#202020]/55">
                No labels yet. Type a name to create one.
              </li>
            )}

            {canCreate && (
              <li>
                <button
                  type="button"
                  onClick={() => void handleCreate()}
                  disabled={creating}
                  className="flex h-9 w-full items-center gap-2.5 px-3 text-left text-[14px] hover:bg-[#202020]/[0.05] disabled:opacity-60"
                >
                  <PlusIcon width={18} height={18} className="text-[#dc4c3e]" />
                  <span className="truncate">Create “@{normalized}”</span>
                </button>
              </li>
            )}
          </ul>

          {error && (
            <p className="border-t border-[#202020]/10 px-3 py-2 text-xs text-[#d1453b]">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
