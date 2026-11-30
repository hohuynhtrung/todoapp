import { useState } from "react";
import PageTopBar from "@/components/app/PageTopBar";
import MarkAllReadButton from "@/components/app/notifications/MarkAllReadButton";
import NotificationTabs, {
  type NotificationTab,
} from "@/components/app/notifications/NotificationTabs";
import NotificationsEmptyState from "@/components/app/notifications/NotificationsEmptyState";

export default function NotificationsPage() {
  const [tab, setTab] = useState<NotificationTab>("unread");

  // TODO: khi có API thông báo, lấy từ server rồi lọc theo tab
  const unreadCount = 0;

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        <MarkAllReadButton disabled={unreadCount === 0} />
      </PageTopBar>

      <div className="mx-auto w-full max-w-[800px] flex-1 px-6 pb-16">
        <h1 className="mt-2 text-[26px] font-bold leading-none">
          Notifications
        </h1>

        <div className="mt-6">
          <NotificationTabs value={tab} onChange={setTab} />
        </div>

        <NotificationsEmptyState tab={tab} />
      </div>
    </div>
  );
}
