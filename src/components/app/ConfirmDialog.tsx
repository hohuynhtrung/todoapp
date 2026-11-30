import { useState, type ReactNode } from "react";
import { getErrorMessage } from "@/api/errors";
import Modal from "./Modal";

type Props = {
  title: string;
  children: ReactNode;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
  onClose: () => void;
};

export default function ConfirmDialog({
  title,
  children,
  confirmLabel,
  onConfirm,
  onClose,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleConfirm = async () => {
    setLoading(true);
    setError("");
    try {
      await onConfirm();
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  };

  return (
    <Modal label={title} onClose={onClose} widthClass="max-w-[420px]">
      <div className="p-5">
        <h2 className="text-[17px] font-bold">{title}</h2>
        <p className="mt-3 text-[14px] leading-6 text-[#202020]/70">
          {children}
        </p>
        {error && <p className="mt-3 text-xs text-[#d1453b]">{error}</p>}
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#202020]/[0.06] px-3 py-1.5 text-[14px] font-medium hover:bg-[#202020]/10"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className="rounded-md bg-[#dc4c3e] px-3 py-1.5 text-[14px] font-semibold text-white hover:bg-[#c4302b] disabled:opacity-60"
          >
            {loading ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
