import PageTopBar from "@/components/app/PageTopBar";
import InboxEmptyState from "@/components/app/inbox/InboxEmptyState";
import { InboxIcon } from "@/components/app/icons";

export default function InboxPage() {
  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar />

      <div className="mx-auto w-full max-w-[800px] flex-1 px-6 pb-16">
        <header className="mt-2 flex items-center gap-3">
          <InboxIcon width={22} height={22} className="text-[#dc4c3e]" />
          <h1 className="text-[26px] font-bold leading-none">Inbox</h1>
        </header>

        {/* TODO: khi có API tasks, nếu có task thì hiển thị danh sách, rỗng mới hiện empty state */}
        <InboxEmptyState />
      </div>
    </div>
  );
}
