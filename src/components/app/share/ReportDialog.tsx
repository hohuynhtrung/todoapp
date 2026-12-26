import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ApiError, getErrorMessage } from "@/api/errors";
import { shareApi, type ReportCategory } from "@/api/share.api";
import Modal from "@/components/app/Modal";
import { useAuth } from "@/hooks/useAuth";

const CATEGORIES: { value: ReportCategory; label: string }[] = [
  { value: "spam", label: "Spam" },
  { value: "abuse", label: "Harassment or abuse" },
  { value: "inappropriate", label: "Inappropriate content" },
  { value: "illegal", label: "Illegal content" },
  { value: "other", label: "Something else" },
];

type Props = {
  token: string;
  taskId?: string;
  label: string;
  onClose: () => void;
};

const MESSAGES: Record<string, string> = {
  ALREADY_REPORTED: "You’ve already reported this. We’re reviewing it.",
  CANNOT_REPORT_OWN: "You can’t report your own content.",
  SHARE_NOT_FOUND: "This link is no longer shared.",
};

export default function ReportDialog({ token, taskId, label, onClose }: Props) {
  const { user } = useAuth();
  const [category, setCategory] = useState<ReportCategory>("inappropriate");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (category === "other" && details.trim().length < 5) {
      setError("Please describe what’s wrong.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await shareApi.report(token, {
        category,
        details: details.trim(),
        taskId,
      });
      setDone(true);
    } catch (err) {
      setError(
        err instanceof ApiError && MESSAGES[err.code]
          ? MESSAGES[err.code]
          : getErrorMessage(err),
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal label="Report" onClose={onClose}>
      <div className="p-6">
        <h2 className="text-[18px] font-bold">
          Report {taskId ? "task" : "project"}
        </h2>
        <p className="mt-1 truncate text-[14px] text-[#202020]/65">“{label}”</p>

        {done ? (
          <>
            <p className="mt-4 text-[14px] leading-6">
              Thanks. Our team will review your report. The owner won’t be told
              who reported it.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-[#dc4c3e] px-3 py-1.5 text-[14px] font-semibold text-white hover:bg-[#c4302b]"
              >
                Close
              </button>
            </div>
          </>
        ) : !user ? (
          <>
            <p className="mt-4 text-[14px] leading-6">
              You need to sign in to report content.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-[#202020]/[0.06] px-3 py-1.5 text-[14px] font-medium hover:bg-[#202020]/10"
              >
                Cancel
              </button>
              <Link
                to="/auth/login"
                className="rounded-md bg-[#dc4c3e] px-3 py-1.5 text-[14px] font-semibold text-white hover:bg-[#c4302b]"
              >
                Sign in
              </Link>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
            <fieldset>
              <legend className="mb-1.5 text-[13px] font-medium">
                What’s the problem?
              </legend>
              <div className="space-y-1.5">
                {CATEGORIES.map((c) => (
                  <label
                    key={c.value}
                    className="flex cursor-pointer items-center gap-2.5 text-[14px]"
                  >
                    <input
                      type="radio"
                      name="category"
                      value={c.value}
                      checked={category === c.value}
                      onChange={() => setCategory(c.value)}
                      className="h-4 w-4 accent-[#dc4c3e]"
                    />
                    {c.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="report-details"
                className="mb-1.5 block text-[13px] font-medium"
              >
                Details {category === "other" ? "" : "(optional)"}
              </label>
              <textarea
                id="report-details"
                rows={3}
                maxLength={500}
                value={details}
                onChange={(e) => {
                  setDetails(e.target.value);
                  setError("");
                }}
                className="w-full resize-none rounded-md border border-[#202020]/20 px-3 py-2 text-[14px] outline-none focus:border-[#202020]/50"
              />
            </div>

            {error && (
              <p role="alert" className="text-[13px] text-[#d1453b]">
                {error}
              </p>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-[#202020]/[0.06] px-3 py-1.5 text-[14px] font-medium hover:bg-[#202020]/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-md bg-[#dc4c3e] px-3 py-1.5 text-[14px] font-semibold text-white hover:bg-[#c4302b] disabled:opacity-50"
              >
                {saving ? "Sending..." : "Send report"}
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
}
