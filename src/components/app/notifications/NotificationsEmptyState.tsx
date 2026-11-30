import type { NotificationTab } from "./NotificationTabs";

const KITE_ILLUSTRATION =
  "https://todoist.b-cdn.net/assets/images/75a6f35ba08afa86.png";

const TEXT: Record<NotificationTab, string> = {
  unread: "Nice work! You’re all caught up.",
  all: "You don’t have any notifications yet.",
};

export default function NotificationsEmptyState({
  tab,
}: {
  tab: NotificationTab;
}) {
  return (
    <div className="mt-10 flex flex-col items-center text-center">
      <img
        src={KITE_ILLUSTRATION}
        alt=""
        decoding="async"
        className="h-auto w-[260px] select-none"
        draggable={false}
      />
      <p className="mt-4 text-[15px] text-[#202020]/65">{TEXT[tab]}</p>
    </div>
  );
}
