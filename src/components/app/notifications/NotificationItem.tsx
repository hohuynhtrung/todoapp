import { formatActivityTime } from "@/utils/date";
import { BellIcon, CheckIcon } from "../icons";
import type { AppNotification } from "@/types/notification";

type Props = {
  notification: AppNotification;
  now: number;
  onRead: (id: string) => void;
};

export default function NotificationItem({
  notification: n,
  now,
  onRead,
}: Props) {
  const unread = n.readAt === null;
  return (
    <li className="flex items-start gap-3 border-b border-[#202020]/8 py-3">
      <span
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          unread
            ? "bg-[#ffefe5] text-[#c4302b]"
            : "bg-[#202020]/6 text-[#202020]/50"
        }`}
      >
        <BellIcon width={18} height={18} />
      </span>

      <div className="min-w-0 flex-1">
        <p
          className={`wrap-break-word text-[14px] ${unread ? "font-semibold" : "text-[#202020]/70"}`}
        >
          {n.title}
        </p>
        <p className="text-[13px] text-[#202020]/60">{n.body}</p>
        <p className="mt-0.5 text-[12px] text-[#202020]/45">
          {formatActivityTime(n.createdAt, now)}
        </p>
      </div>

      {unread && (
        <button
          type="button"
          onClick={() => onRead(n.id)}
          title="Mark as read"
          aria-label="Mark as read"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#202020]/50 hover:bg-[#202020]/[0.07] hover:text-[#202020]"
        >
          <CheckIcon width={16} height={16} />
        </button>
      )}
    </li>
  );
}
