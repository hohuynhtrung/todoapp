import { useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "@/api/errors";
import PageTopBar from "@/components/app/PageTopBar";
import Switch from "@/components/app/ui/Switch";
import { useNotifications } from "@/contexts/notifications-context";
import { useAuth } from "@/hooks/useAuth";

export default function SettingsPage() {
  const { user } = useAuth();
  const {
    emailReminders,
    setEmailReminders,
    sendTestEmail,
    permission,
    requestPermission,
  } = useNotifications();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const handleToggle = async (on: boolean) => {
    setMessage(null);
    try {
      await setEmailReminders(on);
    } catch (err) {
      setMessage({
        ok: false,
        text: getErrorMessage(
          err,
          "Couldn’t save the setting. Please try again.",
        ),
      });
    }
  };

  const handleTest = async () => {
    setBusy(true);
    setMessage(null);
    try {
      await sendTestEmail();
      setMessage({
        ok: true,
        text: `Test email sent to ${user?.email}. Check your inbox (and spam folder).`,
      });
    } catch (err) {
      setMessage({ ok: false, text: getErrorMessage(err) });
    } finally {
      setBusy(false);
    }
  };

  const card = "rounded-xl border border-[#202020]/10 p-4";
  const button =
    "rounded-md bg-[#202020]/[0.06] px-3 py-1.5 text-[14px] font-medium hover:bg-[#202020]/10 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        <Link
          to="/app/notifications"
          className="rounded-md px-2 py-1 text-[14px] text-[#202020]/70 hover:bg-[#202020]/[0.07]"
        >
          Notifications
        </Link>
      </PageTopBar>

      <div className="mx-auto w-full max-w-200 flex-1 px-6 pb-16">
        <h1 className="mt-2 text-[26px] font-bold leading-none">Settings</h1>

        <h2 className="mt-8 text-[15px] font-bold">Reminders</h2>
        <div className="mt-3 space-y-3">
          <div className={card}>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[14px] font-semibold">Email reminders</p>
                <p className="mt-0.5 text-[13px] leading-5 text-[#202020]/60">
                  Get an email at{" "}
                  <strong className="text-[#202020]">{user?.email}</strong> when
                  a task reminder is due. Reminders that are due at the same
                  time arrive in one email.
                </p>
              </div>
              <Switch
                label="Email reminders"
                checked={emailReminders === true}
                disabled={emailReminders === null}
                onChange={(on) => void handleToggle(on)}
              />
            </div>

            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => void handleTest()}
                disabled={busy}
                className={button}
              >
                {busy ? "Sending..." : "Send a test email"}
              </button>
              {message && (
                <p
                  role={message.ok ? "status" : "alert"}
                  className={`text-[13px] ${message.ok ? "text-[#1f6b2c]" : "text-[#d1453b]"}`}
                >
                  {message.text}
                </p>
              )}
            </div>
          </div>

          <div className={card}>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[14px] font-semibold">
                  Desktop notifications
                </p>
                <p className="mt-0.5 text-[13px] leading-5 text-[#202020]/60">
                  {permission === "granted" &&
                    "On. You’ll get a notification when this tab is in the background."}
                  {permission === "default" &&
                    "Get a desktop notification when a reminder is due and this tab is in the background."}
                  {permission === "denied" &&
                    "Blocked. You can allow them in your browser’s site settings."}
                  {permission === "unsupported" &&
                    "Your browser doesn’t support desktop notifications."}
                </p>
              </div>
              {permission === "default" && (
                <button
                  type="button"
                  onClick={() => void requestPermission()}
                  className={button}
                >
                  Turn on
                </button>
              )}
            </div>
          </div>
        </div>

        <h2 className="mt-8 text-[15px] font-bold">Time zone</h2>
        <div className={`${card} mt-3`}>
          <p className="text-[13px] leading-5 text-[#202020]/60">
            Reminders use your browser's time zone:{" "}
            <strong className="text-[#202020]">{timeZone}</strong>. It’s updated
            automatically each time you open the app.
          </p>
        </div>
      </div>
    </div>
  );
}
