import { useState } from "react";
import { usePopover } from "@/hooks/usePopover";
import { useProjects } from "@/contexts/projects-context";
import IconButton from "../IconButton";
import { EditIcon, MoreIcon, ShareIcon, TrashIcon } from "../icons";
import type { Project } from "@/types/project";
import ShareProjectDialog from "./ShareProjectDialog";

type Props = { project: Project; className?: string };

export default function ProjectMenu({ project, className = "" }: Props) {
  const { open, setOpen, ref, toggle } = usePopover();
  const { openEditProject, openDeleteProject } = useProjects();
  const [shareOpen, setShareOpen] = useState(false);

  const item =
    "flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-[14px] hover:bg-[#202020]/[0.06]";

  return (
    <>
      {shareOpen && (
        <ShareProjectDialog
          project={project}
          onClose={() => setShareOpen(false)}
        />
      )}
      <div ref={ref} className={`relative ${className}`}>
        <IconButton
          label="Project actions"
          onClick={toggle}
          aria-haspopup="menu"
          aria-expanded={open}
        >
          <MoreIcon width={18} height={18} />
        </IconButton>

        {open && (
          <div
            role="menu"
            className="absolute right-0 top-full z-30 mt-1 w-48 rounded-lg border border-[#202020]/10 bg-white p-1 shadow-lg"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                openEditProject(project);
              }}
              className={item}
            >
              <EditIcon width={18} height={18} />
              Edit project
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false); // đóng menu, dùng đúng tên hàm đóng menu đang có trong file
                setShareOpen(true);
              }}
              className={item}
            >
              <ShareIcon width={18} height={18} />
              Share project
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                openDeleteProject(project);
              }}
              className={`${item} text-[#c4302b]`}
            >
              <TrashIcon width={18} height={18} />
              Delete project
            </button>
          </div>
        )}
      </div>
    </>
  );
}
