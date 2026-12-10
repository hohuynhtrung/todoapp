import { useState } from "react";
import PageTopBar from "@/components/app/PageTopBar";
import MarkAllReadButton from "@/components/app/notifications/MarkAllReadButton";
import NotificationItem from "@/components/app/notifications/NotificationItem";
import NotificationTabs, {
  type NotificationTab,
} from "@/components/app/notifications/NotificationTabs";
import NotificationsEmptyState from "@/components/app/notifications/NotificationsEmptyState";
import TasksGate from "@/components/app/tasks/TasksGate";
import { useNotifications } from "@/contexts/notifications-context";
import { Link } from "react-router-dom";

export default function NotificationsPage() {
  const {
    notifications,
    unreadCount,
    status,
    permission,
    reload,
    markRead,
    markAllRead,
    requestPermission,
  } = useNotifications();
  const [tab, setTab] = useState<NotificationTab>("unread");
  const [now] = useState(() => Date.now());

  const visible =
    tab === "unread" ? notifications.filter((n) => !n.readAt) : notifications;

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        <Link
          to="/app/settings"
          className="rounded-md px-2 py-1 text-[14px] text-[#202020]/70 hover:bg-[#202020]/[0.07]"
        >
          Settings
        </Link>
        <MarkAllReadButton
          disabled={unreadCount === 0}
          onClick={() => void markAllRead()}
        />
      </PageTopBar>

      <div className="mx-auto w-full max-w-200 flex-1 px-6 pb-16">
        <h1 className="mt-2 text-[26px] font-bold leading-none">
          Notifications
        </h1>

        {permission === "default" && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-[#ffefe5] px-4 py-3 text-[14px]">
            <span>
              Get reminders as desktop notifications, even when this tab is in
              the background.
            </span>
            <button
              type="button"
              onClick={() => void requestPermission()}
              className="shrink-0 rounded-md bg-[#dc4c3e] px-3 py-1.5 font-semibold text-white hover:bg-[#c4302b]"
            >
              Turn on
            </button>
          </div>
        )}
        {permission === "denied" && (
          <p className="mt-4 text-[13px] text-[#202020]/55">
            Desktop notifications are blocked. You can allow them in your
            browser's site settings.
          </p>
        )}

        <div className="mt-6">
          <NotificationTabs value={tab} onChange={setTab} />
        </div>

        <TasksGate status={status} onRetry={reload}>
          {visible.length > 0 ? (
            <ul className="mt-4">
              {visible.map((n) => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  now={now}
                  onRead={(id) => void markRead(id)}
                />
              ))}
            </ul>
          ) : (
            <NotificationsEmptyState tab={tab} />
          )}
        </TasksGate>
      </div>
    </div>
  );
}
