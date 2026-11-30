import PageTopBar, { DisplayButton } from "@/components/app/PageTopBar";
import AddTaskRow from "@/components/app/today/AddTaskRow";
import TodayEmptyState from "@/components/app/today/TodayEmptyState";
import { HelpIcon, TodayIcon } from "@/components/app/icons";
import { useAuth } from "@/hooks/useAuth";

export default function TodayPage() {
  const { user } = useAuth();
  const day = new Date().getDate();

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        <DisplayButton />
      </PageTopBar>

      <div className="mx-auto w-full max-w-[800px] flex-1 px-6">
        <header className="mt-2 flex items-center gap-3">
          <TodayIcon
            day={day}
            width={24}
            height={24}
            className="text-[#dc4c3e]"
          />
          <h1 className="text-[26px] font-bold leading-none">Today</h1>
        </header>

        <AddTaskRow />

        {/* TODO: khi có API tasks, có task trong ngày thì hiện danh sách, rỗng mới hiện empty state */}
        <TodayEmptyState name={user?.name} />
      </div>

      <footer className="pb-8 pt-10 text-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-[14px] text-[#c4302b] underline underline-offset-2 hover:text-[#a02620]"
        >
          <HelpIcon width={20} height={20} />
          Adjust your schedule
        </a>
      </footer>
    </div>
  );
}
