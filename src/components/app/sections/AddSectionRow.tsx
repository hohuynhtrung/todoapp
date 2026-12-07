import { useState } from "react";
import { useSections } from "@/contexts/sections-context";
import { PlusIcon } from "../icons";
import SectionNameForm from "./SectionNameForm";

export default function AddSectionRow({ projectId }: { projectId: string }) {
  const { createSection } = useSections();
  const [open, setOpen] = useState(false);

  if (open) {
    return (
      <div className="mt-8">
        <SectionNameForm
          submitLabel="Add section"
          onCancel={() => setOpen(false)}
          onSubmit={async (name) => {
            await createSection(projectId, name);
            setOpen(false);
          }}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="group mt-8 flex w-full items-center gap-3 text-[14px] font-semibold text-[#c4302b] opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100"
    >
      <span className="h-px flex-1 bg-[#dc4c3e]/40" />
      <span className="flex items-center gap-1.5">
        <PlusIcon width={16} height={16} />
        Add section
      </span>
      <span className="h-px flex-1 bg-[#dc4c3e]/40" />
    </button>
  );
}
