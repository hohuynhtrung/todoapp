import { useEffect, useState } from "react";
import { getErrorMessage } from "@/api/errors";
import { shareApi, type ShareState } from "@/api/share.api";
import Modal from "@/components/app/Modal";
import type { Project } from "@/types/project";

type Props = { project: Project; onClose: () => void };

const primary =
  "rounded-md bg-[#dc4c3e] px-3 py-1.5 text-[14px] font-semibold text-white hover:bg-[#c4302b] disabled:opacity-50";
const secondary =
  "rounded-md bg-[#202020]/[0.06] px-3 py-1.5 text-[14px] font-medium hover:bg-[#202020]/10 disabled:opacity-50";

export default function ShareProjectDialog({ project, onClose }: Props) {
  const [state, setState] = useState<ShareState | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    shareApi
      .state(project.id)
      .then(setState)
      .catch((err) => setError(getErrorMessage(err)));
  }, [project.id]);

  const run = async (action: () => Promise<ShareState>) => {
    setBusy(true);
    setError("");
    try {
      setState(await action());
      setCopied(false);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const link = state?.token
    ? `${window.location.origin}/shared/${state.token}`
    : "";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setError("Couldn’t copy. Select the link and copy it manually.");
    }
  };

  return (
    <Modal label="Share project" onClose={onClose}>
      <div className="p-6">
        <h2 className="text-[18px] font-bold">Share “{project.name}”</h2>
        <p className="mt-1 text-[14px] leading-6 text-[#202020]/65">
          Anyone with the link can view this project and its tasks. They can’t
          edit anything. Stop sharing at any time and the link stops working.
        </p>

        {error && (
          <p role="alert" className="mt-3 text-[13px] text-[#d1453b]">
            {error}
          </p>
        )}

        <div className="mt-4">
          {!state ? (
            !error && (
              <p className="text-[14px] text-[#202020]/55">Loading...</p>
            )
          ) : state.shared ? (
            <>
              <input
                readOnly
                value={link}
                aria-label="Share link"
                onFocus={(e) => e.target.select()}
                className="w-full rounded-md border border-[#202020]/20 px-3 py-2 text-[14px] outline-none"
              />
              <div className="mt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void run(() => shareApi.disable(project.id))}
                  className="text-[14px] font-medium text-[#c4302b] hover:underline disabled:opacity-50"
                >
                  Stop sharing
                </button>
                <button
                  type="button"
                  onClick={() => void copy()}
                  className={primary}
                >
                  {copied ? "Copied" : "Copy link"}
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={() => void run(() => shareApi.enable(project.id))}
              className={primary}
            >
              {busy ? "Creating..." : "Create link"}
            </button>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button type="button" onClick={onClose} className={secondary}>
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
